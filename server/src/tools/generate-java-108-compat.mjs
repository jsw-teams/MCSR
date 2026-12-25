import fs from "node:fs";
import { createHash } from "node:crypto";

const oracle = ".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc";
const output = "server/src/core/data";
const protocol763 = JSON.parse(fs.readFileSync(`${oracle}/1.20/protocol.json`, "utf8"));
const protocol108 = JSON.parse(fs.readFileSync(`${oracle}/1.9.1-pre2/protocol.json`, "utf8"));
const version108 = JSON.parse(fs.readFileSync(`${oracle}/1.9.1-pre2/version.json`, "utf8"));
if (version108.version !== 108) throw new Error(`1.9.1 protocol snapshot reports ${version108.version}, expected 108`);

function packetMap(protocol, direction) {
  const mappings = protocol.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hex, name]) => [name, Number.parseInt(hex, 16)]));
}

const client763 = packetMap(protocol763, "toClient");
const server763 = packetMap(protocol763, "toServer");
const client108 = packetMap(protocol108, "toClient");
const server108 = packetMap(protocol108, "toServer");
const clientboundFrom763 = {};
const serverboundTo763 = {};
for (const [name, sourceId] of client763) {
  const targetId = client108.get(name);
  if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
}
clientboundFrom763[0x01] = client108.get("spawn_entity_living");
clientboundFrom763[0x3e] = client108.get("entity_destroy");
for (const [name, targetId] of server108) {
  const sourceId = server763.get(name);
  if (sourceId !== undefined) serverboundTo763[targetId] = sourceId;
}
serverboundTo763[server108.get("chat")] = server763.get("chat_message");
const ignoredServerboundIds = ["transaction", "crafting_book_data"]
  .map((name) => server108.get(name)).filter(Number.isInteger);

const schemaBytes = Buffer.from(JSON.stringify(protocol108));
fs.writeFileSync(`${output}/protocol-schemas/java-1.9.1-protocol.json`, schemaBytes);
fs.writeFileSync(`${output}/java-1.9.1-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 108,
    previousProtocolVersion: 763,
    schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
    reference: "PrismarineJS minecraft-data Java 1.9.1 protocol schema, pinned at its 1.9.1-pre2 source selected by dataPaths.json; version.json reports protocol 108 (https://github.com/PrismarineJS/minecraft-data/tree/master/data/pc/1.9.1-pre2); pinned package 3.120.0"
  },
  clientboundFrom763,
  serverboundTo763,
  ignoredServerboundIds,
  specialClientbound: {
    title: client108.get("title"),
    chat: client108.get("chat"),
    namedSound: client108.get("named_sound_effect"),
    updateSign: client108.get("update_sign")
  }
}));
console.log(JSON.stringify({
  version: "1.9.1",
  protocolVersion: 108,
  schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
  clientboundRegistrations: client108.size,
  serverboundRegistrations: server108.size,
  clientboundMappings: Object.keys(clientboundFrom763).length,
  serverboundMappings: Object.keys(serverboundTo763).length,
  ignoredServerboundIds
}));
