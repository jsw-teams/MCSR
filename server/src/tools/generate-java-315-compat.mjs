import fs from "node:fs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const output = "server/src/core/data";
const schemaPath = `${output}/protocol-schemas/java-1.11-protocol.json`;
const schema315 = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
const schema316 = JSON.parse(fs.readFileSync(`${output}/protocol-schemas/java-1.11.2-protocol.json`, "utf8"));
const ids316 = JSON.parse(fs.readFileSync(`${output}/java-1.11.2-protocol-ids.json`, "utf8"));
const content316 = JSON.parse(fs.readFileSync(`${output}/java-1.11.2-content-ids.json`, "utf8"));

assert.deepEqual(schema315.handshaking, schema316.handshaking);
assert.deepEqual(schema315.login, schema316.login);
assert.deepEqual(schema315.play, schema316.play);

const schemaBytes = fs.readFileSync(schemaPath);
fs.writeFileSync(`${output}/java-1.11-protocol-ids.json`, JSON.stringify({
  source: {
    protocolVersion: 315,
    previousProtocolVersion: 763,
    schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
    registrationsVerifiedAgainst: 316,
    reference: "PrismarineJS minecraft-data Java 1.11 protocol schema at commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2; its full handshake, login, and play schemas match the pinned Java 1.11.2 schema."
  },
  clientboundFrom763: ids316.clientboundFrom763,
  serverboundTo763: ids316.serverboundTo763,
  ignoredServerboundIds: ids316.ignoredServerboundIds
}));

const content315 = structuredClone(content316);
content315.source = {
  gameVersion: "1.11",
  protocolVersion: 315,
  reference: "PrismarineJS minecraft-data Java 1.11 blocks/entities/biomes and item table at commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2; the 1.11.1 iron nugget addition is excluded."
};
delete content315.items.iron_nugget;
delete content315.itemByLegacyId["452"];
fs.writeFileSync(`${output}/java-1.11-content-ids.json`, JSON.stringify(content315));

console.log(JSON.stringify({
  schemaSha256: createHash("sha256").update(schemaBytes).digest("hex"),
  packetRegistrations: {
    clientbound: Object.keys(schema315.play.toClient.types.packet[1][0].type[1].mappings).length,
    serverbound: Object.keys(schema315.play.toServer.types.packet[1][0].type[1].mappings).length
  },
  items: Object.keys(content315.items).length,
  ironNuggetPresent: Object.hasOwn(content315.items, "iron_nugget")
}, null, 2));
