import test from "node:test";
import assert from "node:assert/strict";
import { createConnection } from "node:net";
import { once } from "node:events";
import { createTcpServer } from "../src/local/tcp-server.mjs";
import {
  createJava1201ChunkPacket,
  deriveJava1201OfflineUuid,
  encodeJava1201Position
} from "../src/core/java-1_20_1-world.mjs";

test("local native TCP adapter answers a Java 1.20.1 status exchange", async () => {
  const server = createTcpServer({
    host: "127.0.0.1",
    port: 0,
    options: { protocol: 763, versionName: "1.20.1", description: "MCSR TCP test" }
  });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  try {
    await once(client, "connect");
    const responsePromise = readFrame(client);
    client.write(makeHandshake());
    client.write(Uint8Array.of(1, 0));
    const response = await responsePromise;
    const body = response.subarray(1);
    const stringLength = decodeVarInt(body, 0);
    const status = JSON.parse(new TextDecoder().decode(body.subarray(stringLength.next)));
    assert.equal(status.version.protocol, 763);
    assert.equal(status.version.name, "1.20.1");
    assert.equal(status.description.text, "MCSR TCP test");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("local native TCP adapter completes Java 1.20.1 login and streams a flat-world chunk window", async () => {
  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concat(makeHandshake(2), makeLoginStart("McsrTcpTest")));
    const frames = [];
    for (let index = 0; index < 22; index++) frames.push(await reader.next());
    const packetIds = frames.map(readPacketId);
    assert.equal(packetIds[0], 2, "Login Success comes first");
    assert.ok(packetIds.includes(0x28), "Join Game packet is present");
    assert.ok(packetIds.includes(0x3c), "initial position packet is present");
    assert.equal(packetIds.filter((id) => id === 0x24).length, 9);

    const move = new Uint8Array(25);
    const view = new DataView(move.buffer);
    view.setFloat64(0, 17.5, false);
    view.setFloat64(8, 65, false);
    view.setFloat64(16, 0.5, false);
    move[24] = 1;
    client.write(encodeFrame(concat(encodeVarInt(0x14), move)));
    const streamed = [];
    for (let index = 0; index < 7; index++) streamed.push(await reader.next());
    assert.equal(streamed.map(readPacketId).filter((id) => id === 0x24).length, 3);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("local native TCP adapter sends keep-alives and consumes matching client replies", async () => {
  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = await connectLoggedIn(server.address().port, "KeepAlivePlayer");
  try {
    const first = await client.reader.next();
    assert.equal(readPacketId(first), 0x23, "server sends the clientbound keep-alive packet");
    const firstId = readKeepAliveId(first);
    client.client.write(encodeFrame(concat(encodeVarInt(0x12), encodeInt64(firstId))));

    const second = await client.reader.next();
    assert.equal(readPacketId(second), 0x23, "the next periodic keep-alive reaches the client");
    assert.notEqual(readKeepAliveId(second), firstId, "the reply is not echoed as a new keep-alive");
  } finally {
    client.client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("multiple TCP players share joins, movement, block changes, and the same chunk state", async () => {
  const server = createTcpServer({ host: "127.0.0.1", port: 0, options: { maxPlayers: 8 } });
  await once(server, "listening");
  const first = await connectLoggedIn(server.address().port, "RoomAlpha");
  const second = await connectLoggedIn(server.address().port, "RoomBravo");
  try {
    assert.equal(readPacketId(await first.reader.next()), 0x3a, "existing player is added to the player list");
    assert.equal(readPacketId(await first.reader.next()), 0x03, "existing player entity is spawned");
    assert.equal(readPacketId(await second.reader.next()), 0x3a, "joining player receives existing player info");
    assert.equal(readPacketId(await second.reader.next()), 0x03, "joining player receives existing player entity");

    first.client.write(makePositionPacket(17.5, 65, 0.5));
    const movement = await second.reader.next();
    assert.equal(readPacketId(movement), 0x68, "movement is broadcast as entity teleport");
    assert.equal(readVarInt(movement, 1).value, 1, "broadcast targets the first player's entity id");
    const newlyVisible = [];
    for (let index = 0; index < 7; index++) newlyVisible.push(readPacketId(await first.reader.next()));
    assert.deepEqual(newlyVisible, [0x4e, 0x1e, 0x1e, 0x1e, 0x24, 0x24, 0x24],
      "chunk-boundary movement unloads three old chunks and streams three new chunks");

    first.client.write(makePositionPacket(0.5, 65, 0.5));
    assert.equal(readPacketId(await second.reader.next()), 0x68, "return movement is broadcast to the room");
    const returnedChunks = [];
    for (let index = 0; index < 7; index++) returnedChunks.push(readPacketId(await first.reader.next()));
    assert.deepEqual(returnedChunks, [0x4e, 0x1e, 0x1e, 0x1e, 0x24, 0x24, 0x24],
      "return movement unloads three distant chunks and loads the three chunks on the opposite side");
    first.client.write(makeBlockDigPacket(0, 64, 0));
    assert.equal(readPacketId(await first.reader.next()), 0x06, "the block-breaking client receives its sequence acknowledgement");
    assert.equal(readPacketId(await first.reader.next()), 0x0a, "the block-breaking client receives its updated block state");
    assert.equal(readPacketId(await second.reader.next()), 0x0a, "block changes are broadcast to other players");
    assert.equal(server.worldBlocks["0,64,0"], 0, "the shared world map records the edit");

    first.client.write(makeCreativeSlotPacket(36, 1));
    first.client.write(makeBlockPlacePacket(0, 64, 0, 1, 7));
    assert.equal(readPacketId(await first.reader.next()), 0x06, "the block-placing client receives its sequence acknowledgement");
    assert.equal(readPacketId(await first.reader.next()), 0x0a, "the actor receives its placed block state");
    assert.equal(readPacketId(await second.reader.next()), 0x0a, "block placement is broadcast to other players");
    assert.ok(server.worldBlocks["0,65,0"] > 0, "the shared world map records the placed block");

    const third = await connectLoggedIn(server.address().port, "RoomCharlie");
    try {
      const sharedChunk = third.initialFrames.filter((frame) => readPacketId(frame) === 0x24)[4];
      const expectedChunk = createJava1201ChunkPacket(0, 0, server.worldBlocks);
      assert.deepEqual(Buffer.from(sharedChunk), Buffer.from(expectedChunk.subarray(decodeVarInt(expectedChunk, 0).next)),
        "later joiners receive the currently shared block state in chunk data");

      assert.equal(readPacketId(await second.reader.next()), 0x3a, "existing players receive the new joiner in the player list");
      assert.equal(readPacketId(await second.reader.next()), 0x03, "existing players receive the new joiner's entity");
      first.client.destroy();
      assert.equal(readPacketId(await second.reader.next()), 0x39, "disconnect removes the player from the tab list");
      assert.equal(readPacketId(await second.reader.next()), 0x3e, "disconnect destroys the player entity");
    } finally {
      third.client.destroy();
    }
  } finally {
    first.client.destroy();
    second.client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("protocol 765 native TCP clients place blocks and attack entities in a mixed-version room", async () => {
  const server = createTcpServer({ host: "127.0.0.1", port: 0, options: { maxPlayers: 8 } });
  await once(server, "listening");
  const modern = await connectProtocol765(server.address().port, "Java1204Player");
  const legacy = await connectLoggedIn(server.address().port, "Java1201Peer");
  try {
    const modernInitialIds = modern.initialFrames.map(readPacketId);
    assert.ok(modernInitialIds.includes(0x52), "protocol 765 receives the shifted view-position packet");
    assert.ok(modernInitialIds.includes(0x54), "protocol 765 receives the shifted spawn-position packet");
    assert.equal(readPacketId(await modern.reader.next()), 0x3c, "protocol 765 player info update reaches the modern client");
    assert.equal(readPacketId(await modern.reader.next()), 0x01, "protocol 765 player spawn reaches the modern client");
    assert.equal(readPacketId(await legacy.reader.next()), 0x3a, "protocol 763 player info reaches the older client");
    assert.equal(readPacketId(await legacy.reader.next()), 0x03, "protocol 763 player spawn reaches the older client");

    modern.client.write(makeProtocol765CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol765BlockPlacePacket(0, 64, 0, 1, 9));
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next())], [0x05, 0x09],
      "modern block placement receives its sequence acknowledgement and authoritative block update");
    assert.equal(readPacketId(await legacy.reader.next()), 0x0a, "the block update is translated for the protocol 763 peer");
    assert.ok(server.worldBlocks["0,65,0"] > 0, "the shared world contains the placed block");

    legacy.client.write(makePositionPacket(17.5, 65, 0.5));
    assert.equal(readPacketId(await modern.reader.next()), 0x6d,
      "protocol 765 receives the shifted entity teleport packet for another player");
    for (let index = 0; index < 7; index++) await legacy.reader.next();

    modern.client.write(makeProtocol765EntityAttackPacket(server.worldEntities[0].entityId));
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next())], [0x56, 0x1d],
      "modern client receives authoritative sheep metadata and hurt status");
    assert.deepEqual([readPacketId(await legacy.reader.next()), readPacketId(await legacy.reader.next())], [0x52, 0x1c],
      "older client receives translated sheep metadata and hurt status");
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
    server.close();
    await once(server, "close");
  }
});

async function connectLoggedIn(serverPort, username) {
  const client = createConnection({ host: "127.0.0.1", port: serverPort });
  const reader = createFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2), makeLoginStart(username)));
  const initialFrames = [];
  for (let index = 0; index < 22; index++) initialFrames.push(await reader.next());
  return { client, reader, initialFrames };
}

async function connectProtocol765(serverPort, username) {
  const client = createConnection({ host: "127.0.0.1", port: serverPort });
  const reader = createFrameReader(client);
  await once(client, "connect");
  client.write(concatAll(
    makeHandshake(2, 765), makeLoginStart(username, deriveJava1201OfflineUuid(username))
  ));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 765 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.deepEqual([readPacketId(await reader.next()), readPacketId(await reader.next()), readPacketId(await reader.next())], [5, 8, 2]);
  client.write(encodeFrame(Uint8Array.of(2)));
  const initialFrames = [];
  for (let index = 0; index < 22; index++) initialFrames.push(await reader.next());
  return { client, reader, initialFrames };
}

function makePositionPacket(x, y, z) {
  const body = new Uint8Array(25);
  const view = new DataView(body.buffer);
  view.setFloat64(0, x, false);
  view.setFloat64(8, y, false);
  view.setFloat64(16, z, false);
  body[24] = 1;
  return encodeFrame(concat(encodeVarInt(0x14), body));
}

function readKeepAliveId(frame) {
  const packetId = decodeVarIntMaybe(frame, 0);
  assert.ok(packetId);
  assert.equal(frame.byteLength - packetId.next, 8);
  return new DataView(frame.buffer, frame.byteOffset + packetId.next, 8).getBigInt64(0, false);
}

function encodeInt64(value) {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setBigInt64(0, value, false);
  return bytes;
}

function makeBlockDigPacket(x, y, z) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x1d), concatAll(encodeVarInt(2), position, Uint8Array.of(1), encodeVarInt(0))));
}

function makeCreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2b), concatAll(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeBlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x31), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12),
    Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol765CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2f), concatAll(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeProtocol765BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x35), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol765EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x13), concatAll(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function createFrameReader(socket) {
  let bytes = Buffer.alloc(0);
  const frames = [];
  const waiters = [];
  socket.on("data", (chunk) => {
    bytes = Buffer.concat([bytes, chunk]);
    while (true) {
      const size = decodeVarIntMaybe(bytes, 0);
      if (!size) break;
      const end = size.next + size.value;
      if (bytes.byteLength < end) break;
      const frame = bytes.subarray(size.next, end);
      bytes = bytes.subarray(end);
      const waiter = waiters.shift();
      if (waiter) waiter.resolve(frame);
      else frames.push(frame);
    }
  });
  socket.on("error", (error) => { while (waiters.length) waiters.shift().reject(error); });
  return {
    next() {
      if (frames.length) return Promise.resolve(frames.shift());
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          const index = waiters.findIndex((waiter) => waiter.resolve === wrappedResolve);
          if (index >= 0) waiters.splice(index, 1);
          reject(new Error("TCP packet timed out"));
        }, 10000);
        const wrappedResolve = (value) => { clearTimeout(timer); resolve(value); };
        waiters.push({ resolve: wrappedResolve, reject: (error) => { clearTimeout(timer); reject(error); } });
      });
    }
  };
}

function readFrame(socket) {
  return new Promise((resolve, reject) => {
    let bytes = Buffer.alloc(0);
    const onData = (chunk) => {
      bytes = Buffer.concat([bytes, chunk]);
      const size = decodeVarIntMaybe(bytes, 0);
      if (!size) return;
      const end = size.next + size.value;
      if (bytes.length >= end) {
        cleanup();
        resolve(bytes.subarray(size.next, end));
      }
    };
    const onError = (error) => { cleanup(); reject(error); };
    const timer = setTimeout(() => { cleanup(); reject(new Error("TCP status response timed out")); }, 5000);
    const cleanup = () => {
      clearTimeout(timer);
      socket.off("data", onData);
      socket.off("error", onError);
    };
    socket.on("data", onData);
    socket.on("error", onError);
  });
}

function makeHandshake(intent = 1, protocol = 763) {
  const host = new TextEncoder().encode("mcsr.local");
  return encodeFrame(concatAll(encodeVarInt(0), encodeVarInt(protocol), encodeVarInt(host.length), host,
    Uint8Array.of(0x63, 0xdd), encodeVarInt(intent)));
}

function makeLoginStart(username, uuid = null) {
  return encodeFrame(concatAll(encodeVarInt(0), encodeString(username), ...(uuid ? [uuid] : [])));
}

function encodeFrame(payload) {
  return concat(encodeVarInt(payload.byteLength), payload);
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.byteLength), bytes);
}

function encodeVarInt(value) {
  const bytes = [];
  let remaining = value | 0;
  do {
    let byte = remaining & 0x7f;
    remaining >>>= 7;
    if (remaining !== 0) byte |= 0x80;
    bytes.push(byte);
  } while (remaining !== 0);
  return Uint8Array.from(bytes);
}

function readPacketId(frame) { return decodeVarInt(frame, 0).value; }
function readVarInt(bytes, start) { return decodeVarInt(bytes, start); }

function decodeVarInt(bytes, start) {
  const result = decodeVarIntMaybe(bytes, start);
  if (!result) throw new Error("incomplete VarInt");
  return result;
}

function decodeVarIntMaybe(bytes, start) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    if (start + index >= bytes.length) return null;
    const byte = bytes[start + index];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: start + index + 1 };
  }
  throw new Error("VarInt too long");
}

function concat(left, right) {
  const output = new Uint8Array(left.length + right.length);
  output.set(left, 0);
  output.set(right, left.length);
  return output;
}

function concatAll(...chunks) {
  return chunks.reduce((combined, chunk) => concat(combined, chunk), new Uint8Array(0));
}
