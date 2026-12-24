import test from "node:test";
import assert from "node:assert/strict";
import networkRegistryData from "../src/core/data/java-1.20.1-network-registries.json" with { type: "json" };
import networkRegistryData766 from "../src/core/data/java-1.20.5-network-registries.json" with { type: "json" };
import networkRegistryData767 from "../src/core/data/java-1.21.1-network-registries.json" with { type: "json" };
import networkRegistryData768 from "../src/core/data/java-1.21.3-network-registries.json" with { type: "json" };
import networkRegistryData769 from "../src/core/data/java-1.21.4-network-registries.json" with { type: "json" };
import networkRegistryData770 from "../src/core/data/java-1.21.5-network-registries.json" with { type: "json" };
import networkRegistryData771 from "../src/core/data/java-1.21.6-network-registries.json" with { type: "json" };
import networkRegistryData772 from "../src/core/data/java-1.21.8-network-registries.json" with { type: "json" };
import networkRegistryData773 from "../src/core/data/java-1.21.10-network-registries.json" with { type: "json" };
import networkRegistryData774 from "../src/core/data/java-1.21.11-network-registries.json" with { type: "json" };
import { advanceSession, advanceUdpDatagram, createSession, issueKeepAlive } from "../src/core/minecraft-status.mjs";
import {
  createJava1201WorldEntities,
  createJava1205ConfigurationPackets,
  createJava1205KnownPacksPacket,
  deriveJava1201OfflineUuid
} from "../src/core/java-1_20_1-world.mjs";

test("derives the vanilla offline-mode UUID v3 for a player name", () => {
  const uuid = deriveJava1201OfflineUuid("Notch");
  const hex = [...uuid].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  assert.equal(`${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`,
    "b50ad385-829d-3141-a216-7e7d7539ba7f");
});

test("answers Java status request and echoes the 64-bit ping payload", () => {
  let session = createSession();
  const handshake = encodeFrame(concatAll(
    encodeVarInt(0),
    encodeVarInt(763),
    encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd),
    encodeVarInt(1)
  ));

  let result = advanceSession(session, handshake, { versionName: "1.20.1", protocol: 763 });
  assert.equal(result.close, false);
  assert.deepEqual(result.writes, []);
  session = result.session;

  result = advanceSession(session, Uint8Array.of(1, 0), {
    versionName: "1.20.1",
    protocol: 763,
    description: "MCSR"
  });
  assert.equal(result.close, false);
  assert.equal(result.writes.length, 1);
  const frameLength = decodeVarInt(result.writes[0], 0);
  assert.equal(frameLength.value, result.writes[0].length - frameLength.next);
  assert.equal(result.writes[0][frameLength.next], 0);
  const jsonLength = decodeVarInt(result.writes[0], frameLength.next + 1);
  const jsonText = new TextDecoder().decode(result.writes[0].subarray(jsonLength.next));
  const status = JSON.parse(jsonText);
  assert.equal(status.version.name, "1.20.1");
  assert.equal(status.version.protocol, 763);
  assert.equal(status.description.text, "MCSR");

  const pingBytes = Uint8Array.of(0, 1, 2, 3, 4, 5, 6, 7);
  const ping = encodeFrame(concat(encodeVarInt(1), pingBytes));
  result = advanceSession(result.session, ping);
  assert.equal(result.close, false);
  assert.deepEqual(result.writes, [concat(Uint8Array.of(9, 1), pingBytes)]);
});

test("keeps partial packet bytes in the serializable session", () => {
  const handshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(1)
  ));
  let session = createSession();
  let result = advanceSession(session, handshake.subarray(0, 1));
  assert.equal(result.close, false);
  assert.notEqual(result.session.pendingB64, "");
  session = JSON.parse(JSON.stringify(result.session));
  result = advanceSession(session, handshake.subarray(1));
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "status");

  result = advanceSession(result.session, Uint8Array.of(1, 0));
  assert.equal(result.close, false);
  assert.equal(result.writes.length, 1);
});

test("accepts Java 1.20.1 offline login and emits Play packets with nine flat-world chunks", () => {
  const handshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
  let result = advanceSession(createSession(), handshake);
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "login");

  result = advanceSession(result.session, encodeFrame(concatAll(encodeVarInt(0), encodeString("McsrTester"))));
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "play");
  assert.equal(result.session.player.username, "McsrTester");
  assert.deepEqual(result.events.map((event) => event.type), ["player-join"]);
  const packetIds = result.writes.map(readPacketId);
  assert.equal(packetIds[0], 2, "Login Success is sent before Play packets");
  assert.ok(packetIds.includes(0x28), "Join Game packet is present");
  assert.ok(packetIds.includes(0x3c), "initial player position is present");
  assert.equal(packetIds.filter((id) => id === 0x24).length, 9);
  assert.equal(result.writes.every((packet) => packet.byteLength > 0), true);
});

test("spawns sheep and handles wheat breeding, shearing, and attacks", () => {
  const entities = createJava1201WorldEntities();
  const handshake = advanceSession(createSession(), makeLoginHandshake());
  const login = advanceSession(handshake.session,
    encodeFrame(concat(encodeVarInt(0), encodeString("EntityTester"))), { entities });
  assert.equal(login.close, false);
  const spawnIds = login.writes.filter((packet) => readPacketId(packet) === 0x01)
    .map((packet) => decodeVarInt(readPacketBody(packet), 0).value);
  assert.deepEqual(spawnIds, entities.map((entity) => entity.entityId));

  let result = advanceSession(login.session, concatAll(setCreativeHotbarItem(814), interactWithEntity(entities[0].entityId)), { entities });
  assert.equal(result.close, false);
  assert.equal(entities[0].fed, true);
  assert.deepEqual(result.events.map((event) => event.type), ["entity-change", "entity-feed"]);

  result = advanceSession(result.session, interactWithEntity(entities[1].entityId), { entities });
  assert.equal(result.close, false);
  assert.equal(entities.length, 3);
  assert.equal(entities[2].baby, true);
  assert.ok(result.events.some((event) => event.type === "entity-breed"));

  result = advanceSession(result.session,
    concatAll(setCreativeHotbarItem(942), interactWithEntity(entities[0].entityId)), { entities });
  assert.equal(result.close, false);
  assert.equal(entities[0].sheared, true);
  assert.ok(result.events.some((event) => event.type === "entity-shear"));

  result = advanceSession(result.session, interactWithEntity(entities[0].entityId, 1), { entities });
  assert.equal(result.close, false);
  assert.equal(entities[0].health, 7, "one unarmed hit removes one health point");
  assert.ok(result.events.some((event) => event.type === "entity-hurt"));
  for (let hit = 0; hit < 7; hit++) {
    result = advanceSession(result.session, interactWithEntity(entities[0].entityId, 1), { entities });
  }
  assert.equal(entities[0].alive, false);
  assert.ok(result.events.some((event) => event.type === "entity-death"));
});

test("rejects malformed entity interaction data and ignores entities beyond interaction range", () => {
  const entities = createJava1201WorldEntities();
  const session = loggedInSession();
  const far = { ...entities[0], x: 100 };
  const ignored = advanceSession(session, interactWithEntity(far.entityId), { entities: [far] });
  assert.equal(ignored.close, false);
  assert.deepEqual(ignored.events, []);

  const malformed = encodeFrame(concat(encodeVarInt(0x10), concatAll(
    encodeVarInt(entities[0].entityId), encodeVarInt(2), encodeVarInt(0), Uint8Array.of(0)
  )));
  const invalid = advanceSession(session, malformed, { entities });
  assert.equal(invalid.close, true);
  assert.match(invalid.reason, /truncated entity interaction target point/);
});

test("routes Java 1.20.2 through login acknowledgement, configuration, and its own play packet IDs", () => {
  const entities = createJava1201WorldEntities();
  const handshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(764), encodeString("mcsr.local"), Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
  let result = advanceSession(createSession(), handshake);
  result = advanceSession(result.session, make1202LoginStart("ModernTester"), { entities });
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "configuration-start");
  assert.equal(readPacketId(result.writes[0]), 2, "Login Success precedes the login acknowledgement");

  result = advanceSession(result.session, encodeFrame(encodeVarInt(3)), { entities });
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "configuration");
  assert.deepEqual(result.writes.map(readPacketId), [0x05, 0x07, 0x02]);
  assert.equal(readPacketBody(result.writes[0])[0], 10, "Registry Data carries an anonymous compound NBT root");

  result = advanceSession(result.session, encodeFrame(encodeVarInt(2)), { entities, spawnYaw: -90, spawnPitch: 25 });
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "play");
  const packetIds = result.writes.map(readPacketId);
  assert.ok(packetIds.includes(0x29), "protocol 764 Join Game packet is sent");
  assert.equal(packetIds.filter((id) => id === 0x25).length, 9, "protocol 764 receives nine chunks");
  const firstChunk = readPacketBody(result.writes.find((packet) => readPacketId(packet) === 0x25));
  assert.equal(firstChunk[8], 10, "chunk heightmaps use a compound NBT root");
  assert.equal(firstChunk[9], 12, "protocol 764 chunk heightmaps omit the root name");
  assert.equal(readFirstChunkBiomeId(firstChunk), 39, "chunk sections refer to the plains registry entry announced during configuration");
  const initialPosition = readPacketBody(result.writes.find((packet) => readPacketId(packet) === 0x3e));
  const positionView = new DataView(initialPosition.buffer, initialPosition.byteOffset, initialPosition.byteLength);
  assert.equal(positionView.getFloat32(24, false), -90, "Java 1.20.2 initial yaw is sent to the client");
  assert.equal(positionView.getFloat32(28, false), 25, "Java 1.20.2 initial pitch is sent to the client");
  assert.equal(packetIds.filter((id) => id === 0x01).length, 2, "protocol 764 receives both sheep entities");

  result = advanceSession(result.session, encodeFrame(concatAll(
    encodeVarInt(0x12), encodeVarInt(entities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
  )), { entities });
  assert.equal(result.close, false);
  assert.ok(result.events.some((event) => event.type === "entity-hurt"),
    "protocol 764 entity interaction reaches the shared authoritative entity handler");
  assert.equal(entities[0].health, 7);
});

test("routes Java 1.20.3 and 1.20.4 through their shifted configuration and interaction packet IDs", () => {
  const entities = createJava1201WorldEntities();
  const handshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(765), encodeString("mcsr.local"), Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
  let result = advanceSession(createSession(), handshake);
  result = advanceSession(result.session, make1202LoginStart("Java1204Tester"), { entities });
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "configuration-start");

  result = advanceSession(result.session, encodeFrame(encodeVarInt(3)), { entities });
  assert.equal(result.close, false);
  assert.deepEqual(result.writes.map(readPacketId), [0x05, 0x08, 0x02]);

  result = advanceSession(result.session, encodeFrame(encodeVarInt(2)), { entities });
  assert.equal(result.close, false);
  assert.equal(result.session.phase, "play");
  assert.equal(result.session.player.protocolVersion, 765);
  const packetIds = result.writes.map(readPacketId);
  assert.ok(packetIds.includes(0x29), "protocol 765 Join Game packet is sent");
  assert.equal(packetIds.filter((id) => id === 0x25).length, 9);
  assert.ok(packetIds.includes(0x0d));
  assert.ok(packetIds.includes(0x0c));

  result = advanceSession(result.session, encodeFrame(concatAll(
    encodeVarInt(0x13), encodeVarInt(entities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
  )), { entities });
  assert.equal(result.close, false);
  assert.ok(result.events.some((event) => event.type === "entity-hurt"),
    "protocol 765 entity interaction reaches the shared authoritative entity handler");
  assert.equal(entities[0].health, 7);

  const moved = advanceSession(result.session, encodeFrame(concatAll(
    encodeVarInt(0x17), encodeF64(2.5), encodeF64(65), encodeF64(-1.5), Uint8Array.of(1)
  )), { entities });
  assert.equal(moved.close, false);
  assert.equal(moved.session.player.x, 2.5);
  assert.equal(moved.session.player.z, -1.5);
  assert.ok(moved.events.some((event) => event.type === "player-move"));
});

test("encodes Java 1.20.1 Join Game, feature flags, and health fields with protocol string/VarInt types", () => {
  const handshake = makeLoginHandshake();
  const login = advanceSession(advanceSession(createSession(), handshake).session,
    encodeFrame(concat(encodeVarInt(0), encodeString("McsrTester"))));
  assert.equal(login.close, false);

  const join = readPacketBody(login.writes.find((packet) => readPacketId(packet) === 0x28));
  let cursor = 7; // entity id, hardcore, current game mode, previous game mode
  const worldCount = decodeVarInt(join, cursor);
  assert.equal(worldCount.value, 1);
  const worldName = readProtocolString(join, worldCount.next);
  assert.equal(worldName.value, "minecraft:overworld");
  assert.equal(join[worldName.next], 10, "the registry codec NBT root starts immediately after the VarInt string");

  const flags = readPacketBody(login.writes.find((packet) => readPacketId(packet) === 0x6b));
  const flagCount = decodeVarInt(flags, 0);
  assert.equal(flagCount.value, 1);
  const feature = readProtocolString(flags, flagCount.next);
  assert.equal(feature.value, "minecraft:vanilla");
  assert.equal(feature.next, flags.byteLength);

  const health = readPacketBody(login.writes.find((packet) => readPacketId(packet) === 0x57));
  assert.equal(new DataView(health.buffer, health.byteOffset, 4).getFloat32(0, false), 20);
  const food = decodeVarInt(health, 4);
  assert.equal(food.value, 20, "food is a VarInt, not a signed short");
  assert.equal(new DataView(health.buffer, health.byteOffset + food.next, 4).getFloat32(0, false), 5);
  assert.equal(food.next + 4, health.byteLength);
});

test("serializes all six Java 1.20.1 network registries with their official entry counts", () => {
  const login = advanceSession(advanceSession(createSession(), makeLoginHandshake()).session,
    encodeFrame(concat(encodeVarInt(0), encodeString("McsrTester"))));
  const join = readPacketBody(login.writes.find((packet) => readPacketId(packet) === 0x28));
  const worldCount = decodeVarInt(join, 7);
  const dimensionType = readProtocolString(join, worldCount.next);
  const nbt = readNbtRoot(join, dimensionType.next);
  const registries = nbt.value[""];

  assert.deepEqual(Object.keys(registries).sort(), Object.keys(networkRegistryData.registries).sort());
  for (const [registryName, official] of Object.entries(networkRegistryData.registries)) {
    const decoded = registries[registryName];
    assert.equal(decoded.type, registryName);
    assert.equal(decoded.value.length, official.value.length, `${registryName} entry count`);
    assert.deepEqual(decoded.value.map(({ name, id }) => ({ name, id })),
      official.value.map(({ name, id }) => ({ name, id })), `${registryName} identifiers and IDs`);
  }
  assert.deepEqual(registries["minecraft:worldgen/biome"].value.map(({ name, id }) => ({ name, id })),
    [{ name: "minecraft:plains", id: 0 }], "the flat world sends its plains biome at the vanilla network ID");

  const dimensionName = readProtocolString(join, nbt.next);
  assert.equal(dimensionName.value, "minecraft:overworld");
  const worldName = readProtocolString(join, dimensionName.next);
  assert.equal(worldName.value, "mcsr:overworld");
  let suffix = worldName.next + 8; // world name and hashed seed
  for (const expected of [20, 2, 2]) {
    const value = decodeVarInt(join, suffix);
    assert.equal(value.value, expected);
    suffix = value.next;
  }
  assert.deepEqual([...join.subarray(suffix, suffix + 5)], [0, 1, 0, 1, 0]);
  suffix += 5; // debug flags, respawn screen, debug world, flat world, no death location
  const portalCooldown = decodeVarInt(join, suffix);
  assert.equal(portalCooldown.value, 0);
  assert.equal(portalCooldown.next, join.byteLength);
});

test("serializes Java 1.20.5 configuration registries as protocol 766 keyed entries", () => {
  const packets = createJava1205ConfigurationPackets();
  assert.equal(packets.length, 10, "eight registries, feature flags, and finish configuration");
  const registryPackets = packets.slice(0, -2);
  assert.equal(registryPackets.length, Object.keys(networkRegistryData766.registries).length);
  for (const [index, packet] of registryPackets.entries()) {
    assert.equal(readPacketId(packet), 0x07, "each registry has its own protocol 766 packet");
    const body = readPacketBody(packet);
    const registryId = readProtocolString(body, 0);
    const expected = Object.values(networkRegistryData766.registries)[index];
    assert.equal(registryId.value, expected.type);
    const entryCount = decodeVarInt(body, registryId.next);
    assert.equal(entryCount.value, expected.value.length, `${expected.type} entry count`);
    let cursor = entryCount.next;
    const names = [];
    for (let entryIndex = 0; entryIndex < entryCount.value; entryIndex++) {
      const name = readProtocolString(body, cursor);
      names.push(name.value);
      cursor = name.next;
      assert.equal(body[cursor++], 1, "registry entry value is present");
      const decoded = readNbtAnonymousCompound(body, { offset: cursor });
      cursor = decoded.next;
      assert.ok(Object.keys(decoded.value).length > 0, `${expected.type} entry has a compound value`);
    }
    assert.deepEqual(names, expected.value.map((entry) => entry.name), `${expected.type} registry order`);
    assert.equal(cursor, body.byteLength, `${expected.type} packet has no trailing bytes`);
  }
  assert.deepEqual(packets.slice(-2).map(readPacketId), [0x0c, 0x03]);
});

test("serializes Java 1.21.1 protocol 767 registries including NBT arrays", () => {
  const packets = createJava1205ConfigurationPackets(767);
  assert.equal(packets.length, 13, "eleven registries, feature flags, and finish configuration");
  assert.ok(Object.values(networkRegistryData767.source.nbtTypes).some((type) => [7, 11, 12].includes(type)),
    "protocol 767 registry data declares NBT byte, int, or long arrays");
  const registryPackets = packets.slice(0, -2);
  assert.equal(registryPackets.length, Object.keys(networkRegistryData767.registries).length);
  for (const [index, packet] of registryPackets.entries()) {
    assert.equal(readPacketId(packet), 0x07, "each protocol 767 registry has its own packet");
    const body = readPacketBody(packet);
    const registryId = readProtocolString(body, 0);
    const expected = Object.values(networkRegistryData767.registries)[index];
    assert.equal(registryId.value, expected.type);
    const entryCount = decodeVarInt(body, registryId.next);
    assert.equal(entryCount.value, expected.value.length, `${expected.type} entry count`);
    let cursor = entryCount.next;
    for (let entryIndex = 0; entryIndex < entryCount.value; entryIndex++) {
      const name = readProtocolString(body, cursor);
      assert.equal(name.value, expected.value[entryIndex].name);
      cursor = name.next;
      assert.equal(body[cursor++], 1, "registry entry value is present");
      cursor = readNbtAnonymousCompound(body, { offset: cursor }).next;
    }
    assert.equal(cursor, body.byteLength, `${expected.type} packet has no trailing bytes`);
  }
  assert.deepEqual(packets.slice(-2).map(readPacketId), [0x0c, 0x03]);
});

test("serializes all twelve Java 1.21.2 and 1.21.3 protocol 768 registries", () => {
  const packets = createJava1205ConfigurationPackets(768);
  const registryPackets = packets.slice(0, -2);
  assert.equal(registryPackets.length, 12);
  assert.equal(Object.keys(networkRegistryData768.registries).length, 12);
  assert.ok(networkRegistryData768.registries["minecraft:instrument"]);
  for (const [index, packet] of registryPackets.entries()) {
    assert.equal(readPacketId(packet), 0x07);
    const body = readPacketBody(packet);
    const registryId = readProtocolString(body, 0);
    const expected = Object.values(networkRegistryData768.registries)[index];
    assert.equal(registryId.value, expected.type);
    const entryCount = decodeVarInt(body, registryId.next);
    assert.equal(entryCount.value, expected.value.length, `${expected.type} entry count`);
    let cursor = entryCount.next;
    for (let entryIndex = 0; entryIndex < entryCount.value; entryIndex++) {
      const name = readProtocolString(body, cursor);
      assert.equal(name.value, expected.value[entryIndex].name);
      cursor = name.next;
      assert.equal(body[cursor++], 1, "registry entry value is present");
      cursor = readNbtAnonymousCompound(body, { offset: cursor }).next;
    }
    assert.equal(cursor, body.byteLength, `${expected.type} packet has no trailing bytes`);
  }
  assert.deepEqual(packets.slice(-2).map(readPacketId), [0x0c, 0x03]);
});

test("serializes the official Java 1.21.4 protocol 769 registries and typed arrays", () => {
  const packets = createJava1205ConfigurationPackets(769);
  const registries = packets.slice(0, -2);
  assert.equal(registries.length, 12);
  assert.ok(Object.values(networkRegistryData769.source.nbtTypes).some((type) => [7, 11, 12].includes(type)));
  for (const [index, packet] of registries.entries()) {
    assert.equal(readPacketId(packet), 0x07);
    const body = readPacketBody(packet);
    const registryId = readProtocolString(body, 0);
    assert.equal(registryId.value, Object.values(networkRegistryData769.registries)[index].type);
    const count = decodeVarInt(body, registryId.next);
    assert.equal(count.value, Object.values(networkRegistryData769.registries)[index].value.length);
    let cursor = count.next;
    for (let entryIndex = 0; entryIndex < count.value; entryIndex++) {
      cursor = readProtocolString(body, cursor).next;
      assert.equal(body[cursor++], 1);
      cursor = readNbtAnonymousCompound(body, { offset: cursor }).next;
    }
    assert.equal(cursor, body.byteLength);
  }
  assert.deepEqual(packets.slice(-2).map(readPacketId), [0x0c, 0x03]);
});

test("serializes the official Java 1.21.5 protocol 770 registries and requests its known pack", () => {
  const packets = createJava1205ConfigurationPackets(770);
  assert.deepEqual(packets.map(readPacketId).slice(-2), [0x0c, 0x03]);
  assert.equal(Object.keys(networkRegistryData770.registries).length, 12);
  const knownPacks = createJava1205KnownPacksPacket(770);
  assert.equal(readPacketId(knownPacks), 0x0e);
  const body = readPacketBody(knownPacks);
  const count = decodeVarInt(body, 0);
  const namespace = readProtocolString(body, count.next);
  const id = readProtocolString(body, namespace.next);
  const version = readProtocolString(body, id.next);
  assert.equal(count.value, 1);
  assert.deepEqual([namespace.value, id.value, version.value], ["minecraft", "core", "1.21.5"]);
});

test("serializes the official Java 1.21.6 protocol 771 registries and requests its known pack", () => {
  const packets = createJava1205ConfigurationPackets(771);
  assert.deepEqual(packets.map(readPacketId).slice(-2), [0x0c, 0x03]);
  assert.equal(Object.keys(networkRegistryData771.registries).length, 12);
  const knownPacks = createJava1205KnownPacksPacket(771);
  assert.equal(readPacketId(knownPacks), 0x0e);
  const body = readPacketBody(knownPacks);
  const count = decodeVarInt(body, 0);
  const namespace = readProtocolString(body, count.next);
  const id = readProtocolString(body, namespace.next);
  const version = readProtocolString(body, id.next);
  assert.equal(count.value, 1);
  assert.deepEqual([namespace.value, id.value, version.value], ["minecraft", "core", "1.21.6"]);
});

test("serializes the official Java 1.21.8 protocol 772 registries and requests its known pack", () => {
  const packets = createJava1205ConfigurationPackets(772);
  assert.deepEqual(packets.map(readPacketId).slice(-2), [0x0c, 0x03]);
  assert.equal(Object.keys(networkRegistryData772.registries).length, 12);
  const knownPacks = createJava1205KnownPacksPacket(772);
  assert.equal(readPacketId(knownPacks), 0x0e);
  const body = readPacketBody(knownPacks);
  const count = decodeVarInt(body, 0);
  const namespace = readProtocolString(body, count.next);
  const id = readProtocolString(body, namespace.next);
  const version = readProtocolString(body, id.next);
  assert.equal(count.value, 1);
  assert.deepEqual([namespace.value, id.value, version.value], ["minecraft", "core", "1.21.8"]);
});

test("serializes the official Java 1.21.10 protocol 773 registries and requests its known pack", () => {
  const packets = createJava1205ConfigurationPackets(773);
  assert.deepEqual(packets.map(readPacketId).slice(-2), [0x0c, 0x03]);
  assert.equal(Object.keys(networkRegistryData773.registries).length, 11);
  const knownPacks = createJava1205KnownPacksPacket(773);
  assert.equal(readPacketId(knownPacks), 0x0e);
  const body = readPacketBody(knownPacks);
  const count = decodeVarInt(body, 0);
  const namespace = readProtocolString(body, count.next);
  const id = readProtocolString(body, namespace.next);
  const version = readProtocolString(body, id.next);
  assert.equal(count.value, 1);
  assert.deepEqual([namespace.value, id.value, version.value], ["minecraft", "core", "1.21.10"]);
});

test("serializes the official Java 1.21.11 protocol 774 registries and requests its known pack", () => {
  const packets = createJava1205ConfigurationPackets(774);
  assert.deepEqual(packets.map(readPacketId).slice(-2), [0x0c, 0x03]);
  assert.equal(Object.keys(networkRegistryData774.registries).length, 23);
  const knownPacks = createJava1205KnownPacksPacket(774);
  assert.equal(readPacketId(knownPacks), 0x0e);
  const body = readPacketBody(knownPacks);
  const count = decodeVarInt(body, 0);
  const namespace = readProtocolString(body, count.next);
  const id = readProtocolString(body, namespace.next);
  const version = readProtocolString(body, id.next);
  assert.equal(count.value, 1);
  assert.deepEqual([namespace.value, id.value, version.value], ["minecraft", "core", "1.21.11"]);
});

test("tracks player movement and streams only newly visible chunks at chunk boundaries", () => {
  const loginHandshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
  const login = advanceSession(advanceSession(createSession(), loginHandshake).session,
    encodeFrame(concatAll(encodeVarInt(0), encodeString("McsrTester"))));
  const move = new Uint8Array(25);
  const view = new DataView(move.buffer);
  view.setFloat64(0, 17.5, false);
  view.setFloat64(8, 65, false);
  view.setFloat64(16, 0.5, false);
  move[24] = 1;
  const result = advanceSession(login.session, encodeFrame(concatAll(encodeVarInt(0x14), move)));
  assert.equal(result.close, false);
  assert.equal(result.session.player.x, 17.5);
  assert.equal(result.session.player.chunkCenterX, 1);
  assert.equal(result.writes.map(readPacketId).filter((id) => id === 0x24).length, 3);
  assert.deepEqual(result.events.map((event) => event.type), ["player-move"]);
});

test("handles teleport, keep-alive, settings, held-slot, look, and ground-state play packets", () => {
  const session = loggedInSession();
  const keepAliveId = 0x0102030405060708n;
  const issued = issueKeepAlive(session, keepAliveId);
  assert.equal(readPacketId(issued.packet), 0x23, "server issues a clientbound keep-alive packet");
  const keepAlive = new Uint8Array(8);
  new DataView(keepAlive.buffer).setBigInt64(0, keepAliveId, false);
  const reply = advanceSession(issued.session, encodeFrame(concat(encodeVarInt(0x12), keepAlive)));
  assert.equal(reply.close, false, "the matching client reply is accepted");
  assert.deepEqual(reply.writes, [], "a keep-alive reply is consumed instead of echoed back");
  const heldSlot = new Uint8Array(2);
  new DataView(heldSlot.buffer).setInt16(0, 2, false);
  const look = new Uint8Array(9);
  const lookView = new DataView(look.buffer);
  lookView.setFloat32(0, 90, false);
  lookView.setFloat32(4, -20, false);
  look[8] = 1;
  const positionAndLook = new Uint8Array(33);
  const movementView = new DataView(positionAndLook.buffer);
  movementView.setFloat64(0, 0.5, false);
  movementView.setFloat64(8, 65, false);
  movementView.setFloat64(16, 0.5, false);
  movementView.setFloat32(24, 45, false);
  movementView.setFloat32(28, -10, false);
  positionAndLook[32] = 1;

  const payload = concatAll(
    encodeFrame(concat(encodeVarInt(0x00), encodeVarInt(7))),
    encodeFrame(concat(encodeVarInt(0x08), Uint8Array.of(0, 0))),
    encodeFrame(concat(encodeVarInt(0x28), heldSlot)),
    encodeFrame(concat(encodeVarInt(0x16), look)),
    encodeFrame(concat(encodeVarInt(0x17), Uint8Array.of(1))),
    encodeFrame(concat(encodeVarInt(0x15), positionAndLook)),
    encodeFrame(concat(encodeVarInt(0x05), encodeString("research chat is ignored"))),
    encodeFrame(concat(encodeVarInt(0x7f), Uint8Array.of(0)))
  );
  const result = advanceSession(reply.session, payload);
  assert.equal(result.close, false);
  assert.deepEqual(result.writes, []);
  assert.equal(result.session.player.selectedHotbar, 2);
  assert.equal(result.session.player.yaw, 45);
  assert.equal(result.session.player.pitch, -10);
  assert.deepEqual(result.events.map((event) => event.type), ["player-move"]);
});

test("rejects a keep-alive reply that was not issued for the session", () => {
  const reply = new Uint8Array(8);
  const result = advanceSession(loggedInSession(), encodeFrame(concat(encodeVarInt(0x12), reply)));
  assert.equal(result.close, true);
  assert.match(result.reason, /unexpected keep alive reply/);
});

test("accepts creative hotbar changes and places/removes blocks with sequence acknowledgements", () => {
  const session = loggedInSession();
  const creativeStone = encodeFrame(concat(encodeVarInt(0x2b), Uint8Array.of(0, 36, 1, 1)));
  const heldSlot = encodeFrame(concat(encodeVarInt(0x28), Uint8Array.of(0, 0)));
  const place = makeBlockPlacePacket(0, 64, 0, 1, 8);
  const placed = advanceSession(session, concatAll(creativeStone, heldSlot, place));
  assert.equal(placed.close, false);
  assert.deepEqual(placed.writes.map(readPacketId), [0x06, 0x0a]);
  assert.equal(placed.writes[0][placed.writes[0].length - 1], 8, "server acknowledges the client sequence");
  assert.ok(placed.session.player.worldBlocks["0,65,0"] > 0);
  assert.deepEqual(placed.events.map((event) => event.type), ["block-change"]);
  assert.equal(placed.events[0].x, 0);
  assert.equal(placed.events[0].y, 65);

  const clearHotbar = encodeFrame(concat(encodeVarInt(0x2b), Uint8Array.of(0, 36, 0)));
  const emptyPlace = advanceSession(placed.session, concat(clearHotbar, makeBlockPlacePacket(0, 64, 0, 1, 9)));
  assert.equal(emptyPlace.close, false);
  assert.deepEqual(emptyPlace.writes.map(readPacketId), [0x06]);
  assert.deepEqual(emptyPlace.events, []);
  assert.equal(emptyPlace.session.player.worldBlocks["0,65,0"], placed.session.player.worldBlocks["0,65,0"]);
});

test("removes blocks on creative start-dig and acknowledges cancelled or out-of-range digs", () => {
  const session = loggedInSession();
  const place = advanceSession(session, encodeFrame(concat(encodeVarInt(0x2b), Uint8Array.of(0, 36, 1, 1))));
  const placed = advanceSession(place.session, makeBlockPlacePacket(0, 64, 0, 1, 10));
  const startDig = makeBlockDigPacket(0, 65, 0, 0, 11);
  const cancelledDig = makeBlockDigPacket(0, 65, 0, 1, 12);
  const repeatedStart = makeBlockDigPacket(0, 65, 0, 0, 13);
  const finishOutOfReach = makeBlockDigPacket(100, 64, 100, 2, 14);
  const result = advanceSession(placed.session, concatAll(startDig, cancelledDig, repeatedStart, finishOutOfReach));
  assert.equal(result.close, false);
  assert.deepEqual(result.writes.map(readPacketId), [0x06, 0x0a, 0x06, 0x06, 0x06]);
  assert.equal(result.writes[0].at(-1), 11);
  assert.equal(result.writes[2].at(-1), 12);
  assert.equal(result.writes[3].at(-1), 13);
  assert.equal(result.writes[4].at(-1), 14);
  assert.deepEqual(result.events, [{ type: "block-change", x: 0, y: 65, z: 0, stateId: 0 }]);
  assert.equal(result.session.player.worldBlocks["0,65,0"], 0);
});

test("places blocks on all six faces and rejects an invalid face without mutating the world", () => {
  let session = loggedInSession();
  const addStone = advanceSession(session, encodeFrame(concat(encodeVarInt(0x2b), Uint8Array.of(0, 36, 1, 1))));
  session = addStone.session;
  const expected = [
    [0, 63, 0], [0, 65, 0], [0, 64, -1], [0, 64, 1], [-1, 64, 0], [1, 64, 0]
  ];
  for (let face = 0; face < expected.length; face++) {
    const result = advanceSession(session, makeBlockPlacePacket(0, 64, 0, face, face + 1));
    assert.equal(result.close, false);
    assert.deepEqual(result.writes.map(readPacketId), [0x06, 0x0a]);
    assert.deepEqual([result.events[0].x, result.events[0].y, result.events[0].z], expected[face]);
    session = result.session;
  }
  const beforeInvalid = { ...session.player.worldBlocks };
  const invalid = advanceSession(session, makeBlockPlacePacket(0, 64, 0, 6, 20));
  assert.equal(invalid.close, false);
  assert.deepEqual(invalid.writes.map(readPacketId), [0x06]);
  assert.deepEqual(invalid.events, []);
  assert.deepEqual(invalid.session.player.worldBlocks, beforeInvalid);
});

test("rejects malformed play input and enforces online, banned, and full-room login gates", () => {
  const session = loggedInSession();
  const invalidHeldSlot = advanceSession(session, encodeFrame(concat(encodeVarInt(0x28), Uint8Array.of(0, 9))));
  assert.equal(invalidHeldSlot.close, true);
  assert.match(invalidHeldSlot.reason, /held-item slot out of bounds/);
  const invalidCreativeMarker = advanceSession(session,
    encodeFrame(concat(encodeVarInt(0x2b), Uint8Array.of(0, 36, 2))));
  assert.equal(invalidCreativeMarker.close, true);
  assert.match(invalidCreativeMarker.reason, /invalid creative slot marker/);
  const nonFinitePosition = new Uint8Array(25);
  new DataView(nonFinitePosition.buffer).setFloat64(0, Number.POSITIVE_INFINITY, false);
  const invalidMovement = advanceSession(session,
    encodeFrame(concat(encodeVarInt(0x14), nonFinitePosition)));
  assert.equal(invalidMovement.close, true);
  assert.match(invalidMovement.reason, /non-finite player position/);

  const login = (name, options = {}) => advanceSession(
    advanceSession(createSession(), makeLoginHandshake(), options).session,
    encodeFrame(concat(encodeVarInt(0), encodeString(name))), options
  );
  const duplicate = login("mcsrtester", { onlineNames: ["McsrTester"] });
  assert.equal(duplicate.close, true);
  assert.match(duplicate.reason, /already online/);
  const banned = login("BannedOne", { bannedPlayers: ["bannedone"] });
  assert.equal(banned.close, true);
  assert.match(banned.reason, /banned/);
  const full = advanceSession(createSession(), makeLoginHandshake(), { maxPlayers: 2, onlinePlayers: 2 });
  assert.equal(full.close, true);
  assert.match(full.reason, /server is full/);
});

test("rejects unknown Java protocols explicitly instead of treating them as 1.20.1", () => {
  const handshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(99999), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
  const result = advanceSession(createSession(), handshake);
  assert.equal(result.close, true);
  assert.match(result.reason, /unsupported Java protocol 99999/);
});

test("keeps status reachable in maintenance mode and rejects new login sessions", () => {
  const loginHandshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
  const login = advanceSession(createSession({ maintenance: true }), loginHandshake, { maintenance: true });
  assert.equal(login.close, true);
  assert.match(login.reason, /maintenance mode/);

  const statusHandshake = encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(1)
  ));
  const status = advanceSession(createSession({ maintenance: true }), statusHandshake, { maintenance: true });
  assert.equal(status.close, false);
  assert.equal(status.session.phase, "status");
});

test("closes malformed and oversized frames without throwing from the adapter", () => {
  const malformed = advanceSession(createSession(), Uint8Array.of(0xff, 0xff, 0xff, 0xff, 0x7f));
  assert.equal(malformed.close, true);

  const oversized = advanceSession(createSession(), Uint8Array.of(0x81, 0x40));
  assert.equal(oversized.close, true);
  assert.match(oversized.reason, /frame length/);
});

test("answers a legacy RakNet unconnected ping with a bounded pong", () => {
  const magic = Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  );
  const timestamp = Uint8Array.of(0x01, 0x23, 0x45, 0x67, 0x89, 0xab, 0xcd, 0xef);
  const ping = concatAll(Uint8Array.of(0x01), timestamp, magic, new Uint8Array(8));
  const result = advanceUdpDatagram(ping, {
    motd: "MCSR",
    protocol: 763,
    versionName: "1.20.1",
    maxPlayers: 20,
    onlinePlayers: 3,
    serverGuid: 0x0102030405060708n
  });
  assert.equal(result.drop, false);
  assert.equal(result.writes.length, 1);
  const pong = result.writes[0];
  assert.ok(pong.length <= 1200);
  assert.equal(pong[0], 0x1c);
  assert.deepEqual(pong.subarray(1, 9), timestamp);
  assert.deepEqual(pong.subarray(17, 33), magic);
  assert.equal((pong[33] << 8) | pong[34], pong.length - 35);
  assert.match(new TextDecoder().decode(pong.subarray(35)), /MCPE;MCSR;763;1\.20\.1;3;20;/);
});

test("drops malformed or unsupported UDP datagrams without replying", () => {
  const result = advanceUdpDatagram(Uint8Array.of(0x01, 0x02));
  assert.equal(result.drop, true);
  assert.deepEqual(result.writes, []);

  const badMagic = new Uint8Array(33);
  badMagic[0] = 1;
  assert.match(advanceUdpDatagram(badMagic).reason, /invalid RakNet magic/);
  const tooLongStatus = advanceUdpDatagram(makeRakNetPing(), { motd: "M".repeat(1200) });
  assert.equal(tooLongStatus.drop, true);
  assert.match(tooLongStatus.reason, /UDP status too large/);
});

function loggedInSession(username = "McsrTester") {
  const handshake = advanceSession(createSession(), makeLoginHandshake());
  assert.equal(handshake.close, false);
  const login = advanceSession(handshake.session, encodeFrame(concat(encodeVarInt(0), encodeString(username))));
  assert.equal(login.close, false);
  return login.session;
}

function makeLoginHandshake() {
  return encodeFrame(concatAll(
    encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(2)
  ));
}

function make1202LoginStart(username) {
  return encodeFrame(concatAll(encodeVarInt(0), encodeString(username), deriveJava1201OfflineUuid(username)));
}

function makeBlockDigPacket(x, y, z, status, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, packPosition(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x1d), concatAll(
    encodeVarInt(status), position, Uint8Array.of(1), encodeVarInt(sequence)
  )));
}

function setCreativeHotbarItem(itemId) {
  return encodeFrame(concat(encodeVarInt(0x2b), concatAll(Uint8Array.of(0, 36, 1), encodeVarInt(itemId))));
}

function interactWithEntity(entityId, action = 0) {
  return encodeFrame(concat(encodeVarInt(0x10), concatAll(
    encodeVarInt(entityId), encodeVarInt(action), ...(action === 0 ? [encodeVarInt(0)] : []), Uint8Array.of(0)
  )));
}

function makeBlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, packPosition(x, y, z), false);
  const cursor = new Uint8Array(12);
  return encodeFrame(concat(encodeVarInt(0x31), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), cursor, Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function packPosition(x, y, z) {
  return (BigInt(x & 0x3ffffff) << 38n) | (BigInt(z & 0x3ffffff) << 12n) | BigInt(y & 0xfff);
}

function makeRakNetPing() {
  const magic = Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  );
  return concatAll(Uint8Array.of(1), new Uint8Array(8), magic, new Uint8Array(8));
}

function encodeFrame(payload) {
  return concat(encodeVarInt(payload.length), payload);
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
}

function encodeF64(value) {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setFloat64(0, value, false);
  return bytes;
}

function encodeVarInt(value) {
  const bytes = [];
  let n = value | 0;
  while ((n & ~0x7f) !== 0) {
    bytes.push((n & 0x7f) | 0x80);
    n >>>= 7;
  }
  bytes.push(n);
  return Uint8Array.from(bytes);
}

function decodeVarInt(bytes, start) {
  let value = 0;
  let index = 0;
  while (true) {
    const byte = bytes[start + index];
    value |= (byte & 0x7f) << (7 * index);
    index++;
    if ((byte & 0x80) === 0) return { value, next: start + index };
  }
}

function readPacketId(frame) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.value, frame.byteLength - frameLength.next);
  return decodeVarInt(frame, frameLength.next).value;
}

function readPacketBody(frame) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.value, frame.byteLength - frameLength.next);
  const packet = decodeVarInt(frame, frameLength.next);
  return frame.subarray(packet.next);
}

function readFirstChunkBiomeId(body) {
  const cursor = { offset: 8 };
  assert.equal(readNbtU8(body, cursor), 10, "chunk heightmaps start with a compound");
  readNbtCompound(body, cursor);
  const sectionLength = decodeVarInt(body, cursor.offset);
  const sectionEnd = sectionLength.next + sectionLength.value;
  assert.ok(sectionEnd <= body.byteLength, "chunk section data is complete");
  const section = body.subarray(sectionLength.next, sectionEnd);
  const offset = { offset: 2 };
  assert.equal(readNbtU8(section, offset), 0, "flat-world air block palette is single-valued");
  const blockState = decodeVarInt(section, offset.offset);
  offset.offset = blockState.next;
  const blockWordCount = decodeVarInt(section, offset.offset);
  offset.offset = blockWordCount.next + blockWordCount.value * 8;
  assert.equal(readNbtU8(section, offset), 0, "biome palette is single-valued");
  const biomeId = decodeVarInt(section, offset.offset);
  return biomeId.value;
}

function readProtocolString(bytes, offset) {
  const length = decodeVarInt(bytes, offset);
  const end = length.next + length.value;
  assert.ok(end <= bytes.byteLength, "protocol string is fully present in the packet");
  return { value: new TextDecoder().decode(bytes.subarray(length.next, end)), next: end };
}

function readNbtRoot(bytes, offset) {
  const cursor = { offset };
  assert.equal(readNbtU8(bytes, cursor), 10, "network codec root is a compound");
  const rootName = readNbtString(bytes, cursor);
  const root = readNbtCompound(bytes, cursor);
  return { value: { [rootName]: root }, next: cursor.offset };
}

function readNbtAnonymousCompound(bytes, cursor) {
  assert.equal(readNbtU8(bytes, cursor), 10, "registry entry root is an anonymous compound");
  return { value: readNbtCompound(bytes, cursor), next: cursor.offset };
}

function readNbtCompound(bytes, cursor) {
  const result = {};
  while (true) {
    const type = readNbtU8(bytes, cursor);
    if (type === 0) return result;
    const name = readNbtString(bytes, cursor);
    result[name] = readNbtPayload(bytes, cursor, type);
  }
}

function readNbtPayload(bytes, cursor, type) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const offset = cursor.offset;
  if (type === 1) { needNbt(bytes, cursor, 1); cursor.offset++; return view.getInt8(offset); }
  if (type === 2) { needNbt(bytes, cursor, 2); cursor.offset += 2; return view.getInt16(offset, false); }
  if (type === 3) { needNbt(bytes, cursor, 4); cursor.offset += 4; return view.getInt32(offset, false); }
  if (type === 4) { needNbt(bytes, cursor, 8); cursor.offset += 8; return view.getBigInt64(offset, false); }
  if (type === 5) { needNbt(bytes, cursor, 4); cursor.offset += 4; return view.getFloat32(offset, false); }
  if (type === 6) { needNbt(bytes, cursor, 8); cursor.offset += 8; return view.getFloat64(offset, false); }
  if (type === 7 || type === 11 || type === 12) {
    const count = readNbtI32(bytes, cursor);
    const width = type === 7 ? 1 : type === 11 ? 4 : 8;
    assert.ok(count >= 0 && count <= 1_000_000, "NBT array length is bounded");
    needNbt(bytes, cursor, count * width);
    const values = [];
    for (let index = 0; index < count; index++) {
      const at = cursor.offset + index * width;
      values.push(type === 7 ? view.getInt8(at) : type === 11 ? view.getInt32(at, false) : view.getBigInt64(at, false));
    }
    cursor.offset += count * width;
    return values;
  }
  if (type === 8) return readNbtString(bytes, cursor);
  if (type === 9) {
    const elementType = readNbtU8(bytes, cursor);
    const count = readNbtI32(bytes, cursor);
    assert.ok(count >= 0 && count <= 1_000_000, "NBT list length is bounded");
    return Array.from({ length: count }, () => readNbtPayload(bytes, cursor, elementType));
  }
  if (type === 10) return readNbtCompound(bytes, cursor);
  assert.fail(`unsupported NBT tag type ${type}`);
}

function readNbtU8(bytes, cursor) {
  needNbt(bytes, cursor, 1);
  return bytes[cursor.offset++];
}

function readNbtI32(bytes, cursor) {
  needNbt(bytes, cursor, 4);
  const result = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getInt32(cursor.offset, false);
  cursor.offset += 4;
  return result;
}

function readNbtString(bytes, cursor) {
  needNbt(bytes, cursor, 2);
  const length = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint16(cursor.offset, false);
  cursor.offset += 2;
  needNbt(bytes, cursor, length);
  const value = new TextDecoder().decode(bytes.subarray(cursor.offset, cursor.offset + length));
  cursor.offset += length;
  return value;
}

function needNbt(bytes, cursor, length) {
  assert.ok(length >= 0 && cursor.offset + length <= bytes.byteLength, "NBT payload is complete");
}

function concat(left, right) {
  const bytes = new Uint8Array(left.length + right.length);
  bytes.set(left, 0);
  bytes.set(right, left.length);
  return bytes;
}

function concatAll(...chunks) {
  return chunks.reduce((combined, chunk) => concat(combined, chunk), new Uint8Array(0));
}
