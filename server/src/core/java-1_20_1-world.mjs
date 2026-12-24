const encoder = new TextEncoder();
import itemBlockStates from "./data/java-1.20.1-item-block-states.json" with { type: "json" };
import networkRegistryData from "./data/java-1.20.1-network-registries.json" with { type: "json" };
import networkRegistryData764 from "./data/java-1.20.2-network-registries.json" with { type: "json" };

const DIMENSION = "minecraft:overworld";
const WORLD_NAME = "mcsr:overworld";
const SKY_LIGHT = new Uint8Array(2048).fill(0xff);
const SECTION_COUNT = 24;
const MIN_LIGHT_SECTION = -5;
const MAX_LIGHT_SECTION = 20;
const SKY_MASK = bitRange(4 - MIN_LIGHT_SECTION, 20 - MIN_LIGHT_SECTION);
const EMPTY_SKY_MASK = bitRange(0, 3 - MIN_LIGHT_SECTION);
const EMPTY_BLOCK_MASK = bitRange(0, MAX_LIGHT_SECTION - MIN_LIGHT_SECTION);
const FLOAT_REGISTRY_FIELDS = new Set([
  "minecraft:dimension_type.ambient_light",
  "minecraft:damage_type.exhaustion",
  "minecraft:trim_material.item_model_index",
  "minecraft:worldgen/biome.downfall",
  "minecraft:worldgen/biome.temperature"
]);
const DOUBLE_REGISTRY_FIELDS = new Set([
  "minecraft:dimension_type.coordinate_scale",
  "minecraft:worldgen/biome.effects.mood_sound.offset"
]);
const LONG_REGISTRY_FIELDS = new Set(["minecraft:dimension_type.fixed_time"]);
const CONFIGURATION_PROTOCOLS = new Set([764, 765]);
const PROTOCOL_765_PACKET_IDS = new Map([
  [0x50, 0x52], // update view position
  [0x52, 0x54], // spawn position
  [0x54, 0x56], // entity metadata
  [0x6b, 0x6d]  // entity teleport
]);
const cachedFlatChunkTails = new Map();
const cachedInitialChunks = new Map();

export function createJava1201LoginPackets(username, options = {}) {
  const uuid = deriveJava1201OfflineUuid(username);
  const entityId = Number.isInteger(options.entityId) ? Math.max(1, options.entityId & 0x7fffffff) : 1;
  const worldBlocks = options.worldBlocks && typeof options.worldBlocks === "object" ? options.worldBlocks : {};
  const protocolVersion = options.protocolVersion ?? 763;
  const spawnYaw = Number.isFinite(options.spawnYaw) ? options.spawnYaw : 0;
  const spawnPitch = Number.isFinite(options.spawnPitch) ? options.spawnPitch : 0;

  const join = new Writer();
  join.i32(entityId);
  join.u8(0); // hardcore
  join.u8(1); // creative
  join.i8(-1); // previous game mode
  join.varInt(1);
  join.mcString(DIMENSION);
  join.raw(encodeDimensionRegistry());
  join.mcString(DIMENSION);
  join.mcString(WORLD_NAME);
  join.i64(0n);
  join.varInt(20);
  join.varInt(2);
  join.varInt(2);
  join.u8(0); // reduced debug info
  join.u8(1); // enable respawn screen
  join.u8(0); // debug world
  join.u8(1); // flat world
  join.u8(0); // no death location
  join.varInt(0); // portal cooldown

  const packets763 = [
    encodePacket(0x28, join.finish()),
    encodePacket(0x6b, encodeFeatureFlags()),
    encodePacket(0x0c, Uint8Array.of(2, 0)),
    encodePacket(0x34, encodeAbilities()),
    encodePacket(0x57, encodeHealth()),
    encodePacket(0x50, encodeSpawnPosition()),
    encodePacket(0x4e, encodeChunkCoordinates(0, 0)),
    encodePacket(0x4f, encodeVarInt(2)),
    encodePacket(0x5c, encodeVarInt(2)),
    ...initialChunks(worldBlocks, CONFIGURATION_PROTOCOLS.has(protocolVersion) ? 39 : 0),
    ...(options.entities ?? []).filter((entity) => entity.alive !== false)
      .flatMap(createJava1201SheepSpawnPackets),
    encodePacket(0x3c, encodeInitialPosition(spawnYaw, spawnPitch))
  ];
  const packets = CONFIGURATION_PROTOCOLS.has(protocolVersion)
    ? addJava1202ChunkBatch(packets763.filter((packet) => readEncodedPacketId(packet) !== 0x6b)
      .map((packet) => translateJava1201PacketTo764(packet, entityId)))
    : packets763;

  return { packets, uuid, player: {
    username, uuid: bytesToHex(uuid), entityId, gameMode: 1, x: 0.5, y: 65, z: 0.5, yaw: spawnYaw, pitch: spawnPitch,
    chunkCenterX: 0, chunkCenterZ: 0, loadedChunks: initialChunkKeys(), worldBlocks: {}, protocolVersion,
    hotbar: Array(9).fill(0), selectedHotbar: 0
  } };
}

function addJava1202ChunkBatch(packets) {
  const firstChunk = packets.findIndex((packet) => readEncodedPacketId(packet) === 0x25);
  if (firstChunk < 0) throw new Error("Java 1.20.2 login is missing chunk data");
  packets.splice(firstChunk, 0, encodePacket(0x0d, new Uint8Array(0)));
  packets.splice(firstChunk + 10, 0, encodePacket(0x0c, encodeVarInt(9)));
  return packets;
}

export function createJava1202ConfigurationPackets() {
  return createModernConfigurationPackets(7);
}

export function createJava1203ConfigurationPackets() {
  return createModernConfigurationPackets(8);
}

function createModernConfigurationPackets(featureFlagsPacketId) {
  const codec = encodeDimensionRegistry(networkRegistryData764);
  // Configuration Registry Data uses an unnamed NBT compound root.
  const anonymousCodec = new Uint8Array(codec.byteLength - 2);
  anonymousCodec[0] = codec[0];
  anonymousCodec.set(codec.subarray(3), 1);
  return [
    encodePacket(0x05, anonymousCodec),
    encodePacket(featureFlagsPacketId, encodeFeatureFlags()),
    encodePacket(0x02, new Uint8Array(0))
  ];
}

export function createJava1202PlayerInfoAddPacket(player) {
  const body = new Writer();
  body.u8(0x1d); // add profile, set game mode, listed, and latency
  body.varInt(1);
  body.raw(uuidFromString(player.uuid));
  body.mcString(player.username);
  body.varInt(0); // profile properties
  body.varInt(1); // creative
  body.varInt(1); // listed
  body.varInt(0); // latency
  return encodePacket(0x3c, body.finish());
}

export function createJava1202NamedPlayerSpawnPacket(player) {
  const body = new Writer();
  body.varInt(player.entityId);
  body.raw(uuidFromString(player.uuid));
  body.varInt(122); // minecraft:player in protocol 764's entity registry
  body.f64(player.x);
  body.f64(player.y);
  body.f64(player.z);
  body.i8(angleByte(player.pitch));
  body.i8(angleByte(player.yaw));
  body.i8(angleByte(player.yaw));
  body.varInt(0);
  body.i16(0); body.i16(0); body.i16(0);
  return encodePacket(0x01, body.finish());
}

export function createJava1201WorldEntities() {
  return [
    { entityId: 0x7fff0001, uuid: "8bf75f5f-1b02-4ab0-aaf9-1020d7100001", type: "sheep",
      x: 2.5, y: 65, z: 0.5, health: 8, baby: false, sheared: false, fed: false, alive: true },
    { entityId: 0x7fff0002, uuid: "8bf75f5f-1b02-4ab0-aaf9-1020d7100002", type: "sheep",
      x: 4.5, y: 65, z: 0.5, health: 8, baby: false, sheared: false, fed: false, alive: true }
  ];
}

export function createJava1201ChunkPacket(chunkX, chunkZ, blockOverrides = {}, biomeId = 0) {
  const hasOverrides = Object.keys(blockOverrides).length > 0;
  const initialKey = `${chunkX},${chunkZ}`;
  const isInitialChunk = Math.abs(chunkX) <= 1 && Math.abs(chunkZ) <= 1;
  if (!hasOverrides && isInitialChunk) {
    const cached = cachedInitialChunks.get(`${initialKey},${biomeId}`);
    if (cached) return cached;
  }

  const packet = new Writer();
  packet.i32(chunkX);
  packet.i32(chunkZ);
  if (hasOverrides) {
    packet.raw(encodeChunkTail(chunkX, chunkZ, blockOverrides, biomeId));
  } else {
    if (!cachedFlatChunkTails.has(biomeId)) cachedFlatChunkTails.set(biomeId, encodeChunkTail(0, 0, {}, biomeId));
    packet.raw(cachedFlatChunkTails.get(biomeId));
  }
  const encoded = encodePacket(0x24, packet.finish());
  if (!hasOverrides && isInitialChunk) cachedInitialChunks.set(`${initialKey},${biomeId}`, encoded);
  return encoded;
}

function encodeChunkTail(chunkX, chunkZ, blockOverrides, biomeId = 0) {
  const sections = new Writer();
  for (let sectionY = -4; sectionY < 20; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    writePalettedContainer(sections, values, 4096, 4, 15);
    writeSingleValuedContainer(sections, biomeId);
  }

  const packet = new Writer();
  packet.raw(encodeHeightmaps());
  const chunkData = sections.finish();
  packet.varInt(chunkData.byteLength);
  packet.raw(chunkData);
  packet.varInt(0); // block entities
  packet.varInt(1); packet.i64(SKY_MASK);
  packet.varInt(0); // block light mask
  packet.varInt(1); packet.i64(EMPTY_SKY_MASK);
  packet.varInt(1); packet.i64(EMPTY_BLOCK_MASK);
  packet.varInt(17);
  for (let index = 0; index < 17; index++) {
    packet.varInt(SKY_LIGHT.byteLength);
    packet.raw(SKY_LIGHT);
  }
  packet.varInt(0); // block light arrays
  return packet.finish();
}

export function createJava1201BlockChangePacket(x, y, z, blockStateId) {
  const body = new Writer();
  body.i64(packPosition(x, y, z));
  body.varInt(blockStateId);
  return encodePacket(0x0a, body.finish());
}

export function createJava1201PlayerInfoAddPacket(player) {
  const body = new Writer();
  body.u8(0x01); // add_player action
  body.varInt(1);
  body.raw(uuidFromString(player.uuid));
  body.mcString(player.username);
  body.varInt(0); // profile properties
  return encodePacket(0x3a, body.finish());
}

export function createJava1201NamedPlayerSpawnPacket(player) {
  const body = new Writer();
  body.varInt(player.entityId);
  body.raw(uuidFromString(player.uuid));
  body.f64(player.x);
  body.f64(player.y);
  body.f64(player.z);
  body.i8(angleByte(player.yaw));
  body.i8(angleByte(player.pitch));
  return encodePacket(0x03, body.finish());
}

export function createJava1201PlayerRemovePacket(uuid) {
  const body = new Writer();
  body.varInt(1);
  body.raw(uuidFromString(uuid));
  return encodePacket(0x39, body.finish());
}

export function createJava1201EntityDestroyPacket(entityId) {
  const body = new Writer();
  body.varInt(1);
  body.varInt(entityId);
  return encodePacket(0x3e, body.finish());
}

export function createJava1201SheepSpawnPackets(sheep) {
  const body = new Writer();
  body.varInt(sheep.entityId);
  body.raw(uuidFromString(sheep.uuid));
  body.varInt(82); // minecraft:sheep in protocol 763's entity_type registry
  body.f64(sheep.x);
  body.f64(sheep.y);
  body.f64(sheep.z);
  body.i8(0); // pitch
  body.i8(0); // yaw
  body.i8(0); // head yaw
  body.varInt(0); // object data
  body.i16(0); body.i16(0); body.i16(0); // velocity
  const packets = [encodePacket(0x01, body.finish())];
  const metadata = createJava1201SheepMetadataPacket(sheep);
  if (metadata) packets.push(metadata);
  return packets;
}

export function createJava1201SheepMetadataPacket(sheep) {
  if (sheep.baby !== true && sheep.sheared !== true && sheep.health === 8) return null;
  const metadata = new Writer();
  metadata.varInt(sheep.entityId);
  if (sheep.health !== 8) { metadata.u8(9); metadata.varInt(3); metadata.f32(sheep.health); }
  if (sheep.baby === true) { metadata.u8(16); metadata.varInt(8); metadata.u8(1); }
  if (sheep.sheared === true) { metadata.u8(17); metadata.varInt(0); metadata.u8(0x10); }
  metadata.u8(0xff);
  return encodePacket(0x52, metadata.finish());
}

export function createJava1201EntityStatusPacket(entityId, status) {
  const body = new Writer();
  body.i32(entityId);
  body.i8(status);
  return encodePacket(0x1c, body.finish());
}

export function createJava1201EntityTeleportPacket(player) {
  const body = new Writer();
  body.varInt(player.entityId);
  body.f64(player.x);
  body.f64(player.y);
  body.f64(player.z);
  body.i8(angleByte(player.yaw));
  body.i8(angleByte(player.pitch));
  body.u8(1);
  return encodePacket(0x68, body.finish());
}

export function createJava1201DisconnectPacket(reason) {
  const body = new Writer();
  body.mcString(JSON.stringify({ text: reason }));
  return encodePacket(0x1a, body.finish());
}

export function createJava1201ChunkWindow(centerX, centerZ, loadedKeys = [], blockOverrides = {}, biomeId = 0) {
  const loaded = new Set(loadedKeys);
  const writes = [];
  for (let z = centerZ - 1; z <= centerZ + 1; z++) {
    for (let x = centerX - 1; x <= centerX + 1; x++) {
      const key = `${x},${z}`;
      if (loaded.has(key)) continue;
      writes.push(createJava1201ChunkPacket(x, z, blockOverrides, biomeId));
      loaded.add(key);
    }
  }
  return { writes, loadedKeys: [...loaded] };
}

export function java1201BlockStateForItem(itemId) {
  return Number(itemBlockStates[itemId] ?? 0);
}

export function decodeJava1201Position(bytes, offset = 0) {
  if (offset + 8 > bytes.byteLength) throw new Error("truncated block position");
  const packed = new DataView(bytes.buffer, bytes.byteOffset + offset, 8).getBigInt64(0, false);
  return {
    x: signExtend(Number((packed >> 38n) & 0x3ffffffn), 26),
    z: signExtend(Number((packed >> 12n) & 0x3ffffffn), 26),
    y: signExtend(Number(packed & 0xfffn), 12),
    next: offset + 8
  };
}

export function encodeJava1201Position(x, y, z) {
  return packPosition(x, y, z);
}

function initialChunks(blockOverrides, biomeId = 0) {
  const chunks = [];
  for (let z = -1; z <= 1; z++) {
    for (let x = -1; x <= 1; x++) chunks.push(createJava1201ChunkPacket(x, z, blockOverrides, biomeId));
  }
  return chunks;
}

function initialChunkKeys() {
  const result = [];
  for (let z = -1; z <= 1; z++) for (let x = -1; x <= 1; x++) result.push(`${x},${z}`);
  return result;
}

function encodeFeatureFlags() {
  const writer = new Writer();
  writer.varInt(1);
  writer.mcString("minecraft:vanilla");
  return writer.finish();
}

function encodeAbilities() {
  const writer = new Writer();
  writer.u8(0x0d); // invulnerable, may fly, creative
  writer.f32(0.05);
  writer.f32(0.1);
  return writer.finish();
}

function encodeHealth() {
  const writer = new Writer();
  writer.f32(20);
  writer.varInt(20);
  writer.f32(5);
  return writer.finish();
}

function encodeSpawnPosition() {
  const writer = new Writer();
  writer.i64(packPosition(0, 64, 0));
  writer.f32(0);
  return writer.finish();
}

function encodeInitialPosition(yaw = 0, pitch = 0) {
  const writer = new Writer();
  writer.f64(0.5);
  writer.f64(65);
  writer.f64(0.5);
  writer.f32(yaw);
  writer.f32(pitch);
  writer.u8(0);
  writer.varInt(1);
  return writer.finish();
}

export function translateJava1201PacketTo764(frame, entityId = 1) {
  const packetId = readEncodedPacketId(frame);
  const length = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, length.next);
  const body = frame.subarray(encodedId.next);
  if (packetId === 0x28) return encodePacket(0x29, encodeJava1202JoinGame(entityId));
  const mappedIds = new Map([
    [0x01, 0x01], [0x03, 0x01], [0x06, 0x05], [0x0a, 0x09], [0x0c, 0x0b],
    [0x1a, 0x1b], [0x1c, 0x1d], [0x1e, 0x1f], [0x23, 0x24], [0x24, 0x25],
    [0x34, 0x36], [0x39, 0x3b], [0x3e, 0x40], [0x3c, 0x3e], [0x4e, 0x50],
    [0x4f, 0x51], [0x50, 0x52], [0x52, 0x54], [0x57, 0x59], [0x5c, 0x5e],
    [0x68, 0x6b]
  ]);
  const mappedId = mappedIds.get(packetId);
  if (mappedId === undefined) throw new Error(`no Java 1.20.2 outbound mapping for Java 1.20.1 packet ${packetId}`);
  if (packetId === 0x03) return encodePacket(0x01, encodeJava1202PlayerSpawn(body));
  if (packetId === 0x24) return encodePacket(mappedId, removeNbtRootName(body, 8));
  return encodePacket(mappedId, body);
}

/** Translate the shared 1.20.1 packet representation to Java protocol 765. */
export function translateJava1201PacketTo765(frame, entityId = 1) {
  return translateJava764PacketTo765(translateJava1201PacketTo764(frame, entityId));
}

export function translateJava764PacketTo765(frame) {
  const length = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, length.next);
  const packetId = encodedId.value;
  return encodePacket(PROTOCOL_765_PACKET_IDS.get(packetId) ?? packetId, frame.subarray(encodedId.next));
}

function removeNbtRootName(body, offset) {
  if (offset + 3 > body.byteLength || body[offset] !== 10 || body[offset + 1] !== 0 || body[offset + 2] !== 0) {
    throw new Error("invalid Java 1.20.1 chunk heightmap NBT root");
  }
  const converted = new Uint8Array(body.byteLength - 2);
  converted.set(body.subarray(0, offset + 1), 0);
  converted.set(body.subarray(offset + 3), offset + 1);
  return converted;
}

function encodeJava1202JoinGame(entityId) {
  const body = new Writer();
  body.i32(entityId);
  body.u8(0); // not hardcore
  body.varInt(1);
  body.mcString(DIMENSION);
  body.varInt(20);
  body.varInt(2);
  body.varInt(2);
  body.u8(0); // reduced debug information
  body.u8(1); // respawn screen enabled
  body.u8(0); // limited crafting disabled
  body.mcString(DIMENSION);
  body.mcString(WORLD_NAME);
  body.i64(0n);
  body.u8(1); // creative
  body.i8(-1); // previous game mode
  body.u8(0); // not a debug world
  body.u8(1); // flat world
  body.u8(0); // no death location
  body.varInt(0); // portal cooldown
  return body.finish();
}

function encodeJava1202PlayerSpawn(oldBody) {
  const sourceId = readVarIntAt(oldBody, 0);
  let cursor = sourceId.next;
  if (cursor + 16 + 24 + 2 > oldBody.byteLength) throw new Error("truncated Java player spawn packet");
  const body = new Writer();
  body.varInt(sourceId.value);
  body.raw(oldBody.subarray(cursor, cursor + 16)); cursor += 16;
  body.varInt(122); // minecraft:player
  body.raw(oldBody.subarray(cursor, cursor + 24)); cursor += 24;
  const yaw = oldBody[cursor];
  const pitch = oldBody[cursor + 1];
  body.u8(pitch);
  body.u8(yaw);
  body.u8(yaw);
  body.varInt(0);
  body.i16(0); body.i16(0); body.i16(0);
  return body.finish();
}

function readEncodedPacketId(frame) {
  const length = readVarIntAt(frame, 0);
  if (length.next + length.value !== frame.byteLength) throw new Error("invalid encoded packet frame");
  return readVarIntAt(frame, length.next).value;
}

function readVarIntAt(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    const position = offset + index;
    if (position >= bytes.byteLength) throw new Error("truncated encoded packet VarInt");
    const byte = bytes[position];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: position + 1 };
  }
  throw new Error("encoded packet VarInt is too long");
}

function encodeChunkCoordinates(x, z) {
  const writer = new Writer();
  writer.varInt(x);
  writer.varInt(z);
  return writer.finish();
}

function encodeHeightmaps() {
  const valuesPerLong = Math.floor(64 / 9);
  const packed = new BigInt64Array(Math.ceil(256 / valuesPerLong));
  for (let index = 0; index < 256; index++) {
    const longIndex = Math.floor(index / valuesPerLong);
    const shift = BigInt((index % valuesPerLong) * 9);
    packed[longIndex] |= BigInt(129) << shift;
  }

  const writer = new Writer();
  writer.u8(10); writer.string("");
  writeLongArrayTag(writer, "MOTION_BLOCKING", packed);
  writeLongArrayTag(writer, "WORLD_SURFACE", packed);
  writer.u8(0);
  return writer.finish();
}

function sectionData(sectionY, chunkX, chunkZ, blockOverrides) {
  const values = new Uint16Array(4096);
  if (sectionY >= 0 && sectionY <= 2) values.fill(1);
  if (sectionY === 3) {
    values.fill(1);
    for (let y = 13; y < 16; y++) for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) values[(y << 8) | (z << 4) | x] = 10;
  }
  if (sectionY === 4) {
    for (let z = 0; z < 16; z++) for (let x = 0; x < 16; x++) values[(z << 4) | x] = 9;
  }
  for (const [key, state] of Object.entries(blockOverrides)) {
    const point = parseBlockKey(key);
    if (!point || (point.x >> 4) !== chunkX || (point.z >> 4) !== chunkZ || (point.y >> 4) !== sectionY) continue;
    const localX = point.x & 15;
    const localY = point.y & 15;
    const localZ = point.z & 15;
    values[(localY << 8) | (localZ << 4) | localX] = state;
  }
  return values;
}

function writeSingleValuedContainer(writer, value) {
  writer.u8(0);
  writer.varInt(value);
  writer.varInt(0);
}

function writePalettedContainer(writer, values, count, minimumBits, globalBits) {
  const palette = [...new Set(values)];
  if (palette.length === 1) {
    writer.u8(0);
    writer.varInt(palette[0]);
    writer.varInt(0);
    return;
  }
  const bits = Math.max(minimumBits, Math.ceil(Math.log2(palette.length)));
  const localPalette = bits <= 8;
  writer.u8(localPalette ? bits : globalBits);
  if (localPalette) {
    writer.varInt(palette.length);
    for (const state of palette) writer.varInt(state);
  }
  const valuesPerLong = Math.floor(64 / bits);
  const packedBits = localPalette ? bits : globalBits;
  const packedValuesPerLong = Math.floor(64 / packedBits);
  const words = new BigInt64Array(Math.ceil(count / packedValuesPerLong));
  const mask = (1n << BigInt(packedBits)) - 1n;
  const paletteIndices = localPalette ? new Map(palette.map((state, index) => [state, index])) : null;
  for (let index = 0; index < count; index++) {
    const value = localPalette ? paletteIndices.get(values[index]) : values[index];
    const wordIndex = Math.floor(index / packedValuesPerLong);
    const shift = BigInt((index % packedValuesPerLong) * packedBits);
    words[wordIndex] |= (BigInt(value) & mask) << shift;
  }
  writer.varInt(words.length);
  for (const word of words) writer.i64(word);
}

function parseBlockKey(value) {
  const match = /^(-?\d+),(-?\d+),(-?\d+)$/.exec(value);
  return match ? { x: Number(match[1]), y: Number(match[2]), z: Number(match[3]) } : null;
}

function encodeDimensionRegistry(registryData = networkRegistryData) {
  const writer = new Writer();
  writer.u8(10); writer.string("");
  for (const registry of Object.values(registryData.registries)) {
    writeNetworkRegistry(writer, registry);
  }
  writer.u8(0);
  return writer.finish();
}

function writeNetworkRegistry(writer, registry) {
  nbtCompoundTag(writer, registry.type, (out) => {
    nbtStringTag(out, "type", registry.type);
    nbtListTag(out, "value", 10, (list) => {
      list.i32(registry.value.length);
      for (const entry of registry.value) {
        nbtCompoundContents(list, (compound) => {
          nbtStringTag(compound, "name", entry.name);
          nbtIntTag(compound, "id", entry.id);
          nbtCompoundTag(compound, "element", (element) =>
            writeNbtCompoundContents(element, entry.element, registry.type, ""));
        });
      }
    });
  });
}

function writeNbtCompoundContents(writer, value, registryType, parentPath) {
  for (const [name, item] of Object.entries(value)) {
    const path = parentPath ? `${parentPath}.${name}` : name;
    writeNbtNamedValue(writer, name, item, registryType, path);
  }
}

function writeNbtNamedValue(writer, name, value, registryType, path) {
  if (Array.isArray(value)) {
    const elementType = value.length === 0 ? 0 : nbtTypeFor(value[0], registryType, path);
    nbtListTag(writer, name, elementType, (list) => {
      list.i32(value.length);
      for (const item of value) writeNbtPayload(list, elementType, item, registryType, path);
    });
    return;
  }
  if (value && typeof value === "object") {
    nbtCompoundTag(writer, name, (compound) => writeNbtCompoundContents(compound, value, registryType, path));
    return;
  }
  const type = nbtTypeFor(value, registryType, path);
  writer.u8(type);
  writer.string(name);
  writeNbtPayload(writer, type, value, registryType, path);
}

function nbtTypeFor(value, registryType, path) {
  if (FLOAT_REGISTRY_FIELDS.has(`${registryType}.${path}`)) return 5;
  if (DOUBLE_REGISTRY_FIELDS.has(`${registryType}.${path}`)) return 6;
  if (LONG_REGISTRY_FIELDS.has(`${registryType}.${path}`)) return 4;
  if (typeof value === "string") return 8;
  if (typeof value === "boolean") return 1;
  if (Array.isArray(value)) return 9;
  if (value && typeof value === "object") return 10;
  if (typeof value === "number") return Number.isInteger(value) ? 3 : 6;
  throw new TypeError(`unsupported NBT value at ${registryType}.${path}`);
}

function writeNbtPayload(writer, type, value, registryType, path) {
  if (type === 8) { writer.string(value); return; }
  if (type === 1) { writer.i8(value ? 1 : 0); return; }
  if (type === 3) { writer.i32(value); return; }
  if (type === 4) { writer.i64(BigInt(value)); return; }
  if (type === 5) { writer.f32(value); return; }
  if (type === 6) { writer.f64(value); return; }
  if (type === 10) {
    writeNbtCompoundContents(writer, value, registryType, path);
    writer.u8(0);
    return;
  }
  if (type === 9) {
    const elementType = value.length === 0 ? 0 : nbtTypeFor(value[0], registryType, path);
    writer.u8(elementType);
    writer.i32(value.length);
    for (const item of value) writeNbtPayload(writer, elementType, item, registryType, path);
    return;
  }
  throw new TypeError(`unsupported NBT tag ${type} at ${registryType}.${path}`);
}

function nbtCompoundTag(writer, name, writeContents) {
  writer.u8(10); writer.string(name); writeContents(writer); writer.u8(0);
}

function nbtCompoundContents(writer, writeContents) {
  writeContents(writer);
  writer.u8(0);
}

function nbtStringTag(writer, name, value) {
  writer.u8(8); writer.string(name); writer.string(value);
}

function nbtByteTag(writer, name, value) {
  writer.u8(1); writer.string(name); writer.i8(value);
}

function nbtIntTag(writer, name, value) {
  writer.u8(3); writer.string(name); writer.i32(value);
}

function nbtFloatTag(writer, name, value) {
  writer.u8(5); writer.string(name); writer.f32(value);
}

function nbtDoubleTag(writer, name, value) {
  writer.u8(6); writer.string(name); writer.f64(value);
}

function nbtListTag(writer, name, elementType, writeList) {
  writer.u8(9); writer.string(name); writer.u8(elementType); writeList(writer);
}

function nbtListStringTag(writer, name, values) {
  writer.u8(9); writer.string(name); writer.u8(8); writer.i32(values.length);
  for (const value of values) writer.string(value);
}

function writeLongArrayTag(writer, name, values) {
  writer.u8(12); writer.string(name); writer.i32(values.length);
  for (const value of values) writer.i64(value);
}

export function deriveJava1201OfflineUuid(username) {
  const bytes = md5(encoder.encode(`OfflinePlayer:${username}`));
  bytes[6] = (bytes[6] & 0x0f) | 0x30;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return bytes;
}

function md5(input) {
  const paddedLength = Math.ceil((input.byteLength + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLength);
  padded.set(input);
  padded[input.byteLength] = 0x80;
  const bitLength = BigInt(input.byteLength) * 8n;
  for (let index = 0; index < 8; index++) padded[paddedLength - 8 + index] = Number((bitLength >> BigInt(index * 8)) & 0xffn);

  const shifts = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
  ];
  const constants = new Uint32Array(64);
  for (let index = 0; index < constants.length; index++) {
    constants[index] = Math.floor(Math.abs(Math.sin(index + 1)) * 0x100000000) >>> 0;
  }
  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  for (let block = 0; block < padded.length; block += 64) {
    const words = new Uint32Array(16);
    for (let index = 0; index < 16; index++) {
      const offset = block + index * 4;
      words[index] = padded[offset] | (padded[offset + 1] << 8) | (padded[offset + 2] << 16) | (padded[offset + 3] << 24);
    }
    let a = a0;
    let b = b0;
    let c = c0;
    let d = d0;
    for (let index = 0; index < 64; index++) {
      let nonlinear;
      let wordIndex;
      if (index < 16) {
        nonlinear = (b & c) | (~b & d);
        wordIndex = index;
      } else if (index < 32) {
        nonlinear = (d & b) | (~d & c);
        wordIndex = (5 * index + 1) & 15;
      } else if (index < 48) {
        nonlinear = b ^ c ^ d;
        wordIndex = (3 * index + 5) & 15;
      } else {
        nonlinear = c ^ (b | ~d);
        wordIndex = (7 * index) & 15;
      }
      const sum = (a + nonlinear + constants[index] + words[wordIndex]) >>> 0;
      const shift = shifts[index];
      const rotated = ((sum << shift) | (sum >>> (32 - shift))) >>> 0;
      const nextB = (b + rotated) >>> 0;
      a = d;
      d = c;
      c = b;
      b = nextB;
    }
    a0 = (a0 + a) >>> 0;
    b0 = (b0 + b) >>> 0;
    c0 = (c0 + c) >>> 0;
    d0 = (d0 + d) >>> 0;
  }

  const digest = new Uint8Array(16);
  for (const [index, word] of [a0, b0, c0, d0].entries()) {
    for (let byte = 0; byte < 4; byte++) digest[index * 4 + byte] = (word >>> (byte * 8)) & 0xff;
  }
  return digest;
}

function bytesToHex(bytes) {
  const value = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${value.slice(0, 8)}-${value.slice(8, 12)}-${value.slice(12, 16)}-${value.slice(16, 20)}-${value.slice(20)}`;
}

function uuidFromString(value) {
  const normalized = value.replace(/-/g, "");
  if (!/^[0-9a-f]{32}$/i.test(normalized)) throw new TypeError("invalid player UUID");
  const bytes = new Uint8Array(16);
  for (let index = 0; index < 16; index++) bytes[index] = Number.parseInt(normalized.slice(index * 2, index * 2 + 2), 16);
  return bytes;
}

function angleByte(value) {
  return (Math.floor((value % 360) * 256 / 360) & 0xff);
}

function packPosition(x, y, z) {
  return (BigInt(x & 0x3ffffff) << 38n) | (BigInt(z & 0x3ffffff) << 12n) | BigInt(y & 0xfff);
}

function signExtend(value, bits) {
  const sign = 1 << (bits - 1);
  return (value ^ sign) - sign;
}

function bitRange(first, last) {
  let result = 0n;
  for (let bit = first; bit <= last; bit++) result |= 1n << BigInt(bit);
  return result;
}

function encodePacket(packetId, body) {
  const idBytes = encodeVarInt(packetId);
  const payloadLength = idBytes.byteLength + body.byteLength;
  const lengthBytes = encodeVarInt(payloadLength);
  const result = new Uint8Array(lengthBytes.byteLength + payloadLength);
  result.set(lengthBytes, 0);
  result.set(idBytes, lengthBytes.byteLength);
  result.set(body, lengthBytes.byteLength + idBytes.byteLength);
  return result;
}

function encodeVarInt(value) {
  const writer = new Writer();
  writer.varInt(value);
  return writer.finish();
}

function concat(left, right) {
  const result = new Uint8Array(left.byteLength + right.byteLength);
  result.set(left, 0);
  result.set(right, left.byteLength);
  return result;
}

class Writer {
  chunks = [];
  length = 0;
  view(length) {
    const bytes = new Uint8Array(length);
    this.chunks.push(bytes);
    this.length += length;
    return new DataView(bytes.buffer);
  }
  raw(bytes) { this.chunks.push(bytes); this.length += bytes.byteLength; }
  u8(value) { this.view(1).setUint8(0, value); }
  i8(value) { this.view(1).setInt8(0, value); }
  i16(value) { this.view(2).setInt16(0, value, false); }
  i32(value) { this.view(4).setInt32(0, value, false); }
  i64(value) { this.view(8).setBigInt64(0, BigInt.asIntN(64, value), false); }
  f32(value) { this.view(4).setFloat32(0, value, false); }
  f64(value) { this.view(8).setFloat64(0, value, false); }
  string(value) {
    const bytes = encoder.encode(value);
    if (bytes.byteLength > 65535) throw new RangeError("NBT string too long");
    this.view(2).setUint16(0, bytes.byteLength, false);
    this.raw(bytes);
  }
  mcString(value) {
    const bytes = encoder.encode(value);
    // Minecraft packet strings use a VarInt byte length; NBT strings use the short-length writer above.
    this.raw(encodeVarInt(bytes.byteLength));
    this.raw(bytes);
  }
  varInt(value) {
    let remaining = value | 0;
    do {
      let byte = remaining & 0x7f;
      remaining >>>= 7;
      if (remaining !== 0) byte |= 0x80;
      this.u8(byte);
    } while (remaining !== 0);
  }
  finish() {
    const bytes = new Uint8Array(this.length);
    let offset = 0;
    for (const chunk of this.chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return bytes;
  }
}
