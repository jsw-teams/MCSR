import fs from "node:fs";
import { createHash } from "node:crypto";

const output = "server/src/core/data";
const schema5 = JSON.parse(fs.readFileSync(`${output}/protocol-schemas/java-1.7.10-protocol.json`, "utf8"));
const protocolIds5 = JSON.parse(fs.readFileSync(`${output}/java-1.7.10-protocol-ids.json`, "utf8"));
const schema4 = structuredClone(schema5);
schema4.version = { ...schema4.version, minecraftVersion: "1.7.5", version: 4 };
schema4.play.toClient.types.packet_named_entity_spawn = ["container", [
  { name: "entityId", type: "varint" },
  { name: "playerName", type: "string" },
  { name: "x", type: "i32" },
  { name: "y", type: "i32" },
  { name: "z", type: "i32" },
  { name: "yaw", type: "i8" },
  { name: "pitch", type: "i8" },
  { name: "currentItem", type: "i16" },
  { name: "metadata", type: "entityMetadata" }
]];
const schemaBytes = Buffer.from(JSON.stringify(schema4));
fs.writeFileSync(`${output}/protocol-schemas/java-1.7.5-protocol.json`, schemaBytes);
fs.writeFileSync(`${output}/java-1.7.5-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 4,
    previousProtocolVersion: 763,
    schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
    reference: "PrismarineJS minecraft-data Java 1.7 packet registrations, with the 1.7.6 protocol-history changes reversed: UUID strings lose hyphens and Spawn Player predates the UUID/profile fields (wiki.vg Protocol History); pinned package 3.120.0"
  },
  clientboundFrom763: protocolIds5.clientboundFrom763,
  serverboundTo763: protocolIds5.serverboundTo763,
  ignoredServerboundIds: protocolIds5.ignoredServerboundIds,
  specialClientbound: protocolIds5.specialClientbound
}));
console.log(JSON.stringify({
  version: "1.7.5",
  protocolVersion: 4,
  schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
  clientbound: Object.keys(protocolIds5.clientboundFrom763).length,
  serverbound: Object.keys(protocolIds5.serverboundTo763).length
}));
