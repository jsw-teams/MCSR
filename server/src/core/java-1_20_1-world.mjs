const encoder = new TextEncoder();
import { deflateSync } from "node:zlib";
import itemBlockStates from "./data/java-1.20.1-item-block-states.json" with { type: "json" };
import networkRegistryData from "./data/java-1.20.1-network-registries.json" with { type: "json" };
import networkRegistryData754 from "./data/java-1.16.5-network-registries.json" with { type: "json" };
import networkRegistryData753 from "./data/java-1.16.3-network-registries.json" with { type: "json" };
import networkRegistryData736 from "./data/java-1.16.1-network-registries.json" with { type: "json" };
import networkRegistryData756 from "./data/java-1.17.1-network-registries.json" with { type: "json" };
import networkRegistryData757 from "./data/java-1.18.1-network-registries.json" with { type: "json" };
import networkRegistryData758 from "./data/java-1.18.2-network-registries.json" with { type: "json" };
import contentIds578 from "./data/java-1.15.2-content-ids.json" with { type: "json" };
import blockStateIds578 from "./data/java-1.15.2-block-state-ids.json" with { type: "json" };
import protocolIds578 from "./data/java-1.15.2-protocol-ids.json" with { type: "json" };
import protocolIds573 from "./data/java-1.15-protocol-ids.json" with { type: "json" };
import protocolIds575 from "./data/java-1.15.1-protocol-ids.json" with { type: "json" };
import contentIds498 from "./data/java-1.14.4-content-ids.json" with { type: "json" };
import blockStateIds498 from "./data/java-1.14.4-block-state-ids.json" with { type: "json" };
import protocolIds498 from "./data/java-1.14.4-protocol-ids.json" with { type: "json" };
import protocolIds490 from "./data/java-1.14.3-protocol-ids.json" with { type: "json" };
import protocolIds485 from "./data/java-1.14.2-protocol-ids.json" with { type: "json" };
import protocolIds480 from "./data/java-1.14.1-protocol-ids.json" with { type: "json" };
import protocolIds477 from "./data/java-1.14-protocol-ids.json" with { type: "json" };
import contentIds404 from "./data/java-1.13.2-content-ids.json" with { type: "json" };
import contentIds110 from "./data/java-1.9.4-content-ids.json" with { type: "json" };
import contentIds210 from "./data/java-1.10.2-content-ids.json" with { type: "json" };
import contentIds316 from "./data/java-1.11.2-content-ids.json" with { type: "json" };
import contentIds315 from "./data/java-1.11-content-ids.json" with { type: "json" };
import contentIds340 from "./data/java-1.12.2-content-ids.json" with { type: "json" };
import contentIds338 from "./data/java-1.12.1-content-ids.json" with { type: "json" };
import contentIds335 from "./data/java-1.12-content-ids.json" with { type: "json" };
import contentIds401 from "./data/java-1.13.1-content-ids.json" with { type: "json" };
import contentIds393 from "./data/java-1.13-content-ids.json" with { type: "json" };
import blockStateIds404 from "./data/java-1.13.2-block-state-ids.json" with { type: "json" };
import blockStateIds110 from "./data/java-1.9.4-block-state-ids.json" with { type: "json" };
import blockStateIds210 from "./data/java-1.10.2-block-state-ids.json" with { type: "json" };
import blockStateIds316 from "./data/java-1.11.2-block-state-ids.json" with { type: "json" };
import blockStateIds340 from "./data/java-1.12.2-block-state-ids.json" with { type: "json" };
import blockStateIds338 from "./data/java-1.12.1-block-state-ids.json" with { type: "json" };
import blockStateIds335 from "./data/java-1.12-block-state-ids.json" with { type: "json" };
import blockStateIds401 from "./data/java-1.13.1-block-state-ids.json" with { type: "json" };
import blockStateIds393 from "./data/java-1.13-block-state-ids.json" with { type: "json" };
import protocolIds404 from "./data/java-1.13.2-protocol-ids.json" with { type: "json" };
import protocolIds110 from "./data/java-1.9.4-protocol-ids.json" with { type: "json" };
import protocolIds109 from "./data/java-1.9.2-protocol-ids.json" with { type: "json" };
import protocolIds108 from "./data/java-1.9.1-protocol-ids.json" with { type: "json" };
import protocolIds107 from "./data/java-1.9-protocol-ids.json" with { type: "json" };
import protocolIds47 from "./data/java-1.8.9-protocol-ids.json" with { type: "json" };
import contentIds47 from "./data/java-1.8.9-content-ids.json" with { type: "json" };
import blockStateIds47 from "./data/java-1.8.9-block-state-ids.json" with { type: "json" };
import protocolIds5 from "./data/java-1.7.10-protocol-ids.json" with { type: "json" };
import protocolIds210 from "./data/java-1.10.2-protocol-ids.json" with { type: "json" };
import protocolIds316 from "./data/java-1.11.2-protocol-ids.json" with { type: "json" };
import protocolIds315 from "./data/java-1.11-protocol-ids.json" with { type: "json" };
import protocolIds340 from "./data/java-1.12.2-protocol-ids.json" with { type: "json" };
import protocolIds338 from "./data/java-1.12.1-protocol-ids.json" with { type: "json" };
import protocolIds335 from "./data/java-1.12-protocol-ids.json" with { type: "json" };
import protocolIds401 from "./data/java-1.13.1-protocol-ids.json" with { type: "json" };
import protocolIds393 from "./data/java-1.13-protocol-ids.json" with { type: "json" };
import blockStateIds763 from "./data/java-1.20.1-block-state-ids.json" with { type: "json" };
import contentIds754 from "./data/java-1.16.5-content-ids.json" with { type: "json" };
import contentIds753 from "./data/java-1.16.3-content-ids.json" with { type: "json" };
import contentIds736 from "./data/java-1.16.1-content-ids.json" with { type: "json" };
import blockStateIds754 from "./data/java-1.16.5-block-state-ids.json" with { type: "json" };
import blockStateIds753 from "./data/java-1.16.3-block-state-ids.json" with { type: "json" };
import blockStateIds736 from "./data/java-1.16.1-block-state-ids.json" with { type: "json" };
import protocolIds754 from "./data/java-1.16.5-protocol-ids.json" with { type: "json" };
import protocolIds753 from "./data/java-1.16.3-protocol-ids.json" with { type: "json" };
import protocolIds736 from "./data/java-1.16.1-protocol-ids.json" with { type: "json" };
import protocolIds735 from "./data/java-1.16-protocol-ids.json" with { type: "json" };
// The official 1.16.2 and 1.16.3 reports and Play registrations were compared directly.
// Their state/content/registry tables and translated packet IDs are byte-for-byte equivalent.
const networkRegistryData751 = networkRegistryData753;
const contentIds751 = contentIds753;
const blockStateIds751 = blockStateIds753;
const protocolIds751 = protocolIds753;
// 1.16 and 1.16.1 share the 17,104 official block states, item registry, and dimension codec.
const networkRegistryData735 = networkRegistryData736;
const contentIds735 = contentIds736;
const blockStateIds735 = blockStateIds736;
// Mojang's available official generated block report is from 1.15.2. The 1.15
// and 1.15.1 Play registrations match 1.15.2 in both directions and reuse its
// item and block-state tables until their own official reports are available.
const contentIds573 = contentIds578;
const contentIds575 = contentIds578;
const blockStateIds573 = blockStateIds578;
const blockStateIds575 = blockStateIds578;
import contentIds755 from "./data/java-1.17-content-ids.json" with { type: "json" };
import blockStateIds755 from "./data/java-1.17-block-state-ids.json" with { type: "json" };
import protocolIds755 from "./data/java-1.17-protocol-ids.json" with { type: "json" };
import contentIds756 from "./data/java-1.17.1-content-ids.json" with { type: "json" };
import blockStateIds756 from "./data/java-1.17.1-block-state-ids.json" with { type: "json" };
import protocolIds756 from "./data/java-1.17.1-protocol-ids.json" with { type: "json" };
import contentIds757 from "./data/java-1.18.1-content-ids.json" with { type: "json" };
import blockStateIds757 from "./data/java-1.18.1-block-state-ids.json" with { type: "json" };
import protocolIds757 from "./data/java-1.18.1-protocol-ids.json" with { type: "json" };
import contentIds758 from "./data/java-1.18.2-content-ids.json" with { type: "json" };
import blockStateIds758 from "./data/java-1.18.2-block-state-ids.json" with { type: "json" };
import protocolIds758 from "./data/java-1.18.2-protocol-ids.json" with { type: "json" };
import contentIds759 from "./data/java-1.19-content-ids.json" with { type: "json" };
import blockStateIds759 from "./data/java-1.19-block-state-ids.json" with { type: "json" };
import protocolIds759 from "./data/java-1.19-protocol-ids.json" with { type: "json" };
import contentIds760 from "./data/java-1.19.2-content-ids.json" with { type: "json" };
import blockStateIds760 from "./data/java-1.19.2-block-state-ids.json" with { type: "json" };
import protocolIds760 from "./data/java-1.19.2-protocol-ids.json" with { type: "json" };
import contentIds762 from "./data/java-1.19.4-content-ids.json" with { type: "json" };
import blockStateIds762 from "./data/java-1.19.4-block-state-ids.json" with { type: "json" };
import contentIds761 from "./data/java-1.19.3-content-ids.json" with { type: "json" };
import blockStateIds761 from "./data/java-1.19.3-block-state-ids.json" with { type: "json" };
import protocolIds761 from "./data/java-1.19.3-protocol-ids.json" with { type: "json" };
import networkRegistryData764 from "./data/java-1.20.2-network-registries.json" with { type: "json" };
import contentIds764 from "./data/java-1.20.2-content-ids.json" with { type: "json" };
import blockStateIds764 from "./data/java-1.20.2-block-state-ids.json" with { type: "json" };
import contentIds765 from "./data/java-1.20.4-content-ids.json" with { type: "json" };
import blockStateIds765 from "./data/java-1.20.4-block-state-ids.json" with { type: "json" };
import networkRegistryData766 from "./data/java-1.20.5-network-registries.json" with { type: "json" };
import contentIds766 from "./data/java-1.20.5-content-ids.json" with { type: "json" };
import blockStateIds766 from "./data/java-1.20.5-block-state-ids.json" with { type: "json" };
import networkRegistryData767 from "./data/java-1.21.1-network-registries.json" with { type: "json" };
import contentIds767 from "./data/java-1.21.1-content-ids.json" with { type: "json" };
import blockStateIds767 from "./data/java-1.21.1-block-state-ids.json" with { type: "json" };
import networkRegistryData768 from "./data/java-1.21.3-network-registries.json" with { type: "json" };
import contentIds768 from "./data/java-1.21.3-content-ids.json" with { type: "json" };
import protocolIds768 from "./data/java-1.21.3-protocol-ids.json" with { type: "json" };
import blockStateIds768 from "./data/java-1.21.3-block-state-ids.json" with { type: "json" };
import networkRegistryData769 from "./data/java-1.21.4-network-registries.json" with { type: "json" };
import contentIds769 from "./data/java-1.21.4-content-ids.json" with { type: "json" };
import protocolIds769 from "./data/java-1.21.4-protocol-ids.json" with { type: "json" };
import blockStateIds769 from "./data/java-1.21.4-block-state-ids.json" with { type: "json" };
import networkRegistryData770 from "./data/java-1.21.5-network-registries.json" with { type: "json" };
import contentIds770 from "./data/java-1.21.5-content-ids.json" with { type: "json" };
import protocolIds770 from "./data/java-1.21.5-protocol-ids.json" with { type: "json" };
import blockStateIds770 from "./data/java-1.21.5-block-state-ids.json" with { type: "json" };
import networkRegistryData771 from "./data/java-1.21.6-network-registries.json" with { type: "json" };
import contentIds771 from "./data/java-1.21.6-content-ids.json" with { type: "json" };
import protocolIds771 from "./data/java-1.21.6-protocol-ids.json" with { type: "json" };
import blockStateIds771 from "./data/java-1.21.6-block-state-ids.json" with { type: "json" };
import networkRegistryData772 from "./data/java-1.21.8-network-registries.json" with { type: "json" };
import contentIds772 from "./data/java-1.21.8-content-ids.json" with { type: "json" };
import protocolIds772 from "./data/java-1.21.8-protocol-ids.json" with { type: "json" };
import blockStateIds772 from "./data/java-1.21.8-block-state-ids.json" with { type: "json" };
import networkRegistryData773 from "./data/java-1.21.10-network-registries.json" with { type: "json" };
import contentIds773 from "./data/java-1.21.10-content-ids.json" with { type: "json" };
import protocolIds773 from "./data/java-1.21.10-protocol-ids.json" with { type: "json" };
import blockStateIds773 from "./data/java-1.21.10-block-state-ids.json" with { type: "json" };
import networkRegistryData774 from "./data/java-1.21.11-network-registries.json" with { type: "json" };
import contentIds774 from "./data/java-1.21.11-content-ids.json" with { type: "json" };
import protocolIds774 from "./data/java-1.21.11-protocol-ids.json" with { type: "json" };
import blockStateIds774 from "./data/java-1.21.11-block-state-ids.json" with { type: "json" };
import networkRegistryData775 from "./data/java-26.1.2-network-registries.json" with { type: "json" };
import contentIds775 from "./data/java-26.1.2-content-ids.json" with { type: "json" };
import protocolIds775 from "./data/java-26.1.2-protocol-ids.json" with { type: "json" };
import blockStateIds775 from "./data/java-26.1.2-block-state-ids.json" with { type: "json" };
import networkRegistryData776 from "./data/java-26.2-network-registries.json" with { type: "json" };
import contentIds776 from "./data/java-26.2-content-ids.json" with { type: "json" };
import protocolIds776 from "./data/java-26.2-protocol-ids.json" with { type: "json" };
import blockStateIds776 from "./data/java-26.2-block-state-ids.json" with { type: "json" };
import networkRegistryData777 from "./data/java-26.3-network-registries.json" with { type: "json" };
import contentIds777 from "./data/java-26.3-content-ids.json" with { type: "json" };
import protocolIds777 from "./data/java-26.3-protocol-ids.json" with { type: "json" };
import blockStateIds777 from "./data/java-26.3-block-state-ids.json" with { type: "json" };
import networkRegistryData778 from "./data/java-26.4-network-registries.json" with { type: "json" };
import contentIds778 from "./data/java-26.4-content-ids.json" with { type: "json" };
import protocolIds778 from "./data/java-26.4-protocol-ids.json" with { type: "json" };
import blockStateIds778 from "./data/java-26.4-block-state-ids.json" with { type: "json" };
import networkRegistryData779 from "./data/java-26.4.1-network-registries.json" with { type: "json" };
import contentIds779 from "./data/java-26.4.1-content-ids.json" with { type: "json" };
import protocolIds779 from "./data/java-26.4.1-protocol-ids.json" with { type: "json" };
import blockStateIds779 from "./data/java-26.4.1-block-state-ids.json" with { type: "json" };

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
  "minecraft:dimension.ambient_light",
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
const LONG_REGISTRY_FIELDS = new Set(["minecraft:dimension.fixed_time", "minecraft:dimension_type.fixed_time"]);
const CONFIGURATION_PROTOCOLS = new Set([764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779]);
const PROTOCOL_765_PACKET_IDS = new Map([
  [0x50, 0x52], // update view position
  [0x52, 0x54], // spawn position
  [0x54, 0x56], // entity metadata
  [0x59, 0x5b], // update health
  [0x5e, 0x60], // simulation distance
  [0x6b, 0x6d]  // entity teleport
]);
const PROTOCOL_766_PACKET_IDS = new Map([
  [0x16, 0x17], [0x17, 0x18], [0x18, 0x19], [0x19, 0x1a], [0x1a, 0x1c],
  [0x1b, 0x1d], [0x1c, 0x1e], [0x1d, 0x1f], [0x1e, 0x20], [0x1f, 0x21],
  [0x20, 0x22], [0x21, 0x23], [0x22, 0x24], [0x23, 0x25], [0x24, 0x26],
  [0x25, 0x27], [0x26, 0x28], [0x27, 0x29], [0x28, 0x2a], [0x29, 0x2b],
  [0x2a, 0x2c], [0x2b, 0x2d], [0x2c, 0x2e], [0x2d, 0x2f], [0x2e, 0x30],
  [0x2f, 0x31], [0x30, 0x32], [0x31, 0x33], [0x32, 0x34], [0x33, 0x35],
  [0x34, 0x36], [0x35, 0x37], [0x36, 0x38], [0x37, 0x39], [0x38, 0x3a],
  [0x39, 0x3b], [0x3a, 0x3c], [0x3b, 0x3d], [0x3c, 0x3e], [0x3d, 0x3f],
  [0x3e, 0x40], [0x3f, 0x41], [0x40, 0x42], [0x41, 0x43], [0x42, 0x44],
  [0x43, 0x45], [0x44, 0x46], [0x45, 0x47], [0x46, 0x48], [0x47, 0x49],
  [0x48, 0x4a], [0x49, 0x4b], [0x4a, 0x4c], [0x4b, 0x4d], [0x4c, 0x4e],
  [0x4d, 0x4f], [0x4e, 0x50], [0x4f, 0x51], [0x50, 0x52], [0x51, 0x53],
  [0x52, 0x54], [0x53, 0x55], [0x54, 0x56], [0x55, 0x57], [0x56, 0x58],
  [0x57, 0x59], [0x58, 0x5a], [0x59, 0x5b], [0x5a, 0x5c], [0x5b, 0x5d],
  [0x5c, 0x5e], [0x5d, 0x5f], [0x5e, 0x60], [0x5f, 0x61], [0x60, 0x62],
  [0x61, 0x63], [0x62, 0x64], [0x63, 0x65], [0x64, 0x66], [0x65, 0x67],
  [0x66, 0x68], [0x67, 0x69], [0x68, 0x6a], [0x69, 0x6c], [0x6a, 0x6d],
  [0x6b, 0x6e], [0x6c, 0x6f], [0x6d, 0x70], [0x6e, 0x71], [0x6f, 0x72],
  [0x70, 0x74], [0x71, 0x75], [0x72, 0x76], [0x73, 0x77], [0x74, 0x78]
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
  if (protocolVersion >= 763) join.varInt(0); // portal cooldown was added in protocol 763

  const packets763 = [
    encodePacket(0x28, protocolVersion >= 393 && protocolVersion <= 404
      ? encodeJava113JoinGame(entityId)
      : protocolVersion >= 477 && protocolVersion <= 498
      ? encodeJava1144JoinGame(entityId)
      : protocolVersion <= 578 && protocolVersion >= 573
      ? encodeJava1152JoinGame(entityId)
      : protocolVersion === 735 || protocolVersion === 736
      ? encodeJava1161JoinGame(entityId, protocolVersion === 735 ? networkRegistryData735 : networkRegistryData736)
      : protocolVersion === 751
      ? encodeJava117JoinGame(entityId, networkRegistryData751)
      : protocolVersion === 753
      ? encodeJava117JoinGame(entityId, networkRegistryData753)
      : protocolVersion === 754
      ? encodeJava117JoinGame(entityId, networkRegistryData754)
      : protocolVersion === 755 || protocolVersion === 756
      ? encodeJava117JoinGame(entityId, networkRegistryData756)
      : protocolVersion === 757 || protocolVersion === 758
        ? encodeJava118JoinGame(entityId, protocolVersion === 757 ? networkRegistryData757 : networkRegistryData758)
        : join.finish()),
    encodePacket(0x6b, encodeFeatureFlags()),
    encodePacket(0x0c, Uint8Array.of(2, 0)),
    encodePacket(0x34, encodeAbilities()),
    encodePacket(0x57, encodeHealth()),
    encodePacket(0x50, encodeSpawnPosition()),
    encodePacket(0x4e, encodeChunkCoordinates(0, 0)),
    encodePacket(0x4f, encodeVarInt(2)),
    encodePacket(0x5c, encodeVarInt(2)),
    ...initialChunks(worldBlocks, biomeIdForProtocol(protocolVersion), protocolVersion),
    ...(options.entities ?? []).filter((entity) => entity.alive !== false)
      .flatMap((entity) => createJava1201SheepSpawnPackets(entity, protocolVersion)),
    encodePacket(0x3c, encodeInitialPosition(spawnYaw, spawnPitch))
  ];
  const packetsForProtocol = protocolVersion <= 760
    ? packets763.filter((packet) => readEncodedPacketId(packet) !== 0x6b &&
      !(protocolVersion <= 756 && readEncodedPacketId(packet) === 0x5c))
    : packets763;
  const packets = CONFIGURATION_PROTOCOLS.has(protocolVersion)
    ? addJava1202ChunkBatch(packetsForProtocol.filter((packet) => readEncodedPacketId(packet) !== 0x6b)
      .map((packet) => translateJava1201PacketTo764(packet, entityId)))
    : packetsForProtocol;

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

export function createJava1205ConfigurationPackets(protocolVersion = 766) {
  const registryData = protocolVersion === 779 ? networkRegistryData779 :
    protocolVersion === 778 ? networkRegistryData778 :
    protocolVersion === 777 ? networkRegistryData777 :
    protocolVersion === 776 ? networkRegistryData776 :
    protocolVersion === 775 ? networkRegistryData775 :
    protocolVersion === 774 ? networkRegistryData774 :
    protocolVersion === 773 ? networkRegistryData773 :
    protocolVersion === 772 ? networkRegistryData772 :
    protocolVersion === 770 ? networkRegistryData770 :
    protocolVersion === 771 ? networkRegistryData771 :
    protocolVersion === 769 ? networkRegistryData769 :
    protocolVersion === 768 ? networkRegistryData768 :
    protocolVersion === 767 ? networkRegistryData767 : networkRegistryData766;
  const nbtTypes = registryData.source.nbtTypes;
  const writes = [];
  if (Array.isArray(registryData.source.registryPacketBodies)) {
    writes.push(...registryData.source.registryPacketBodies.map((body) => encodePacket(0x07, decodeBase64Bytes(body))));
  } else {
    for (const registry of Object.values(registryData.registries)) {
      const body = new Writer();
      body.mcString(registry.type);
      body.varInt(registry.value.length);
      for (const entry of registry.value) {
        body.mcString(entry.name);
        body.u8(1); // value is present
        body.u8(10); // anonymous root compound
        writeNbtCompoundContents(body, entry.element, registry.type, "", nbtTypes);
        body.u8(0);
      }
      writes.push(encodePacket(0x07, body.finish()));
    }
  }
  if (registryData.source.updateTagsBody) writes.push(encodePacket(protocolVersion >= 777 ? 0x0e : 0x0d,
    decodeBase64Bytes(registryData.source.updateTagsBody)));
  if (protocolVersion < 776) writes.push(encodePacket(0x0c, encodeFeatureFlags()));
  writes.push(encodePacket(0x03, new Uint8Array(0)));
  return writes;
}

export function createJava1205EnabledFeaturesPacket(protocolVersion) {
  return encodePacket(protocolVersion >= 777 ? 0x0d : 0x0c, encodeFeatureFlags());
}

export function createJava1205KnownPacksPacket(protocolVersion) {
  const coreVersion = new Map([[766, "1.20.6"], [767, "1.21.1"], [768, "1.21.3"], [769, "1.21.4"], [770, "1.21.5"], [771, "1.21.6"], [772, "1.21.8"], [773, "1.21.10"], [774, "1.21.11"], [775, "26.1.2"], [776, "26.2"], [777, "26.3"], [778, "26.4"], [779, "26.4.1"]]).get(protocolVersion);
  if (!coreVersion) throw new RangeError(`no known-pack entry for Java protocol ${protocolVersion}`);
  const body = new Writer();
  body.varInt(1);
  body.mcString("minecraft");
  body.mcString("core");
  body.mcString(coreVersion);
  return encodePacket(protocolVersion >= 777 ? 0x0f : 0x0e, body.finish());
}

export function createJava1211ConfigurationPackets() {
  return createJava1205ConfigurationPackets(767);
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
  body.varInt(122); // minecraft:player in protocol 764's entity registry; remapped for protocol 766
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

export function createJava1201ChunkPacket(chunkX, chunkZ, blockOverrides = {}, biomeId = 0, protocolVersion = 763) {
  const hasOverrides = Object.keys(blockOverrides).length > 0;
  const initialKey = `${chunkX},${chunkZ}`;
  const isInitialChunk = Math.abs(chunkX) <= 1 && Math.abs(chunkZ) <= 1;
  if (!hasOverrides && isInitialChunk) {
    const cached = cachedInitialChunks.get(`${initialKey},${biomeId},${protocolVersion}`);
    if (cached) return cached;
  }

  const packet = new Writer();
  packet.i32(chunkX);
  packet.i32(chunkZ);
  if (hasOverrides) {
    packet.raw(encodeChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion));
  } else {
    const tailKey = `${biomeId},${protocolVersion}`;
    if (!cachedFlatChunkTails.has(tailKey)) cachedFlatChunkTails.set(tailKey, encodeChunkTail(0, 0, {}, biomeId, protocolVersion));
    packet.raw(cachedFlatChunkTails.get(tailKey));
  }
  const encoded = encodePacket(0x24, packet.finish());
  if (!hasOverrides && isInitialChunk) cachedInitialChunks.set(`${initialKey},${biomeId},${protocolVersion}`, encoded);
  return encoded;
}

function encodeChunkTail(chunkX, chunkZ, blockOverrides, biomeId = 0, protocolVersion = 763) {
  if (protocolVersion === 4 || protocolVersion === 5) return encodeJava17ChunkTail(chunkX, chunkZ, blockOverrides, biomeId);
  if (protocolVersion === 47) return encodeJava18ChunkTail(chunkX, chunkZ, blockOverrides, biomeId);
  if (protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340) {
    return encodeJava1122ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion);
  }
  if (protocolVersion >= 393 && protocolVersion <= 404) return encodeJava113ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion);
  if (protocolVersion >= 477 && protocolVersion <= 498) return encodeJava1144ChunkTail(chunkX, chunkZ, blockOverrides, biomeId);
  if (protocolVersion <= 578 && protocolVersion >= 573) return encodeJava1152ChunkTail(chunkX, chunkZ, blockOverrides, biomeId);
  if (protocolVersion === 735 || protocolVersion === 736) return encodeJava1161ChunkTail(chunkX, chunkZ, blockOverrides, biomeId);
  if (protocolVersion === 751 || protocolVersion === 753 || protocolVersion === 754) {
    return encodeJava116ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion);
  }
  if (protocolVersion === 755 || protocolVersion === 756) {
    return encodeJava117ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion);
  }
  const sections = new Writer();
  const blockStateIds = blockStateIdsForProtocol(protocolVersion);
  for (let sectionY = -4; sectionY < 20; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    if (protocolVersion >= 775) sections.i16(0); // this flat world section contains no fluid blocks
    const wireValues = blockStateIds
      ? Uint16Array.from(values, (state) => Number(blockStateIds.toProtocol[state] ?? 0))
      : values;
    writePalettedContainer(sections, wireValues, 4096, 4, 15, protocolVersion >= 775);
    writeSingleValuedContainer(sections, biomeId, protocolVersion >= 775);
  }

  const packet = new Writer();
  packet.raw(encodeHeightmaps());
  const chunkData = sections.finish();
  packet.varInt(chunkData.byteLength);
  packet.raw(chunkData);
  packet.varInt(0); // block entities
  if (protocolVersion >= 757 && protocolVersion <= 762) packet.u8(1); // legacy chunk trustEdges field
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

function encodeJava17ChunkTail(chunkX, chunkZ, blockOverrides, biomeId) {
  const blockIds = new Uint8Array(16 * 4096);
  const metadata = new Uint8Array(16 * 2048);
  const blockLight = new Uint8Array(16 * 2048);
  const skyLight = new Uint8Array(16 * SKY_LIGHT.byteLength);
  const add = new Uint8Array(16 * 2048);
  let addBitMap = 0;
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const states = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const stateIds = new Uint16Array(states.length);
    const blockOffset = sectionY * 4096;
    const nibbleOffset = sectionY * 2048;
    for (let index = 0; index < states.length; index++) {
      const state = Number(blockStateIds47.toProtocol[states[index]] ?? 16);
      stateIds[index] = state;
      blockIds[blockOffset + index] = (state >>> 4) & 0xff;
      const nibbleIndex = nibbleOffset + (index >>> 1);
      metadata[nibbleIndex] |= (state & 0x0f) << ((index & 1) * 4);
      const upperId = state >>> 12;
      if (upperId !== 0) {
        addBitMap |= 1 << sectionY;
        add[nibbleIndex] |= upperId << ((index & 1) * 4);
      }
    }
    skyLight.set(SKY_LIGHT, sectionY * SKY_LIGHT.byteLength);
  }
  const raw = new Writer();
  raw.raw(blockIds);
  raw.raw(metadata);
  raw.raw(blockLight);
  raw.raw(skyLight);
  if (addBitMap !== 0) {
    for (let sectionY = 0; sectionY < 16; sectionY++) {
      if ((addBitMap & (1 << sectionY)) !== 0) raw.raw(add.subarray(sectionY * 2048, (sectionY + 1) * 2048));
    }
  }
  for (let index = 0; index < 256; index++) raw.u8(biomeId);
  const compressed = deflateSync(raw.finish(), { level: 6 });
  const body = new Writer();
  body.u8(1); // full column
  body.i16(0xffff); // all sixteen 1.7 sections
  body.i16(addBitMap);
  body.i32(compressed.byteLength);
  body.raw(compressed);
  return body.finish();
}

function encodeJava1152ChunkTail(chunkX, chunkZ, blockOverrides, biomeId) {
  const sections = new Writer();
  const blockStateIds = blockStateIdsForProtocol(578);
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    const wireValues = Uint16Array.from(values, (state) => Number(blockStateIds.toProtocol[state] ?? 0));
    writePalettedContainer(sections, wireValues, 4096, 4, 14);
  }

  const chunk = new Writer();
  chunk.u8(1); // ground-up: full column and biome data follow
  chunk.varInt(0xffff); // all sixteen sections
  chunk.raw(encodeLegacy117Heightmaps());
  for (let index = 0; index < 1024; index++) chunk.i32(biomeId);
  const sectionBytes = sections.finish();
  chunk.varInt(sectionBytes.byteLength);
  chunk.raw(sectionBytes);
  chunk.varInt(0); // block entities
  return chunk.finish();
}

function encodeJava1144ChunkTail(chunkX, chunkZ, blockOverrides, biomeId) {
  const sections = new Writer();
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    const wireValues = Uint16Array.from(values, (state) => Number(blockStateIds498.toProtocol[state] ?? 0));
    writePalettedContainer(sections, wireValues, 4096, 4, 14);
  }
  const chunkData = new Writer();
  chunkData.raw(sections.finish());
  for (let index = 0; index < 256; index++) chunkData.u8(biomeId);
  const data = chunkData.finish();
  const chunk = new Writer();
  chunk.u8(1); // ground-up continuous
  chunk.varInt(0xffff);
  chunk.raw(encodeLegacy117Heightmaps());
  chunk.varInt(data.byteLength);
  chunk.raw(data);
  chunk.varInt(0); // block entities
  return chunk.finish();
}

function encodeJava113ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion) {
  const blockStateIds = blockStateIdsForProtocol(protocolVersion);
  const chunkData = new Writer();
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const canonicalValues = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const wireValues = Uint16Array.from(canonicalValues, (state) => Number(blockStateIds.toProtocol[state] ?? 0));
    writeLegacy113PaletteSection(chunkData, wireValues);
    chunkData.raw(new Uint8Array(2048)); // block light
    chunkData.raw(SKY_LIGHT); // open-sky light; all sections are client-visible in this flat world
  }
  for (let index = 0; index < 256; index++) chunkData.u8(biomeId);
  const data = chunkData.finish();
  const packet = new Writer();
  packet.u8(1); // ground-up continuous; includes biome data
  packet.varInt(0xffff); // all sixteen sections in the 0..255 dimension
  packet.varInt(data.byteLength);
  packet.raw(data);
  packet.varInt(0); // block entities
  return packet.finish();
}

function encodeJava1122ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion) {
  const blockStateIds = blockStateIdsForProtocol(protocolVersion);
  const chunkData = new Writer();
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    for (const state of values) chunkData.i16(Number(blockStateIds.toProtocol[state] ?? 16));
    chunkData.raw(new Uint8Array(2048)); // block light
    chunkData.raw(SKY_LIGHT);
  }
  for (let index = 0; index < 256; index++) chunkData.u8(biomeId);
  const data = chunkData.finish();
  const packet = new Writer();
  packet.u8(1); // full column; all sections and biome data follow
  packet.varInt(0xffff);
  packet.varInt(data.byteLength);
  packet.raw(data);
  packet.varInt(0); // block entities
  return packet.finish();
}

function encodeJava18ChunkTail(chunkX, chunkZ, blockOverrides, biomeId) {
  const chunkData = new Writer();
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    for (const state of values) chunkData.i16(Number(blockStateIds47.toProtocol[state] ?? 16));
    chunkData.raw(new Uint8Array(2048));
    chunkData.raw(SKY_LIGHT);
  }
  for (let index = 0; index < 256; index++) chunkData.u8(biomeId);
  const data = chunkData.finish();
  const packet = new Writer();
  packet.u8(1); // ground-up full column
  packet.i16(-1); // all sixteen 1.8 sections
  packet.varInt(data.byteLength);
  packet.raw(data);
  return packet.finish();
}

function writeLegacy113PaletteSection(writer, values) {
  const palette = [...new Set(values)];
  const bits = Math.max(4, Math.ceil(Math.log2(palette.length)));
  const localPalette = bits <= 8;
  const packedBits = localPalette ? bits : 13;
  writer.u8(packedBits);
  if (localPalette) {
    const paletteIndex = new Map(palette.map((state, index) => [state, index]));
    writer.varInt(palette.length);
    for (const state of palette) writer.varInt(state);
    writeLegacy113PackedArray(writer, values, packedBits, (state) => paletteIndex.get(state));
  } else {
    writer.varInt(0); // global palette marker
    writeLegacy113PackedArray(writer, values, packedBits, (state) => state);
  }
}

function writeLegacy113PackedArray(writer, values, bits, mapValue) {
  const words = new BigUint64Array(Math.ceil(values.length * bits / 64));
  const mask = (1n << BigInt(bits)) - 1n;
  for (let index = 0; index < values.length; index++) {
    const value = BigInt(mapValue(values[index]));
    const bitIndex = index * bits;
    const wordIndex = Math.floor(bitIndex / 64);
    const shift = bitIndex % 64;
    words[wordIndex] |= (value & mask) << BigInt(shift);
    if (shift + bits > 64) words[wordIndex + 1] |= value >> BigInt(64 - shift);
  }
  writer.varInt(words.length);
  for (const word of words) writer.i64(BigInt.asIntN(64, word));
}

function encodeJava116ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion) {
  const sections = new Writer();
  const blockStateIds = blockStateIdsForProtocol(protocolVersion);
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    const wireValues = Uint16Array.from(values, (state) => Number(blockStateIds.toProtocol[state] ?? 0));
    writePalettedContainer(sections, wireValues, 4096, 4, 14);
  }

  const chunk = new Writer();
  chunk.u8(1); // groundUp: all column sections and biome cells are sent
  chunk.varInt(0xffff); // all sixteen sections
  chunk.raw(encodeLegacy117Heightmaps());
  chunk.varInt(1024);
  for (let index = 0; index < 1024; index++) chunk.varInt(biomeId);
  const sectionBytes = sections.finish();
  chunk.varInt(sectionBytes.byteLength);
  chunk.raw(sectionBytes);
  chunk.varInt(0); // block entities
  return chunk.finish();
}

function encodeJava1161ChunkTail(chunkX, chunkZ, blockOverrides, biomeId) {
  const sections = new Writer();
  const blockStateIds = blockStateIdsForProtocol(736);
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    const wireValues = Uint16Array.from(values, (state) => Number(blockStateIds.toProtocol[state] ?? 0));
    writePalettedContainer(sections, wireValues, 4096, 4, 14);
  }

  const chunk = new Writer();
  chunk.u8(1); // groundUp: all column sections and biome cells are sent
  chunk.u8(0); // ignoreOldData: false
  chunk.varInt(0xffff); // all sixteen sections
  chunk.raw(encodeLegacy117Heightmaps());
  for (let index = 0; index < 1024; index++) chunk.i32(biomeId);
  const sectionBytes = sections.finish();
  chunk.varInt(sectionBytes.byteLength);
  chunk.raw(sectionBytes);
  chunk.varInt(0); // block entities
  return chunk.finish();
}

function encodeJava117ChunkTail(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion) {
  const sections = new Writer();
  const blockStateIds = blockStateIdsForProtocol(protocolVersion);
  for (let sectionY = 0; sectionY < 16; sectionY++) {
    const values = sectionData(sectionY, chunkX, chunkZ, blockOverrides);
    const nonAir = values.reduce((count, state) => count + (state === 0 ? 0 : 1), 0);
    sections.i16(nonAir);
    const wireValues = Uint16Array.from(values, (state) => Number(blockStateIds.toProtocol[state] ?? 0));
    writePalettedContainer(sections, wireValues, 4096, 4, 15);
  }

  const packet = new Writer();
  packet.varInt(1); packet.i64(0xffffn); // all sixteen overworld sections are present
  packet.raw(encodeLegacy117Heightmaps());
  packet.varInt(1024); // four-by-four-by-four biome cells in each of sixteen sections
  for (let index = 0; index < 1024; index++) packet.varInt(biomeId);
  const chunkData = sections.finish();
  packet.varInt(chunkData.byteLength);
  packet.raw(chunkData);
  packet.varInt(0); // block entities
  return packet.finish();
}

function encodeLegacy117Heightmaps() {
  const valuesPerLong = Math.floor(64 / 9);
  const packed = new BigInt64Array(Math.ceil(256 / valuesPerLong));
  for (let index = 0; index < 256; index++) {
    const longIndex = Math.floor(index / valuesPerLong);
    const shift = BigInt((index % valuesPerLong) * 9);
    packed[longIndex] |= 65n << shift; // flat world surface at y=64 in a min_y=0 dimension
  }
  const writer = new Writer();
  writer.u8(10); writer.string("");
  writeLongArrayTag(writer, "MOTION_BLOCKING", packed);
  writeLongArrayTag(writer, "WORLD_SURFACE", packed);
  writer.u8(0);
  return writer.finish();
}

function createJava117LightPacket(chunkX, chunkZ) {
  const body = new Writer();
  body.varInt(chunkX);
  body.varInt(chunkZ);
  body.u8(1); // trustEdges
  body.varInt(1); body.i64(bitRange(1, 17)); // sky sections y=0..16
  body.varInt(0); // no block-light sections
  body.varInt(1); body.i64(1n); // empty sky section below the world
  body.varInt(1); body.i64(bitRange(0, 17)); // no block-light sections or boundaries
  body.varInt(17);
  for (let index = 0; index < 17; index++) {
    body.varInt(SKY_LIGHT.byteLength);
    body.raw(SKY_LIGHT);
  }
  body.varInt(0);
  return encodePacket(0x27, body.finish()); // shared-core update_light packet ID
}

function createJava116LightPacket(chunkX, chunkZ) {
  const body = new Writer();
  body.varInt(chunkX);
  body.varInt(chunkZ);
  body.u8(1); // trustEdges
  body.varInt(0x3fffe); // sky light data for sections y=0..16 (mask bits 1..17)
  body.varInt(0); // block light data
  body.varInt(1); // empty sky section below the dimension
  body.varInt(0x3ffff); // empty block light across all 18 light sections
  for (let index = 0; index < 17; index++) body.raw(SKY_LIGHT);
  return encodePacket(0x27, body.finish()); // shared-core update_light packet ID
}

function createJava1152LightPacket(chunkX, chunkZ) {
  const body = new Writer();
  body.varInt(chunkX);
  body.varInt(chunkZ);
  body.varInt(0x3fffe); // sky light data for sections y=0..16 (mask bits 1..17)
  body.varInt(0); // block light data
  body.varInt(1); // empty sky section below the dimension
  body.varInt(0x3ffff); // empty block light across all 18 light sections
  for (let index = 0; index < 17; index++) body.raw(SKY_LIGHT);
  return encodePacket(0x27, body.finish()); // restBuffer ends after the 17 sky-light arrays
}

function createChunkPacketsForProtocol(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion) {
  const chunk = createJava1201ChunkPacket(chunkX, chunkZ, blockOverrides, biomeId, protocolVersion);
  return (protocolVersion >= 393 && protocolVersion <= 404)
    ? [chunk]
    : (protocolVersion >= 477 && protocolVersion <= 498) || (protocolVersion <= 578 && protocolVersion >= 573)
    ? [chunk, createJava1152LightPacket(chunkX, chunkZ)]
    : protocolVersion === 735 || protocolVersion === 736 || protocolVersion === 751 || protocolVersion === 753 || protocolVersion === 754
    ? [chunk, createJava116LightPacket(chunkX, chunkZ)]
    : protocolVersion === 755 || protocolVersion === 756
    ? [chunk, createJava117LightPacket(chunkX, chunkZ)]
    : [chunk];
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

export function createJava1201SheepSpawnPackets(sheep, protocolVersion = 763) {
  const body = new Writer();
  body.varInt(sheep.entityId);
  body.raw(uuidFromString(sheep.uuid));
  body.varInt(contentIdsForProtocol(protocolVersion)?.entityTypes.sheep ?? 82);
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

export function createJava1201ChunkWindow(centerX, centerZ, loadedKeys = [], blockOverrides = {}, biomeId = 0, protocolVersion = 763) {
  const loaded = new Set(loadedKeys);
  const writes = [];
  for (let z = centerZ - 1; z <= centerZ + 1; z++) {
    for (let x = centerX - 1; x <= centerX + 1; x++) {
      const key = `${x},${z}`;
      if (loaded.has(key)) continue;
      writes.push(...createChunkPacketsForProtocol(x, z, blockOverrides, biomeId, protocolVersion));
      loaded.add(key);
    }
  }
  return { writes, loadedKeys: [...loaded] };
}

export function java1201BlockStateForItem(itemId, protocolVersion = 763, itemDamage = 0) {
  const contentIds = contentIdsForProtocol(protocolVersion);
  if (contentIds) {
    const mappedDamageState = contentIds.itemDamageStates?.[`${itemId}:${itemDamage}`];
    if (Number.isInteger(mappedDamageState)) return Number(mappedDamageState);
    const nativeBlockState = Number(contentIds.itemBlockStates[itemId] ?? 0);
    const blockStateIds = blockStateIdsForProtocol(protocolVersion);
    return blockStateIds ? Number(blockStateIds.toCanonical[nativeBlockState] ?? 0) : nativeBlockState;
  }
  return Number(itemBlockStates[itemId] ?? 0);
}

export function java1201NativeBlockStateForCanonical(canonicalStateId, protocolVersion = 763) {
  const blockStateIds = blockStateIdsForProtocol(protocolVersion);
  return Number(blockStateIds?.toProtocol[canonicalStateId] ?? canonicalStateId);
}

export function java1201IsItem(itemId, itemName, protocolVersion = 763) {
  const contentIds = contentIdsForProtocol(protocolVersion);
  const id = contentIds?.items[itemName] ??
    (contentIds ? undefined : itemName === "wheat" ? 814 : itemName === "shears" ? 942 : undefined);
  return Number.isInteger(id) && itemId === id;
}

function contentIdsForProtocol(protocolVersion) {
  if (protocolVersion === 4 || protocolVersion === 5 || protocolVersion === 47) return contentIds47;
  if (protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109) return contentIds110;
  if (protocolVersion === 110) return contentIds110;
  if (protocolVersion === 210) return contentIds210;
  if (protocolVersion === 315) return contentIds315;
  if (protocolVersion === 316) return contentIds316;
  if (protocolVersion === 335) return contentIds335;
  if (protocolVersion === 338) return contentIds338;
  if (protocolVersion === 340) return contentIds340;
  if (protocolVersion === 393) return contentIds393;
  if (protocolVersion === 401) return contentIds401;
  if (protocolVersion === 404) return contentIds404;
  if (protocolVersion >= 477 && protocolVersion <= 498) return contentIds498;
  if (protocolVersion === 573) return contentIds573;
  if (protocolVersion === 575) return contentIds575;
  if (protocolVersion <= 578 && protocolVersion >= 573) return contentIds578;
  if (protocolVersion === 735) return contentIds735;
  if (protocolVersion === 736) return contentIds736;
  if (protocolVersion === 751) return contentIds751;
  if (protocolVersion === 753) return contentIds753;
  if (protocolVersion === 754) return contentIds754;
  if (protocolVersion === 755) return contentIds755;
  if (protocolVersion === 756) return contentIds756;
  if (protocolVersion === 757) return contentIds757;
  if (protocolVersion === 758) return contentIds758;
  if (protocolVersion === 759) return contentIds759;
  if (protocolVersion === 760) return contentIds760;
  if (protocolVersion === 761) return contentIds761;
  if (protocolVersion === 762) return contentIds762;
  if (protocolVersion >= 779) return contentIds779;
  if (protocolVersion >= 778) return contentIds778;
  if (protocolVersion >= 777) return contentIds777;
  if (protocolVersion >= 776) return contentIds776;
  if (protocolVersion >= 775) return contentIds775;
  if (protocolVersion >= 774) return contentIds774;
  if (protocolVersion >= 773) return contentIds773;
  if (protocolVersion >= 772) return contentIds772;
  if (protocolVersion >= 771) return contentIds771;
  if (protocolVersion >= 770) return contentIds770;
  if (protocolVersion >= 769) return contentIds769;
  if (protocolVersion >= 768) return contentIds768;
  if (protocolVersion >= 767) return contentIds767;
  if (protocolVersion >= 766) return contentIds766;
  if (protocolVersion >= 765) return contentIds765;
  if (protocolVersion >= 764) return contentIds764;
  return null;
}

function blockStateIdsForProtocol(protocolVersion) {
  if (protocolVersion === 4 || protocolVersion === 5 || protocolVersion === 47) return blockStateIds47;
  if (protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109) return blockStateIds110;
  if (protocolVersion === 110) return blockStateIds110;
  if (protocolVersion === 210) return blockStateIds210;
  if (protocolVersion === 315 || protocolVersion === 316) return blockStateIds316;
  if (protocolVersion === 335) return blockStateIds335;
  if (protocolVersion === 338) return blockStateIds338;
  if (protocolVersion === 340) return blockStateIds340;
  if (protocolVersion === 393) return blockStateIds393;
  if (protocolVersion === 401) return blockStateIds401;
  if (protocolVersion === 404) return blockStateIds404;
  if (protocolVersion >= 477 && protocolVersion <= 498) return blockStateIds498;
  if (protocolVersion === 573) return blockStateIds573;
  if (protocolVersion === 575) return blockStateIds575;
  if (protocolVersion <= 578 && protocolVersion >= 573) return blockStateIds578;
  if (protocolVersion === 735) return blockStateIds735;
  if (protocolVersion === 736) return blockStateIds736;
  if (protocolVersion === 751) return blockStateIds751;
  if (protocolVersion === 753) return blockStateIds753;
  if (protocolVersion === 754) return blockStateIds754;
  if (protocolVersion === 755) return blockStateIds755;
  if (protocolVersion === 756) return blockStateIds756;
  if (protocolVersion === 757) return blockStateIds757;
  if (protocolVersion === 758) return blockStateIds758;
  if (protocolVersion === 759) return blockStateIds759;
  if (protocolVersion === 760) return blockStateIds760;
  if (protocolVersion === 761) return blockStateIds761;
  if (protocolVersion === 762) return blockStateIds762;
  if (protocolVersion >= 779) return blockStateIds779;
  if (protocolVersion >= 778) return blockStateIds778;
  if (protocolVersion >= 777) return blockStateIds777;
  if (protocolVersion >= 776) return blockStateIds776;
  if (protocolVersion >= 775) return blockStateIds775;
  if (protocolVersion >= 774) return blockStateIds774;
  if (protocolVersion >= 773) return blockStateIds773;
  if (protocolVersion >= 772) return blockStateIds772;
  if (protocolVersion >= 771) return blockStateIds771;
  if (protocolVersion >= 770) return blockStateIds770;
  if (protocolVersion >= 769) return blockStateIds769;
  if (protocolVersion >= 768) return blockStateIds768;
  if (protocolVersion >= 767) return blockStateIds767;
  if (protocolVersion >= 766) return blockStateIds766;
  if (protocolVersion >= 765) return blockStateIds765;
  if (protocolVersion >= 764) return blockStateIds764;
  return blockStateIds763;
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

function initialChunks(blockOverrides, biomeId = 0, protocolVersion = 763) {
  const chunks = [];
  for (let z = -1; z <= 1; z++) {
    for (let x = -1; x <= 1; x++) {
      chunks.push(...createChunkPacketsForProtocol(x, z, blockOverrides, biomeId, protocolVersion));
    }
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

export function translateJava1201PacketTo763(frame) {
  return readEncodedPacketId(frame) === 0x0a ? translateCanonicalBlockChange(frame, frame, 763) : frame;
}

export function translateJava1201PacketTo755(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds755, 755);
}

export function translateJava1201PacketTo754(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds754, 754);
}

export function translateJava1201PacketTo753(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds753, 753);
}

export function translateJava1201PacketTo751(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds751, 751);
}

export function translateJava1201PacketTo735(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds735, 735);
}

export function translateJava1201PacketTo578(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds578, 578);
}

export function translateJava1201PacketTo573(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds573, 573);
}

export function translateJava1201PacketTo575(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds575, 575);
}

export function translateJava1201PacketTo498(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds498, 498);
}

export function translateJava1201PacketTo404(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds404, 404);
}

export function translateJava1201PacketTo340(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds340, 340);
}

export function translateJava1201PacketTo316(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds316, 316);
}

export function translateJava1201PacketTo315(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds315, 315);
}

export function translateJava1201PacketTo210(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds210, 210);
}

export function translateJava1201PacketTo110(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds110, 110);
}

export function translateJava1201PacketTo109(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds109, 109);
}

export function translateJava1201PacketTo108(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds108, 108);
}

export function translateJava1201PacketTo107(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds107, 107);
}

export function translateJava1201PacketTo47(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds47, 47);
}

export function translateJava1201PacketTo5(frame) {
  const packetId = readEncodedPacketId(frame);
  if (packetId === 0x06 || packetId === 0x27 || packetId === 0x4e || packetId === 0x4f || packetId === 0x5c) {
    return new Uint8Array();
  }
  const packetLength = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, packetLength.next);
  const body = frame.subarray(encodedId.next);
  const targetId = protocolIds5.clientboundFrom763[packetId];
  if (targetId === undefined) return new Uint8Array();
  if (packetId === 0x28) {
    if (body.byteLength < 4) throw new Error("truncated protocol 763 join-game packet");
    return encodePacket(Number(targetId), encodeJava17JoinGame(new DataView(body.buffer, body.byteOffset, 4).getInt32(0, false)));
  }
  if (packetId === 0x01) {
    return encodePacket(Number(targetId), translateLivingSpawnToLegacy(body, true, true, 0x7f));
  }
  if (packetId === 0x52) return encodePacket(Number(targetId), translateJava18EntityMetadata(body));
  if (packetId === 0x0a) return translateJava17BlockChange(frame, Number(targetId));
  if (packetId === 0x23) {
    if (body.byteLength !== 8) throw new Error("invalid protocol 763 keep-alive payload");
    const id = new DataView(body.buffer, body.byteOffset, 8).getBigInt64(0, false);
    const oldBody = new Writer();
    oldBody.i32(Number(BigInt.asIntN(32, id)));
    return encodePacket(Number(targetId), oldBody.finish());
  }
  if (packetId === 0x3c) {
    if (body.byteLength < 33) throw new Error("truncated protocol 763 player-position packet");
    const teleport = readVarIntAt(body, 33);
    if (teleport.next !== body.byteLength) throw new Error("invalid protocol 763 player-position trailing fields");
    return encodePacket(Number(targetId), concat(body.subarray(0, 32), Uint8Array.of(0)));
  }
  if (packetId === 0x68) {
    const entityId = readVarIntAt(body, 0);
    if (body.byteLength !== entityId.next + 27) throw new Error("invalid protocol 763 entity-teleport packet");
    const output = new Writer();
    output.i32(entityId.value);
    for (const coordinate of fixedPointCoordinates(body, entityId.next)) output.i32(coordinate);
    output.raw(body.subarray(entityId.next + 24, entityId.next + 26));
    return encodePacket(Number(targetId), output.finish());
  }
  if (packetId === 0x3e) return translateEntityDestroyToJava17(body, Number(targetId));
  if (packetId === 0x57) {
    const health = new DataView(body.buffer, body.byteOffset, body.byteLength);
    if (body.byteLength < 9) throw new Error("truncated protocol 763 health packet");
    const food = readVarIntAt(body, 4);
    if (food.next + 4 !== body.byteLength) throw new Error("invalid protocol 763 health packet");
    const saturation = new DataView(body.buffer, body.byteOffset + food.next, 4).getFloat32(0, false);
    const output = new Writer();
    output.f32(health.getFloat32(0, false));
    output.i16(food.value);
    output.f32(saturation);
    return encodePacket(Number(targetId), output.finish());
  }
  if (packetId === 0x50) {
    if (body.byteLength < 8) throw new Error("truncated protocol 763 spawn-position packet");
    const location = decodeJava1201Position(body);
    const output = new Writer();
    output.i32(location.x); output.i32(location.y); output.i32(location.z);
    return encodePacket(Number(targetId), output.finish());
  }
  if (packetId === 0x41) return encodePacket(Number(targetId), encodeJava17Respawn());
  return encodePacket(Number(targetId), body);
}

export function createJava17PlayerInfoPacket(player, online = true) {
  const body = new Writer();
  body.mcString(player.username);
  body.u8(online ? 1 : 0);
  body.i16(online ? 0 : -1);
  return encodePacket(Number(protocolIds5.clientboundFrom763[0x3a]), body.finish());
}

export function createJava17NamedPlayerSpawnPacket(player, protocolVersion = 5) {
  const body = new Writer();
  body.varInt(player.entityId);
  if (protocolVersion >= 5) body.mcString(player.uuid);
  body.mcString(player.username);
  if (protocolVersion >= 5) body.varInt(0); // no profile properties in offline mode
  for (const coordinate of [player.x, player.y, player.z]) body.i32(Math.trunc(coordinate * 32));
  body.i8(angleByte(player.yaw));
  body.i8(angleByte(player.pitch));
  body.i16(0); // empty selected slot
  body.u8(0x7f);
  return encodePacket(Number(protocolIds5.clientboundFrom763[0x03]), body.finish());
}

export function translateJava1201PacketTo4(frame) {
  return translateJava1201PacketTo5(frame);
}

function translateJava17BlockChange(frame, targetId) {
  const body = packetBody(frame);
  if (body.byteLength < 9) throw new Error("truncated canonical Java block-change packet");
  const location = decodeJava1201Position(body);
  const sourceState = readVarIntAt(body, 8);
  if (sourceState.next !== body.byteLength) throw new Error("invalid canonical Java block-change packet");
  const oldState = Number(blockStateIds47.toProtocol[sourceState.value] ?? 0);
  const output = new Writer();
  output.i32(location.x); output.u8(location.y & 0xff); output.i32(location.z);
  output.varInt(oldState >>> 4);
  output.u8(oldState & 0x0f);
  return encodePacket(targetId, output.finish());
}

function translateEntityDestroyToJava17(body, targetId) {
  const count = readVarIntAt(body, 0);
  if (count.value > 127) throw new Error("protocol 5 entity-destroy packet exceeds its signed-byte count");
  const output = new Writer();
  output.i8(count.value);
  let cursor = count.next;
  for (let index = 0; index < count.value; index++) {
    const entityId = readVarIntAt(body, cursor);
    output.i32(entityId.value);
    cursor = entityId.next;
  }
  if (cursor !== body.byteLength) throw new Error("protocol 763 entity-destroy packet has trailing bytes");
  return encodePacket(targetId, output.finish());
}

function encodeJava17JoinGame(entityId) {
  const output = new Writer();
  output.i32(entityId);
  output.u8(1); // creative
  output.i8(0); // overworld
  output.u8(2); // normal difficulty
  output.u8(20);
  output.mcString("flat");
  return output.finish();
}

function encodeJava17Respawn() {
  const output = new Writer();
  output.i32(0); output.u8(2); output.u8(1); output.mcString("flat");
  return output.finish();
}

export function translateJava1201PacketTo338(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds338, 338);
}

export function translateJava1201PacketTo335(frame) {
  return translateJava1201PacketToJava112Legacy(frame, protocolIds335, 335);
}

function translateJava1201PacketToJava112Legacy(frame, protocolIds, protocolVersion) {
  const translated = translateJava1201PacketToLegacy(frame, protocolIds, protocolVersion);
  if (translated.byteLength === 0 || readEncodedPacketId(frame) !== 0x23) return translated;
  const body = packetBody(translated);
  if (body.byteLength !== 8) throw new Error(`invalid canonical keep-alive payload for Java protocol ${protocolVersion}`);
  const id = new DataView(body.buffer, body.byteOffset, body.byteLength).getBigInt64(0, false);
  return encodePacket(Number(protocolIds.clientboundFrom763[0x23]), encodeVarInt(Number(BigInt.asIntN(32, id))));
}

export function translateJava1201PacketTo401(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds401, 401);
}

export function translateJava1201PacketTo393(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds393, 393);
}

export function translateJava1201PacketTo490(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds490, 490);
}

export function translateJava1201PacketTo485(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds485, 485);
}

export function translateJava1201PacketTo480(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds480, 480);
}

export function translateJava1201PacketTo477(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds477, 477);
}

export function translateJava1201PacketTo736(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds736, 736);
}

export function translateJava1201PacketTo756(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds756, 756);
}

export function translateJava1201PacketTo762(frame) {
  const packetId = readEncodedPacketId(frame);
  if (packetId === 0x0a) return translateCanonicalBlockChange(frame, frame, 762);
  const length = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, length.next);
  const body = frame.subarray(encodedId.next);
  if (packetId === 0x27) {
    const chunkX = readVarIntAt(body, 0);
    const chunkZ = readVarIntAt(body, chunkX.next);
    return encodePacket(packetId, concat(concat(body.subarray(0, chunkZ.next), Uint8Array.of(1)),
      body.subarray(chunkZ.next)));
  }
  if (packetId === 0x41) return encodePacket(packetId, removeTrailingPortalCooldown(body));
  if (packetId === 0x43) {
    if (body.byteLength < 8) throw new Error("truncated Java multi-block-change packet");
    return encodePacket(packetId, concat(concat(body.subarray(0, 8), Uint8Array.of(0)), body.subarray(8)));
  }
  if (packetId === 0x31) {
    if (body.byteLength !== 9 || body[8] > 1) throw new Error("invalid Java open-sign packet");
    return encodePacket(packetId, body.subarray(0, 8));
  }
  return frame;
}

export function translateJava1201PacketTo761(frame) {
  const packetId = readEncodedPacketId(frame);
  const payloadTranslated = packetId === 0x0a
    ? translateCanonicalBlockChange(frame, frame, 761)
    : translateJava1201PacketTo762(frame);
  const translatedLength = readVarIntAt(payloadTranslated, 0);
  const translatedId = readVarIntAt(payloadTranslated, translatedLength.next);
  const translatedBody = payloadTranslated.subarray(translatedId.next);
  const targetId = protocolIds761.clientboundFrom763[packetId];
  if (targetId === undefined) throw new Error(`no Java protocol 761 outbound mapping for protocol 763 packet ${packetId}`);
  return encodePacket(Number(targetId), translatedBody);
}

export function translateJava1201PacketTo759(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds759, 759);
}

export function translateJava1201PacketTo758(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds758, 758);
}

export function translateJava1201PacketTo757(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds757, 757);
}

export function translateJava1201PacketTo760(frame) {
  return translateJava1201PacketToLegacy(frame, protocolIds760, 760);
}

function translateJava1201PacketToLegacy(frame, protocolIds, protocolVersion) {
  const packetId = readEncodedPacketId(frame);
  if (packetId === 0x06 && protocolVersion === 47) return new Uint8Array(); // 1.8 has no clientbound acknowledgement for modern block sequences
  if ((protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340) && packetId === 0x27) return new Uint8Array();
  if (protocolVersion <= 404 && [0x4e, 0x4f, 0x5c].includes(packetId)) return new Uint8Array();
  if (packetId === 0x0a) {
    const translated = translateCanonicalBlockChange(frame, frame, protocolVersion);
    const body = packetBody(translated);
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body);
  }
  const length = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, length.next);
  const body = frame.subarray(encodedId.next);
  if (protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210) {
    const special = translateProtocol109Or110Or210Clientbound(packetId, body, protocolIds, protocolVersion);
    if (special) return special;
  }
  if (packetId === 0x28 && ((protocolVersion >= 335 && protocolVersion <= 404) || protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316)) {
    if (body.byteLength < 4) throw new Error("truncated protocol 763 join-game packet");
    const entityId = new DataView(body.buffer, body.byteOffset, body.byteLength).getInt32(0, false);
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), protocolVersion === 47 || protocolVersion === 107
      ? encodeJava19JoinGame(entityId) : encodeJava113JoinGame(entityId));
  }
  if (protocolVersion >= 393 && protocolVersion <= 404 && packetId === 0x24) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body);
  }
  if ((protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340) && packetId === 0x24) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body);
  }
  if (((protocolVersion >= 477 && protocolVersion <= 498) || (protocolVersion <= 578 && protocolVersion >= 573)) &&
      (packetId === 0x24 || packetId === 0x27)) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body);
  }
  if (packetId === 0x01 && (protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion >= 335 && protocolVersion <= 498)) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateLivingSpawnToLegacy(body,
      protocolVersion <= 498, protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210,
      protocolVersion === 47 ? 0x7f : 0xff));
  }
  if (packetId === 0x03 && (protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion >= 335 && protocolVersion <= 498)) {
    const legacyBody = translateNamedPlayerSpawnToLegacy(body, protocolVersion);
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), legacyBody);
  }
  if (packetId === 0x52 && protocolVersion === 47) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateJava18EntityMetadata(body));
  }
  if (((protocolVersion >= 751 && protocolVersion <= 756) || protocolVersion === 735 || protocolVersion === 736) &&
      (packetId === 0x24 || packetId === 0x27)) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body);
  }
  if (packetId === 0x3a) return translatePlayerInfoAddToLegacy(body, protocolIds, protocolVersion);
  if (packetId === 0x39) return translatePlayerInfoRemoveToLegacy(body, protocolIds, protocolVersion);
  if (packetId === 0x41 && (protocolVersion === 735 || protocolVersion === 736)) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateRespawnTo1161(body));
  }
  if (packetId === 0x41 && protocolVersion >= 477 && protocolVersion <= 498) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateRespawnTo1144(body));
  }
  if (packetId === 0x41 && protocolVersion >= 393 && protocolVersion <= 404) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateRespawnTo1132(body));
  }
  if (packetId === 0x41 && (protocolVersion === 47 || protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340)) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateRespawnTo1132(body));
  }
  if (protocolVersion === 47 && packetId === 0x3c) {
    if (body.byteLength < 34) throw new Error("truncated protocol 763 player-position packet");
    const teleportId = readVarIntAt(body, 33);
    if (teleportId.next !== body.byteLength) {
      throw new Error("invalid protocol 763 player-position trailing fields");
    }
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body.subarray(0, 33));
  }
  if (protocolVersion === 47 && packetId === 0x68) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateJava18EntityTeleport(body));
  }
  if (packetId === 0x41 && protocolVersion <= 578 && protocolVersion >= 573) {
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateRespawnTo1152(body));
  }
  if (packetId === 0x41 && protocolVersion <= 758 && protocolVersion >= 751) {
    const registryData = protocolVersion === 751 ? networkRegistryData751 : protocolVersion === 753 ? networkRegistryData753 : protocolVersion === 754 ? networkRegistryData754 : protocolVersion <= 756 ? networkRegistryData756 :
      protocolVersion === 757 ? networkRegistryData757 : networkRegistryData758;
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), translateRespawnTo118(body, registryData));
  }
  if (protocolVersion <= 757 && protocolVersion >= 735 && (packetId === 0x3f || packetId === 0x6c)) {
    const targetId = Number(protocolIds.clientboundFrom763[packetId]);
    return encodePacket(targetId, translateEntityEffectTo118(body, packetId === 0x6c));
  }

  const payloadTranslated = translateJava1201PacketTo762(frame);
  const translatedBody = packetBody(payloadTranslated);
  const targetId = protocolIds.clientboundFrom763[packetId];
  if (targetId === undefined) {
    throw new Error(`no Java protocol ${protocolVersion} outbound mapping for protocol 763 packet ${packetId}`);
  }
  const nativeBody = packetId === 0x3c && protocolVersion >= 755 && protocolVersion <= 760
    ? concat(translatedBody, Uint8Array.of(0)) // protocols 755–760 position include dismountVehicle
    : translatedBody;
  return encodePacket(Number(targetId), nativeBody);
}

function translateProtocol109Or110Or210Clientbound(packetId, body, protocolIds, protocolVersion) {
  if (packetId === 0x62 && protocolVersion === 47) return new Uint8Array();
  if (packetId === 0x62) return translateLegacySoundEffect(body, protocolIds, protocolVersion);
  const titleId = protocolIds.specialClientbound?.title;
  if (titleId === undefined) throw new Error(`protocol ${protocolVersion} title packet ID is missing from its generated schema map`);
  if (packetId === 0x5f || packetId === 0x5d) {
    return encodePacket(Number(titleId), concat(encodeVarInt(packetId === 0x5f ? 0 : 1), body));
  }
  if (packetId === 0x60) {
    if (body.byteLength !== 12) throw new Error("invalid protocol 763 title timing packet");
    return encodePacket(Number(titleId), concat(encodeVarInt(2), body));
  }
  if (packetId === 0x0e) {
    if (body.byteLength !== 1 || body[0] > 1) throw new Error("invalid protocol 763 title reset packet");
    return encodePacket(Number(titleId), encodeVarInt(body[0] === 1 ? 4 : 3));
  }
  if (packetId === 0x46) {
    const chatId = protocolIds.specialClientbound?.chat;
    if (chatId === undefined) throw new Error(`protocol ${protocolVersion} chat packet ID is missing from its generated schema map`);
    return encodePacket(Number(chatId), concat(body, Uint8Array.of(2)));
  }
  if (packetId === 0x67) {
    const collectedEntity = readVarIntAt(body, 0);
    const collectorEntity = readVarIntAt(body, collectedEntity.next);
    const pickupCount = readVarIntAt(body, collectorEntity.next);
    if (pickupCount.next !== body.byteLength) throw new Error("invalid protocol 763 collect packet");
    return encodePacket(Number(protocolIds.clientboundFrom763[packetId]), body.subarray(0, collectorEntity.next));
  }
  return null;
}

function translateLegacySoundEffect(body, protocolIds, protocolVersion) {
  const sound = readVarIntAt(body, 0);
  let cursor = sound.next;
  let customName = null;
  if (sound.value === 0) {
    const name = readWireString(body, cursor);
    customName = name.value;
    cursor = name.next;
    if (cursor >= body.byteLength || body[cursor] > 1) throw new Error("invalid custom protocol 763 sound range");
    const hasRange = body[cursor++];
    if (hasRange === 1) cursor += 4;
  }
  const soundDataStart = cursor;
  const category = readVarIntAt(body, cursor);
  const volumeEnd = category.next + 12 + 4;
  const expectedLength = volumeEnd + 4 + 8;
  if (volumeEnd > body.byteLength || expectedLength !== body.byteLength) {
    throw new Error("invalid protocol 763 sound-effect packet");
  }
  let packetId = Number(protocolIds.clientboundFrom763[0x62]);
  let prefix;
  if (customName !== null) {
    const namedSoundId = protocolIds.specialClientbound?.namedSound;
    if (namedSoundId === undefined) throw new Error(`protocol ${protocolVersion} named-sound packet ID is missing`);
    packetId = Number(namedSoundId);
    const namedSound = new Writer();
    namedSound.mcString(customName);
    prefix = concat(namedSound.finish(), body.subarray(soundDataStart, volumeEnd));
  } else {
    prefix = concat(encodeVarInt(sound.value), body.subarray(soundDataStart, volumeEnd));
  }
  if (protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110) {
    const pitch = new DataView(body.buffer, body.byteOffset + volumeEnd, 4).getFloat32(0, false);
    if (!Number.isFinite(pitch)) throw new Error("invalid protocol 763 sound pitch");
    const encodedPitch = Math.max(0, Math.min(255, Math.round(pitch * 63)));
    return encodePacket(packetId, concat(prefix, Uint8Array.of(encodedPitch)));
  }
  return encodePacket(packetId, concat(prefix, body.subarray(volumeEnd, volumeEnd + 4)));
}

function translateRespawnTo118(body, registryData) {
  const dimension = readWireString(body, 0);
  const worldName = readWireString(body, dimension.next);
  let cursor = worldName.next;
  if (cursor + 13 > body.byteLength) throw new Error("truncated protocol 763 respawn packet");
  const output = new Writer();
  output.raw(encodeNamedDimensionType(registryData, dimension.value));
  output.raw(body.subarray(worldName.start, worldName.next));
  output.raw(body.subarray(cursor, cursor + 13)); // seed, game modes, and three flags
  return output.finish();
}

function translateRespawnTo1161(body) {
  const dimension = readWireString(body, 0);
  const worldName = readWireString(body, dimension.next);
  const fieldsStart = worldName.next;
  if (fieldsStart + 13 > body.byteLength) throw new Error("truncated protocol 763 respawn packet");
  return concat(body.subarray(0, fieldsStart + 13)); // 1.16.1 has no portal-cooldown field
}

function translateRespawnTo1152(body) {
  const dimension = readWireString(body, 0);
  const worldName = readWireString(body, dimension.next);
  const fieldsStart = worldName.next;
  if (fieldsStart + 9 > body.byteLength) throw new Error("truncated protocol 763 respawn packet");
  const input = new DataView(body.buffer, body.byteOffset + fieldsStart, body.byteLength - fieldsStart);
  const output = new Writer();
  output.i32(0); // overworld dimension ID in Java 1.15.2
  output.i64(input.getBigInt64(0, false));
  output.u8(body[fieldsStart + 8]); // game mode
  output.mcString("flat");
  return output.finish();
}

function translateRespawnTo1144(body) {
  const dimension = readWireString(body, 0);
  const worldName = readWireString(body, dimension.next);
  const fieldsStart = worldName.next;
  if (fieldsStart + 9 > body.byteLength) throw new Error("truncated protocol 763 respawn packet");
  const output = new Writer();
  output.i32(0); // overworld dimension ID
  output.u8(body[fieldsStart + 8]); // game mode
  output.mcString("flat");
  return output.finish();
}

function translateRespawnTo1132(body) {
  const dimension = readWireString(body, 0);
  const worldName = readWireString(body, dimension.next);
  const fieldsStart = worldName.next;
  if (fieldsStart + 9 > body.byteLength) throw new Error("truncated protocol 763 respawn packet");
  const output = new Writer();
  output.i32(0); // overworld dimension ID
  output.u8(2); // normal difficulty
  output.u8(body[fieldsStart + 8]); // game mode
  output.mcString("flat");
  return output.finish();
}

function readWireString(bytes, offset) {
  const length = readVarIntAt(bytes, offset);
  if (length.value < 0 || length.next + length.value > bytes.byteLength) throw new Error("invalid Java string field");
  return {
    value: new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(length.next, length.next + length.value)),
    start: offset,
    next: length.next + length.value
  };
}

function encodeJava1152JoinGame(entityId) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(1); // creative game mode
  writer.i32(0); // overworld dimension ID
  writer.i64(0n); // hashed seed
  writer.u8(20); // maximum players
  writer.mcString("flat");
  writer.varInt(2); // view distance
  writer.u8(0); // reduced debug info
  writer.u8(1); // enable respawn screen
  return writer.finish();
}

function encodeJava1144JoinGame(entityId) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(1); // creative game mode
  writer.i32(0); // overworld dimension ID
  writer.u8(20); // maximum players
  writer.mcString("flat");
  writer.varInt(2); // view distance
  writer.u8(0); // reduced debug info
  return writer.finish();
}

function encodeJava113JoinGame(entityId) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(1); // creative
  writer.i32(0); // overworld dimension ID
  writer.u8(2); // normal difficulty
  writer.u8(20); // maximum players
  writer.mcString("flat");
  writer.u8(0); // reduced debug info
  return writer.finish();
}

function encodeJava19JoinGame(entityId) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(1); // creative
  writer.i8(0); // overworld dimension is a signed byte in protocol 107
  writer.u8(2); // normal difficulty
  writer.u8(20); // maximum players
  writer.mcString("flat");
  writer.u8(0); // reduced debug info
  return writer.finish();
}

function translateLivingSpawnToLegacy(body, includesMetadata, typeIsByte = false, metadataEnd = 0xff) {
  const entityId = readVarIntAt(body, 0);
  const typeOffset = entityId.next + 16;
  const entityType = readVarIntAt(body, typeOffset);
  const positionOffset = entityType.next;
  const angleOffset = positionOffset + 24;
  const objectDataOffset = angleOffset + 3;
  if (objectDataOffset > body.byteLength) throw new Error("truncated shared living-entity spawn packet");
  const objectData = readVarIntAt(body, objectDataOffset);
  if (objectData.next + 6 !== body.byteLength) throw new Error("invalid shared living-entity spawn packet");
  const coordinates = fixedPointCoordinates(body, positionOffset);
  const output = new Writer();
  output.raw(body.subarray(0, typeOffset));
  if (typeIsByte) {
    if (entityType.value > 0xff) throw new Error("protocol 210 entity type does not fit its unsigned byte field");
    output.u8(entityType.value);
  } else {
    output.varInt(entityType.value);
  }
  for (const coordinate of coordinates) output.i32(coordinate);
  output.raw(body.subarray(angleOffset, objectDataOffset));
  output.varInt(objectData.value);
  output.raw(body.subarray(objectData.next));
  if (includesMetadata) output.u8(metadataEnd);
  return output.finish();
}

function translateNamedPlayerSpawnToLegacy(body, protocolVersion) {
  const entityId = readVarIntAt(body, 0);
  const positionOffset = entityId.next + 16;
  if (positionOffset + 26 !== body.byteLength) throw new Error("invalid protocol 763 named-player spawn packet");
  const coordinates = fixedPointCoordinates(body, positionOffset);
  const output = new Writer();
  output.varInt(entityId.value);
  output.raw(body.subarray(entityId.next, positionOffset));
  for (const coordinate of coordinates) output.i32(coordinate);
  output.raw(body.subarray(positionOffset + 24)); // yaw and pitch
  if (protocolVersion === 47 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340) {
    output.i16(0); // current held item
  }
  output.u8(protocolVersion === 47 ? 0x7f : 0xff);
  return output.finish();
}

function translateJava18EntityTeleport(body) {
  const entityId = readVarIntAt(body, 0);
  if (body.byteLength !== entityId.next + 27) throw new Error("invalid protocol 763 entity-teleport packet");
  const coordinates = fixedPointCoordinates(body, entityId.next);
  const output = new Writer();
  output.i32(entityId.value);
  for (const coordinate of coordinates) output.i32(coordinate);
  output.raw(body.subarray(entityId.next + 24, entityId.next + 26)); // yaw and pitch
  if (body[entityId.next + 26] > 1) throw new Error("invalid protocol 763 entity-teleport onGround flag");
  output.u8(body[entityId.next + 26]);
  return output.finish();
}

function fixedPointCoordinates(body, offset) {
  const view = new DataView(body.buffer, body.byteOffset + offset, 24);
  const coordinates = [0, 1, 2].map((index) => Math.trunc(view.getFloat64(index * 8, false) * 32));
  if (coordinates.some((coordinate) => !Number.isSafeInteger(coordinate) || coordinate < -0x80000000 || coordinate > 0x7fffffff)) {
    throw new Error("legacy entity coordinate is outside the signed 32-bit fixed-point range");
  }
  return coordinates;
}

function translateJava18EntityMetadata(body) {
  const entityId = readVarIntAt(body, 0);
  const output = new Writer();
  output.varInt(entityId.value);
  let cursor = entityId.next;
  while (cursor < body.byteLength) {
    const index = body[cursor++];
    if (index === 0xff) {
      if (cursor !== body.byteLength) throw new Error("Java protocol 763 entity metadata has trailing bytes");
      output.u8(0x7f);
      return output.finish();
    }
    if (index > 31) throw new Error("Java 1.8 entity metadata index exceeds five bits");
    const type = readVarIntAt(body, cursor);
    cursor = type.next;
    if (type.value === 3) {
      if (cursor + 4 > body.byteLength) throw new Error("truncated Java 1.8 float metadata");
      output.u8((3 << 5) | index);
      output.raw(body.subarray(cursor, cursor + 4));
      cursor += 4;
    } else if (type.value === 0 || type.value === 8) {
      if (cursor >= body.byteLength || (type.value === 8 && body[cursor] > 1)) {
        throw new Error("invalid Java 1.8 byte metadata");
      }
      output.u8(index); // protocol 763 byte/boolean metadata becomes protocol 47 type 0
      output.u8(body[cursor++]);
    } else {
      throw new Error(`unsupported Java 1.8 entity metadata type ${type.value}`);
    }
  }
  throw new Error("Java protocol 763 entity metadata has no terminator");
}

function encodeJava118JoinGame(entityId, registryData) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(0); // not hardcore
  writer.u8(1); // creative
  writer.i8(-1); // previous game mode
  writer.varInt(1);
  writer.mcString(DIMENSION);
  writer.raw(encodeDimensionRegistry(registryData));
  writer.raw(encodeNamedDimensionType(registryData, DIMENSION));
  writer.mcString(WORLD_NAME);
  writer.i64(0n);
  writer.varInt(20); // maximum players
  writer.varInt(2); // view distance
  writer.u8(0); // reduced debug info
  writer.u8(1); // enable respawn screen
  writer.u8(0); // debug world
  writer.u8(1); // flat world
  return writer.finish();
}

function encodeJava117JoinGame(entityId, registryData) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(0); // not hardcore
  writer.u8(1); // creative
  writer.i8(-1); // previous game mode
  writer.varInt(1);
  writer.mcString(DIMENSION);
  writer.raw(encodeDimensionRegistry(registryData));
  writer.raw(encodeNamedDimensionType(registryData, DIMENSION));
  writer.mcString(WORLD_NAME);
  writer.i64(0n);
  writer.varInt(20);
  writer.varInt(2); // view distance; simulation distance was added in protocol 757
  writer.u8(0); // reduced debug information
  writer.u8(1); // enable respawn screen
  writer.u8(0); // debug world
  writer.u8(1); // flat world
  return writer.finish();
}

function encodeJava1161JoinGame(entityId, registryData) {
  const writer = new Writer();
  writer.i32(entityId);
  writer.u8(1); // creative game mode
  writer.i8(-1); // previous game mode
  writer.varInt(1);
  writer.mcString(DIMENSION);
  writer.raw(encodeJava1161DimensionCodec(registryData));
  writer.mcString(DIMENSION); // current dimension key
  writer.mcString(WORLD_NAME);
  writer.i64(0n); // hashed seed
  writer.u8(20); // maximum players
  writer.varInt(2); // view distance
  writer.u8(0); // reduced debug information
  writer.u8(1); // enable respawn screen
  writer.u8(0); // debug world
  writer.u8(1); // flat world
  return writer.finish();
}

function encodeJava1161DimensionCodec(registryData) {
  const dimensions = registryData.registries["minecraft:dimension"].value;
  const writer = new Writer();
  writer.u8(10); writer.string("");
  nbtListTag(writer, "dimension", 10, (list) => {
    list.i32(dimensions.length);
    for (const dimension of dimensions) {
      nbtCompoundContents(list, (compound) =>
        writeNbtCompoundContents(compound, dimension, "minecraft:dimension", ""));
    }
  });
  writer.u8(0);
  return writer.finish();
}

function translateEntityEffectTo118(body, withDuration) {
  const entityId = readVarIntAt(body, 0);
  const effectId = readVarIntAt(body, entityId.next);
  if (effectId.value < 0 || effectId.value > 127) throw new Error("protocol 757 effect ID is outside signed-byte range");
  if (!withDuration && effectId.next !== body.byteLength) throw new Error("invalid protocol 757 remove-effect packet");
  const output = new Writer();
  output.varInt(entityId.value);
  output.u8(effectId.value);
  output.raw(body.subarray(effectId.next));
  return output.finish();
}

function encodeNamedDimensionType(registryData, name) {
  const entry = registryData.registries["minecraft:dimension_type"]?.value.find((candidate) => candidate.name === name);
  if (!entry) throw new Error(`missing Java dimension type ${name}`);
  const writer = new Writer();
  writer.u8(10);
  writer.string("");
  writeNbtCompoundContents(writer, entry.element, "minecraft:dimension_type", "");
  writer.u8(0);
  return writer.finish();
}

function translatePlayerInfoAddToLegacy(body, protocolIds, protocolVersion) {
  if (body[0] !== 0x01) throw new Error(`unsupported protocol 763 player-info action for protocol ${protocolVersion}`);
  const count = readVarIntAt(body, 1);
  if (count.value !== 1) throw new Error(`protocol ${protocolVersion} player-info translation expects one player`);
  const uuidOffset = count.next;
  const usernameOffset = uuidOffset + 16;
  if (usernameOffset > body.byteLength) throw new Error(`truncated protocol 763 player-info UUID for protocol ${protocolVersion}`);
  const usernameLength = readVarIntAt(body, usernameOffset);
  const usernameEnd = usernameLength.next + usernameLength.value;
  if (usernameEnd > body.byteLength) throw new Error(`truncated protocol 763 player-info username for protocol ${protocolVersion}`);
  const propertyCount = readVarIntAt(body, usernameEnd);
  if (propertyCount.value !== 0 || propertyCount.next !== body.byteLength) {
    throw new Error(`unsupported protocol 763 player-info properties for protocol ${protocolVersion}`);
  }
  const output = new Writer();
  output.varInt(0); // legacy add_player action
  output.varInt(1);
  output.raw(body.subarray(uuidOffset, usernameOffset));
  output.raw(body.subarray(usernameOffset, usernameEnd));
  output.varInt(0); // profile properties
  output.varInt(1); // creative game mode
  output.varInt(0); // latency
  output.u8(0); // no display name
  if (protocolVersion >= 759) output.u8(0); // no chat crypto session (1.19+)
  return encodePacket(Number(protocolIds.clientboundFrom763[0x3a]), output.finish());
}

function translatePlayerInfoRemoveToLegacy(body, protocolIds, protocolVersion) {
  const count = readVarIntAt(body, 0);
  if (count.value !== 1 || count.next + 16 !== body.byteLength) {
    throw new Error(`invalid protocol 763 player-remove payload for protocol ${protocolVersion}`);
  }
  const output = new Writer();
  output.varInt(4); // legacy remove_player action
  output.varInt(1);
  output.raw(body.subarray(count.next));
  return encodePacket(Number(protocolIds.clientboundFrom763[0x3a]), output.finish());
}

function packetBody(frame) {
  const length = readVarIntAt(frame, 0);
  const packetId = readVarIntAt(frame, length.next);
  return frame.subarray(packetId.next);
}

function removeTrailingPortalCooldown(body) {
  const cooldown = readVarIntAt(body, body.byteLength - 1);
  if (cooldown.next !== body.byteLength || cooldown.value !== 0) {
    throw new Error("invalid Java portal cooldown in protocol-763 packet");
  }
  return body.subarray(0, body.byteLength - 1);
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
  return encodePacket(mappedId, packetId === 0x0a ? remapCanonicalBlockChangeState(body, 764) : body);
}

/** Translate the shared 1.20.1 packet representation to Java protocol 765. */
export function translateJava1201PacketTo765(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava764PacketTo765(translateJava1201PacketTo764(frame, entityId)), 765);
}

/** Translate the shared world representation to Java protocol 766. */
export function translateJava1201PacketTo766(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo766(translateJava1201PacketTo765(frame, entityId), entityId), 766);
}

/** Translate the shared world representation to Java protocol 767. */
export function translateJava1201PacketTo767(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo767(translateJava1201PacketTo765(frame, entityId), entityId), 767);
}

/** Translate the shared world representation to Java protocol 768. */
export function translateJava1201PacketTo768(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo768(translateJava1201PacketTo765(frame, entityId), entityId), 768);
}

/** Translate the shared world representation to Java protocol 769. */
export function translateJava1201PacketTo769(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo769(translateJava1201PacketTo765(frame, entityId), entityId), 769);
}

/** Translate the shared world representation to Java protocol 770. */
export function translateJava1201PacketTo770(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo770(translateJava1201PacketTo765(frame, entityId), entityId), 770);
}

/** Translate the shared world representation to Java protocol 771. */
export function translateJava1201PacketTo771(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo771(translateJava1201PacketTo765(frame, entityId), entityId), 771);
}

/** Translate the shared world representation to Java protocol 772. */
export function translateJava1201PacketTo772(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo772(translateJava1201PacketTo765(frame, entityId), entityId), 772);
}

/** Translate the shared world representation to Java protocol 773. */
export function translateJava1201PacketTo773(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo773(translateJava1201PacketTo765(frame, entityId), entityId), 773);
}

/** Translate the shared world representation to Java protocol 774. */
export function translateJava1201PacketTo774(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo774(translateJava1201PacketTo765(frame, entityId), entityId), 774);
}

/** Translate the shared world representation to Java protocol 775. */
export function translateJava1201PacketTo775(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo775(translateJava1201PacketTo765(frame, entityId), entityId), 775);
}

export function translateJava1201PacketTo776(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo776(translateJava1201PacketTo765(frame, entityId), entityId), 776);
}

export function translateJava1201PacketTo777(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo777(translateJava1201PacketTo765(frame, entityId), entityId), 777);
}

export function translateJava1201PacketTo778(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo778(translateJava1201PacketTo765(frame, entityId), entityId), 778);
}

export function translateJava1201PacketTo779(frame, entityId = 1) {
  return translateCanonicalBlockChange(frame,
    translateJava765PacketTo779(translateJava1201PacketTo765(frame, entityId), entityId), 779);
}

export function translateJava764PacketTo765(frame) {
  const length = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, length.next);
  const packetId = encodedId.value;
  const body = frame.subarray(encodedId.next);
  const mappedBody = packetId === 0x09 ? remapBlockChangeState(body, 764, 765) : body;
  return encodePacket(PROTOCOL_765_PACKET_IDS.get(packetId) ?? packetId, mappedBody);
}

export function translateJava765PacketTo766(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds766, networkRegistryData766);
}

export function translateJava765PacketTo767(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds767, networkRegistryData767);
}

export function translateJava765PacketTo768(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds768, networkRegistryData768, 768);
}

export function translateJava765PacketTo769(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds769, networkRegistryData769, 769);
}

export function translateJava765PacketTo770(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds770, networkRegistryData770, 770);
}

export function translateJava765PacketTo771(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds771, networkRegistryData771, 771);
}

export function translateJava765PacketTo772(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds772, networkRegistryData772, 772);
}

export function translateJava765PacketTo773(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds773, networkRegistryData773, 773);
}

export function translateJava765PacketTo774(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds774, networkRegistryData774, 774);
}

export function translateJava765PacketTo775(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds775, networkRegistryData775, 775);
}

export function translateJava765PacketTo776(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds776, networkRegistryData776, 776);
}

export function translateJava765PacketTo777(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds777, networkRegistryData777, 777);
}

export function translateJava765PacketTo778(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds778, networkRegistryData778, 778);
}

export function translateJava765PacketTo779(frame, entityId = 1) {
  return translateJava765PacketToModern(frame, entityId, contentIds779, networkRegistryData779, 779);
}

function translateJava765PacketToModern(frame, entityId, contentIds, registryData, protocolVersion = 766) {
  const length = readVarIntAt(frame, 0);
  const encodedId = readVarIntAt(frame, length.next);
  const packetId = encodedId.value;
  const body = frame.subarray(encodedId.next);
  const previousId = PROTOCOL_766_PACKET_IDS.get(packetId) ?? packetId;
  if (packetId === 0x29) {
    const targetId = mapModernClientboundPacketId(previousId, protocolVersion);
    return encodePacket(targetId, encodeJava1205JoinGame(entityId, registryData, protocolVersion));
  }
  let translatedBody = packetId === 0x01 ? translateJava1205SpawnEntity(body, contentIds, protocolVersion) : body;
  if (protocolVersion >= 766 && packetId === 0x09) translatedBody = remapBlockChangeState(body, 765, protocolVersion);
  if (protocolVersion >= 770 && packetId === 0x25) translatedBody = translateJava1205Heightmaps(body);
  const targetId = mapModernClientboundPacketId(previousId, protocolVersion);
  return encodePacket(targetId, translatedBody);
}

function remapBlockChangeState(oldBody, sourceProtocolVersion, targetProtocolVersion) {
  if (oldBody.byteLength < 9) throw new Error("truncated Java block-change packet");
  const stateId = readVarIntAt(oldBody, 8);
  if (stateId.next !== oldBody.byteLength) throw new Error("invalid Java block-change packet");
  const sourceMap = blockStateIdsForProtocol(sourceProtocolVersion);
  const targetMap = blockStateIdsForProtocol(targetProtocolVersion);
  const canonicalState = sourceMap ? Number(sourceMap.toCanonical[stateId.value] ?? 0) : stateId.value;
  const translated = targetMap ? Number(targetMap.toProtocol[canonicalState] ?? 0) : canonicalState;
  return concat(oldBody.subarray(0, 8), encodeVarInt(translated));
}

function translateCanonicalBlockChange(sourceFrame, translatedFrame, targetProtocolVersion) {
  if (readEncodedPacketId(sourceFrame) !== 0x0a) return translatedFrame;
  const sourceLength = readVarIntAt(sourceFrame, 0);
  const sourcePacket = readVarIntAt(sourceFrame, sourceLength.next);
  const translatedLength = readVarIntAt(translatedFrame, 0);
  const translatedPacket = readVarIntAt(translatedFrame, translatedLength.next);
  const translatedBody = translatedFrame.subarray(translatedPacket.next);
  if (translatedBody.byteLength < 9) throw new Error("truncated translated Java block-change packet");
  return encodePacket(translatedPacket.value, remapCanonicalBlockChangeState(
    sourceFrame.subarray(sourcePacket.next), targetProtocolVersion));
}

function remapCanonicalBlockChangeState(body, targetProtocolVersion) {
  if (body.byteLength < 9) throw new Error("truncated canonical Java block-change packet");
  const sourceState = readVarIntAt(body, 8);
  if (sourceState.next !== body.byteLength) throw new Error("invalid canonical Java block-change packet");
  const targetMap = blockStateIdsForProtocol(targetProtocolVersion);
  const targetState = Number(targetMap.toProtocol[sourceState.value] ?? 0);
  return concat(body.subarray(0, 8), encodeVarInt(targetState));
}

function mapModernClientboundPacketId(packetId, protocolVersion) {
  let mapped = packetId;
  const transitions = [
    [768, protocolIds768.clientboundFrom767],
    [769, protocolIds769.clientboundFrom768],
    [770, protocolIds770.clientboundFrom769],
    [771, protocolIds771.clientboundFrom770],
    [772, protocolIds772.clientboundFrom771],
    [773, protocolIds773.clientboundFrom772],
    [774, protocolIds774.clientboundFrom773],
    [775, protocolIds775.clientboundFrom774],
    [776, protocolIds776.clientboundFrom775],
    [777, protocolIds777.clientboundFrom776],
    [778, protocolIds778.clientboundFrom777],
    [779, protocolIds779.clientboundFrom778]
  ];
  for (const [version, ids] of transitions) {
    if (protocolVersion < version) break;
    mapped = Number(ids[mapped] ?? mapped);
  }
  return mapped;
}

function translateJava1205Heightmaps(oldBody) {
  if (oldBody.byteLength < 12) throw new Error("truncated Java chunk packet");
  let cursor = 8;
  if (oldBody[cursor++] !== 10) throw new Error("invalid Java chunk heightmap root");
  if (cursor + 2 <= oldBody.byteLength && oldBody[cursor] === 0 && oldBody[cursor + 1] === 0) cursor += 2;
  const values = new Map();
  while (cursor < oldBody.byteLength && oldBody[cursor] !== 0) {
    const type = oldBody[cursor++];
    if (type !== 12 || cursor + 2 > oldBody.byteLength) throw new Error("invalid Java chunk heightmap tag");
    const nameLength = oldBody[cursor] * 256 + oldBody[cursor + 1];
    cursor += 2;
    if (cursor + nameLength + 4 > oldBody.byteLength) throw new Error("truncated Java chunk heightmap name");
    const name = new TextDecoder().decode(oldBody.subarray(cursor, cursor + nameLength));
    cursor += nameLength;
    const count = new DataView(oldBody.buffer, oldBody.byteOffset + cursor, 4).getInt32(0, false);
    cursor += 4;
    if (count < 0 || count > 4096 || cursor + count * 8 > oldBody.byteLength) {
      throw new Error("invalid Java chunk heightmap length");
    }
    const data = oldBody.subarray(cursor, cursor + count * 8);
    cursor += count * 8;
    values.set(name, data);
  }
  if (cursor >= oldBody.byteLength || oldBody[cursor++] !== 0) throw new Error("unterminated Java chunk heightmap compound");
  const writer = new Writer();
  writer.raw(oldBody.subarray(0, 8));
  const sentHeightmaps = [["WORLD_SURFACE", 1], ["MOTION_BLOCKING", 4]];
  writer.varInt(sentHeightmaps.length);
  for (const [name, typeId] of sentHeightmaps) {
    const data = values.get(name);
    if (!data) throw new Error(`missing Java chunk heightmap ${name}`);
    writer.varInt(typeId);
    writer.varInt(data.byteLength / 8);
    writer.raw(data);
  }
  writer.raw(oldBody.subarray(cursor));
  return writer.finish();
}

function translateJava1205SpawnEntity(oldBody, contentIds = contentIds766, protocolVersion = 766) {
  const entityId = readVarIntAt(oldBody, 0);
  let cursor = entityId.next + 16;
  if (cursor > oldBody.byteLength) throw new Error("truncated Java spawn-entity UUID");
  const entityType = readVarIntAt(oldBody, cursor);
  const remapped = entityType.value === 82 ? contentIds.entityTypes.sheep :
    entityType.value === 122 ? contentIds.entityTypes.player : entityType.value;
  if (protocolVersion < 772 && remapped === entityType.value) return oldBody;
  const body = new Writer();
  body.raw(oldBody.subarray(0, cursor));
  body.varInt(remapped);
  cursor = entityType.next;
  if (protocolVersion < 772) {
    body.raw(oldBody.subarray(cursor));
    return body.finish();
  }
  if (cursor + 24 + 3 > oldBody.byteLength) throw new Error("truncated Java spawn-entity position");
  body.raw(oldBody.subarray(cursor, cursor + 27));
  cursor += 27;
  const data = readVarIntAt(oldBody, cursor);
  body.raw(oldBody.subarray(cursor, data.next));
  cursor = data.next;
  if (cursor + 6 !== oldBody.byteLength) throw new Error("invalid Java spawn-entity velocity");
  const velocity = new DataView(oldBody.buffer, oldBody.byteOffset + cursor, 6);
  writeLpVec3(body, velocity.getInt16(0, false) / 8000, velocity.getInt16(2, false) / 8000,
    velocity.getInt16(4, false) / 8000);
  return body.finish();
}

function writeLpVec3(writer, x, y, z) {
  const absoluteMaximum = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
  if (absoluteMaximum < 1 / 32766) {
    writer.u8(0);
    return;
  }
  const scale = Math.ceil(absoluteMaximum);
  const packed = BigInt(scale & 3) |
    (scale >= 4 ? 4n : 0n) |
    (BigInt(Math.round((x / scale * 0.5 + 0.5) * 32766)) << 3n) |
    (BigInt(Math.round((y / scale * 0.5 + 0.5) * 32766)) << 18n) |
    (BigInt(Math.round((z / scale * 0.5 + 0.5) * 32766)) << 33n);
  for (let shift = 40n; shift >= 0n; shift -= 8n) writer.u8(Number((packed >> shift) & 0xffn));
  if (scale >= 4) writer.varInt(scale >> 2);
}

function encodeJava1205JoinGame(entityId, registryData = networkRegistryData766, protocolVersion = 766) {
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
  body.varInt(registryData.registries["minecraft:dimension_type"].value
    .find((entry) => entry.name === DIMENSION).id);
  body.mcString(DIMENSION); // current world key
  body.i64(0n);
  body.u8(1); // creative
  body.u8(0xff); // previous game mode
  body.u8(0); // not a debug world
  body.u8(1); // flat world
  body.u8(0); // no death location
  body.varInt(0); // portal cooldown
  if (protocolVersion >= 768) body.varInt(63); // overworld sea level
  body.u8(0); // secure chat is not enforced by this offline-mode runtime
  return body.finish();
}

function biomeIdForProtocol(protocolVersion) {
  if (protocolVersion === 4 || protocolVersion === 5 || protocolVersion === 47) return contentIds47.biomes.plains;
  if (protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109) return contentIds110.biomes.plains;
  if (protocolVersion === 110) return contentIds110.biomes.plains;
  if (protocolVersion === 210) return contentIds210.biomes.plains;
  if (protocolVersion === 315) return contentIds315.biomes.plains;
  if (protocolVersion === 316) return contentIds316.biomes.plains;
  if (protocolVersion === 335) return contentIds335.biomes.plains;
  if (protocolVersion === 338) return contentIds338.biomes.plains;
  if (protocolVersion === 340) return contentIds340.biomes.plains;
  if (protocolVersion === 393) return contentIds393.biomes.plains;
  if (protocolVersion === 401) return contentIds401.biomes.plains;
  if (protocolVersion === 404) return contentIds404.biomes.plains;
  if (protocolVersion >= 477 && protocolVersion <= 498) return contentIds498.biomes.plains;
  if (protocolVersion <= 578 && protocolVersion >= 573) return contentIds578.biomes.plains;
  if (protocolVersion === 735) {
    return networkRegistryData735.registries["minecraft:biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 736) {
    return networkRegistryData736.registries["minecraft:biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 751) {
    return networkRegistryData751.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 753) {
    return networkRegistryData753.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 754) {
    return networkRegistryData754.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 755 || protocolVersion === 756) {
    return networkRegistryData756.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 779) {
    return networkRegistryData779.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 778) {
    return networkRegistryData778.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 777) {
    return networkRegistryData777.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 776) {
    return networkRegistryData776.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 775) {
    return networkRegistryData775.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 774) {
    return networkRegistryData774.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 773) {
    return networkRegistryData773.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 772) {
    return networkRegistryData772.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 771) {
    return networkRegistryData771.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion >= 770) {
    return networkRegistryData770.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 769) {
    return networkRegistryData769.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 768) {
    return networkRegistryData768.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 767) {
    return networkRegistryData767.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  if (protocolVersion === 766) {
    return networkRegistryData766.registries["minecraft:worldgen/biome"].value
      .find((entry) => entry.name === "minecraft:plains").id;
  }
  return CONFIGURATION_PROTOCOLS.has(protocolVersion) ? 39 : 0;
}

export function java1201BiomeIdForProtocol(protocolVersion = 763) {
  return biomeIdForProtocol(protocolVersion);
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

function writeSingleValuedContainer(writer, value, fixedLengthLongArray = false) {
  writer.u8(0);
  writer.varInt(value);
  if (!fixedLengthLongArray) writer.varInt(0);
}

function writePalettedContainer(writer, values, count, minimumBits, globalBits, fixedLengthLongArray = false) {
  const palette = [...new Set(values)];
  if (palette.length === 1) {
    writer.u8(0);
    writer.varInt(palette[0]);
    if (!fixedLengthLongArray) writer.varInt(0);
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
  if (!fixedLengthLongArray) writer.varInt(words.length);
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
    writeNetworkRegistry(writer, registry, registryData.source.nbtTypes);
  }
  writer.u8(0);
  return writer.finish();
}

function writeNetworkRegistry(writer, registry, nbtTypes = undefined) {
  nbtCompoundTag(writer, registry.type, (out) => {
    nbtStringTag(out, "type", registry.type);
    nbtListTag(out, "value", 10, (list) => {
      list.i32(registry.value.length);
      for (const entry of registry.value) {
        nbtCompoundContents(list, (compound) => {
          nbtStringTag(compound, "name", entry.name);
          nbtIntTag(compound, "id", entry.id);
          nbtCompoundTag(compound, "element", (element) =>
          writeNbtCompoundContents(element, entry.element, registry.type, "", nbtTypes));
        });
      }
    });
  });
}

function writeNbtCompoundContents(writer, value, registryType, parentPath, nbtTypes = undefined) {
  for (const [name, item] of Object.entries(value)) {
    const path = parentPath ? `${parentPath}.${name}` : name;
    writeNbtNamedValue(writer, name, item, registryType, path, nbtTypes);
  }
}

function writeNbtNamedValue(writer, name, value, registryType, path, nbtTypes = undefined) {
  if (isNbtArrayValue(value)) {
    const type = nbtTypeFor(value, registryType, path, nbtTypes);
    writer.u8(type);
    writer.string(name);
    writeNbtPayload(writer, type, value, registryType, path, nbtTypes);
    return;
  }
  if (LONG_REGISTRY_FIELDS.has(`${registryType}.${path}`) && Array.isArray(value) && value.length === 2) {
    writer.u8(4);
    writer.string(name);
    writeNbtPayload(writer, 4, value, registryType, path, nbtTypes);
    return;
  }
  if (Array.isArray(value)) {
    const elementType = value.length === 0 ? 0 : nbtTypeFor(value[0], registryType, path, nbtTypes);
    nbtListTag(writer, name, elementType, (list) => {
      list.i32(value.length);
      for (const item of value) writeNbtPayload(list, elementType, item, registryType, path, nbtTypes);
    });
    return;
  }
  if (value && typeof value === "object") {
    nbtCompoundTag(writer, name, (compound) => writeNbtCompoundContents(compound, value, registryType, path, nbtTypes));
    return;
  }
  const type = nbtTypeFor(value, registryType, path, nbtTypes);
  writer.u8(type);
  writer.string(name);
  writeNbtPayload(writer, type, value, registryType, path, nbtTypes);
}

function nbtTypeFor(value, registryType, path, nbtTypes = undefined) {
  if (isNbtArrayValue(value)) return value.__mcsrNbtArrayType;
  const hint = nbtTypes?.[`${registryType}.${path}`];
  if (Number.isInteger(hint)) return hint;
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

function writeNbtPayload(writer, type, value, registryType, path, nbtTypes = undefined) {
  if (type === 4) {
    const longValue = Array.isArray(value) && value.length === 2
      ? (BigInt(value[0]) << 32n) | (BigInt(value[1]) & 0xffffffffn)
      : BigInt(value);
    writer.i64(BigInt.asIntN(64, longValue));
    return;
  }
  if (type === 7 || type === 11 || type === 12) {
    const values = isNbtArrayValue(value) ? value.values : value;
    if (!Array.isArray(values)) throw new TypeError(`invalid NBT array at ${registryType}.${path}`);
    writer.i32(values.length);
    for (const item of values) {
      if (type === 7) writer.i8(item);
      else if (type === 11) writer.i32(item);
      else writer.i64(BigInt(item));
    }
    return;
  }
  if (type === 8) { writer.string(value); return; }
  if (type === 1) { writer.i8(value ? 1 : 0); return; }
  if (type === 3) { writer.i32(value); return; }
  if (type === 5) { writer.f32(value); return; }
  if (type === 6) { writer.f64(value); return; }
  if (type === 10) {
    writeNbtCompoundContents(writer, value, registryType, path, nbtTypes);
    writer.u8(0);
    return;
  }
  if (type === 9) {
    const elementType = value.length === 0 ? 0 : nbtTypeFor(value[0], registryType, path, nbtTypes);
    writer.u8(elementType);
    writer.i32(value.length);
    for (const item of value) writeNbtPayload(writer, elementType, item, registryType, path, nbtTypes);
    return;
  }
  throw new TypeError(`unsupported NBT tag ${type} at ${registryType}.${path}`);
}

function isNbtArrayValue(value) {
  return value && typeof value === "object" &&
    [7, 11, 12].includes(value.__mcsrNbtArrayType) && Array.isArray(value.values);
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

function decodeBase64Bytes(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return bytes;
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
