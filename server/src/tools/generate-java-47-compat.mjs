import fs from "node:fs";
import { createHash } from "node:crypto";

const oracle = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc";
const output = "server/src/core/data";
const schemaOutput = `${output}/protocol-schemas`;
const canonicalStates = JSON.parse(fs.readFileSync(`${output}/canonical-block-states.json`, "utf8")).states;
const protocol763 = JSON.parse(fs.readFileSync(`${oracle}/1.20/protocol.json`, "utf8"));
const protocol47 = JSON.parse(fs.readFileSync(`${oracle}/1.8/protocol.json`, "utf8"));
const modernBlocks = JSON.parse(fs.readFileSync(`${oracle}/1.13.2/blocks.json`, "utf8"));
const legacyBlocks = JSON.parse(fs.readFileSync(`${oracle}/1.8/blocks.json`, "utf8"));
const legacyItems = JSON.parse(fs.readFileSync(`${oracle}/1.8/items.json`, "utf8"));
const legacyEntities = JSON.parse(fs.readFileSync(`${oracle}/1.8/entities.json`, "utf8"));
const legacyBiomes = JSON.parse(fs.readFileSync(`${oracle}/1.8/biomes.json`, "utf8"));
const modernItems = JSON.parse(fs.readFileSync(`${oracle}/1.20/items.json`, "utf8"));
const content404 = JSON.parse(fs.readFileSync(`${output}/java-1.13.2-content-ids.json`, "utf8"));
const state404 = JSON.parse(fs.readFileSync(`${output}/java-1.13.2-block-state-ids.json`, "utf8"));

function packetMap(protocol, direction) {
  const mappings = protocol.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hex, name]) => [name, Number.parseInt(hex, 16)]));
}

const client763 = packetMap(protocol763, "toClient");
const server763 = packetMap(protocol763, "toServer");
const client47 = packetMap(protocol47, "toClient");
const server47 = packetMap(protocol47, "toServer");
const clientboundFrom763 = {};
const serverboundTo763 = {};
for (const [name, sourceId] of client763) {
  const targetId = client47.get(name);
  if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
}
clientboundFrom763[0x01] = client47.get("spawn_entity_living");
clientboundFrom763[0x28] = client47.get("login");
clientboundFrom763[0x3e] = client47.get("entity_destroy");
for (const [name, targetId] of server47) {
  const sourceId = server763.get(name);
  if (sourceId !== undefined) serverboundTo763[targetId] = sourceId;
}
serverboundTo763[server47.get("chat")] = server763.get("chat_message");
const ignoredServerboundIds = ["transaction", "crafting_book_data"]
  .map((name) => server47.get(name)).filter(Number.isInteger);

const schemaBytes = Buffer.from(JSON.stringify(protocol47));
fs.writeFileSync(`${schemaOutput}/java-1.8.9-protocol.json`, schemaBytes);
fs.writeFileSync(`${output}/java-1.8.9-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 47,
    previousProtocolVersion: 763,
    schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
    reference: "PrismarineJS minecraft-data Java 1.8 protocol schema (https://github.com/PrismarineJS/minecraft-data/blob/master/data/pc/1.8/protocol.json; protocol 47 is shared by Java 1.8 through 1.8.9); pinned package 3.120.0"
  },
  clientboundFrom763,
  serverboundTo763,
  ignoredServerboundIds,
  specialClientbound: {
    title: client47.get("title"),
    chat: client47.get("chat"),
    namedSound: client47.get("named_sound_effect")
  }
}));

const nameAliases = new Map([
  ["air", "air"], ["grass", "grass_block"], ["wooden_door", "oak_door"],
  ["standing_sign", "oak_sign"], ["wall_sign", "oak_wall_sign"],
  ["unlit_furnace", "furnace"], ["lit_furnace", "furnace"],
  ["reeds", "sugar_cane"], ["redstone_torch", "redstone_torch"],
  ["unlit_redstone_torch", "redstone_torch"], ["lit_redstone_torch", "redstone_torch"],
  ["grass_path", "dirt_path"], ["double_plant", "sunflower"],
  ["end_portal_frame", "end_portal_frame"]
]);
const normDisplay = (name) => name?.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const modernByDisplay = new Map(modernBlocks.map((block) => [normDisplay(block.displayName), block]));
const modernByName = new Map(modernBlocks.map((block) => [block.name, block]));
const canonicalById = new Map(canonicalStates.map((state) => [state.id, state]));
const canonicalByName = new Map();
for (const state of canonicalStates) {
  const name = state.name.replace(/^minecraft:/, "");
  if (!canonicalByName.has(name)) canonicalByName.set(name, []);
  canonicalByName.get(name).push(state);
}

function propsForDescription(description, targetBlock) {
  const text = (description ?? "").toLowerCase();
  const props = {};
  const axis = targetBlock.states.find((state) => state.name === "axis");
  if (axis && /up and down/.test(text)) props.axis = "y";
  else if (axis && /west and east/.test(text)) props.axis = "x";
  else if (axis && /north and south/.test(text)) props.axis = "z";
  const direction = text.match(/facing (north|south|east|west|up|down)/);
  if (direction && !axis) props.facing = direction[1];
  if (/upper half|half upper/.test(text)) props.half = "top";
  else if (/lower half|half lower/.test(text)) props.half = "bottom";
  if (/activated/.test(text)) props.powered = !/not activated/.test(text);
  if (/\b(open|opened)\b/.test(text)) props.open = true;
  if (/\b(closed)\b/.test(text)) props.open = false;
  if (/\blit\b/.test(text)) props.lit = true;
  if (/\bunlit\b/.test(text)) props.lit = false;
  const age = text.match(/\bage\s*(\d+)/);
  if (age) props.age = age[1];
  const level = text.match(/\blevel\s*(\d+)/);
  if (level) props.level = level[1];
  return props;
}

function stateFor(block, properties = {}) {
  const candidates = canonicalByName.get(block.name) ?? [];
  const matching = candidates.find((state) => Object.entries(properties).every(([key, value]) =>
    String(state.properties?.[key]) === String(value)));
  const defaultState = state404.toCanonical[block.defaultState];
  return matching?.id ?? Number(defaultState ?? candidates[0]?.id ?? 0);
}

function targetForLegacy(block, displayName) {
  const shown = modernByDisplay.get(normDisplay(displayName));
  if (shown) return shown;
  const alias = nameAliases.get(block.name) ?? block.name;
  return modernByName.get(alias) ?? modernByName.get(block.name) ?? modernByName.get("stone");
}

const toCanonical = {};
const nativeByCanonical = new Map();
const legacyStateByBlockName = new Map();
for (const block of legacyBlocks) {
  const baseTarget = targetForLegacy(block, block.displayName);
  legacyStateByBlockName.set(baseTarget.name, (block.id << 4));
  const variations = new Map((block.variations ?? []).map((variation) => [variation.metadata, variation]));
  const defaultState = stateFor(baseTarget);
  for (let meta = 0; meta < 16; meta++) {
    const legacyState = (block.id << 4) | meta;
    const variation = variations.get(meta);
    const target = variation ? targetForLegacy(block, variation.displayName) : baseTarget;
    const properties = variation ? propsForDescription(variation.description, target) : {};
    const canonicalId = stateFor(target, properties);
    toCanonical[legacyState] = canonicalId;
    if (!nativeByCanonical.has(canonicalId)) nativeByCanonical.set(canonicalId, legacyState);
  }
  if (!nativeByCanonical.has(defaultState)) nativeByCanonical.set(defaultState, block.id << 4);
}
toCanonical[0] = Number(state404.toCanonical[0] ?? 0);
for (let legacyState = 0; legacyState < 4096; legacyState++) {
  if (toCanonical[legacyState] === undefined) toCanonical[legacyState] = toCanonical[16] ?? 0;
}

const legacyByModernName = new Map();
for (const block of legacyBlocks) {
  const target = targetForLegacy(block, block.displayName);
  legacyByModernName.set(target.name, block.id << 4);
  const alias = nameAliases.get(block.name);
  if (alias) legacyByModernName.set(alias, block.id << 4);
}
const toProtocol = {};
const suffixFallbacks = [
  ["_wall_sign", "oak_wall_sign"], ["_sign", "standing_sign"], ["_pressure_plate", "stone_pressure_plate"],
  ["_button", "stone_button"], ["_fence_gate", "fence_gate"], ["_fence", "fence"],
  ["_trapdoor", "trapdoor"], ["_door", "wooden_door"], ["_stairs", "oak_stairs"],
  ["_slab", "stone_slab"], ["_wall", "cobblestone_wall"], ["_leaves", "leaves"],
  ["_sapling", "sapling"], ["_planks", "planks"], ["_log", "log"], ["_wood", "log"]
];
const legacyBlockByName = new Map(legacyBlocks.map((block) => [block.name, block]));
for (const state of canonicalStates) {
  const modernName = state.name.replace(/^minecraft:/, "");
  let legacy = nativeByCanonical.get(state.id);
  if (!Number.isInteger(legacy)) {
    const exactName = [...legacyBlocks].find((block) => (nameAliases.get(block.name) ?? block.name) === modernName);
    let targetBlock = exactName;
    if (!targetBlock) {
      const fallbackName = suffixFallbacks.find(([suffix]) => modernName.endsWith(suffix))?.[1];
      targetBlock = fallbackName ? legacyBlockByName.get(fallbackName) : undefined;
    }
    legacy = targetBlock ? targetBlock.id << 4 : 16;
  }
  toProtocol[state.id] = legacy;
}

const blockStateCount = Object.keys(toCanonical).length;
fs.writeFileSync(`${output}/java-1.8.9-block-state-ids.json`, JSON.stringify({
  source: {
    gameVersion: "1.8.9",
    protocolVersion: 47,
    nativeStateCount: blockStateCount,
    canonicalStateCount: canonicalStates.length,
    reference: "PrismarineJS minecraft-data dataPaths.json maps Java 1.8.9 block data to its Java 1.8 block table; numeric IDs and metadata are mapped to 1.13.2 named block states, then to the persistent canonical state registry. Invalid legacy block IDs fall back to the 1.8.9 stone state; unrepresentable newer states use an available legacy block or stone."
  },
  toProtocol,
  toCanonical
}));

const itemIds = Object.fromEntries(legacyItems.map((item) => [item.name, item.id]));
const itemBlockStates = {};
const itemDamageStates = {};
const itemByLegacyId = {};
const modernItemByDisplay = new Map(modernItems.map((item) => [normDisplay(item.displayName), item]));
for (const item of legacyItems) {
  const exact = content404.items[item.name];
  const display = modernItemByDisplay.get(normDisplay(item.displayName));
  if (Number.isInteger(exact)) itemByLegacyId[item.id] = exact;
  else if (Number.isInteger(display?.id)) itemByLegacyId[item.id] = display.id;
  const block = legacyBlockByName.get(item.name);
  if (block) {
    itemBlockStates[item.id] = block.id << 4;
    for (let meta = 0; meta < 16; meta++) itemDamageStates[`${item.id}:${meta}`] = toCanonical[(block.id << 4) | meta];
  }
}
fs.writeFileSync(`${output}/java-1.8.9-content-ids.json`, JSON.stringify({
  source: {
    gameVersion: "1.8.9",
    protocolVersion: 47,
    reference: "PrismarineJS minecraft-data dataPaths.json maps Java 1.8.9 block/item/entity/biome data to the Java 1.8 tables; item names are matched to the 1.20.1 canonical item table where available."
  },
  items: itemIds,
  itemByLegacyId,
  itemDamageStates,
  entityTypes: Object.fromEntries(legacyEntities.map((entity) => [entity.name.toLowerCase(), entity.id])),
  biomes: Object.fromEntries(legacyBiomes.map((biome) => [biome.name, biome.id])),
  itemBlockStates
}));
console.log(JSON.stringify({
  version: "1.8.9",
  protocolVersion: 47,
  schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
  clientbound: Object.keys(clientboundFrom763).length,
  serverbound: Object.keys(serverboundTo763).length,
  nativeLegacyStates: blockStateCount,
  legacyItems: legacyItems.length
}));
