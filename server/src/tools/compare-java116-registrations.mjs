import fs from "node:fs";

if (process.argv.length !== 4) {
  console.error("usage: node compare-java116-registrations.mjs <left.tsv> <right.tsv>");
  process.exit(2);
}

const left = readRegistrations(process.argv[2]);
const right = readRegistrations(process.argv[3]);
const keys = new Set([...left.keys(), ...right.keys()]);
const mismatches = [...keys].filter((key) => left.get(key) !== right.get(key));
const counts = Object.fromEntries(["CLIENTBOUND", "SERVERBOUND"].map((direction) => [
  direction,
  [...left.keys()].filter((key) => key.startsWith(`${direction}\t`)).length,
]));

console.log(`left: ${left.size} Play registrations (${counts.CLIENTBOUND} clientbound, ${counts.SERVERBOUND} serverbound)`);
console.log(`right: ${right.size} Play registrations`);
if (mismatches.length === 0) {
  console.log("all packet IDs and official packet classes match");
  process.exit(0);
}

console.error(`${mismatches.length} Play registration mismatch(es):`);
for (const key of mismatches) console.error(`${key}\tleft=${left.get(key) ?? "<missing>"}\tright=${right.get(key) ?? "<missing>"}`);
process.exit(1);

function readRegistrations(path) {
  const registrations = new Map();
  let direction = null;
  for (const line of fs.readFileSync(path, "utf8").split(/\r?\n/)) {
    if (!line) continue;
    if (line.startsWith("DIRECTION\t")) {
      direction = line.slice("DIRECTION\t".length);
      if (!["CLIENTBOUND", "SERVERBOUND"].includes(direction)) throw new Error(`unknown direction ${direction} in ${path}`);
      continue;
    }
    if (direction === null) throw new Error(`packet row before direction in ${path}`);
    const separator = line.indexOf("\t");
    if (separator < 1) throw new Error(`invalid registration row in ${path}: ${line}`);
    const id = line.slice(0, separator);
    const packetClass = line.slice(separator + 1);
    const key = `${direction}\t${id}`;
    if (registrations.has(key)) throw new Error(`duplicate registration ${key} in ${path}`);
    registrations.set(key, packetClass);
  }
  return registrations;
}
