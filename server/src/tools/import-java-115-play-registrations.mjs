import fs from "node:fs";

const versions = [
  {
    gameVersion: "1.15",
    protocolVersion: 573,
    serverSha1: "e9f105b3c5c7e85c7b445249a93362a22f62442d",
    mappingsSha1: "25ff0e2b1104b8f06fe55b7675dd11b05c72f5f4"
  },
  {
    gameVersion: "1.15.1",
    protocolVersion: 575,
    serverSha1: "4d1826eebac84847c71a77f9349cc22afd0cf0a1",
    mappingsSha1: "3a818e8d2f85b4a1ca6a35bac57be84e81d907a7"
  }
];

function parseOfficialRegistrations(path) {
  const registrations = { clientbound: [], serverbound: [] };
  let direction = null;
  for (const line of fs.readFileSync(path, "utf8").split(/\r?\n/)) {
    if (line === "DIRECTION\tCLIENTBOUND") direction = "clientbound";
    else if (line === "DIRECTION\tSERVERBOUND") direction = "serverbound";
    else if (direction && line) {
      const separator = line.indexOf("\t");
      if (separator < 1) throw new Error(`invalid Mojang packet registration row: ${line}`);
      registrations[direction].push({
        id: Number(line.slice(0, separator)),
        packetClass: line.slice(separator + 1)
      });
    }
  }
  for (const packets of Object.values(registrations)) packets.sort((left, right) => left.id - right.id);
  return registrations;
}

const base = JSON.parse(fs.readFileSync("server/src/core/data/java-1.15.2-play-registrations.json", "utf8"));
for (const version of versions) {
  const registrations = parseOfficialRegistrations(`.tooling/vm-test/reports-${version.gameVersion}/official-play-registrations.tsv`);
  for (const direction of ["clientbound", "serverbound"]) {
    const baseline = [...base[direction]].sort((left, right) => left.id - right.id);
    const mismatch = registrations[direction].findIndex((packet, index) =>
      packet.id !== baseline[index]?.id || packet.packetClass !== baseline[index]?.packetClass);
    if (registrations[direction].length !== baseline.length || mismatch !== -1) {
      throw new Error(`Java ${version.gameVersion} ${direction} PLAY registrations differ from the 1.15.2 snapshot at row ${mismatch}: ${JSON.stringify(registrations[direction][mismatch])} versus ${JSON.stringify(baseline[mismatch])}`);
    }
  }
  const result = {
    source: {
      gameVersion: version.gameVersion,
      protocolVersion: version.protocolVersion,
      serverSha1: version.serverSha1,
      mappingsSha1: version.mappingsSha1,
      reference: "Mojang official server.jar ConnectionProtocol PLAY registrations; class names recovered with official server mappings; independently compared by direction, ID, and packet class against Mojang 1.15.2"
    },
    ...registrations
  };
  fs.writeFileSync(`server/src/core/data/java-${version.gameVersion}-play-registrations.json`, JSON.stringify(result));
  console.log(JSON.stringify({ gameVersion: version.gameVersion,
    clientbound: registrations.clientbound.length, serverbound: registrations.serverbound.length,
    equalTo1152: true }));
}
