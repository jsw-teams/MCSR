import test from "node:test";
import assert from "node:assert/strict";

const endpoint = process.env.MCSR_WS_URL;

test("Cloudflare adapter carries a Java status and ping exchange over public WebSocket", { skip: !endpoint }, async () => {
  const socket = new WebSocket(endpoint);
  socket.binaryType = "arraybuffer";
  const received = [];
  let wake = null;
  socket.addEventListener("message", (event) => {
    received.push(new Uint8Array(event.data));
    wake?.();
    wake = null;
  });
  await waitForOpen(socket);

  socket.send(encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(1)
  )));
  socket.send(Uint8Array.of(1, 0));
  const statusBytes = await waitForMessage(socket, received, (resume) => { wake = resume; });
  const status = decodeStatus(statusBytes);
  assert.equal(status.version.protocol, 763);
  assert.equal(status.version.name, "1.20.1");
  assert.equal(status.description.text, "MCSR serverless research runtime");

  const pingPayload = Uint8Array.of(0x13, 0x37, 0, 1, 2, 3, 4, 5);
  socket.send(encodeFrame(concatAll(encodeVarInt(1), pingPayload)));
  const pingResponse = await waitForMessage(socket, received, (resume) => { wake = resume; });
  assert.deepEqual(pingResponse, concatAll(Uint8Array.of(9, 1), pingPayload));
  socket.close(1000, "integration complete");
});

function waitForOpen(socket) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("WebSocket open timed out")), 5000);
    socket.addEventListener("open", () => { clearTimeout(timer); resolve(); }, { once: true });
    socket.addEventListener("error", () => { clearTimeout(timer); reject(new Error("WebSocket failed to open")); }, { once: true });
  });
}

function waitForMessage(socket, received, registerWake) {
  if (received.length > 0) return Promise.resolve(received.shift());
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => cleanup(() => reject(new Error("WebSocket response timed out"))), 5000);
    const onClose = (event) => cleanup(() => reject(new Error(`WebSocket closed ${event.code}: ${event.reason}`)));
    const cleanup = (finish) => {
      clearTimeout(timer);
      socket.removeEventListener("close", onClose);
      finish();
    };
    socket.addEventListener("close", onClose, { once: true });
    registerWake(() => cleanup(() => resolve(received.shift())));
  });
}

function decodeStatus(frame) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.value, frame.length - frameLength.next);
  const packetId = frame[frameLength.next];
  assert.equal(packetId, 0);
  let cursor = frameLength.next + 1;
  const length = decodeVarInt(frame, cursor);
  cursor = length.next;
  return JSON.parse(new TextDecoder().decode(frame.subarray(cursor, cursor + length.value)));
}

function encodeFrame(payload) {
  return concatAll(encodeVarInt(payload.length), payload);
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concatAll(encodeVarInt(bytes.length), bytes);
}

function encodeVarInt(value) {
  const bytes = [];
  let remaining = value | 0;
  while ((remaining & ~0x7f) !== 0) {
    bytes.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}

function decodeVarInt(bytes, start) {
  let value = 0;
  let index = 0;
  while (true) {
    const byte = bytes[start + index];
    value |= (byte & 0x7f) << (index * 7);
    index++;
    if ((byte & 0x80) === 0) return { value, next: start + index };
  }
}

function concatAll(...chunks) {
  const size = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const output = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}
