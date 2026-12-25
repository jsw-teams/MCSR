import fs from "node:fs";

const targets = [
  ["1.20.1", 763, "1.20.1", "84194a2f286ef7c14ed7ce0090dba59902951553"],
  ["1.15.2", 578, "1.15.2", "bb2b6b1aefcd70dfd1892149ac3a215f6c636b07"],
  ["1.16", 735, "1.16", "a0d03225615ba897619220e256a266cb33a44b6b"],
  ["1.16.1", 736, "1.16.1", "a412fd69db1f81db3f511c1463fd304675244077"],
  ["1.16.2", 751, "1.16.2", "c5f6fb23c3876461d46ec380421e42b289789530"],
  ["1.16.3", 753, "1.16.3", "f02f4473dbf152c23d7d484952121db0b36698cb"],
  ["1.16.5", 754, "1.16.5", "1b557e7b033b583cd9f66746b7a9ab1ec1673ced"],
  ["1.17.1", 756, "1.17.1", "a16d67e5807f57fc4e550299cf20226194497dc2"],
  ["1.17", 755, "1.17", "0a269b5f2c5b93b1712d0f5dc43b6182b9ab254e"],
  ["1.18.1", 757, "1.18.1", "125e5adf40c659fd3bce3e66e67a16bb49ecc1b9"],
  ["1.18.2", 758, "1.18.2", "c8f83c5655308435b3dcf03c06d9fe8740a77469"],
  ["1.19", 759, "1.19", "e00c4052dac1d59a1188b2aa9d5a87113aaf1122"],
  ["1.19.2", 760, "1.19.2", "f69c284232d7c7580bd89a5a4931c3581eae1378"],
  ["1.19.4", 762, "1.19.4", "8f3112a1049751cc472ec13e397eade5336ca7ae"],
  ["1.19.3", 761, "1.19.3", "c9df48efed58511cdd0213c56b9013a7b5c9ac1f"],
  ["1.20.2", 764, "1.20.2", "5b868151bd02b41319f54c8d4061b8cae84e665c"],
  ["1.20.4", 765, "1.20.4", "8dd1a28015f51b1803213892b50b7b4fc76e594d"],
  ["1.20.6", 766, "1.20.5", "145ff0858209bcfc164859ba735d4199aafa1eea"],
  ["1.21.1", 767, "1.21.1", "59353fb40c36d304f2035d51e7d6e6baa98dc05c"],
  ["1.21.3", 768, "1.21.3", "45810d238246d90e811d896f87b14695b7fb6839"],
  ["1.21.4", 769, "1.21.4", "4707d00eb834b446575d89a61a11b5d548d8c001"],
  ["1.21.5", 770, "1.21.5", "e6ec2f64e6080b9b5d9b471b291c33cc7f509733"],
  ["1.21.6", 771, "1.21.6", "6e64dcabba3c01a7271b4fa6bd898483b794c59b"],
  ["1.21.8", 772, "1.21.8", "6bce4ef400e4efaa63a13d5e6f6b500be969ef81"],
  ["1.21.10", 773, "1.21.10", "95495a7f485eedd84ce928cef5e223b757d2f764"],
  ["1.21.11", 774, "1.21.11", "64bb6d763bed0a9f1d632ec347938594144943ed"],
  ["26.1.2", 775, "26.1.2", "97ccd4c0ed3f81bbb7bfacddd1090b0c56f9bc51"],
  ["26.2", 776, "26.2", "823e2250d24b3ddac457a60c92a6a941943fcd6a"],
  ["26.3", 777, "26.3", "33680f5f2ac32864d6d7cf5e56a705fdb3e05f4c"],
  ["26.4", 778, "26.4", "61082a6d523bb729ae1e775a0c3c74bdee576c27"],
  ["26.4.1", 779, "26.4.1", "20079a472e74225dc17f924ae69eb7710b372f58"]
];
const aliases = { "minecraft:grass": "minecraft:short_grass", "minecraft:chain": "minecraft:iron_chain" };
const canonicalReportDir = ".tooling/vm-test/reports-1.20.1/generated/reports";
const canonicalBlocks = JSON.parse(fs.readFileSync(`${canonicalReportDir}/blocks.json`, "utf8"));
const signature = (value) => JSON.stringify(Object.fromEntries(Object.entries(value ?? {}).sort(([a], [b]) => a.localeCompare(b))));
const normalizeName = (name) => aliases[name] ?? name;
const stateKey = (name, properties) => `${normalizeName(name)}|${signature(properties)}`;

function readReport(gameVersion) {
  const directory = `.tooling/vm-test/reports-${gameVersion}/generated/reports`;
  return {
    blocks: JSON.parse(fs.readFileSync(`${directory}/blocks.json`, "utf8")),
    registries: JSON.parse(fs.readFileSync(`${directory}/registries.json`, "utf8"))
  };
}

function registryId(registry, name) {
  if (Array.isArray(registry)) {
    const entry = registry.find((candidate) => candidate.name === name || candidate.key === name);
    return entry?.protocol_id ?? entry?.id;
  }
  return registry[name]?.protocol_id ?? registry[name]?.id;
}

const reports = new Map(targets.map(([gameVersion]) => [gameVersion, readReport(gameVersion)]));
const canonicalStates = [];
const canonicalIdByKey = new Map();
function registerState(name, state, fixedId) {
  const key = stateKey(name, state.properties);
  const existing = canonicalIdByKey.get(key);
  if (existing !== undefined) return existing;
  const id = fixedId ?? canonicalStates.length;
  if (id !== canonicalStates.length) throw new Error(`canonical state IDs are not contiguous at ${id}`);
  canonicalStates.push({ id, name: normalizeName(name), properties: state.properties ?? {} });
  canonicalIdByKey.set(key, id);
  return id;
}

const baselineStates = Object.entries(canonicalBlocks).flatMap(([name, block]) =>
  block.states.map((state) => ({ name, state }))
).sort((left, right) => left.state.id - right.state.id);
for (const { name, state } of baselineStates) registerState(name, state, state.id);
const originalCanonicalStateCount = canonicalStates.length;
const extraStates = new Map();
for (const [gameVersion] of targets.slice(1)) {
  const { blocks } = reports.get(gameVersion);
  for (const [name, block] of Object.entries(blocks)) {
    for (const state of block.states) {
      const key = stateKey(name, state.properties);
      if (!canonicalIdByKey.has(key)) extraStates.set(key, { name: normalizeName(name), properties: state.properties ?? {} });
    }
  }
}
for (const [key, state] of [...extraStates].sort(([left], [right]) => left.localeCompare(right))) {
  if (!canonicalIdByKey.has(key)) registerState(state.name, state);
}

const fallbackNamesBySuffix = [
  ["_wall_hanging_sign", "minecraft:oak_wall_hanging_sign"], ["_hanging_sign", "minecraft:oak_hanging_sign"],
  ["_wall_sign", "minecraft:oak_wall_sign"], ["_sign", "minecraft:oak_sign"],
  ["_pressure_plate", "minecraft:oak_pressure_plate"], ["_button", "minecraft:oak_button"],
  ["_fence_gate", "minecraft:oak_fence_gate"], ["_fence", "minecraft:oak_fence"],
  ["_trapdoor", "minecraft:oak_trapdoor"], ["_door", "minecraft:oak_door"],
  ["_stairs", "minecraft:stone_stairs"], ["_slab", "minecraft:stone_slab"],
  ["_wall", "minecraft:cobblestone_wall"], ["_leaves", "minecraft:oak_leaves"],
  ["_sapling", "minecraft:oak_sapling"], ["_planks", "minecraft:oak_planks"],
  ["_log", "minecraft:oak_log"], ["_wood", "minecraft:oak_wood"], ["_stem", "minecraft:oak_log"],
  ["_hyphae", "minecraft:oak_wood"], ["_bars", "minecraft:iron_bars"], ["_chain", "minecraft:iron_chain"],
  ["_lantern", "minecraft:lantern"], ["_torch", "minecraft:torch"]
];

function candidateBlockNames(name, blocks) {
  const candidates = [normalizeName(name)];
  const bare = normalizeName(name).slice("minecraft:".length);
  for (const prefix of ["waxed_oxidized_", "waxed_weathered_", "waxed_exposed_", "oxidized_", "weathered_", "exposed_", "waxed_"]) {
    if (bare.startsWith(prefix)) candidates.push(`minecraft:${bare.slice(prefix.length)}`);
  }
  if (bare.startsWith("pale_oak_")) candidates.push(`minecraft:oak_${bare.slice("pale_oak_".length)}`);
  if (bare.startsWith("tuff_brick")) candidates.push(`minecraft:stone_brick${bare.slice("tuff_brick".length)}`);
  if (bare.startsWith("tuff")) candidates.push(`minecraft:stone${bare.slice("tuff".length)}`);
  if (bare.includes("copper")) {
    for (const [suffix, fallback] of [["_bars", "minecraft:iron_bars"], ["_chain", "minecraft:iron_chain"], ["_chest", "minecraft:chest"],
      ["_door", "minecraft:iron_door"], ["_trapdoor", "minecraft:iron_trapdoor"], ["_grate", "minecraft:iron_bars"],
      ["_lantern", "minecraft:lantern"], ["_bulb", "minecraft:redstone_lamp"], ["lightning_rod", "minecraft:lightning_rod"]]) {
      if (bare.endsWith(suffix)) candidates.push(fallback);
    }
    candidates.push("minecraft:copper_block");
  }
  if (bare.endsWith("_shelf")) candidates.push("minecraft:bookshelf", "minecraft:oak_planks");
  if (bare.includes("eyeblossom") || bare.includes("wildflower")) candidates.push("minecraft:poppy", "minecraft:dandelion");
  if (bare.includes("moss")) candidates.push("minecraft:moss_block", "minecraft:vine");
  for (const [suffix, fallback] of fallbackNamesBySuffix) if (bare.endsWith(suffix)) candidates.push(fallback);
  candidates.push("minecraft:stone");
  return [...new Set(candidates)].filter((candidate) => blocks[candidate]);
}

function chooseStateId(sourceState, indexedBlock) {
  const { byProperties, defaultState } = indexedBlock;
  const projected = { ...(defaultState.properties ?? {}) };
  for (const [key, value] of Object.entries(sourceState.properties ?? {})) {
    if (Object.hasOwn(projected, key)) projected[key] = value;
  }
  return byProperties.get(signature(projected)) ?? defaultState.id;
}

const generated = [];
for (const [gameVersion, protocolVersion, outputVersion, serverSha1] of targets) {
  const { blocks, registries } = reports.get(gameVersion);
  const toProtocol = {};
  const toCanonical = {};
  const itemRegistry = registries["minecraft:item"].entries;
  const entityRegistry = registries["minecraft:entity_type"].entries;
  const biomeRegistry = registries["minecraft:biome"]?.entries ?? registries["minecraft:worldgen/biome"]?.entries ?? {};
  const itemBlockStates = {};
  const indexedBlocks = new Map(Object.entries(blocks).map(([name, block]) => [name, {
    block,
    byProperties: new Map(block.states.map((state) => [signature(state.properties), state.id])),
    defaultState: block.states.find((state) => state.default) ?? block.states[0]
  }]));

  for (const [name, block] of Object.entries(blocks)) {
    for (const state of block.states) {
      const canonicalId = canonicalIdByKey.get(stateKey(name, state.properties));
      toCanonical[state.id] = canonicalId;
    }
    const itemId = registryId(itemRegistry, name);
    const defaultState = block.states.find((state) => state.default);
    if (Number.isInteger(itemId) && Number.isInteger(defaultState?.id)) itemBlockStates[itemId] = defaultState.id;
  }

  for (const canonicalState of canonicalStates) {
    const candidateNames = candidateBlockNames(canonicalState.name, blocks);
    const preferredBlockName = candidateNames[0];
    const targetBlock = indexedBlocks.get(preferredBlockName) ?? indexedBlocks.get(candidateNames[1]);
    const targetStateId = targetBlock ? chooseStateId(canonicalState, targetBlock) : undefined;
    if (!Number.isInteger(targetStateId)) throw new Error(`${gameVersion} cannot render canonical block ${canonicalState.name}`);
    toProtocol[canonicalState.id] = targetStateId;
  }

  const content = {
    source: { gameVersion, protocolVersion,
      reference: `Mojang official ${gameVersion} server.jar data reports; server SHA-1 ${serverSha1}` },
    items: {
      stone: registryId(itemRegistry, "minecraft:stone"),
      oak_planks: registryId(itemRegistry, "minecraft:oak_planks"),
      acacia_planks: registryId(itemRegistry, "minecraft:acacia_planks"),
      pale_oak_planks: registryId(itemRegistry, "minecraft:pale_oak_planks"),
      acacia_button: registryId(itemRegistry, "minecraft:acacia_button"),
      wheat: registryId(itemRegistry, "minecraft:wheat"),
      shears: registryId(itemRegistry, "minecraft:shears")
    },
    entityTypes: {
      player: registryId(entityRegistry, "minecraft:player"), sheep: registryId(entityRegistry, "minecraft:sheep")
    },
    biomes: { plains: registryId(biomeRegistry, "minecraft:plains") },
    itemBlockStates
  };
  const stateMap = {
    source: { canonicalGameVersion: "1.20.1-plus-union", originalCanonicalStateCount,
      unionStateCount: canonicalStates.length, targetGameVersion: gameVersion,
      targetProtocolVersion: protocolVersion, targetStateCount: Object.keys(toCanonical).length,
      targetServerSha1: serverSha1,
      reference: "Mojang official server --reports block states joined by normalized block identifier and sorted properties; old-client visual fallbacks use shape and material families" },
    toProtocol, toCanonical
  };
  fs.writeFileSync(`server/src/core/data/java-${outputVersion}-content-ids.json`, JSON.stringify(content));
  fs.writeFileSync(`server/src/core/data/java-${outputVersion}-block-state-ids.json`, JSON.stringify(stateMap));
  generated.push({ gameVersion, protocolVersion, targetStates: Object.keys(toCanonical).length,
    unionStates: canonicalStates.length });
}

fs.writeFileSync("server/src/core/data/canonical-block-states.json", JSON.stringify({
  source: "union of Mojang official Java server reports from 1.15.2 through 26.4.1; original 1.20.1 block-state IDs are preserved",
  originalCanonicalStateCount, states: canonicalStates
}));
console.log(JSON.stringify({ originalCanonicalStateCount, unionStateCount: canonicalStates.length, generated }));
