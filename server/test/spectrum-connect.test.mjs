import test from "node:test";
import assert from "node:assert/strict";
import { handleSpectrumConnection } from "../src/platform/cloudflare/spectrum-connect.mjs";

test("Spectrum TCP stream routes arbitrary chunks through the shared Java core", async () => {
  const socket = makeSocket("tcp", [makeHandshake(), Uint8Array.of(1, 0)]);
  let metric;
  let snapshotCalls = 0;
  await handleSpectrumConnection(socket, async () => {
    snapshotCalls++;
    return {
      protocol: 763,
      versionName: "1.20.1",
      description: "MCSR Spectrum test"
    };
  }, (value) => { metric = value; });
  assert.equal(socket.writes.length, 1);
  assert.equal(snapshotCalls, 1);
  const status = decodeStatus(socket.writes[0]);
  assert.equal(status.version.protocol, 763);
  assert.equal(status.description.text, "MCSR Spectrum test");
  assert.equal(metric.transport, "tcp");
  assert.equal(metric.count, 2);
  assert.equal(metric.p95Within5ms, true);
});

test("Spectrum UDP flow replies on the inbound flow without storage RPC", async () => {
  const socket = makeSocket("udp", [makeRakNetPing()]);
  await handleSpectrumConnection(socket, {
    motd: "MCSR Spectrum UDP",
    protocol: 763,
    versionName: "1.20.1"
  });
  assert.equal(socket.writes.length, 1);
  assert.equal(socket.writes[0][0], 0x1c);
});

function makeSocket(protocol, chunks) {
  const writes = [];
  return {
    protocol,
    writes,
    readable: new ReadableStream({
      start(controller) {
        for (const chunk of chunks) controller.enqueue(chunk);
        controller.close();
      }
    }),
    writable: new WritableStream({ write(chunk) { writes.push(Uint8Array.from(chunk)); } })
  };
}

function makeHandshake() {
  const host = new TextEncoder().encode("mcsr.local");
  const payload = Uint8Array.of(0, 0xfb, 0x05, host.length, ...host, 0x63, 0xdd, 1);
  return Uint8Array.of(payload.length, ...payload);
}

function makeRakNetPing() {
  const packet = new Uint8Array(33);
  packet[0] = 1;
  packet.set(Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8), 1);
  packet.set(Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  ), 9);
  return packet;
}

function decodeStatus(frame) {
  const length = decodeVarInt(frame, 0);
  assert.equal(length.value, frame.length - length.next);
  assert.equal(frame[length.next], 0);
  const stringLength = decodeVarInt(frame, length.next + 1);
  return JSON.parse(new TextDecoder().decode(frame.subarray(stringLength.next)));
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
