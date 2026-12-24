import test from "node:test";
import assert from "node:assert/strict";
import { createConnection } from "node:net";
import { once } from "node:events";
import { WebSocket } from "ws";
import {
  createJava1201ChunkPacket,
  deriveJava1201OfflineUuid,
  encodeJava1201Position
} from "../src/core/java-1_20_1-world.mjs";

const tcpPort = Number.parseInt(process.env.MCSR_TCP_PORT ?? "", 10);
const httpPort = Number.parseInt(process.env.MCSR_HTTP_PORT ?? "", 10);
const adminUrl = process.env.MCSR_ADMIN_URL;
const adminToken = process.env.MCSR_ADMIN_TOKEN;

test("Wrangler native TCP and WebSocket clients share one Durable Object multiplayer room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const tcp = createConnection({ host: "127.0.0.1", port: tcpPort });
  const tcpReader = createTcpFrameReader(tcp);
  let ws;
  try {
    await once(tcp, "connect");
    tcp.write(concat(makeHandshake(2), makeLoginStart("NativePlayer")));
    for (let index = 0; index < 22; index++) await tcpReader.next();

    ws = await connectWebSocket(`ws://127.0.0.1:${process.env.MCSR_HTTP_PORT ?? "8788"}/ws/research`);
    const wsReader = createWebSocketFrameReader(ws);
    ws.send(makeHandshake(2));
    ws.send(makeLoginStart("WebSocketPlayer"));
    for (let index = 0; index < 22; index++) await wsReader.next();

    assert.equal(readPacketId(await tcpReader.next()), 0x3a, "native TCP player sees WebSocket player's player-list entry");
    assert.equal(readPacketId(await tcpReader.next()), 0x03, "native TCP player sees WebSocket player's entity");
    assert.equal(readPacketId(await wsReader.next()), 0x3a, "WebSocket player sees native TCP player's player-list entry");
    assert.equal(readPacketId(await wsReader.next()), 0x03, "WebSocket player sees native TCP player's entity");

    ws.send(makePositionPacket(4.5, 65, 0.5));
    assert.equal(readPacketId(await tcpReader.next()), 0x68, "WebSocket movement is relayed to native TCP");
    ws.send(makeBlockDigPacket(0, 64, 0));
    assert.equal(readPacketId(await wsReader.next()), 0x06, "block interaction receives its acknowledgement");
    assert.equal(readPacketId(await wsReader.next()), 0x0a, "block interaction updates the actor's world");
    assert.equal(readPacketId(await tcpReader.next()), 0x0a, "block interaction is broadcast to native TCP");

    ws.send(makeCreativeSlotPacket(36, 1));
    ws.send(makeBlockPlacePacket(0, 64, 0, 1, 1));
    assert.equal(readPacketId(await wsReader.next()), 0x06, "block placement receives its sequence acknowledgement");
    assert.equal(readPacketId(await wsReader.next()), 0x0a, "the actor receives the placed block state");
    assert.equal(readPacketId(await tcpReader.next()), 0x0a, "block placement is broadcast to native TCP");

    if (adminUrl && adminToken) {
      const playersResponse = await fetch(`${adminUrl}/admin/v1/players`, {
        headers: { authorization: `Bearer ${adminToken}` }
      });
      assert.equal(playersResponse.status, 200);
      const players = (await playersResponse.json()).players.map((player) => player.username).sort();
      assert.deepEqual(players, ["NativePlayer", "WebSocketPlayer"]);

      const kickResponse = await fetch(`${adminUrl}/admin/v1/commands`, {
        method: "POST",
        headers: { authorization: `Bearer ${adminToken}`, "content-type": "application/json" },
        body: JSON.stringify({ type: "kick", username: "NativePlayer", reason: "integration test" })
      });
      assert.equal(kickResponse.status, 200);
      assert.equal((await kickResponse.json()).kicked, true);
      assert.equal(readPacketId(await tcpReader.next()), 0x1a, "admin kick sends a clientbound disconnect packet");
    } else {
      tcp.destroy();
    }
    assert.equal(readPacketId(await wsReader.next()), 0x39, "native TCP disconnect removes its player-list entry");
    assert.equal(readPacketId(await wsReader.next()), 0x3e, "native TCP disconnect destroys its entity");

    if (adminUrl && adminToken) {
      const ban = await postAdmin({ type: "ban", username: "WebSocketPlayer" });
      assert.equal(ban.kicked, true, "ban removes an online player immediately");
      const blocked = await connectAndExpectClose(tcpPort, "WebSocketPlayer");
      assert.equal(blocked, true, "a banned username cannot log in again");
      await postAdmin({ type: "unban", username: "WebSocketPlayer" });
      const restored = await connectLoggedIn(tcpPort, "WebSocketPlayer");
      const sharedChunk = restored.initialFrames.filter((frame) => readPacketId(frame) === 0x24)[4];
      const expectedChunk = createJava1201ChunkPacket(0, 0, { "0,64,0": 0, "0,65,0": 1 });
      assert.deepEqual(Buffer.from(sharedChunk), Buffer.from(expectedChunk.subarray(readVarIntMaybe(expectedChunk, 0).next)),
        "a later player receives the world block edit in chunk data");
      restored.client.destroy();
      const saved = await postAdmin({ type: "save" });
      assert.equal(saved.ok, true, "admin can force a world save");
      assert.equal(saved.savedBlockOverrides, 2);
    }
  } finally {
    tcp.destroy();
    ws?.close();
  }
});

test("Durable Object routes protocol 765 mixed-version movement, block edits, and entity state", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const modern = await connectProtocol765(tcpPort, "DoJava1204");
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201");
  try {
    assert.equal(readPacketId(await modern.reader.next()), 0x3c, "protocol 765 receives the 763 peer list entry");
    assert.equal(readPacketId(await modern.reader.next()), 0x01, "protocol 765 receives the 763 peer entity");
    assert.equal(readPacketId(await legacy.reader.next()), 0x3a, "protocol 763 receives the 765 peer list entry");
    assert.equal(readPacketId(await legacy.reader.next()), 0x03, "protocol 763 receives the 765 peer entity");

    modern.client.write(makePositionPacketWithId(2.5, 65, 0.5, 0x17));
    assert.equal(readPacketId(await legacy.reader.next()), 0x68, "protocol 763 receives protocol 765 movement");

    modern.client.write(makeProtocol765CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol765BlockPlacePacket(1, 64, 0, 1, 41));
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next())], [0x05, 0x09]);
    assert.equal(readPacketId(await legacy.reader.next()), 0x0a, "protocol 763 gets the translated block update");

    modern.client.write(makeProtocol765EntityAttackPacket(0x7fff0001));
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next())], [0x56, 0x1d]);
    assert.deepEqual([readPacketId(await legacy.reader.next()), readPacketId(await legacy.reader.next())], [0x52, 0x1c]);

    modern.client.destroy();
    assert.deepEqual([readPacketId(await legacy.reader.next()), readPacketId(await legacy.reader.next())], [0x39, 0x3e],
      "Durable Object removes the closed protocol 765 player before this test exits");
    legacy.client.destroy();
    await waitForPlayersAbsent(["DoJava1204", "DoJava1201"]);
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
});

test("Durable Object alarms send and validate keep-alives on native TCP and WebSocket", {
  skip: !Number.isInteger(tcpPort) || !Number.isInteger(httpPort)
}, async () => {
  const tcp = await connectLoggedIn(tcpPort, "AlarmTcpPlayer");
  let ws;
  try {
    ws = await connectWebSocket(`ws://127.0.0.1:${httpPort}/ws/research`);
    const wsReader = createWebSocketFrameReader(ws);
    ws.send(makeHandshake(2));
    ws.send(makeLoginStart("AlarmWsPlayer"));
    for (let index = 0; index < 64; index++) {
      const frame = await wsReader.next();
      if (readPacketId(frame) === 0x3c) break;
      if (index === 63) throw new Error("initial WebSocket player position packet was not received");
    }
    await expectPacketId(tcp.reader, tcp.client, 0x3a, "TCP player-list entry");
    await expectPacketId(tcp.reader, tcp.client, 0x03, "TCP player entity");
    await expectPacketId(wsReader, ws, 0x3a, "WebSocket player-list entry");
    await expectPacketId(wsReader, ws, 0x03, "WebSocket player entity");

    const [tcpKeepAlive, wsKeepAlive] = await Promise.all([
      tcp.reader.next(20_000),
      wsReader.next(20_000)
    ]);
    assert.equal(readPacketId(tcpKeepAlive), 0x23, "Durable Object alarm reaches native TCP");
    assert.equal(readPacketId(wsKeepAlive), 0x23, "Durable Object alarm reaches the WebSocket client");
    tcp.client.write(encodeFrame(concat(encodeVarInt(0x12), encodeInt64(readKeepAliveId(tcpKeepAlive)))));
    ws.send(encodeFrame(concat(encodeVarInt(0x12), encodeInt64(readKeepAliveId(wsKeepAlive)))));
    await assert.rejects(tcp.reader.next(250), /Minecraft frame timed out/, "TCP reply is consumed, not echoed");
    await assert.rejects(wsReader.next(250), /Minecraft frame timed out/, "WebSocket reply is consumed, not echoed");
  } finally {
    tcp.client.destroy();
    ws?.close();
  }
});

async function expectPacketId(reader, client, expectedId, description) {
  for (let index = 0; index < 64; index++) {
    const packet = await reader.next();
    const packetId = readPacketId(packet);
    if (packetId === expectedId) return packet;
    if (packetId === 0x23) {
      const reply = encodeFrame(concat(encodeVarInt(0x12), encodeInt64(readKeepAliveId(packet))));
      if (typeof client.write === "function") client.write(reply);
      else client.send(reply);
      continue;
    }
    throw new Error(`Expected ${description} packet 0x${expectedId.toString(16)}, received 0x${packetId.toString(16)}`);
  }
  throw new Error(`Too many keep-alives before ${description}`);
}

function createTcpFrameReader(socket) {
  let bytes = Buffer.alloc(0);
  const frames = [];
  const waiters = [];
  socket.on("data", (chunk) => {
    bytes = Buffer.concat([bytes, chunk]);
    while (true) {
      const length = readVarIntMaybe(bytes, 0);
      if (!length || bytes.length < length.next + length.value) break;
      const frame = bytes.subarray(length.next, length.next + length.value);
      bytes = bytes.subarray(length.next + length.value);
      deliver(waiters, frames, frame);
    }
  });
  socket.on("error", (error) => { while (waiters.length) waiters.shift().reject(error); });
  return { next: (timeoutMs = 5000) => nextFrame(frames, waiters, timeoutMs) };
}

async function postAdmin(body) {
  const response = await fetch(`${adminUrl}/admin/v1/commands`, {
    method: "POST",
    headers: { authorization: `Bearer ${adminToken}`, "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  assert.equal(response.status, 200);
  return response.json();
}

async function waitForPlayersAbsent(usernames) {
  if (!adminUrl || !adminToken) return;
  for (let attempt = 0; attempt < 80; attempt++) {
    const response = await fetch(`${adminUrl}/admin/v1/players`, {
      headers: { authorization: `Bearer ${adminToken}` }
    });
    assert.equal(response.status, 200);
    const players = new Set((await response.json()).players.map((player) => player.username));
    if (usernames.every((username) => !players.has(username))) return;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.fail(`Durable Object retained disconnected players: ${usernames.join(", ")}`);
}

async function connectAndExpectClose(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  await once(client, "connect");
  client.write(concat(makeHandshake(2), makeLoginStart(username)));
  await once(client, "close");
  return true;
}

async function connectLoggedIn(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2), makeLoginStart(username)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x3c) break;
    if (index === 63) throw new Error("initial Java 1.20.1 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol765(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 765), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 765 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.deepEqual([readPacketId(await reader.next()), readPacketId(await reader.next()), readPacketId(await reader.next())], [5, 8, 2]);
  client.write(encodeFrame(Uint8Array.of(2)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x3e) break;
    if (index === 63) throw new Error("initial protocol 765 position packet was not received");
  }
  return { client, reader, initialFrames };
}

function createWebSocketFrameReader(socket) {
  const frames = [];
  const waiters = [];
  socket.addEventListener("message", (event) => {
    const bytes = new Uint8Array(event.data);
    const length = readVarIntMaybe(bytes, 0);
    if (!length || length.next + length.value !== bytes.byteLength) {
      while (waiters.length) waiters.shift().reject(new Error("Invalid framed WebSocket packet"));
      return;
    }
    deliver(waiters, frames, bytes.subarray(length.next));
  });
  socket.addEventListener("error", () => {
    while (waiters.length) waiters.shift().reject(new Error("WebSocket failed"));
  });
  socket.addEventListener("close", (event) => {
    while (waiters.length) waiters.shift().reject(new Error(`WebSocket closed ${event.code}`));
  });
  return { next: (timeoutMs = 5000) => nextFrame(frames, waiters, timeoutMs) };
}

function connectWebSocket(url) {
  const socket = new WebSocket(url);
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("WebSocket open timed out")), 5000);
    socket.addEventListener("open", () => { clearTimeout(timer); resolve(socket); }, { once: true });
    socket.addEventListener("error", () => { clearTimeout(timer); reject(new Error("WebSocket failed to open")); }, { once: true });
  });
}

function deliver(waiters, frames, frame) {
  const waiter = waiters.shift();
  if (waiter) waiter.resolve(frame);
  else frames.push(frame);
}

function nextFrame(frames, waiters, timeoutMs = 5000) {
  if (frames.length) return Promise.resolve(frames.shift());
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const index = waiters.findIndex((waiter) => waiter.resolve === wrappedResolve);
      if (index >= 0) waiters.splice(index, 1);
      reject(new Error("Minecraft frame timed out"));
    }, timeoutMs);
    const wrappedResolve = (frame) => { clearTimeout(timer); resolve(frame); };
    waiters.push({ resolve: wrappedResolve, reject: (error) => { clearTimeout(timer); reject(error); } });
  });
}

function readKeepAliveId(frame) {
  const packetId = readVarIntMaybe(frame, 0);
  assert.ok(packetId);
  assert.equal(frame.byteLength - packetId.next, 8);
  return new DataView(frame.buffer, frame.byteOffset + packetId.next, 8).getBigInt64(0, false);
}

function encodeInt64(value) {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setBigInt64(0, value, false);
  return bytes;
}

function makeHandshake(intent, protocol = 763) {
  return encodeFrame(concat(encodeVarInt(0), encodeVarInt(protocol), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(intent)));
}

function makeLoginStart(username, uuid = null) {
  return encodeFrame(concat(encodeVarInt(0), encodeString(username), ...(uuid ? [uuid] : [])));
}

function makePositionPacket(x, y, z) {
  return makePositionPacketWithId(x, y, z, 0x14);
}

function makePositionPacketWithId(x, y, z, packetId) {
  const body = new Uint8Array(25);
  const view = new DataView(body.buffer);
  view.setFloat64(0, x, false);
  view.setFloat64(8, y, false);
  view.setFloat64(16, z, false);
  body[24] = 1;
  return encodeFrame(concat(encodeVarInt(packetId), body));
}

function makeBlockDigPacket(x, y, z) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x1d), concat(encodeVarInt(2), position, Uint8Array.of(1), encodeVarInt(0))));
}

function makeCreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2b), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeBlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x31), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12),
    Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol765CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2f), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeProtocol765BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x35), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol765EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x13), concat(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function encodeFrame(payload) { return concat(encodeVarInt(payload.length), payload); }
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
function readPacketId(frame) { return readVarIntMaybe(frame, 0).value; }
function readVarIntMaybe(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    if (offset + index >= bytes.length) return null;
    const byte = bytes[offset + index];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: offset + index + 1 };
  }
  throw new Error("Minecraft VarInt is too long");
}
function concat(...parts) {
  const output = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
  let offset = 0;
  for (const part of parts) { output.set(part, offset); offset += part.length; }
  return output;
}
