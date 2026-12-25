import fs from "node:fs";

const sourceDir = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.14.4";
const prismarineBlocks = JSON.parse(fs.readFileSync(`${sourceDir}/blocks.json`, "utf8"));
const prismarineItems = JSON.parse(fs.readFileSync(`${sourceDir}/items.json`, "utf8"));
const prismarineEntities = JSON.parse(fs.readFileSync(`${sourceDir}/entities.json`, "utf8"));
const prismarineBiomes = JSON.parse(fs.readFileSync(`${sourceDir}/biomes.json`, "utf8"));
const official1152Blocks = JSON.parse(fs.readFileSync(".tooling/vm-test/reports-1.15.2/generated/reports/blocks.json", "utf8"));
const canonicalStates = JSON.parse(fs.readFileSync("server/src/core/data/canonical-block-states.json", "utf8")).states;
const canonicalByKey = new Map(canonicalStates.map((state) => [stateKey(state.name, state.properties), state.id]));
const stateIds1152 = JSON.parse(fs.readFileSync("server/src/core/data/java-1.15.2-block-state-ids.json", "utf8"));
const itemsByName = new Map(prismarineItems.map((item) => [item.name, item.id]));
const blockByName = new Map(prismarineBlocks.map((block) => [block.name, block]));
const stateProperties = new Map();
const toCanonical = {};
const nativeByCanonical = new Map();

function signature(value) {
  return JSON.stringify(Object.fromEntries(Object.entries(value ?? {}).sort(([left], [right]) => left.localeCompare(right))));
}

function stateKey(name, properties) {
  return `${normalizeName(name)}|${signature(properties)}`;
}

function normalizeName(name) {
  if (name === "minecraft:grass") return "minecraft:short_grass";
  return name;
}

function propertyIdentity(properties) {
  const projected = { ...(properties ?? {}) };
  if (Object.hasOwn(projected, "powered") && projected.__mcsrLegacyBell === true) delete projected.powered;
  delete projected.__mcsrLegacyBell;
  return projected;
}

for (const block of prismarineBlocks) {
  const registryName = `minecraft:${block.name}`;
  const reference = official1152Blocks[registryName];
  if (!reference) throw new Error(`1.15.2 official report is missing 1.14.4 block ${registryName}`);
  const nativeCount = block.maxStateId - block.minStateId + 1;
  const legacyBell = block.name === "bell";
  let compatibleStates;
  if (nativeCount === reference.states.length) compatibleStates = reference.states;
  else if (legacyBell && nativeCount === 16 && reference.states.length === 32) {
    compatibleStates = reference.states.filter((state) => state.properties?.powered === "false");
    if (compatibleStates.length !== nativeCount) throw new Error("cannot project the 1.15.2 bell states to the 1.14.4 bell schema");
  } else throw new Error(`state cardinality changed for ${registryName}: ${nativeCount} versus ${reference.states.length}`);

  for (let offset = 0; offset < nativeCount; offset++) {
    const nativeId = block.minStateId + offset;
    const reportState = compatibleStates[offset];
    if (offset === block.defaultState - block.minStateId && !reportState.default) {
      throw new Error(`default-state alignment failed for ${registryName}`);
    }
    const canonicalId = Number(stateIds1152.toCanonical[reportState.id]);
    if (!Number.isInteger(canonicalId)) throw new Error(`no canonical state for 1.14.4 block ${registryName} state ${nativeId}`);
    const properties = { ...(reportState.properties ?? {}) };
    if (legacyBell) delete properties.powered;
    const canonicalProperties = reportState.properties ?? {};
    const expectedCanonicalId = canonicalByKey.get(stateKey(registryName, canonicalProperties));
    if (expectedCanonicalId !== canonicalId) throw new Error(`1.15.2 state identity check failed for ${registryName} state ${nativeId}`);
    toCanonical[nativeId] = canonicalId;
    stateProperties.set(nativeId, properties);
    if (!nativeByCanonical.has(canonicalId)) nativeByCanonical.set(canonicalId, nativeId);
  }
}

const indexedBlocks = new Map();
for (const block of prismarineBlocks) {
  const byProperties = new Map();
  for (let id = block.minStateId; id <= block.maxStateId; id++) {
    byProperties.set(signature(stateProperties.get(id)), id);
  }
  const defaultState = block.defaultState;
  indexedBlocks.set(`minecraft:${block.name}`, { byProperties, defaultState,
    properties: stateProperties.get(defaultState) ?? {} });
}

const suffixFallbacks = [
  ["_wall_sign", "minecraft:oak_wall_sign"], ["_sign", "minecraft:oak_sign"],
  ["_pressure_plate", "minecraft:oak_pressure_plate"], ["_button", "minecraft:oak_button"],
  ["_fence_gate", "minecraft:oak_fence_gate"], ["_fence", "minecraft:oak_fence"],
  ["_trapdoor", "minecraft:oak_trapdoor"], ["_door", "minecraft:oak_door"],
  ["_stairs", "minecraft:stone_stairs"], ["_slab", "minecraft:stone_slab"],
  ["_wall", "minecraft:cobblestone_wall"], ["_leaves", "minecraft:oak_leaves"],
  ["_sapling", "minecraft:oak_sapling"], ["_planks", "minecraft:oak_planks"],
  ["_log", "minecraft:oak_log"], ["_wood", "minecraft:oak_wood"], ["_torch", "minecraft:torch"]
];

function candidateNames(name) {
  const bare = normalizeName(name).slice("minecraft:".length);
  const candidates = [normalizeName(name)];
  for (const prefix of ["waxed_oxidized_", "waxed_weathered_", "waxed_exposed_", "oxidized_", "weathered_", "exposed_", "waxed_"]) {
    if (bare.startsWith(prefix)) candidates.push(`minecraft:${bare.slice(prefix.length)}`);
  }
  if (bare.startsWith("pale_oak_")) candidates.push(`minecraft:oak_${bare.slice("pale_oak_".length)}`);
  if (bare.includes("copper")) candidates.push("minecraft:copper_block", "minecraft:iron_bars", "minecraft:iron_door", "minecraft:iron_trapdoor");
  for (const [suffix, fallback] of suffixFallbacks) if (bare.endsWith(suffix)) candidates.push(fallback);
  candidates.push("minecraft:stone");
  return [...new Set(candidates)];
}

function chooseStateId(sourceState, target) {
  const projected = { ...target.properties };
  for (const [key, value] of Object.entries(sourceState.properties ?? {})) {
    if (Object.hasOwn(projected, key)) projected[key] = String(value);
  }
  return target.byProperties.get(signature(projected)) ?? target.defaultState;
}

const toProtocol = {};
for (const canonical of canonicalStates) {
  let stateId = nativeByCanonical.get(canonical.id);
  if (!Number.isInteger(stateId)) {
    const target = candidateNames(canonical.name).map((name) => indexedBlocks.get(name)).find(Boolean);
    stateId = target ? chooseStateId(canonical, target) : undefined;
  }
  if (!Number.isInteger(stateId)) throw new Error(`Java 1.14.4 cannot render canonical state ${canonical.id} ${canonical.name}`);
  toProtocol[canonical.id] = stateId;
}

const items = Object.fromEntries(prismarineItems.map((item) => [item.name, item.id]));
const itemBlockStates = {};
for (const block of prismarineBlocks) {
  const itemId = itemsByName.get(block.name);
  if (Number.isInteger(itemId)) itemBlockStates[itemId] = block.defaultState;
}
const entityTypes = Object.fromEntries(prismarineEntities.map((entity) => [entity.name, entity.id]));
const biomes = Object.fromEntries(prismarineBiomes.map((biome) => [biome.name, biome.id]));

fs.writeFileSync("server/src/core/data/java-1.14.4-content-ids.json", JSON.stringify({
  source: {
    gameVersion: "1.14.4",
    protocolVersion: 498,
    serverSha1: "3dc3d84a581f14691199cf6831b71ed1296a9fdf",
    reference: "PrismarineJS minecraft-data 1.14.4 blocks/items/entities/biomes; block-state identities joined to Mojang's official 1.15.2 report by block name and property map"
  }, items, entityTypes, biomes, itemBlockStates
}));
fs.writeFileSync("server/src/core/data/java-1.14.4-block-state-ids.json", JSON.stringify({
  source: {
    targetGameVersion: "1.14.4",
    targetProtocolVersion: 498,
    targetStateCount: Object.keys(toCanonical).length,
    canonicalStateCount: canonicalStates.length,
    unionStateCount: canonicalStates.length,
    reference: "PrismarineJS minecraft-data 1.14.4 state ranges; each block-local state order is checked against the official Mojang 1.15.2 block report, with the 1.14.4 bell projection selecting powered=false"
  }, toProtocol, toCanonical
}));
console.log(JSON.stringify({ gameVersion: "1.14.4", protocolVersion: 498,
  nativeStates: Object.keys(toCanonical).length, canonicalStates: Object.keys(toProtocol).length,
  items: Object.keys(items).length, blocks: prismarineBlocks.length }));
