import fs from "node:fs";

const gameVersion = "1.14.4";
const protocolVersion = 498;
const sourcePath = ".tooling/vm-test/reports-1.14/1.14.4/official-play-registrations.tsv";
const registrations = { clientbound: [], serverbound: [] };
let direction = null;
for (const line of fs.readFileSync(sourcePath, "utf8").split(/\r?\n/)) {
  if (line === "DIRECTION\tCLIENTBOUND") direction = "clientbound";
  else if (line === "DIRECTION\tSERVERBOUND") direction = "serverbound";
  else if (direction && line) {
    const separator = line.indexOf("\t");
    if (separator < 1) throw new Error(`invalid Mojang packet registration row: ${line}`);
    registrations[direction].push({ id: Number(line.slice(0, separator)), packetClass: line.slice(separator + 1) });
  }
}
for (const packets of Object.values(registrations)) packets.sort((left, right) => left.id - right.id);
if (registrations.clientbound.length !== 93 || registrations.serverbound.length !== 46) {
  throw new Error("unexpected Java 1.14.4 Play packet registration counts");
}
const result = {
  source: {
    gameVersion,
    protocolVersion,
    serverSha1: "3dc3d84a581f14691199cf6831b71ed1296a9fdf",
    mappingsSha1: "c604a623b416a88a844979a6c55862c8a97510a9",
    reference: "Mojang official server.jar ConnectionProtocol PLAY registrations; class names recovered with official server mappings"
  },
  ...registrations
};
fs.writeFileSync("server/src/core/data/java-1.14.4-play-registrations.json", JSON.stringify(result));
console.log(JSON.stringify({ gameVersion, protocolVersion,
  clientbound: registrations.clientbound.length, serverbound: registrations.serverbound.length }));
