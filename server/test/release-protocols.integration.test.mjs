import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createConnection } from "node:net";
import { createSocket } from "node:dgram";
import { once } from "node:events";
import { createTcpServer } from "../src/local/tcp-server.mjs";
import { createUdpServer } from "../src/local/udp-server.mjs";
import { protocolRegistry } from "../src/core/protocol-registry.mjs";
import {
  createJava1201BlockChangePacket,
  createJava1201ChunkPacket,
  deriveJava1201OfflineUuid,
  encodeJava1201Position,
  java1201BiomeIdForProtocol,
  java1201BlockStateForItem,
  java1201IsItem,
  translateJava1201PacketTo760,
  translateJava1201PacketTo761,
  translateJava1201PacketTo762,
  translateJava1201PacketTo764,
  translateJava1201PacketTo765,
  translateJava1201PacketTo766,
  translateJava1201PacketTo767,
  translateJava1201PacketTo768,
  translateJava1201PacketTo769,
  translateJava1201PacketTo770,
  translateJava1201PacketTo771,
  translateJava1201PacketTo772,
  translateJava1201PacketTo773,
  translateJava1201PacketTo774,
  translateJava1201PacketTo775,
  translateJava1201PacketTo776,
  translateJava1201PacketTo777,
  translateJava1201PacketTo778,
  translateJava1201PacketTo779,
  translateJava765PacketTo776,
  translateJava765PacketTo777,
  translateJava765PacketTo778,
  translateJava765PacketTo779,
  createJava1201LoginPackets,
  createJava1201PlayerInfoAddPacket,
  createJava1201PlayerRemovePacket,
  translateJava764PacketTo765,
  createJava1205ConfigurationPackets
} from "../src/core/java-1_20_1-world.mjs";

const javaReleaseData = JSON.parse(readFileSync(new URL("../src/core/data/java-release-protocols.json", import.meta.url)));
const bedrockProtocolData = JSON.parse(readFileSync(new URL("../src/core/data/bedrock-protocol-milestones.json", import.meta.url)));
const canonicalBlockStates = JSON.parse(readFileSync(new URL("../src/core/data/canonical-block-states.json", import.meta.url)));
const contentIds760 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.2-content-ids.json", import.meta.url)));
const blockStateIds760 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.2-block-state-ids.json", import.meta.url)));
const protocolIds760 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.2-protocol-ids.json", import.meta.url)));
const contentIds761 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.3-content-ids.json", import.meta.url)));
const blockStateIds761 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.3-block-state-ids.json", import.meta.url)));
const protocolIds761 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.3-protocol-ids.json", import.meta.url)));
const contentIds762 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.4-content-ids.json", import.meta.url)));
const blockStateIds762 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.4-block-state-ids.json", import.meta.url)));
const protocolIds762 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.4-protocol-ids.json", import.meta.url)));
const networkRegistryData768 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.3-network-registries.json", import.meta.url)));
const protocolIds768 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.3-protocol-ids.json", import.meta.url)));
const networkRegistryData769 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.4-network-registries.json", import.meta.url)));
const protocolIds769 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.4-protocol-ids.json", import.meta.url)));
const networkRegistryData770 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.5-network-registries.json", import.meta.url)));
const protocolIds770 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.5-protocol-ids.json", import.meta.url)));
const networkRegistryData771 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.6-network-registries.json", import.meta.url)));
const protocolIds771 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.6-protocol-ids.json", import.meta.url)));
const networkRegistryData772 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.8-network-registries.json", import.meta.url)));
const protocolIds772 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.8-protocol-ids.json", import.meta.url)));
const networkRegistryData773 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.10-network-registries.json", import.meta.url)));
const protocolIds773 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.10-protocol-ids.json", import.meta.url)));
const networkRegistryData774 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.11-network-registries.json", import.meta.url)));
const protocolIds774 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.11-protocol-ids.json", import.meta.url)));
const networkRegistryData775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-network-registries.json", import.meta.url)));
const protocolIds775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-protocol-ids.json", import.meta.url)));
const contentIds775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-content-ids.json", import.meta.url)));
const blockStateIds775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-block-state-ids.json", import.meta.url)));
const latestProtocolIds = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-protocol-ids.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-protocol-ids.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-protocol-ids.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-protocol-ids.json", import.meta.url)))]
]);
const latestContent = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-content-ids.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-content-ids.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-content-ids.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-content-ids.json", import.meta.url)))]
]);
const latestStates = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-block-state-ids.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-block-state-ids.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-block-state-ids.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-block-state-ids.json", import.meta.url)))]
]);
const latestRegistries = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-network-registries.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-network-registries.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-network-registries.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-network-registries.json", import.meta.url)))]
]);
const latestTranslators = new Map([
  [776, translateJava1201PacketTo776], [777, translateJava1201PacketTo777],
  [778, translateJava1201PacketTo778], [779, translateJava1201PacketTo779]
]);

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

test("native TCP completes Java 1.19.2 protocol 760 login, legacy chunks, player-list translation, block placement, and entity interaction", async () => {
  assert.deepEqual(javaReleaseData.protocols.filter((item) => item.protocol === 760).map((item) => item.version).sort(), ["1.19.1", "1.19.2"]);
  assert.deepEqual(protocolRegistry.resolve("java", 760).releaseVersions, ["1.19.1", "1.19.2"]);
  assert.equal(Object.keys(protocolIds760.clientboundFrom763).length, 104);
  assert.equal(Object.keys(protocolIds760.serverboundTo763).length, 50);
  assert.deepEqual(protocolIds760.ignoredServerboundIds, [6], "chat preview is an explicit protocol 760 no-op");
  const nativeClientbound = (sourceId) => Number(protocolIds760.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds760.serverboundTo763)
      .find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 760 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(760, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString("Java1192Client")
    ))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2, "protocol 760 enters Play directly after Login Success");
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 760 receives native Join Game");
    const join = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28));
    assert.equal(join.at(-1), 0, "protocol 760 Join Game omits the portal-cooldown field");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9,
      "protocol 760 receives all nine native chunk packets");
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 760 chunk data contains trustEdges after block entities");
    assert.equal(initialFrames.at(-1).at(-1), 0, "protocol 760 position packet includes dismountVehicle=false");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString("Java1201For1192")
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same live multiplayer room");
    const p760PlayerInfo = await reader.next();
    assert.equal(decodeVarInt(p760PlayerInfo, 0).value, nativeClientbound(0x3a));
    assert.equal(decodeVarInt(p760PlayerInfo, decodeVarInt(p760PlayerInfo, 0).next).value, 0,
      "protocol 760 player info uses its add_player action enum");
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [nativeClientbound(0x03), 0x3a], "player-list and player-spawn announcements cross the protocol boundary");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03,
      "protocol 763 receives the protocol 760 player's entity spawn");

    const moved = new Uint8Array(25);
    const movedView = new DataView(moved.buffer);
    movedView.setFloat64(0, 2.5, false);
    movedView.setFloat64(8, 65, false);
    movedView.setFloat64(16, 0.5, false);
    moved[24] = 1;
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x14)), moved)));
    const movement = await modernReader.next();
    assert.equal(decodeVarInt(movement, 0).value, 0x68, "protocol 763 receives translated protocol 760 movement");
    const movementBodyOffset = decodeVarInt(movement, 0).next;
    const movementEntityId = decodeVarInt(movement, movementBodyOffset);
    assert.equal(new DataView(movement.buffer, movement.byteOffset + movementEntityId.next,
      movement.byteLength - movementEntityId.next).getFloat64(0, false), 2.5,
    "the translated entity teleport carries the protocol 760 player position");

    const itemId = contentIds760.items.acacia_button;
    const nativeStateId = contentIds760.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds760.toCanonical[nativeStateId];
    client.write(concatAll(
      encodeFrame(concatAll(encodeVarInt(6), Uint8Array.of(0, 0, 0, 1), encodeString("preview"))),
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, itemId),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1, 31)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x06),
      "protocol 760 ignores chat preview and processes the following block action");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, nativeClientbound(0x0a));
    assert.equal(readBlockChangeState(change, nativeClientbound(0x0a)), nativeStateId,
      "protocol 760 receives its official block-state ID");
    const modernChange = await modernReader.next();
    assert.equal(readBlockChangeState(modernChange), 8716, "protocol 763 receives the shared canonical state natively");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId);

    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)], "protocol 760 receives sheep metadata and hurt event");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x52, 0x1c], "protocol 763 receives the same shared entity interaction");
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("protocol 760 packet translation covers player-list and legacy Join Game, chunk, light, respawn, sign, and position layouts", () => {
  const lightBody = concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(0x41, 0x42));
  const light = translateJava1201PacketTo760(encodeFrame(concat(encodeVarInt(0x27), lightBody)));
  assert.equal(readFramedPacketId(light), protocolIds760.clientboundFrom763[0x27]);
  assert.deepEqual(packetBody(light), concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(1, 0x41, 0x42)));
  const position = translateJava1201PacketTo760(encodeFrame(concat(encodeVarInt(0x3c), Uint8Array.of(1, 2, 3))));
  assert.deepEqual(packetBody(position), Uint8Array.of(1, 2, 3, 0));
  const respawn = translateJava1201PacketTo760(encodeFrame(concat(encodeVarInt(0x41), Uint8Array.of(0x11, 0x22, 0))));
  assert.deepEqual(packetBody(respawn), Uint8Array.of(0x11, 0x22));
  const coordinates = Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8);
  const multiBlock = translateJava1201PacketTo760(encodeFrame(concatAll(
    encodeVarInt(0x43), coordinates, Uint8Array.of(0x31, 0x32)
  )));
  assert.deepEqual(packetBody(multiBlock), concatAll(coordinates, Uint8Array.of(0), Uint8Array.of(0x31, 0x32)));
  const sign = translateJava1201PacketTo760(encodeFrame(concatAll(
    encodeVarInt(0x31), coordinates, Uint8Array.of(1)
  )));
  assert.deepEqual(packetBody(sign), coordinates);
  const add = translateJava1201PacketTo760(createJava1201PlayerInfoAddPacket({
    uuid: "00000000-0000-0000-0000-000000000001", username: "Protocol760", entityId: 4,
    x: 0, y: 65, z: 0, yaw: 0, pitch: 0
  }));
  assert.equal(readFramedPacketId(add), protocolIds760.clientboundFrom763[0x3a]);
  assert.equal(decodeVarInt(packetBody(add), 0).value, 0);
  const remove = translateJava1201PacketTo760(createJava1201PlayerRemovePacket("00000000-0000-0000-0000-000000000001"));
  assert.equal(readFramedPacketId(remove), protocolIds760.clientboundFrom763[0x3a]);
  assert.equal(decodeVarInt(packetBody(remove), 0).value, 4);
});

test("native TCP completes Java 1.19.3 protocol 761 login, chunks, block placement, and mixed-version entity interaction", async () => {
  const release = javaReleaseData.protocols.find((item) => item.version === "1.19.3");
  assert.equal(release?.protocol, 761);
  assert.equal(protocolRegistry.resolve("java", 761).gameVersion, "1.19.3");
  assert.equal(Object.keys(protocolIds761.clientboundFrom763).length, 107);
  assert.equal(Object.keys(protocolIds761.serverboundTo763).length, 51);
  const nativeClientbound = (sourceId) => Number(protocolIds761.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds761.serverboundTo763)
      .find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 761 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    const username = "Java1193Client";
    client.write(concatAll(makeHandshake(761, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username)
    ))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2, "protocol 761 enters Play directly after Login Success");
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 761 receives Join Game");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9,
      "protocol 761 receives all nine native chunk packets");
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 761 chunk data contains trustEdges after block entities");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    const modernName = "Java1201For1193";
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(modernName)
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same live multiplayer room");
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x3a), nativeClientbound(0x03)], "protocol 761 sees the newer peer's player and entity spawn");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x3a, 0x03], "protocol 763 sees the protocol 761 peer's player and entity spawn");

    const itemId = contentIds761.items.acacia_button;
    const nativeStateId = contentIds761.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds761.toCanonical[nativeStateId];
    client.write(concatAll(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, itemId),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1, 31)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x06),
      "protocol 761 receives its block sequence acknowledgement");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, nativeClientbound(0x0a), "protocol 761 receives native block update");
    assert.equal(readBlockChangeState(change, nativeClientbound(0x0a)), nativeStateId,
      "protocol 761 receives its official state ID");
    const modernChange = await modernReader.next();
    assert.equal(decodeVarInt(modernChange, 0).value, 0x0a, "protocol 763 receives the shared block update");
    assert.equal(readBlockChangeState(modernChange), 8716, "protocol 763 receives its native acacia-button state ID");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId, "both clients share the canonical world state");

    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)], "protocol 761 receives sheep metadata and hurt event");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x52, 0x1c], "protocol 763 receives the same entity interaction");
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.19.4 protocol 762 login, legacy chunks, and native block placement", async () => {
  const release = javaReleaseData.protocols.find((item) => item.version === "1.19.4");
  assert.equal(release?.protocol, 762);
  assert.equal(protocolRegistry.resolve("java", 762).gameVersion, "1.19.4");
  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    const username = "Java1194Client";
    client.write(concatAll(makeHandshake(762, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username)
    ))));
    const frames = [];
    while (frames.length < 40) {
      const frame = await reader.next();
      frames.push(frame);
      if (decodeVarInt(frame, 0).value === 0x3c) break;
    }
    const packetIds = frames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(packetIds[0], 2, "protocol 762 enters Play directly after Login Success");
    assert.equal(packetIds.filter((id) => id === 0x24).length, 9, "protocol 762 receives nine native chunk packets");
    const join = frames.find((frame) => decodeVarInt(frame, 0).value === 0x28);
    assert.ok(join, "protocol 762 receives Join Game");
    assert.equal(join.at(-1), 0, "protocol 762 Join Game ends at the optional death-location flag");
    const chunk = frames.find((frame) => decodeVarInt(frame, 0).value === 0x24);
    assert.equal(readProtocol762ChunkTrustEdges(chunk), true, "legacy chunk layout includes trustEdges before light masks");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    const modernName = "Java1201RoomPeer";
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(modernName)
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same live multiplayer room");
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [0x3a, 0x03], "protocol 762 receives the protocol 763 peer's player and entity entries");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x3a, 0x03], "protocol 763 receives the protocol 762 peer's player and entity entries");

    const itemId = contentIds762.items.acacia_button;
    const nativeStateId = contentIds762.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds762.toCanonical[nativeStateId];
    client.write(concatAll(
      makeProtocol762CreativeSlotPacket(36, itemId),
      makeProtocol762BlockPlacePacket(0, 64, 0, 1, 31)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x06, "protocol 762 receives its block sequence acknowledgement");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, 0x0a, "protocol 762 receives a native block update");
    assert.equal(readBlockChangeState(change), nativeStateId, "outbound block update uses the official protocol 762 state ID");
    const modernChange = await modernReader.next();
    assert.equal(decodeVarInt(modernChange, 0).value, 0x0a, "protocol 763 receives the mixed-version block update");
    assert.equal(readBlockChangeState(modernChange), 8716, "protocol 763 receives its native acacia-button state ID");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId, "placement mutates the shared canonical world");

    client.write(makeProtocol762EntityAttackPacket(server.worldEntities[0].entityId));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x52, "protocol 762 receives sheep metadata after an attack");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x1c, "protocol 762 receives the sheep hurt event");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x52, "protocol 763 receives the same sheep metadata");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x1c, "protocol 763 receives the same hurt event");
    assert.equal(server.worldEntities[0].health, 7, "the sheep transition is shared across both protocol clients");
  } finally {
    client.destroy();
    modernClient?.destroy();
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
      assert.ok(packetIds.includes(0x5b), `${release.version} receives update health, not entity equipment`);
      assert.ok(packetIds.includes(0x60), `${release.version} receives simulation distance, not a team packet`);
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

test("protocol 762 packet IDs match 763 while its changed Play payload fields are translated", () => {
  assert.equal(Object.keys(protocolIds762.clientboundFrom763).length, 111);
  assert.equal(Object.keys(protocolIds762.serverboundTo763).length, 51);
  assert.ok(Object.entries(protocolIds762.clientboundFrom763).every(([source, target]) => Number(source) === target));
  assert.ok(Object.entries(protocolIds762.serverboundTo763).every(([source, target]) => Number(source) === target));

  const lightBody = concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(0x41, 0x42));
  const light = translateJava1201PacketTo762(encodeFrame(concat(encodeVarInt(0x27), lightBody)));
  assert.deepEqual(packetBody(light), concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(1, 0x41, 0x42)),
    "protocol 762 Update Light carries its trustEdges byte");

  const respawnBody = Uint8Array.of(0x11, 0x22, 0);
  assert.deepEqual(packetBody(translateJava1201PacketTo762(encodeFrame(concat(encodeVarInt(0x41), respawnBody)))),
    respawnBody.subarray(0, 2), "protocol 762 Respawn omits portal cooldown");

  const coordinates = Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8);
  const records = Uint8Array.of(0x31, 0x32);
  const multiBlock = translateJava1201PacketTo762(encodeFrame(concatAll(
    encodeVarInt(0x43), coordinates, records
  )));
  assert.deepEqual(packetBody(multiBlock), concatAll(coordinates, Uint8Array.of(0), records),
    "protocol 762 Multi Block Change carries suppressLightUpdates");

  const sign = translateJava1201PacketTo762(encodeFrame(concatAll(
    encodeVarInt(0x31), coordinates, Uint8Array.of(1)
  )));
  assert.deepEqual(packetBody(sign), coordinates, "protocol 762 Open Sign omits the front-text flag");
});

test("protocol 761 packet IDs and legacy Play payloads translate from the shared 763 representation", () => {
  assert.equal(Object.keys(protocolIds761.clientboundFrom763).length, 107);
  assert.equal(Object.keys(protocolIds761.serverboundTo763).length, 51);
  assert.equal(protocolIds761.clientboundFrom763[0x24], 0x20, "protocol 761 has its native map-chunk ID");
  assert.equal(protocolIds761.clientboundFrom763[0x0a], 0x09, "protocol 761 has its native block-change ID");
  assert.equal(protocolIds761.serverboundTo763[0x0f], 0x10, "protocol 761 entity interactions map by packet name");

  const lightBody = concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(0x41, 0x42));
  const light = translateJava1201PacketTo761(encodeFrame(concat(encodeVarInt(0x27), lightBody)));
  assert.equal(readFramedPacketId(light), protocolIds761.clientboundFrom763[0x27]);
  assert.deepEqual(packetBody(light), concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(1, 0x41, 0x42)),
    "protocol 761 Update Light carries its trustEdges byte");

  const respawnBody = Uint8Array.of(0x11, 0x22, 0);
  const respawn = translateJava1201PacketTo761(encodeFrame(concat(encodeVarInt(0x41), respawnBody)));
  assert.equal(readFramedPacketId(respawn), protocolIds761.clientboundFrom763[0x41]);
  assert.deepEqual(packetBody(respawn), respawnBody.subarray(0, 2), "protocol 761 Respawn omits portal cooldown");

  const coordinates = Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8);
  const records = Uint8Array.of(0x31, 0x32);
  const multiBlock = translateJava1201PacketTo761(encodeFrame(concatAll(
    encodeVarInt(0x43), coordinates, records
  )));
  assert.equal(readFramedPacketId(multiBlock), protocolIds761.clientboundFrom763[0x43]);
  assert.deepEqual(packetBody(multiBlock), concatAll(coordinates, Uint8Array.of(0), records),
    "protocol 761 Multi Block Change carries suppressLightUpdates");

  const sign = translateJava1201PacketTo761(encodeFrame(concatAll(
    encodeVarInt(0x31), coordinates, Uint8Array.of(1)
  )));
  assert.equal(readFramedPacketId(sign), protocolIds761.clientboundFrom763[0x31]);
  assert.deepEqual(packetBody(sign), coordinates, "protocol 761 Open Sign omits the front-text flag");
});

test("native TCP completes Java 1.20.5 and 1.20.6 protocol 766 gameplay interactions", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 766);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.20.5", "1.20.6"]);
  assert.deepEqual(protocolRegistry.resolve("java", 766).releaseVersions, ["1.20.5", "1.20.6"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1205Client";
    client.write(concatAll(makeHandshake(766, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 766 receives Login Success");
    assert.equal(loginSuccess.at(-1), 1, "protocol 766 Login Success includes strict error handling");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.20.6" }],
      "protocol 766 requests the matching core pack");
    client.write(makeKnownPacksResponse()); // 1.20.5 reports no matching 1.20.6 core pack
    const configurationIds = [];
    for (let index = 0; index < 10; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [7, 7, 7, 7, 7, 7, 7, 7, 12, 3],
      "protocol 766 receives each configuration registry followed by feature flags and finish");

    client.write(encodeFrame(Uint8Array.of(3)));
    const playFrames = [];
    for (let index = 0; index < 22; index++) playFrames.push(await reader.next());
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(0x2b), "protocol 766 receives the current Join Game schema");
    assert.ok(playIds.includes(0x5d), "protocol 766 receives update health, not entity equipment");
    assert.ok(playIds.includes(0x62), "protocol 766 receives simulation distance, not a team packet");
    assert.equal(playIds.filter((id) => id === 0x27).length, 9, "protocol 766 receives nine chunks");
    assert.ok(playIds.includes(0x54), "protocol 766 receives the translated view position");
    assert.ok(playIds.includes(0x56), "protocol 766 receives the translated spawn position");
    assert.ok(playIds.includes(0x40), "protocol 766 receives the translated player position");

    const joinFrame = playFrames[playIds.indexOf(0x2b)];
    const join = joinFrame.subarray(decodeVarInt(joinFrame, 0).next);
    assert.equal(new DataView(join.buffer, join.byteOffset, 4).getInt32(0, false), 1);
    assert.equal(join[4], 0, "protocol 766 Join Game is not hardcore");
    const worlds = decodeVarInt(join, 5);
    assert.equal(worlds.value, 1);
    const worldKey = readProtocolString(join, worlds.next);
    assert.equal(worldKey.value, "minecraft:overworld");
    let joinCursor = worldKey.next;
    for (const expected of [20, 2, 2]) {
      const value = decodeVarInt(join, joinCursor);
      assert.equal(value.value, expected);
      joinCursor = value.next;
    }
    assert.deepEqual([...join.subarray(joinCursor, joinCursor + 3)], [0, 1, 0]);
    joinCursor += 3;
    const dimensionId = decodeVarInt(join, joinCursor);
    assert.equal(dimensionId.value, 0);
    const currentWorld = readProtocolString(join, dimensionId.next);
    assert.equal(currentWorld.value, "minecraft:overworld");
    joinCursor = currentWorld.next + 8;
    assert.deepEqual([...join.subarray(joinCursor, joinCursor + 6)], [1, 0xff, 0, 1, 0, 0]);
    joinCursor += 5;
    const portalCooldown = decodeVarInt(join, joinCursor);
    assert.equal(portalCooldown.value, 0);
    assert.equal(join[portalCooldown.next], 0, "offline protocol 766 session does not enforce secure chat");
    assert.equal(portalCooldown.next + 1, join.byteLength);

    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x32), creativeSlot)),
      makeProtocol766BlockPlacePacket(0, 64, 0, 1, 71)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x05, "protocol 766 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x09, "protocol 766 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 766 creative stack places a shared stone block");

    client.write(makeProtocol766EntityAttackPacket(server.worldEntities[0].entityId));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x58, "protocol 766 receives sheep metadata after attack");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x1f, "protocol 766 receives entity hurt status");
    assert.equal(server.worldEntities[0].health, 7, "protocol 766 entity attack updates shared authoritative health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21 and 1.21.1 protocol 767 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 767);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21", "1.21.1"]);
  assert.deepEqual(protocolRegistry.resolve("java", 767).releaseVersions, ["1.21", "1.21.1"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1211Client";
    client.write(concatAll(makeHandshake(767, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 767 receives Login Success");
    assert.equal(loginSuccess.at(-1), 1, "protocol 767 Login Success includes strict error handling");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.1" }],
      "protocol 767 requests the matching core pack");
    client.write(makeKnownPacksResponse("1.21.1"));
    const configurationIds = [];
    for (let index = 0; index < 13; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(11).fill(7), 12, 3],
      "protocol 767 receives all eleven registries, feature flags, and finish configuration");

    client.write(encodeFrame(Uint8Array.of(3)));
    const playFrames = [];
    for (let index = 0; index < 22; index++) playFrames.push(await reader.next());
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(0x2b), "protocol 767 receives the current Join Game schema");
    assert.equal(playIds.filter((id) => id === 0x27).length, 9, "protocol 767 receives nine chunks");
    assert.ok(playIds.includes(0x5d), "protocol 767 receives update health");
    assert.ok(playIds.includes(0x62), "protocol 767 receives simulation distance");

    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x32), creativeSlot)),
      makeProtocol766BlockPlacePacket(0, 64, 0, 1, 73)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x05, "protocol 767 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x09, "protocol 767 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 767 places the shared stone block");

    client.write(makeProtocol766EntityAttackPacket(server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [0x58, 0x1f], "protocol 767 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 767 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.2 and 1.21.3 protocol 768 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 768);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21.2", "1.21.3"]);
  assert.deepEqual(protocolRegistry.resolve("java", 768).releaseVersions, ["1.21.2", "1.21.3"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1213Client";
    client.write(concatAll(makeHandshake(768, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 768 receives Login Success");
    assert.equal(loginSuccess.at(-1), 0, "protocol 768 omits the removed strict-error boolean");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.3" }],
      "protocol 768 requests the matching core pack");
    client.write(makeKnownPacksResponse()); // 1.21.2 reports no matching 1.21.3 core pack
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
      "protocol 768 receives twelve registries, feature flags, and finish configuration");
    assert.equal(Object.keys(networkRegistryData768.registries).length, 12);
    assert.ok(networkRegistryData768.registries["minecraft:instrument"]);

    client.write(encodeFrame(Uint8Array.of(3)));
    const playFrames = [];
    const positionPacketId = Number(protocolIds768.clientboundFrom767[0x40]);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 768 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    const mapClientbound = (id) => Number(protocolIds768.clientboundFrom767[id] ?? id);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 768 receives the remapped Join Game packet");
    assert.equal(playIds.filter((id) => id === mapClientbound(0x27)).length, 9,
      "protocol 768 receives nine remapped chunks");
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 768 receives update health");
    assert.ok(playIds.includes(mapClientbound(0x62)), "protocol 768 receives simulation distance");
    const join = playFrames.find((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x2b));
    assert.equal(readProtocol768SeaLevel(join), 63, "protocol 768 Join Game carries the overworld sea level");

    client.write(concatAll(encodeFrame(Uint8Array.of(2, 0)), encodeFrame(Uint8Array.of(0x0b))));
    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x34), creativeSlot)),
      makeProtocol768BlockPlacePacket(0, 64, 0, 1, 79)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 768 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 768 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 768 places a shared stone block");

    client.write(encodeFrame(concat(encodeVarInt(0x18), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)],
      "protocol 768 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 768 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.4 protocol 769 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 769);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.4"]);
  assert.deepEqual(protocolRegistry.resolve("java", 769).releaseVersions, ["1.21.4"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1214Client";
    client.write(concatAll(makeHandshake(769, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 769 receives Login Success");
    assert.equal(loginSuccess.at(-1), 0, "protocol 769 omits strict-error handling");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.4" }],
      "protocol 769 requests the 1.21.4 core pack");
    client.write(makeKnownPacksResponse("1.21.4"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
      "protocol 769 receives twelve versioned registries, feature flags, and finish configuration");
    assert.equal(Object.keys(networkRegistryData769.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      return Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 769 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 769 receives the remapped Join Game packet");
    assert.equal(playIds.filter((id) => id === mapClientbound(0x27)).length, 9,
      "protocol 769 receives nine remapped chunks");
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 769 receives update health");
    assert.ok(playIds.includes(mapClientbound(0x62)), "protocol 769 receives simulation distance");
    const join = playFrames.find((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x2b));
    assert.equal(readProtocol768SeaLevel(join), 63, "protocol 769 Join Game carries the overworld sea level");

    client.write(concatAll(encodeFrame(Uint8Array.of(0x02)), encodeFrame(Uint8Array.of(0x0b)), encodeFrame(Uint8Array.of(0x2a))));
    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x36), creativeSlot)),
      makeProtocol769BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 769 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 769 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 769 places a shared stone block");

    client.write(encodeFrame(concat(encodeVarInt(0x18), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)],
      "protocol 769 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 769 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.5 protocol 770 configuration, chunk decoding, and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 770);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.5"]);
  assert.deepEqual(protocolRegistry.resolve("java", 770).releaseVersions, ["1.21.5"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1215Client";
    client.write(concatAll(makeHandshake(770, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 770 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.5" }],
      "protocol 770 requests the 1.21.5 core pack");
    client.write(makeKnownPacksResponse("1.21.5"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData770.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      return Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 770 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 770 receives the remapped Join Game packet");
    const chunks = playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27));
    assert.equal(chunks.length, 9, "protocol 770 receives nine remapped chunks");
    for (const frame of chunks) {
      const id = decodeVarInt(frame, 0);
      const body = frame.subarray(id.next);
      const count = decodeVarInt(body, 8);
      assert.equal(count.value, 2, "1.21.5 chunk uses two typed heightmaps");
      let cursor = count.next;
      const firstType = decodeVarInt(body, cursor); cursor = firstType.next;
      const firstLength = decodeVarInt(body, cursor); cursor = firstLength.next + firstLength.value * 8;
      const secondType = decodeVarInt(body, cursor); cursor = secondType.next;
      const secondLength = decodeVarInt(body, cursor);
      assert.deepEqual([firstType.value, secondType.value], [1, 4]);
      assert.equal(firstLength.value, 37);
      assert.equal(secondLength.value, 37);
      assert.ok(cursor <= body.byteLength, "heightmap arrays fit before chunk data");
    }
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 770 receives update health");
    assert.ok(playIds.includes(mapClientbound(0x62)), "protocol 770 receives simulation distance");
    const join = playFrames.find((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x2b));
    assert.equal(readProtocol768SeaLevel(join), 63);

    client.write(concatAll(encodeFrame(Uint8Array.of(0x02)), encodeFrame(Uint8Array.of(0x0b)), encodeFrame(Uint8Array.of(0x2a))));
    const creativeSlot = concatAll(Uint8Array.of(0, 36), encodeVarInt(1), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x36), creativeSlot)),
      makeProtocol770BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 770 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 770 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 770 places a shared stone block");

    client.write(encodeFrame(concat(encodeVarInt(0x18), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)],
      "protocol 770 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 770 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.6 protocol 771 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 771);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.6"]);
  assert.deepEqual(protocolRegistry.resolve("java", 771).releaseVersions, ["1.21.6"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1216Client";
    client.write(concatAll(makeHandshake(771, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 771 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.6" }]);
    client.write(makeKnownPacksResponse("1.21.6"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData771.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      return Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 771 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 771 receives the remapped Join Game packet");
    const chunks = playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27));
    assert.equal(chunks.length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 771 receives update health");
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x04), encodeVarInt(1))), // change_gamemode
      encodeFrame(Uint8Array.of(0x0b)), // tick_end
      encodeFrame(Uint8Array.of(0x2b)), // player_loaded
      encodeFrame(Uint8Array.of(0x3a)), // set_test_block
      encodeFrame(Uint8Array.of(0x3e)), // test_instance_block_action
      encodeFrame(Uint8Array.of(0x41)) // custom_click_action
    ));
    const creativeSlot = concatAll(Uint8Array.of(0, 36), encodeVarInt(1), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x37), creativeSlot)),
      makeProtocol771BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 771 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 771 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1);

    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes the Java 1.21.7 and 1.21.8 protocol 772 configuration and gameplay path", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 772);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21.7", "1.21.8"]);
  assert.deepEqual(protocolRegistry.resolve("java", 772).releaseVersions, ["1.21.7", "1.21.8"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1218Client";
    client.write(concatAll(makeHandshake(772, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2);
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.8" }]);
    client.write(makeKnownPacksResponse("1.21.8"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData772.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
      return Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 772 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)));
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)));
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    const creativeSlot = concatAll(Uint8Array.of(0, 36), encodeVarInt(1), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x37), creativeSlot)),
      makeProtocol772BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09));
    assert.equal(server.worldBlocks["0,65,0"], 1);
    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.9 and 1.21.10 protocol 773 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 773);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21.10", "1.21.9"]);
  assert.deepEqual(protocolRegistry.resolve("java", 773).releaseVersions, ["1.21.9", "1.21.10"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java12110Client";
    client.write(concatAll(makeHandshake(773, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 773 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.10" }]);
    client.write(makeKnownPacksResponse("1.21.10"));
    const configurationIds = [];
    for (let index = 0; index < 13; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(11).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData773.registries).length, 11);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
      const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
      return Number(protocolIds773.clientboundFrom772[from772] ?? from772);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 773 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 773 receives Join Game");
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 773 receives health state");
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    client.write(concatAll(
      makeProtocol773CreativeSlotPacket(36, 1),
      makeProtocol773BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05), "block acknowledgement is remapped");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09), "block state is remapped");
    assert.equal(server.worldBlocks["0,65,0"], 1);
    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.11 protocol 774 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 774);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.11"]);
  assert.deepEqual(protocolRegistry.resolve("java", 774).releaseVersions, ["1.21.11"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java12111Client";
    client.write(concatAll(makeHandshake(774, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 774 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.11" }]);
    client.write(makeKnownPacksResponse("1.21.11"));
    const configurationIds = [];
    for (let index = 0; index < 25; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(23).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData774.registries).length, 23);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
      const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
      const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
      return Number(protocolIds774.clientboundFrom773[from773] ?? from773);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 774 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 774 receives Join Game");
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 774 receives health state");
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    client.write(concatAll(
      makeProtocol774CreativeSlotPacket(36, 1),
      makeProtocol774BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05), "block acknowledgement is remapped");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09), "block state is remapped");
    assert.equal(server.worldBlocks["0,65,0"], 1);
    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("official block-state mappings round-trip nontrivial item states across every implemented Java protocol", () => {
  const releases = [
    [760, "1.19.2"],
    [761, "1.19.3"],
    [762, "1.19.4"],
    [764, "1.20.2"], [765, "1.20.4"], [766, "1.20.5"], [767, "1.21.1"],
    [768, "1.21.3"], [769, "1.21.4"], [770, "1.21.5"], [771, "1.21.6"],
    [772, "1.21.8"], [773, "1.21.10"], [774, "1.21.11"], [775, "26.1.2"],
    [776, "26.2"], [777, "26.3"], [778, "26.4"], [779, "26.4.1"]
  ];
  const translators = new Map([
    [760, translateJava1201PacketTo760],
    [761, translateJava1201PacketTo761],
    [762, translateJava1201PacketTo762],
    [764, translateJava1201PacketTo764], [765, translateJava1201PacketTo765],
    [766, translateJava1201PacketTo766], [767, translateJava1201PacketTo767],
    [768, translateJava1201PacketTo768], [769, translateJava1201PacketTo769],
    [770, translateJava1201PacketTo770], [771, translateJava1201PacketTo771],
    [772, translateJava1201PacketTo772], [773, translateJava1201PacketTo773],
    [774, translateJava1201PacketTo774], [775, translateJava1201PacketTo775],
    ...latestTranslators
  ]);
  const canonicalState = 8716; // default minecraft:acacia_button in protocol 763
  for (const [protocolVersion, gameVersion] of releases) {
    const content = JSON.parse(readFileSync(new URL(`../src/core/data/java-${gameVersion}-content-ids.json`, import.meta.url)));
    const stateMap = JSON.parse(readFileSync(new URL(`../src/core/data/java-${gameVersion}-block-state-ids.json`, import.meta.url)));
    const nativeItemId = content.items.acacia_button;
    const nativeStateId = content.itemBlockStates[nativeItemId];
    assert.equal(stateMap.toCanonical[nativeStateId], canonicalState, `${gameVersion} maps the button state to canonical`);
    assert.equal(java1201BlockStateForItem(nativeItemId, protocolVersion), canonicalState,
      `${gameVersion} stores the canonical button state after placement`);
    assert.equal(java1201IsItem(content.items.wheat, "wheat", protocolVersion), true,
      `${gameVersion} recognizes its native wheat item ID`);
    assert.equal(java1201IsItem(content.items.shears, "shears", protocolVersion), true,
      `${gameVersion} recognizes its native shears item ID`);
    assert.equal(Object.keys(stateMap.toCanonical).length, stateMap.source.targetStateCount,
      `${gameVersion} maps every native block state`);
    assert.equal(Object.keys(stateMap.toProtocol).length, canonicalBlockStates.states.length,
      `${gameVersion} can render every state in the persistent canonical registry`);
    for (const canonicalId of Object.values(stateMap.toCanonical)) {
      assert.ok(canonicalBlockStates.states[canonicalId], `${gameVersion} native state maps into the canonical registry`);
    }

    const translated = translators.get(protocolVersion)(createJava1201BlockChangePacket(2, 64, 3, canonicalState));
    const frameLength = decodeVarInt(translated, 0);
    const packetId = decodeVarInt(translated, frameLength.next);
    const body = translated.subarray(packetId.next);
    assert.equal(decodeVarInt(body, 8).value, nativeStateId, `${gameVersion} receives its native button state ID`);

    const chunk = translators.get(protocolVersion)(createJava1201ChunkPacket(0, 0,
      { "0,64,0": canonicalState }, java1201BiomeIdForProtocol(protocolVersion), protocolVersion));
    const chunkSection = readTranslatedChunkSection(chunk, protocolVersion, 8);
    assert.ok(chunkSection.blockPalette.includes(nativeStateId), `${gameVersion} chunk palette carries its native button state`);
    assert.equal(chunkSection.biomeId, java1201BiomeIdForProtocol(protocolVersion),
      `${gameVersion} chunk palette uses the announced biome ID`);
  }

  const newestContent = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-content-ids.json", import.meta.url)));
  const newestStates = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-block-state-ids.json", import.meta.url)));
  const legacyStates = JSON.parse(readFileSync(new URL("../src/core/data/java-1.20.1-block-state-ids.json", import.meta.url)));
  const paleOakNativeState = newestContent.itemBlockStates[newestContent.items.pale_oak_planks];
  const paleOakCanonicalState = newestStates.toCanonical[paleOakNativeState];
  assert.ok(paleOakCanonicalState >= canonicalBlockStates.originalCanonicalStateCount,
    "new 26.1.2 blocks receive stable canonical IDs after the original 1.20.1 range");
  assert.equal(canonicalBlockStates.states[paleOakCanonicalState].name, "minecraft:pale_oak_planks");
  assert.equal(java1201BlockStateForItem(newestContent.items.pale_oak_planks, 775), paleOakCanonicalState,
    "new-version block item placement persists its native block identity");
  const newestChunk = translators.get(775)(createJava1201ChunkPacket(0, 0,
    { "0,64,0": paleOakCanonicalState }, java1201BiomeIdForProtocol(775), 775));
  assert.ok(readTranslatedChunkSection(newestChunk, 775, 8).blockPalette.includes(paleOakNativeState),
    "26.1 chunk palettes keep the native pale-oak state in the world update");
  for (const [protocolVersion, gameVersion] of releases) {
    const stateMap = JSON.parse(readFileSync(new URL(`../src/core/data/java-${gameVersion}-block-state-ids.json`, import.meta.url)));
    const translated = translators.get(protocolVersion)(createJava1201BlockChangePacket(2, 64, 3, paleOakCanonicalState));
    const frameLength = decodeVarInt(translated, 0);
    const packetId = decodeVarInt(translated, frameLength.next);
    const body = translated.subarray(packetId.next);
    assert.equal(decodeVarInt(body, 8).value, stateMap.toProtocol[paleOakCanonicalState],
      `${gameVersion} maps the union state directly instead of passing through an intermediate fallback`);
  }
  assert.ok(legacyStates.toProtocol[paleOakCanonicalState] > 0,
    "old clients receive a visible mapped block state for content introduced after 1.20.1");
  const legacyChunk = createJava1201ChunkPacket(0, 0, { "0,64,0": paleOakCanonicalState }, 0, 763);
  const legacySection = readTranslatedChunkSection(legacyChunk, 763, 8);
  assert.ok(legacySection.blockPalette.includes(legacyStates.toProtocol[paleOakCanonicalState]),
    "the old-version chunk contains the selected non-air compatibility block");
});

test("native TCP completes Java 26.1 protocol 775 configuration, block placement, and native entity attack", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 775);
  assert.deepEqual(releases.map((release) => release.version), ["26.1.2", "26.1.1", "26.1"]);
  assert.deepEqual(protocolRegistry.resolve("java", 775).releaseVersions, ["26.1", "26.1.1", "26.1.2"]);
  assert.equal(Object.keys(blockStateIds775.toCanonical).length, blockStateIds775.source.targetStateCount,
    "all native 26.1.2 block states map into persistent canonical IDs");
  assert.equal(Object.keys(blockStateIds775.toProtocol).length, canonicalBlockStates.states.length,
    "all persistent canonical states have a 26.1.2 rendering");

  const acaciaItemId = contentIds775.items.acacia_button;
  const acaciaNativeState = contentIds775.itemBlockStates[acaciaItemId];
  const acaciaCanonicalState = blockStateIds775.toCanonical[acaciaNativeState];
  assert.equal(acaciaCanonicalState, 8716, "26.1.2 acacia button resolves to the canonical 1.20.1 state");
  const generatedChunk = createJava1201ChunkPacket(0, 0, { "0,64,0": acaciaCanonicalState }, java1201BiomeIdForProtocol(775), 775);
  const translatedChunk = translateJava1201PacketTo775(generatedChunk);
  const translatedChunkLength = decodeVarInt(translatedChunk, 0);
  const translatedChunkId = decodeVarInt(translatedChunk, translatedChunkLength.next);
  const translatedChunkBody = translatedChunk.subarray(translatedChunkId.next);
  let heightmapCursor = 8;
  const heightmapCount = decodeVarInt(translatedChunkBody, heightmapCursor);
  assert.equal(heightmapCount.value, 2, "26.1.2 chunk emits typed heightmaps");
  heightmapCursor = heightmapCount.next;
  for (let index = 0; index < heightmapCount.value; index++) {
    heightmapCursor = decodeVarInt(translatedChunkBody, heightmapCursor).next;
    const length = decodeVarInt(translatedChunkBody, heightmapCursor);
    heightmapCursor = length.next + length.value * 8;
  }
  const chunkDataLength = decodeVarInt(translatedChunkBody, heightmapCursor);
  const chunkData = translatedChunkBody.subarray(chunkDataLength.next, chunkDataLength.next + chunkDataLength.value);
  assert.equal(chunkData.byteLength, chunkDataLength.value);
  const section = readProtocolChunkSection(chunkData, 8, 775);
  assert.equal(section.fluidCount, 0, "the flat world section reports its empty fluid count");
  assert.equal(section.biomeId, java1201BiomeIdForProtocol(775), "chunk biome IDs match the announced registry");
  assert.ok(section.blockPalette.includes(acaciaNativeState), "chunk palette carries the target-version acacia-button state");

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  const nativeServerbound = (protocol774Id) => {
    const match = Object.entries(protocolIds775.serverboundTo774)
      .find(([, previousId]) => Number(previousId) === protocol774Id);
    assert.ok(match, `protocol 775 has a mapping for protocol 774 serverbound packet ${protocol774Id}`);
    return Number(match[0]);
  };
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
    const from774 = Number(protocolIds774.clientboundFrom773[from773] ?? from773);
    return Number(protocolIds775.clientboundFrom774[from774] ?? from774);
  };
  try {
    await once(client, "connect");
    const username = "Java261Client";
    client.write(concatAll(makeHandshake(775, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 775 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "26.1.2" }]);
    client.write(makeKnownPacksResponse("26.1.2"));
    const configurationIds = [];
    for (let index = 0; index < 30; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(28).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData775.registries).length, 28);

    client.write(encodeFrame(Uint8Array.of(3)));
    const positionPacketId = mapClientbound(0x40);
    const playFrames = [];
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 775 position packet was not received");
    }
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9,
      `protocol 775 receives all nine chunks (observed ${playFrames.map((frame) => decodeVarInt(frame, 0).value).join(",")})`);
    assert.equal(server.worldEntities[0].type, "sheep");
    assert.equal(server.worldEntities[0].health, 8);

    client.write(encodeFrame(Uint8Array.of(0x2c))); // player_loaded
    client.write(concatAll(
      makeProtocol774CreativeSlotPacket(36, acaciaItemId, nativeServerbound(0x37)),
      makeProtocol774BlockPlacePacket(0, 64, 0, 1, 93, nativeServerbound(0x3f), true)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05), "protocol 775 block acknowledgement is translated");
    const blockUpdate = await reader.next();
    const blockUpdateId = decodeVarInt(blockUpdate, 0);
    assert.equal(blockUpdateId.value, mapClientbound(0x09), "protocol 775 block update is translated");
    assert.equal(decodeVarInt(blockUpdate, blockUpdateId.next + 8).value, acaciaNativeState,
      "block update carries the native 26.1.2 block state ID");
    assert.equal(server.worldBlocks["0,65,0"], acaciaCanonicalState,
      "the authoritative world stores the canonical 1.20.1 state");

    client.write(encodeFrame(concatAll(encodeVarInt(0x01), encodeVarInt(server.worldEntities[0].entityId))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)], "native protocol 775 attack changes and broadcasts sheep health");
    assert.equal(server.worldEntities[0].health, 7);

    client.write(encodeFrame(concatAll(encodeVarInt(0x39), encodeVarInt(0)))); // empty set_game_rule list
    client.write(encodeFrame(concatAll(encodeVarInt(0x3e), encodeVarInt(server.worldEntities[0].entityId))));
    client.write(makeProtocol774CreativeSlotPacket(36, contentIds775.items.wheat, nativeServerbound(0x37)));
    client.write(encodeFrame(concatAll(encodeVarInt(0x1a), encodeVarInt(server.worldEntities[0].entityId),
      encodeVarInt(0), Uint8Array.of(0, 0)))); // main hand, zero LP Vec3, not sneaking
    client.write(encodeFrame(concatAll(encodeVarInt(0x1a), encodeVarInt(server.worldEntities[1].entityId),
      encodeVarInt(0), Uint8Array.of(0, 0)))); // feeding both nearby sheep breeds a baby
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x1f), mapClientbound(0x01)],
      "native protocol 775 wheat interactions emit breeding hearts and the baby sheep spawn");
    assert.equal(server.worldEntities.length, 3);
    assert.equal(server.worldEntities[2].baby, true, "native protocol 775 interaction reaches authoritative breeding logic");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

for (const [protocolVersion, gameVersion] of [[776, "26.2"], [777, "26.3"], [778, "26.4"], [779, "26.4.1"]]) {
  test(`native TCP completes Java ${gameVersion} configuration and native block placement`, async () => {
    const content = latestContent.get(protocolVersion);
    const states = latestStates.get(protocolVersion);
    const registries = latestRegistries.get(protocolVersion);
    const clientboundFeatureId = protocolVersion >= 777 ? 0x0d : 0x0c;
    const clientboundKnownPacksId = protocolVersion >= 777 ? 0x0f : 0x0e;
    const clientboundTagsId = protocolVersion >= 777 ? 0x0e : 0x0d;
    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    const username = `Java${gameVersion.replaceAll(".", "")}`;
    const nativeServerbound = (protocol774Id) => {
      const protocol775 = Object.entries(protocolIds775.serverboundTo774)
        .find(([, previousId]) => Number(previousId) === protocol774Id);
      assert.ok(protocol775, `${gameVersion} has a protocol 775 equivalent for packet ${protocol774Id}`);
      let packetId = Number(protocol775[0]);
      for (let version = 776; version <= protocolVersion; version++) {
        const map = latestProtocolIds.get(version)[`serverboundTo${version - 1}`];
        const match = Object.entries(map).find(([, previousId]) => Number(previousId) === packetId);
        assert.ok(match, `${gameVersion} maps protocol ${version - 1} packet ${packetId}`);
        packetId = Number(match[0]);
      }
      return packetId;
    };
    const translate765 = (frame) => protocolVersion === 776 ? translateJava765PacketTo776(frame) :
      protocolVersion === 777 ? translateJava765PacketTo777(frame) :
      protocolVersion === 778 ? translateJava765PacketTo778(frame) : translateJava765PacketTo779(frame);
    const readPacketId = (frame) => decodeVarInt(frame, 0).value;
    const readFramedPacketId = (frame) => {
      const length = decodeVarInt(frame, 0);
      return decodeVarInt(frame, length.next).value;
    };
    try {
      await once(client, "connect");
      client.write(concatAll(makeHandshake(protocolVersion, 2), encodeFrame(concatAll(
        Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
      ))));
      const loginSuccess = await reader.next();
      assert.equal(decodeVarInt(loginSuccess, 0).value, 2, `${gameVersion} Login Success`);
      const expectedLoginBodyLength = 16 + encodeString(username).length + 1 + 16 + (protocolVersion >= 778 ? 1 : 0);
      assert.equal(loginSuccess.byteLength - decodeVarInt(loginSuccess, 0).next, expectedLoginBodyLength,
        `${gameVersion} login session/options fields`);

      client.write(encodeFrame(Uint8Array.of(3)));
      assert.equal(readPacketId(await reader.next()), clientboundFeatureId, `${gameVersion} sends enabled features first`);
      assert.equal(readPacketId(await reader.next()), clientboundKnownPacksId, `${gameVersion} requests the matching core pack`);
      client.write(makeKnownPacksResponse(gameVersion));
      const configurationIds = [];
      for (let index = 0; index < Object.keys(registries.registries).length + 2; index++) {
        configurationIds.push(readPacketId(await reader.next()));
      }
      assert.deepEqual(configurationIds,
        [...Array(Object.keys(registries.registries).length).fill(7), clientboundTagsId, 3],
        `${gameVersion} receives Mojang registries, tags, then finish`);
      const generatedConfigurationIds = createJava1205ConfigurationPackets(protocolVersion).map(readFramedPacketId);
      assert.equal(generatedConfigurationIds.at(-1), 3);

      const join = createJava1201LoginPackets(username, { protocolVersion });
      const expectedPositionId = readFramedPacketId(translate765(translateJava764PacketTo765(join.packets.at(-1))));
      client.write(encodeFrame(Uint8Array.of(3)));
      for (let index = 0; index < 64; index++) {
        const frame = await reader.next();
        if (readPacketId(frame) === expectedPositionId) break;
        if (index === 63) throw new Error(`${gameVersion} did not enter play and position the client`);
      }

      const itemId = content.items.pale_oak_planks;
      const nativeStateId = content.itemBlockStates[itemId];
      const canonicalStateId = Number(states.toCanonical[nativeStateId]);
      const expectedBlockUpdate = latestTranslators.get(protocolVersion)(
        createJava1201BlockChangePacket(0, 65, 0, canonicalStateId));
      const expectedBlockUpdateId = readFramedPacketId(expectedBlockUpdate);
      const ack = encodeFrame(concatAll(encodeVarInt(0x06), encodeVarInt(133)));
      const expectedAckId = readFramedPacketId(latestTranslators.get(protocolVersion)(ack));
      client.write(concatAll(
        makeProtocol774CreativeSlotPacket(36, itemId, nativeServerbound(0x37)),
        makeProtocol774BlockPlacePacket(0, 64, 0, 1, 133, nativeServerbound(0x3f), true)
      ));
      const acknowledgement = await reader.next();
      assert.equal(readPacketId(acknowledgement), expectedAckId, `${gameVersion} block acknowledgement ID`);
      const blockUpdate = await reader.next();
      assert.equal(readPacketId(blockUpdate), expectedBlockUpdateId, `${gameVersion} block update ID`);
      const bodyOffset = decodeVarInt(blockUpdate, 0).next;
      assert.equal(decodeVarInt(blockUpdate, bodyOffset + 8).value, nativeStateId,
        `${gameVersion} block update carries its native state`);
      assert.equal(server.worldBlocks["0,65,0"], canonicalStateId, `${gameVersion} mutates the canonical shared world`);
    } finally {
      client.destroy();
      server.close();
      await once(server, "close");
    }
  });
}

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

function makeProtocol761CreativeSlotPacket(packetId, slot, itemId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1),
    encodeVarInt(itemId)));
}

function makeProtocol761BlockPlacePacket(packetId, x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol761EntityAttackPacket(packetId, entityId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0)));
}

function makeProtocol762CreativeSlotPacket(slot, itemId) {
  return makeProtocol761CreativeSlotPacket(0x2b, slot, itemId);
}

function makeProtocol762BlockPlacePacket(x, y, z, face, sequence) {
  return makeProtocol761BlockPlacePacket(0x31, x, y, z, face, sequence);
}

function makeProtocol762EntityAttackPacket(entityId) {
  return makeProtocol761EntityAttackPacket(0x10, entityId);
}

function readProtocol762ChunkTrustEdges(frame, expectedPacketId = 0x24) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = 8;
  assert.equal(body[cursor++], 10, "heightmaps use an NBT compound root");
  const rootNameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
  cursor += 2 + rootNameLength;
  while (body[cursor] !== 0) {
    assert.equal(body[cursor++], 12, "heightmap entries are long arrays");
    const nameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
    cursor += 2 + nameLength;
    const elementCount = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
    cursor += 4 + elementCount * 8;
  }
  cursor++;
  const chunkDataLength = decodeVarInt(body, cursor);
  cursor = chunkDataLength.next + chunkDataLength.value;
  const blockEntities = decodeVarInt(body, cursor);
  assert.equal(blockEntities.value, 0);
  return body[blockEntities.next] === 1;
}

function readBlockChangeState(frame, expectedPacketId = 0x0a) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  return decodeVarInt(frame, packetId.next + 8).value;
}

function packetBody(frame) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.next + frameLength.value, frame.byteLength);
  const packetId = decodeVarInt(frame, frameLength.next);
  return frame.subarray(packetId.next);
}

function readFramedPacketId(frame) {
  const frameLength = decodeVarInt(frame, 0);
  return decodeVarInt(frame, frameLength.next).value;
}

function makeProtocol766BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x38), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeKnownPacksResponse(coreVersion = null) {
  return encodeFrame(coreVersion === null
    ? concat(encodeVarInt(0x07), encodeVarInt(0))
    : concatAll(encodeVarInt(0x07), encodeVarInt(1), encodeString("minecraft"), encodeString("core"), encodeString(coreVersion)));
}

function readKnownPacks(frame) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, 0x0e, "clientbound known-packs packet id");
  const count = decodeVarInt(frame, packetId.next);
  let cursor = count.next;
  const packs = [];
  for (let index = 0; index < count.value; index++) {
    const namespace = readProtocolString(frame, cursor); cursor = namespace.next;
    const id = readProtocolString(frame, cursor); cursor = id.next;
    const version = readProtocolString(frame, cursor); cursor = version.next;
    packs.push({ namespace: namespace.value, id: id.value, version: version.value });
  }
  assert.equal(cursor, frame.byteLength, "known-packs packet has no trailing data");
  return packs;
}

function makeProtocol768BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3a), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol769BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3c), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol770BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3e), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol771BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol772BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol773CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concatAll(encodeVarInt(0x37),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol773BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(0x3f), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol774CreativeSlotPacket(slot, itemId, packetId = 0x37) {
  return encodeFrame(concatAll(encodeVarInt(packetId),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol774BlockPlacePacket(x, y, z, face, sequence, packetId = 0x3f, worldBorderHit = false) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), worldBorderHit ? Uint8Array.of(0, 0) : Uint8Array.of(0), encodeVarInt(sequence)));
}

function readProtocol768SeaLevel(frame) {
  const packetId = decodeVarInt(frame, 0);
  const body = frame.subarray(packetId.next);
  let cursor = 5; // entity id and hardcore
  const worldCount = decodeVarInt(body, cursor);
  cursor = worldCount.next;
  for (let index = 0; index < worldCount.value; index++) cursor = readProtocolString(body, cursor).next;
  for (let index = 0; index < 3; index++) cursor = decodeVarInt(body, cursor).next;
  cursor += 3; // reduced debug info, death screen, limited crafting
  cursor = decodeVarInt(body, cursor).next; // dimension type
  cursor = readProtocolString(body, cursor).next; // current dimension
  cursor += 8 + 5; // seed, game modes, debug/flat/death booleans
  cursor = decodeVarInt(body, cursor).next; // portal cooldown
  return decodeVarInt(body, cursor).value;
}

function readTranslatedChunkSection(frame, protocolVersion, sectionIndex) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.value, frame.byteLength - frameLength.next, "translated chunk frame length is valid");
  const packetId = decodeVarInt(frame, frameLength.next);
  const body = frame.subarray(packetId.next);
  let cursor = 8;
  if (protocolVersion >= 770) {
    const count = decodeVarInt(body, cursor);
    assert.equal(count.value, 2, "modern chunk has two typed heightmaps");
    cursor = count.next;
    for (let index = 0; index < count.value; index++) {
      cursor = decodeVarInt(body, cursor).next;
      const longCount = decodeVarInt(body, cursor);
      cursor = longCount.next + longCount.value * 8;
    }
  } else {
    assert.equal(body[cursor++], 10, "chunk heightmaps begin with a compound NBT root");
    if (protocolVersion <= 763) {
      const rootNameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
      cursor += 2 + rootNameLength;
    }
    while (cursor < body.byteLength && body[cursor] !== 0) {
      assert.equal(body[cursor++], 12, "flat-world heightmaps use long-array NBT tags");
      const nameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
      cursor += 2 + nameLength;
      const longCount = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
      assert.ok(longCount >= 0 && longCount <= 4096, "heightmap NBT length is bounded");
      cursor += 4 + longCount * 8;
    }
    assert.equal(body[cursor++], 0, "chunk heightmap compound is terminated");
  }
  const dataLength = decodeVarInt(body, cursor);
  cursor = dataLength.next;
  assert.ok(cursor + dataLength.value <= body.byteLength, "chunk section byte array fits in the packet");
  return readProtocolChunkSection(body.subarray(cursor, cursor + dataLength.value), sectionIndex, protocolVersion);
}

function readProtocolChunkSection(bytes, sectionIndex, protocolVersion) {
  let cursor = 0;
  let selected;
  for (let index = 0; index <= sectionIndex; index++) {
    const countBytes = protocolVersion >= 775 ? 4 : 2;
    assert.ok(cursor + countBytes <= bytes.byteLength, `chunk section ${index} has its block and fluid counts`);
    const counts = new DataView(bytes.buffer, bytes.byteOffset + cursor, countBytes);
    const nonAirCount = counts.getUint16(0, false);
    const fluidCount = protocolVersion >= 775 ? counts.getUint16(2, false) : null;
    cursor += countBytes;
    const blocks = readProtocolPalettedContainer(bytes, cursor, 4096, 4, 15, protocolVersion);
    cursor = blocks.next;
    const biomes = readProtocolPalettedContainer(bytes, cursor, 64, 1, 6, protocolVersion);
    cursor = biomes.next;
    if (index === sectionIndex) selected = { nonAirCount, fluidCount, blockPalette: blocks.palette, biomeId: biomes.palette[0] };
  }
  return selected;
}

function readProtocolPalettedContainer(bytes, offset, valueCount, minimumBits, globalBits, protocolVersion) {
  assert.ok(offset < bytes.byteLength, "paletted container starts inside chunk data");
  const bits = bytes[offset++];
  if (bits === 0) {
    const value = decodeVarInt(bytes, offset);
    offset = value.next;
    if (protocolVersion < 775) {
      const wordCount = decodeVarInt(bytes, offset);
      assert.equal(wordCount.value, 0, "single-value palette has no packed long values");
      offset = wordCount.next;
    }
    return { palette: [value.value], next: offset };
  }
  const localPalette = bits < globalBits;
  const palette = [];
  if (localPalette) {
    assert.ok(bits >= minimumBits, "local palette uses the version minimum bit width");
    const size = decodeVarInt(bytes, offset);
    offset = size.next;
    for (let index = 0; index < size.value; index++) {
      const value = decodeVarInt(bytes, offset);
      palette.push(value.value);
      offset = value.next;
    }
  }
  const packedBits = localPalette ? bits : globalBits;
  const valuesPerLong = Math.floor(64 / packedBits);
  const longCount = Math.ceil(valueCount / valuesPerLong);
  if (protocolVersion < 775) {
    const encodedLongCount = decodeVarInt(bytes, offset);
    assert.equal(encodedLongCount.value, longCount, "palette array length matches its implied packed size");
    offset = encodedLongCount.next;
  }
  assert.ok(offset + longCount * 8 <= bytes.byteLength, "fixed-size packed palette data fits without a length prefix");
  return { palette: localPalette ? palette : [], next: offset + longCount * 8 };
}

function makeProtocol766EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x16), concatAll(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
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
  socket.on("end", () => {
    while (waiters.length) waiters.shift().reject(new Error("TCP socket ended before the expected packet"));
  });
  return {
    next() {
      if (frames.length) return Promise.resolve(frames.shift());
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          const index = waiters.findIndex((waiter) => waiter.resolve === wrappedResolve);
          if (index >= 0) waiters.splice(index, 1);
          reject(new Error("TCP packet timed out"));
        }, 5000);
        const wrappedResolve = (value) => { clearTimeout(timer); resolve(value); };
        waiters.push({ resolve: wrappedResolve, reject: (error) => { clearTimeout(timer); reject(error); } });
      });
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

function readProtocolString(bytes, offset) {
  const length = decodeVarInt(bytes, offset);
  const end = length.next + length.value;
  if (end > bytes.length) throw new Error("truncated protocol string");
  return { value: new TextDecoder().decode(bytes.subarray(length.next, end)), next: end };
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
