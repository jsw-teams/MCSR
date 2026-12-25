import fs from "node:fs";

const releases = [
  ["1.16", "1.16"],
  ["1.16", "1.16.1"],
  ["1.16.2", "1.16.2"],
  ["1.16.2", "1.16.3"],
  ["1.16.2", "1.16.5"],
  ["1.17", "1.17.1"],
  ["1.18", "1.18.1"],
  ["1.18.2", "1.18.2"]
];
const registryNames = ["minecraft:dimension_type", "minecraft:worldgen/biome"];

function unwrap(tag) {
  if (!tag || typeof tag !== "object" || typeof tag.type !== "string") {
    throw new TypeError("invalid Prismarine NBT tag");
  }
  if (tag.type === "compound") {
    return Object.fromEntries(Object.entries(tag.value).map(([name, child]) => [name, unwrap(child)]));
  }
  if (tag.type === "list") {
    const list = tag.value;
    if (!Array.isArray(list.value)) return [];
    return list.value.map((value) => unwrap({ type: list.type, value }));
  }
  if (tag.type === "byte") return tag.value !== 0;
  if (tag.type === "intArray" || tag.type === "longArray" || tag.type === "byteArray") {
    const type = tag.type === "byteArray" ? 7 : tag.type === "intArray" ? 11 : 12;
    return { __mcsrNbtArrayType: type, values: tag.value };
  }
  return tag.value;
}

for (const [dataVersion, gameVersion] of releases) {
  const input = `.tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/${dataVersion}/loginPacket.json`;
  const output = `server/src/core/data/java-${gameVersion}-network-registries.json`;
  const login = JSON.parse(fs.readFileSync(input, "utf8"));
  const registries = {};
  if (gameVersion === "1.16" || gameVersion === "1.16.1") {
    const dimensions = login.dimensionCodec.value.dimension;
    if (dimensions?.type !== "list" || dimensions.value?.type !== "compound") {
      throw new Error("invalid 1.16.1 dimension codec list");
    }
    registries["minecraft:dimension"] = {
      type: "minecraft:dimension",
      value: unwrap(dimensions)
    };
    const report = JSON.parse(fs.readFileSync(`.tooling/vm-test/reports-${gameVersion}/generated/reports/registries.json`, "utf8"));
    registries["minecraft:biome"] = {
      type: "minecraft:biome",
      value: Object.entries(report["minecraft:biome"].entries).map(([name, entry]) => ({ name, id: entry.protocol_id }))
    };
    fs.writeFileSync(output, JSON.stringify({
      source: {
        gameVersion,
        reference: `PrismarineJS ${dataVersion} loginPacket.json and Mojang official ${gameVersion} registry report`,
        selection: "complete legacy dimension codec and official biome IDs"
      },
      registries
    }));
    console.log(JSON.stringify({ output, registries: Object.fromEntries(Object.entries(registries).map(([name, value]) => [name, value.value.length])) }));
    continue;
  }
  for (const name of registryNames) {
    const tag = login.dimensionCodec.value[name];
    if (!tag || tag.type !== "compound") throw new Error(`missing protocol registry ${name}`);
    const registryType = tag.value.type.value;
    if (registryType !== name) throw new Error(`unexpected protocol registry type ${registryType}`);
    const entries = unwrap(tag.value.value);
    if (!Array.isArray(entries)) throw new Error(`invalid protocol registry entries for ${name}`);
    registries[name] = {
      type: registryType,
      value: entries.map((entry) => ({ name: entry.name, id: entry.id, element: entry.element }))
    };
  }

  fs.writeFileSync(output, JSON.stringify({
    source: {
      gameVersion,
      reference: `PrismarineJS minecraft-data loginPacket.json for Java ${gameVersion}; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2`,
      selection: `official ${gameVersion} dimension type and biome codec registry; vanilla overworld dimension and plains biome`
    },
    registries
  }));
  console.log(JSON.stringify({ output, registries: Object.fromEntries(Object.entries(registries).map(([name, value]) => [name, value.value.length])) }));
}
