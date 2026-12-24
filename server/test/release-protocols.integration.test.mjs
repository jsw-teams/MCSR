import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createConnection } from "node:net";
import { createSocket } from "node:dgram";
import { once } from "node:events";
import { createTcpServer } from "../src/local/tcp-server.mjs";
import { createUdpServer } from "../src/local/udp-server.mjs";
import { protocolRegistry } from "../src/core/protocol-registry.mjs";
import { deriveJava1201OfflineUuid } from "../src/core/java-1_20_1-world.mjs";

const javaReleaseData = JSON.parse(readFileSync(new URL("../src/core/data/java-release-protocols.json", import.meta.url)));
const bedrockProtocolData = JSON.parse(readFileSync(new URL("../src/core/data/bedrock-protocol-milestones.json", import.meta.url)));

test("native TCP status exchange accepts handshakes from every Java release in the catalog", async () => {
  assert.equal(javaReleaseData.releaseCount, javaReleaseData.protocols.length);
  assert.equal(javaReleaseData.protocols.length, 105);
  assert.match(javaReleaseData.protocolSourceCommit, /^[a-f0-9]{40}$/);
  for (const override of javaReleaseData.protocolOverrides) {
    assert.equal(javaReleaseData.protocols.find((release) => release.version === override.version)?.protocol, override.protocol);
  }

  const server = createTcpServer({
    host: "127.0.0.1",
    port: 0,
    options: { protocol: 763, versionName: "1.20.1", description: "MCSR version matrix" }
  });
  await once(server, "listening");
  try {
    for (const release of javaReleaseData.protocols) {
      const client = createConnection({ host: "127.0.0.1", port: server.address().port });
      const reader = createFrameReader(client);
      try {
        await once(client, "connect");
        const statusPromise = reader.next();
        const pingPromise = reader.next();
        const nonce = Uint8Array.of(0x4d, 0x43, 0x53, 0x52, release.protocol & 0xff, 1, 2, 3);
        const exchange = concatAll(
          makeHandshake(release.protocol, 1),
          encodeFrame(Uint8Array.of(0)),
          encodeFrame(concat(Uint8Array.of(1), nonce))
        );
        const cuts = release.protocol % 2 === 0
          ? [1, 2, 5, exchange.length - 1]
          : [2, 3, 8, exchange.length - 2];
        await writeInFragments(client, exchange, cuts);

        const statusFrame = await statusPromise;
        const statusPacket = decodeVarInt(statusFrame, 0);
        assert.equal(statusPacket.value, 0, `${release.version} status packet id`);
        const jsonLength = decodeVarInt(statusFrame, statusPacket.next);
        const status = JSON.parse(new TextDecoder().decode(statusFrame.subarray(jsonLength.next)));
        const adapter = protocolRegistry.resolve("java", release.protocol);
        const expectedProtocol = adapter ? release.protocol : 763;
        assert.equal(status.version.protocol, expectedProtocol, `${release.version} sees a compatible status version`);
        const expectedVersionName = adapter ? adapter.gameVersion : "1.20.1";
        assert.equal(status.version.name, expectedVersionName, `${release.version} sees a compatible status name`);

        const pingFrame = await pingPromise;
        assert.deepEqual(Buffer.from(pingFrame), Buffer.from(concat(Uint8Array.of(1), nonce)), `${release.version} ping echo`);
      } finally {
        client.destroy();
      }
    }
  } finally {
    server.close();
    await once(server, "close");
  }
});

test("native TCP login plays the complete registered Java protocol across its release aliases", async () => {
  const aliases = javaReleaseData.protocols.filter((release) => release.protocol === 763).map((release) => release.version);
  assert.deepEqual(aliases, ["1.20.1", "1.20"]);
  assert.deepEqual(protocolRegistry.resolve("java", 763).releaseVersions, aliases.slice().reverse());

  for (const release of javaReleaseData.protocols.filter((item) => item.protocol === 763)) {
    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    try {
      await once(client, "connect");
      client.write(concatAll(
        makeHandshake(release.protocol, 2),
        encodeFrame(concat(Uint8Array.of(0), encodeString("McsrAliasTest")))
      ));
      const first = await reader.next();
      assert.equal(decodeVarInt(first, 0).value, 2, `${release.version} receives Login Success`);
      const packetIds = [decodeVarInt(first, 0).value];
      for (let index = 0; index < 21; index++) packetIds.push(decodeVarInt(await reader.next(), 0).value);
      assert.ok(packetIds.includes(0x28), `${release.version} receives Join Game`);
      assert.ok(packetIds.includes(0x3c), `${release.version} receives initial position`);
      assert.equal(packetIds.filter((id) => id === 0x24).length, 9, `${release.version} receives nine chunks`);
    } finally {
      client.destroy();
      server.close();
      await once(server, "close");
    }
  }
});

test("native TCP fails closed for every catalogued Java protocol without a play adapter", async () => {
  const protocols = [...new Set(javaReleaseData.protocols.map((release) => release.protocol))];
  assert.equal(protocols.length, 66);
  assert.ok(protocolRegistry.resolve("java", 763));

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  try {
    for (const protocol of protocols.filter((value) => !protocolRegistry.resolve("java", value))) {
      const client = createConnection({ host: "127.0.0.1", port: server.address().port });
      try {
        await once(client, "connect");
        const ended = once(client, "end");
        client.write(concatAll(makeHandshake(protocol, 2), encodeFrame(Uint8Array.of(0))));
        await ended;
      } finally {
        client.destroy();
      }
    }
  } finally {
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes the Java 1.20.2 configuration exchange before entering play", async () => {
  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(764, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString("ModernTcpTest"), deriveJava1201OfflineUuid("ModernTcpTest")
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 764 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
      decodeVarInt(await reader.next(), 0).value], [5, 7, 2], "server sends Registry Data, feature flags, then finish");
    client.write(encodeFrame(Uint8Array.of(2)));
    const packetIds = [];
    for (let index = 0; index < 22; index++) packetIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.ok(packetIds.includes(0x29));
    assert.equal(packetIds.filter((id) => id === 0x25).length, 9);
    assert.ok(packetIds.includes(0x0d), "initial chunks start with a protocol 764 batch");
    assert.ok(packetIds.includes(0x0c), "initial chunks finish with a protocol 764 batch");
    assert.ok(packetIds.includes(0x3e));
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.20.3 and 1.20.4 protocol 765 configuration and play entry", async () => {
  const aliases = javaReleaseData.protocols.filter((release) => release.protocol === 765)
    .map((release) => release.version).sort((left, right) => left.localeCompare(right));
  assert.deepEqual(aliases, ["1.20.3", "1.20.4"]);
  assert.deepEqual(protocolRegistry.resolve("java", 765).releaseVersions, aliases);

  for (const release of javaReleaseData.protocols.filter((item) => item.protocol === 765)) {
    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    try {
      await once(client, "connect");
      client.write(concatAll(makeHandshake(765, 2), encodeFrame(concatAll(
        Uint8Array.of(0), encodeString(`Java${release.version.replaceAll(".", "")}`),
        deriveJava1201OfflineUuid(`Java${release.version.replaceAll(".", "")}`)
      ))));
      assert.equal(decodeVarInt(await reader.next(), 0).value, 2, `${release.version} receives Login Success`);
      client.write(encodeFrame(Uint8Array.of(3)));
      assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
        decodeVarInt(await reader.next(), 0).value], [5, 8, 2], `${release.version} receives 765 configuration packets`);
      client.write(encodeFrame(Uint8Array.of(2)));
      const packetIds = [];
      for (let index = 0; index < 22; index++) packetIds.push(decodeVarInt(await reader.next(), 0).value);
      assert.ok(packetIds.includes(0x29), `${release.version} receives Join Game`);
      assert.equal(packetIds.filter((id) => id === 0x25).length, 9, `${release.version} receives nine chunks`);
      assert.ok(packetIds.includes(0x0d), `${release.version} opens a chunk batch`);
      assert.ok(packetIds.includes(0x0c), `${release.version} finishes a chunk batch`);
      assert.ok(packetIds.includes(0x3e), `${release.version} receives initial position`);
    } finally {
      client.destroy();
      server.close();
      await once(server, "close");
    }
  }
});

test("native UDP RakNet query response formats every catalogued Bedrock protocol milestone", async () => {
  assert.equal(bedrockProtocolData.protocolMilestoneCount, bedrockProtocolData.protocolMilestones.length);
  assert.equal(bedrockProtocolData.protocolMilestones.length, 60);
  assert.match(bedrockProtocolData.protocolSourceCommit, /^[a-f0-9]{40}$/);
  for (const override of bedrockProtocolData.protocolOverrides) {
    assert.equal(bedrockProtocolData.protocolMilestones.find((release) => release.version === override.version)?.protocol, override.protocol);
  }
  assert.equal(bedrockProtocolData.transportChanges[0].version, "1.26.50");
  assert.equal(bedrockProtocolData.transportChanges[0].serverDefault, "nethernet");
  assert.equal(bedrockProtocolData.transportChanges[1].version, "1.26.60");
  assert.deepEqual(bedrockProtocolData.transportChanges[1].ingress, ["tcp", "udp"]);
  assert.deepEqual(bedrockProtocolData.protocolMilestones[0], { version: "1.26.71", protocol: 2259 });

  const options = { motd: "MCSR UDP matrix", protocol: 0, versionName: "unknown", maxPlayers: 20, onlinePlayers: 0 };
  const server = createUdpServer({ host: "127.0.0.1", port: 0, options });
  const client = createSocket("udp4");
  try {
    await once(server, "listening");
    const address = server.address();
    for (const release of bedrockProtocolData.protocolMilestones) {
      options.protocol = release.protocol;
      options.versionName = release.version;
      const responsePromise = once(client, "message");
      client.send(makeRakNetPing(), address.port, "127.0.0.1");
      const [response] = await responsePromise;
      assert.equal(response[0], 0x1c, `${release.version} receives an unconnected pong`);
      const status = new TextDecoder().decode(response.subarray(35));
      assert.match(status, new RegExp(`^MCPE;MCSR UDP matrix;${release.protocol};${escapeRegex(release.version)};`));
    }
  } finally {
    client.close();
    server.close();
    await once(server, "close");
  }
});

test("native UDP drops malformed and oversized RakNet query traffic", async () => {
  const server = createUdpServer({
    host: "127.0.0.1",
    port: 0,
    options: { motd: "x".repeat(1100), protocol: 2259, versionName: "1.26.71" }
  });
  const client = createSocket("udp4");
  try {
    await once(server, "listening");
    const { port } = server.address();
    let responses = 0;
    client.on("message", () => { responses++; });
    client.send(makeRakNetPing().subarray(0, 32), port, "127.0.0.1");
    const badMagic = makeRakNetPing();
    badMagic[9] ^= 0xff;
    client.send(badMagic, port, "127.0.0.1");
    client.send(makeRakNetPing(), port, "127.0.0.1");
    await new Promise((resolve) => setTimeout(resolve, 80));
    assert.equal(responses, 0, "malformed datagrams and a response above the status bound are dropped");
  } finally {
    client.close();
    server.close();
    await once(server, "close");
  }
});

function makeHandshake(protocol, intent) {
  const host = new TextEncoder().encode("127.0.0.1");
  return encodeFrame(concatAll(
    Uint8Array.of(0), encodeVarInt(protocol), encodeVarInt(host.length), host,
    Uint8Array.of(0x63, 0xdd), encodeVarInt(intent)
  ));
}

async function writeInFragments(socket, bytes, cuts) {
  const offsets = [0, ...cuts.filter((cut) => cut > 0 && cut < bytes.length), bytes.length]
    .sort((left, right) => left - right)
    .filter((offset, index, all) => index === 0 || offset !== all[index - 1]);
  for (let index = 1; index < offsets.length; index++) {
    socket.write(bytes.subarray(offsets[index - 1], offsets[index]));
    await new Promise((resolve) => setImmediate(resolve));
  }
}

function makeRakNetPing() {
  const magic = Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  );
  const packet = new Uint8Array(33);
  packet[0] = 0x01;
  packet.set(Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8), 1);
  packet.set(magic, 9);
  return packet;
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
      if (bytes.length < end) break;
      const frame = bytes.subarray(size.next, end);
      bytes = bytes.subarray(end);
      const waiter = waiters.shift();
      if (waiter) waiter.resolve(frame);
      else frames.push(frame);
    }
  });
  socket.on("error", (error) => {
    while (waiters.length) waiters.shift().reject(error);
  });
  return {
    next() {
      if (frames.length) return Promise.resolve(frames.shift());
      return new Promise((resolve, reject) => waiters.push({ resolve, reject }));
    }
  };
}

function encodeFrame(payload) {
  return concat(encodeVarInt(payload.length), payload);
}

function encodeVarInt(value) {
  let remaining = value >>> 0;
  const bytes = [];
  while ((remaining & 0xffffff80) !== 0) {
    bytes.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
}

function decodeVarInt(bytes, offset) {
  const result = decodeVarIntMaybe(bytes, offset);
  if (!result) throw new Error("truncated VarInt");
  return result;
}

function decodeVarIntMaybe(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    const position = offset + index;
    if (position >= bytes.length) return null;
    const byte = bytes[position];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: position + 1 };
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

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
