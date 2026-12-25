import fs from "node:fs";
import { createHash } from "node:crypto";

const oracle = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc";
const output = "server/src/core/data";
const schemaOutput = `${output}/protocol-schemas`;
const canonicalStates = JSON.parse(fs.readFileSync(`${output}/canonical-block-states.json`, "utf8")).states;
const java114States = JSON.parse(fs.readFileSync(`${output}/java-1.14.4-block-state-ids.json`, "utf8"));
const java114Blocks = JSON.parse(fs.readFileSync(`${oracle}/1.14.4/blocks.json`, "utf8"));
const java114BlockById = new Map(java114Blocks.flatMap((block) =>
  Array.from({ length: block.maxStateId - block.minStateId + 1 }, (_, offset) => [block.minStateId + offset, block])));
const canonicalByKey = new Map(canonicalStates.map((state) => [stateKey(state.name, state.properties), state.id]));
const java1201Protocol = JSON.parse(fs.readFileSync(`${oracle}/1.20/protocol.json`, "utf8"));
const java1201Clientbound = protocolPackets(java1201Protocol, "toClient");
const java1201Serverbound = protocolPackets(java1201Protocol, "toServer");

function stateKey(name, properties) {
  return `${name}|${JSON.stringify(Object.fromEntries(Object.entries(properties ?? {}).sort(([a], [b]) => a.localeCompare(b))))}`;
}

function registryName(name) {
  return name.startsWith("minecraft:") ? name : `minecraft:${name}`;
}

function historicalName(name) {
  return name === "oak_sign" ? "sign" : name === "oak_wall_sign" ? "wall_sign" : name;
}

function modernName(name) {
  return name === "sign" ? "oak_sign" : name === "wall_sign" ? "oak_wall_sign" : name;
}

function signature(value) {
  return JSON.stringify(Object.fromEntries(Object.entries(value ?? {}).sort(([a], [b]) => a.localeCompare(b))));
}

function protocolPackets(protocol, direction) {
  const mappings = protocol.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hex, name]) => [name, Number.parseInt(hex, 16)]));
}

function writeProtocolMap(version, protocolVersion, schema, source) {
  const clientboundPackets = protocolPackets(schema, "toClient");
  const serverboundPackets = protocolPackets(schema, "toServer");
  const clientboundFrom763 = {};
  const serverboundTo763 = {};
  for (const [name, sourceId] of java1201Clientbound) {
    const targetId = clientboundPackets.get(name);
    if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
  }
  clientboundFrom763[0x01] = clientboundPackets.get("spawn_entity_living");
  clientboundFrom763[0x3e] = clientboundPackets.get("entity_destroy") ?? clientboundPackets.get("destroy_entity");
  for (const [name, targetId] of serverboundPackets) {
    const sourceId = java1201Serverbound.get(name);
    if (sourceId !== undefined) serverboundTo763[targetId] = sourceId;
  }
  for (const legacyName of ["transaction", "crafting_book_data"]) {
    const sourceId = serverboundPackets.get(legacyName);
    if (sourceId !== undefined) serverboundTo763[sourceId] = 0x7f;
  }
  const oldChat = serverboundPackets.get("chat");
  if (oldChat !== undefined) serverboundTo763[oldChat] = java1201Serverbound.get("chat_message");
  if (Object.values(clientboundFrom763).some((id) => !Number.isInteger(id)) ||
      Object.values(serverboundTo763).some((id) => !Number.isInteger(id))) {
    throw new Error(`invalid packet mapping generated for Java ${version}`);
  }
  const bytes = Buffer.from(JSON.stringify(schema));
  fs.writeFileSync(`${schemaOutput}/java-${version}-protocol.json`, bytes);
  fs.writeFileSync(`${output}/java-${version}-protocol-ids.json`, JSON.stringify({
    source: {
      protocolVersion,
      previousProtocolVersion: 763,
      schemaSha256: createHash("sha256").update(bytes).digest("hex"),
      reference: source
    },
    clientboundFrom763,
    serverboundTo763
  }));
  console.log(JSON.stringify({ version, protocolVersion, schemaSha256: createHash("sha256").update(bytes).digest("hex"),
    clientbound: Object.keys(clientboundFrom763).length, serverbound: Object.keys(serverboundTo763).length }));
}

function sourceBlocks(version) {
  const path = version === "1.13.1" ? "1.13" : version;
  return JSON.parse(fs.readFileSync(`${oracle}/${path}/blocks.json`, "utf8"));
}

function sourceTable(version) {
  const path = version === "1.13.1" ? "1.13" : version;
  return path;
}

function makeStateMap(version, protocolVersion, dataVersion = version) {
  const blocks = sourceBlocks(dataVersion);
  const byName = new Map(blocks.map((block) => [block.name, block]));
  const p114ByName = new Map(java114Blocks.map((block) => [block.name, block]));
  const toCanonical = {};
  const nativeByCanonical = new Map();
  for (const block of blocks) {
    const target = p114ByName.get(modernName(block.name));
    if (!target) throw new Error(`${version}: no 1.14.4 state identity for ${block.name}`);
    const sourceCount = block.maxStateId - block.minStateId + 1;
    const targetCount = target.maxStateId - target.minStateId + 1;
    if (sourceCount > targetCount) throw new Error(`${version}: historical state range exceeds 1.14.4 for ${block.name}`);
    const hasHistoricalSingleState = sourceCount === 1 && block.states.length === 0;
    if (!hasHistoricalSingleState && block.defaultState - block.minStateId !== target.defaultState - target.minStateId) {
      throw new Error(`${version}: default-state position changed for ${block.name}`);
    }
    if (sourceCount !== targetCount && block.name !== "note_block" && !hasHistoricalSingleState) {
      throw new Error(`${version}: unexpected state-count change for ${block.name}: ${sourceCount} to ${targetCount}`);
    }
    for (let offset = 0; offset < sourceCount; offset++) {
      const sourceId = block.minStateId + offset;
      const targetId = hasHistoricalSingleState ? target.defaultState : target.minStateId + offset;
      const canonicalId = Number(java114States.toCanonical[targetId]);
      if (!Number.isInteger(canonicalId)) throw new Error(`${version}: missing canonical state for ${block.name}#${offset}`);
      toCanonical[sourceId] = canonicalId;
      if (!nativeByCanonical.has(canonicalId)) nativeByCanonical.set(canonicalId, sourceId);
    }
  }

  const suffixFallbacks = [
    ["_wall_sign", "oak_wall_sign"], ["_sign", "oak_sign"], ["_pressure_plate", "stone_pressure_plate"],
    ["_button", "stone_button"], ["_fence_gate", "oak_fence_gate"], ["_fence", "oak_fence"],
    ["_trapdoor", "oak_trapdoor"], ["_door", "oak_door"], ["_stairs", "stone_stairs"],
    ["_slab", "stone_slab"], ["_wall", "cobblestone_wall"], ["_leaves", "oak_leaves"],
    ["_sapling", "oak_sapling"], ["_planks", "oak_planks"], ["_log", "oak_log"],
    ["_wood", "oak_wood"], ["_torch", "torch"]
  ];
  const toProtocol = {};
  for (const canonical of canonicalStates) {
    let stateId = nativeByCanonical.get(canonical.id);
    if (!Number.isInteger(stateId)) {
      const bare = canonical.name.replace(/^minecraft:/, "");
      const fallback = suffixFallbacks.find(([suffix]) => bare.endsWith(suffix))?.[1];
      const targetName = historicalName(bare);
      const block = byName.get(targetName) ?? (fallback ? byName.get(fallback) : undefined) ?? byName.get("stone");
      const java114Id = Number(java114States.toProtocol[canonical.id]);
      const java114Block = java114BlockById.get(java114Id);
      const sourceCount = block.maxStateId - block.minStateId + 1;
      const java114Count = java114Block ? java114Block.maxStateId - java114Block.minStateId + 1 : sourceCount;
      const offset = java114Block ? java114Id - java114Block.minStateId : 0;
      stateId = block.states.length === 0 && sourceCount === 1 && java114Count > 1
        ? block.defaultState
        : block.minStateId + (offset < sourceCount ? offset : block.defaultState - block.minStateId);
    }
    toProtocol[canonical.id] = stateId;
  }
  for (const state of canonicalStates) {
    const nativeId = Number(toProtocol[state.id]);
    if (!Number.isInteger(nativeId) || toCanonical[nativeId] === undefined) throw new Error(`${version}: invalid reverse state mapping for ${state.id}`);
  }

  fs.writeFileSync(`${output}/java-${version}-block-state-ids.json`, JSON.stringify({
    source: {
      gameVersion: version,
      protocolVersion,
      nativeStateCount: Object.keys(toCanonical).length,
      canonicalStateCount: canonicalStates.length,
      reference: "PrismarineJS minecraft-data Java block-state ranges; 1.13 and 1.13.1 use the dataPaths.json 1.13 table, and each historical block state is matched to the 1.14.4 patch-line state by block name and local state offset; standing and wall signs are the historical oak-sign names; note_block retains the 500-state prefix"
    },
    toProtocol,
    toCanonical
  }));
}

function makeContentMap(version, protocolVersion) {
  const table = sourceTable(version);
  const blocks = JSON.parse(fs.readFileSync(`${oracle}/${table}/blocks.json`, "utf8"));
  const items = JSON.parse(fs.readFileSync(`${oracle}/${table}/items.json`, "utf8"));
  const entities = JSON.parse(fs.readFileSync(`${oracle}/${table}/entities.json`, "utf8"));
  const biomes = JSON.parse(fs.readFileSync(`${oracle}/${table}/biomes.json`, "utf8"));
  const itemIds = Object.fromEntries(items.map((item) => [item.name, item.id]));
  const itemBlockStates = {};
  for (const block of blocks) {
    const itemId = itemIds[block.name];
    if (Number.isInteger(itemId)) itemBlockStates[itemId] = block.defaultState;
  }
  fs.writeFileSync(`${output}/java-${version}-content-ids.json`, JSON.stringify({
    source: { gameVersion: version, protocolVersion,
      reference: `PrismarineJS minecraft-data Java ${table} blocks/items/entities/biomes; 1.13.1 data-path alias verified in data/dataPaths.json` },
    items: itemIds,
    entityTypes: Object.fromEntries(entities.map((entity) => [entity.name, entity.id])),
    biomes: Object.fromEntries(biomes.map((biome) => [biome.name, biome.id])),
    itemBlockStates
  }));
}

const versions = [
  ["1.13", 393, "1.13", "Mojang Java 1.13 release; exact Play schema from PrismarineJS minecraft-data 3.120.0"],
  ["1.13.1", 401, "1.13.1", "Mojang Java 1.13.1 release; exact Play schema from PrismarineJS minecraft-data 3.120.0"],
  ["1.13.2", 404, "1.13.2", "Mojang Java 1.13.2 release; exact Play schema from PrismarineJS minecraft-data 3.120.0"]
];

for (const [version, protocolVersion, dataVersion, reference] of versions) {
  const schema = JSON.parse(fs.readFileSync(`${oracle}/${version}/protocol.json`, "utf8"));
  writeProtocolMap(version, protocolVersion, schema, reference);
  makeStateMap(version, protocolVersion, dataVersion);
  makeContentMap(version, protocolVersion);
}
