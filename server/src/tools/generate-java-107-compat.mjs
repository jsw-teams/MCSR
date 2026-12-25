import fs from "node:fs";
import { createHash } from "node:crypto";

const oracle = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc";
const output = "server/src/core/data";
const protocol763 = JSON.parse(fs.readFileSync(`${oracle}/1.20/protocol.json`, "utf8"));
const protocol107 = JSON.parse(fs.readFileSync(`${oracle}/1.9/protocol.json`, "utf8"));
const version107 = JSON.parse(fs.readFileSync(`${oracle}/1.9/version.json`, "utf8"));
if (version107.version !== 107) throw new Error(`Java 1.9 schema reports protocol ${version107.version}, expected 107`);

function packetMap(protocol, direction) {
  const mappings = protocol.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hex, name]) => [name, Number.parseInt(hex, 16)]));
}

const client763 = packetMap(protocol763, "toClient");
const server763 = packetMap(protocol763, "toServer");
const client107 = packetMap(protocol107, "toClient");
const server107 = packetMap(protocol107, "toServer");
const clientboundFrom763 = {};
const serverboundTo763 = {};
for (const [name, sourceId] of client763) {
  const targetId = client107.get(name);
  if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
}
clientboundFrom763[0x01] = client107.get("spawn_entity_living");
clientboundFrom763[0x3e] = client107.get("entity_destroy");
for (const [name, targetId] of server107) {
  const sourceId = server763.get(name);
  if (sourceId !== undefined) serverboundTo763[targetId] = sourceId;
}
serverboundTo763[server107.get("chat")] = server763.get("chat_message");
const ignoredServerboundIds = ["transaction", "crafting_book_data"]
  .map((name) => server107.get(name)).filter(Number.isInteger);

const schemaBytes = Buffer.from(JSON.stringify(protocol107));
fs.writeFileSync(`${output}/protocol-schemas/java-1.9-protocol.json`, schemaBytes);
fs.writeFileSync(`${output}/java-1.9-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 107,
    previousProtocolVersion: 763,
    schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
    reference: "PrismarineJS minecraft-data Java 1.9 protocol schema (https://github.com/PrismarineJS/minecraft-data/blob/master/data/pc/1.9/protocol.json); pinned package 3.120.0"
  },
  clientboundFrom763,
  serverboundTo763,
  ignoredServerboundIds,
  specialClientbound: {
    title: client107.get("title"),
    chat: client107.get("chat"),
    namedSound: client107.get("named_sound_effect"),
    updateSign: client107.get("update_sign")
  }
}));
console.log(JSON.stringify({
  version: "1.9",
  protocolVersion: 107,
  schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
  clientboundRegistrations: client107.size,
  serverboundRegistrations: server107.size,
  clientboundMappings: Object.keys(clientboundFrom763).length,
  serverboundMappings: Object.keys(serverboundTo763).length,
  ignoredServerboundIds
}));
