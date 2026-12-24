import test from "node:test";
import assert from "node:assert/strict";

const baseUrl = process.env.MCSR_ADMIN_URL;
const token = process.env.MCSR_ADMIN_TOKEN;

test("Cloudflare admin API persists settings and audit events behind bearer auth", {
  skip: !baseUrl || !token
}, async () => {
  const unauthorized = await fetch(`${baseUrl}/admin/v1/status`);
  assert.equal(unauthorized.status, 401);

  const before = await adminGet("/admin/v1/status");
  const original = before.settings;
  try {
    const maintenance = await adminPost({ type: "maintenance", enabled: true });
    assert.equal(maintenance.ok, true);
    const motd = await adminPost({ type: "motd", text: "MCSR live admin test" });
    assert.equal(motd.ok, true);

    const status = await adminGet("/admin/v1/status");
    assert.equal(status.settings.maintenance, true);
    assert.equal(status.settings.motd, "MCSR live admin test");
    const liveStatus = await readPlayerStatus(`${baseUrl.replace(/^http/, "ws")}/ws/research`);
    assert.equal(liveStatus.description.text, "MCSR live admin test");

    const protocols = await adminGet("/admin/v1/protocols");
    assert.equal(protocols.adapters[0].edition, "java");
    assert.equal(protocols.adapters[0].protocolVersion, 763);

    const audit = await adminGet("/admin/v1/audit?limit=10");
    assert.ok(audit.events.some((event) => event.action === "maintenance:on"));
    assert.ok(audit.events.some((event) => event.action === "motd:update"));
  } finally {
    await adminPost({ type: "maintenance", enabled: original.maintenance });
    await adminPost({ type: "motd", text: original.motd });
  }
});

async function adminGet(path) {
  const response = await fetch(`${baseUrl}${path}`, { headers: { authorization: `Bearer ${token}` } });
  assert.equal(response.status, 200);
  return response.json();
}

async function adminPost(body) {
  const response = await fetch(`${baseUrl}/admin/v1/commands`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  assert.equal(response.status, 200);
  return response.json();
}

async function readPlayerStatus(url) {
  const socket = new WebSocket(url);
  socket.binaryType = "arraybuffer";
  const opened = new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", () => reject(new Error("player WebSocket failed")), { once: true });
  });
  await opened;
  const statusMessage = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("status response timed out")), 5000);
    socket.addEventListener("message", (event) => {
      clearTimeout(timer);
      resolve(new Uint8Array(event.data));
    }, { once: true });
    socket.addEventListener("close", (event) => {
      clearTimeout(timer);
      reject(new Error(`player WebSocket closed ${event.code}`));
    }, { once: true });
  });
  socket.send(encodeFrame(concat(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(1)
  )));
  socket.send(Uint8Array.of(1, 0));
  const frame = await statusMessage;
  socket.close(1000, "admin integration complete");
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.value, frame.length - frameLength.next);
  assert.equal(frame[frameLength.next], 0);
  const jsonLength = decodeVarInt(frame, frameLength.next + 1);
  return JSON.parse(new TextDecoder().decode(frame.subarray(jsonLength.next)));
}

function encodeFrame(payload) {
  return concat(encodeVarInt(payload.length), payload);
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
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
  for (let index = 0; index < 5; index++) {
    const byte = bytes[start + index];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: start + index + 1 };
  }
  throw new Error("VarInt too long");
}

function concat(...chunks) {
  const output = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}
