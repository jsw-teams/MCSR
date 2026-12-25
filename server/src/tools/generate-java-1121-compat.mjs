import fs from "node:fs";
import { createHash } from "node:crypto";

const oracle = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc";
const output = "server/src/core/data";
const schemaOutput = `${output}/protocol-schemas`;
const protocol763 = JSON.parse(fs.readFileSync(`${oracle}/1.20/protocol.json`, "utf8"));
const protocol338 = JSON.parse(fs.readFileSync(`${oracle}/1.12.1/protocol.json`, "utf8"));
const protocol340 = JSON.parse(fs.readFileSync(`${output}/protocol-schemas/java-1.12.2-protocol.json`, "utf8"));

function packetMap(protocol, direction) {
  const mappings = protocol.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hex, name]) => [name, Number.parseInt(hex, 16)]));
}

const client763 = packetMap(protocol763, "toClient");
const server763 = packetMap(protocol763, "toServer");
const client338 = packetMap(protocol338, "toClient");
const server338 = packetMap(protocol338, "toServer");
const clientboundFrom763 = {};
const serverboundTo763 = {};
for (const [name, sourceId] of client763) {
  const targetId = client338.get(name);
  if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
}
clientboundFrom763[0x01] = client338.get("spawn_entity_living");
clientboundFrom763[0x3e] = client338.get("entity_destroy");
for (const [name, targetId] of server338) {
  const sourceId = server763.get(name);
  if (sourceId !== undefined) serverboundTo763[targetId] = sourceId;
}
serverboundTo763[server338.get("chat")] = server763.get("chat_message");
const ignoredServerboundIds = ["transaction", "crafting_book_data"]
  .map((name) => server338.get(name)).filter(Number.isInteger);

const schemaBytes = Buffer.from(JSON.stringify(protocol338));
const schemaSha256 = createHash("sha256").update(schemaBytes).digest("hex");
fs.writeFileSync(`${schemaOutput}/java-1.12.1-protocol.json`, schemaBytes);
fs.writeFileSync(`${output}/java-1.12.1-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 338,
    previousProtocolVersion: 763,
    schemaSha256,
    reference: "PrismarineJS minecraft-data Java 1.12.1 schema (https://github.com/PrismarineJS/minecraft-data/blob/master/data/pc/1.12.1/protocol.json); pinned package 3.120.0"
  },
  clientboundFrom763,
  serverboundTo763,
  ignoredServerboundIds
}));

for (const [suffix, label] of [["block-state-ids", "block state"], ["content-ids", "item/content"]]) {
  const shared = JSON.parse(fs.readFileSync(`${output}/java-1.12.2-${suffix}.json`, "utf8"));
  shared.source = {
    ...shared.source,
    gameVersion: "1.12.1",
    protocolVersion: 338,
    reference: `Java 1.12.1 ${label} data uses the verified 1.12 patch-line table from PrismarineJS minecraft-data; its protocol schema is separately captured and translated.`
  };
  fs.writeFileSync(`${output}/java-1.12.1-${suffix}.json`, JSON.stringify(shared));
}

console.log(JSON.stringify({
  version: "1.12.1",
  protocolVersion: 338,
  schemaSha256,
  clientbound: Object.keys(clientboundFrom763).length,
  serverbound: Object.keys(serverboundTo763).length,
  differingKeepAliveTypes: [
    protocol338.play.toClient.types.packet_keep_alive[1][0].type,
    protocol340.play.toClient.types.packet_keep_alive[1][0].type
  ]
}));
