import fs from "node:fs";
import { createHash } from "node:crypto";

const oracle = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc";
const output = "server/src/core/data";
const schemaOutput = `${output}/protocol-schemas`;
const protocol763 = JSON.parse(fs.readFileSync(`${oracle}/1.20/protocol.json`, "utf8"));
const protocol335 = JSON.parse(fs.readFileSync(`${oracle}/1.12/protocol.json`, "utf8"));

function packetMap(protocol, direction) {
  const mappings = protocol.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hex, name]) => [name, Number.parseInt(hex, 16)]));
}

const client763 = packetMap(protocol763, "toClient");
const server763 = packetMap(protocol763, "toServer");
const client335 = packetMap(protocol335, "toClient");
const server335 = packetMap(protocol335, "toServer");
const clientboundFrom763 = {};
const serverboundTo763 = {};
for (const [name, sourceId] of client763) {
  const targetId = client335.get(name);
  if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
}
clientboundFrom763[0x01] = client335.get("spawn_entity_living");
clientboundFrom763[0x3e] = client335.get("entity_destroy");
for (const [name, targetId] of server335) {
  const sourceId = server763.get(name);
  if (sourceId !== undefined) serverboundTo763[targetId] = sourceId;
}
serverboundTo763[server335.get("chat")] = server763.get("chat_message");
const ignoredServerboundIds = ["transaction", "crafting_book_data", "prepare_crafting_grid"]
  .map((name) => server335.get(name)).filter(Number.isInteger);

const schemaBytes = Buffer.from(JSON.stringify(protocol335));
const schemaSha256 = createHash("sha256").update(schemaBytes).digest("hex");
fs.writeFileSync(`${schemaOutput}/java-1.12-protocol.json`, schemaBytes);
fs.writeFileSync(`${output}/java-1.12-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 335,
    previousProtocolVersion: 763,
    schemaSha256,
    reference: "PrismarineJS minecraft-data Java 1.12 schema (https://github.com/PrismarineJS/minecraft-data/blob/master/data/pc/1.12/protocol.json); pinned package 3.120.0"
  },
  clientboundFrom763,
  serverboundTo763,
  ignoredServerboundIds
}));

for (const suffix of ["block-state-ids", "content-ids"]) {
  const shared = JSON.parse(fs.readFileSync(`${output}/java-1.12.2-${suffix}.json`, "utf8"));
  shared.source = {
    ...shared.source,
    gameVersion: "1.12",
    protocolVersion: 335,
    reference: `Java 1.12 ${suffix} use the pinned PrismarineJS 1.12 data set and share the canonicalized 1.12 patch-line mapping.`
  };
  fs.writeFileSync(`${output}/java-1.12-${suffix}.json`, JSON.stringify(shared));
}

console.log(JSON.stringify({
  version: "1.12",
  protocolVersion: 335,
  schemaSha256,
  clientbound: Object.keys(clientboundFrom763).length,
  serverbound: Object.keys(serverboundTo763).length,
  ignoredServerboundIds
}));
