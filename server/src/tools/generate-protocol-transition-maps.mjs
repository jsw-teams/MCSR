import fs from "node:fs";

const transitions = [
  ["26.2", 776, 775, "26.1", "e7de2ba263941913a64359365dda01fc1c453fab"],
  ["26.3", 777, 776, "26.2", "5d176a4307599f4dcf72a9e3f4a45d319f2afe93"],
  ["26.4", 778, 777, "26.3", "62f3a61e35ac26d7c627bd79be8dc7e51e6c7be6"],
  ["26.4.1", 779, 778, "26.4", "f4fe23c065bc276688d5cce2c1dab46d963dbf7f"]
];

function playPackets(document, direction) {
  const packets = new Map();
  let activeDirection = null;
  for (const line of document.split(/\r?\n/)) {
    if (/^## Game \(Clientbound\)/.test(line)) activeDirection = "clientbound";
    else if (/^## Game \(Serverbound\)/.test(line)) activeDirection = "serverbound";
    else if (/^## /.test(line)) activeDirection = null;
    else if (activeDirection === direction) {
      const match = /^#### 0x([\da-f]+) - (.+?) \((?:S|C) ➔ (?:S|C)\)/i.exec(line);
      if (match) packets.set(match[2], Number.parseInt(match[1], 16));
    }
  }
  return packets;
}

function prismarinePlayPackets(document, direction) {
  const mappings = document.play[direction].types.packet[1][0].type[1].mappings;
  return new Map(Object.entries(mappings).map(([hexId, name]) => [name, Number.parseInt(hexId, 16)]));
}

const prismarine762 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.19.4-protocol.json", "utf8"));
const prismarine760 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.19.2-protocol.json", "utf8"));
const prismarine761 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.19.3-protocol.json", "utf8"));
const prismarine763 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.20-protocol.json", "utf8"));
const p762Clientbound = prismarinePlayPackets(prismarine762, "toClient");
const p763Clientbound = prismarinePlayPackets(prismarine763, "toClient");
const p762Serverbound = prismarinePlayPackets(prismarine762, "toServer");
const p763Serverbound = prismarinePlayPackets(prismarine763, "toServer");
const p760Clientbound = prismarinePlayPackets(prismarine760, "toClient");
const p760Serverbound = prismarinePlayPackets(prismarine760, "toServer");
const p760ClientboundFrom763 = {};
const p760ServerboundTo763 = {};
for (const [name, sourceId] of p763Clientbound) {
  const targetId = p760Clientbound.get(name);
  if (targetId !== undefined) p760ClientboundFrom763[sourceId] = targetId;
}
for (const [name, sourceId] of p760Serverbound) {
  const targetId = p763Serverbound.get(name);
  if (targetId !== undefined) p760ServerboundTo763[sourceId] = targetId;
}
fs.writeFileSync("server/src/core/data/java-1.19.2-protocol-ids.json", JSON.stringify({
  source: {
    protocolVersion: 760,
    previousProtocolVersion: 763,
    reference: "PrismarineJS minecraft-data protocol.json for Java 1.19.2 and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2"
  },
  clientboundFrom763: p760ClientboundFrom763,
  serverboundTo763: p760ServerboundTo763,
  ignoredServerboundIds: [p760Serverbound.get("chat_preview")]
}));
console.log(JSON.stringify({
  targetVersion: "1.19.2",
  protocolVersion: 760,
  clientboundMappings: Object.keys(p760ClientboundFrom763).length,
  serverboundMappings: Object.keys(p760ServerboundTo763).length,
  ignoredServerboundIds: [p760Serverbound.get("chat_preview")]
}));
const p762ClientboundFrom763 = {};
const p762ServerboundTo763 = {};
for (const [name, sourceId] of p763Clientbound) {
  const targetId = p762Clientbound.get(name);
  if (targetId !== undefined) p762ClientboundFrom763[sourceId] = targetId;
}
for (const [name, sourceId] of p762Serverbound) {
  const targetId = p763Serverbound.get(name);
  if (targetId !== undefined) p762ServerboundTo763[sourceId] = targetId;
}
fs.writeFileSync("server/src/core/data/java-1.19.4-protocol-ids.json", JSON.stringify({
  source: {
    protocolVersion: 762,
    previousProtocolVersion: 763,
    reference: "PrismarineJS minecraft-data protocol.json for 1.19.4 and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2"
  },
  clientboundFrom763: p762ClientboundFrom763,
  serverboundTo763: p762ServerboundTo763
}));
const p761Clientbound = prismarinePlayPackets(prismarine761, "toClient");
const p761Serverbound = prismarinePlayPackets(prismarine761, "toServer");
const p761ClientboundFrom763 = {};
const p761ServerboundTo763 = {};
for (const [name, sourceId] of p763Clientbound) {
  const targetId = p761Clientbound.get(name);
  if (targetId !== undefined) p761ClientboundFrom763[sourceId] = targetId;
}
for (const [name, targetId] of p761Serverbound) {
  const sourceId = p763Serverbound.get(name);
  if (sourceId !== undefined) p761ServerboundTo763[targetId] = sourceId;
}
fs.writeFileSync("server/src/core/data/java-1.19.3-protocol-ids.json", JSON.stringify({
  source: {
    protocolVersion: 761,
    previousProtocolVersion: 763,
    reference: "PrismarineJS minecraft-data protocol.json for 1.19.3 and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2"
  },
  clientboundFrom763: p761ClientboundFrom763,
  serverboundTo763: p761ServerboundTo763
}));
console.log(JSON.stringify({
  targetVersion: "1.19.4",
  protocolVersion: 762,
  clientboundMappings: Object.keys(p762ClientboundFrom763).length,
  serverboundMappings: Object.keys(p762ServerboundTo763).length
}));
console.log(JSON.stringify({
  targetVersion: "1.19.3",
  protocolVersion: 761,
  clientboundMappings: Object.keys(p761ClientboundFrom763).length,
  serverboundMappings: Object.keys(p761ServerboundTo763).length
}));

for (const [targetVersion, protocolVersion, previousProtocolVersion, previousVersion, sourceCommit] of transitions) {
  const previous = fs.readFileSync(`.tooling/vm-test/${previousVersion}-protocol.md`, "utf8");
  const target = fs.readFileSync(`.tooling/vm-test/${targetVersion}-protocol.md`, "utf8");
  const previousClientbound = playPackets(previous, "clientbound");
  const targetClientbound = playPackets(target, "clientbound");
  const previousServerbound = playPackets(previous, "serverbound");
  const targetServerbound = playPackets(target, "serverbound");
  const clientbound = {};
  const serverbound = {};
  for (const [name, sourceId] of previousClientbound) {
    if (targetClientbound.has(name)) clientbound[sourceId] = targetClientbound.get(name);
  }
  for (const [name, targetId] of targetServerbound) {
    if (previousServerbound.has(name)) serverbound[targetId] = previousServerbound.get(name);
  }
  const output = {
    source: { protocolVersion, previousProtocolVersion,
      reference: `derklaro/mc-protocol release output generated from Mojang ${targetVersion} server.jar; tag commit ${sourceCommit}` },
    [`clientboundFrom${previousProtocolVersion}`]: clientbound,
    [`serverboundTo${previousProtocolVersion}`]: serverbound
  };
  fs.writeFileSync(`server/src/core/data/java-${targetVersion}-protocol-ids.json`, JSON.stringify(output));
  console.log(JSON.stringify({ targetVersion, protocolVersion,
    clientboundMappings: Object.keys(clientbound).length, serverboundMappings: Object.keys(serverbound).length,
    newClientbound: [...targetClientbound].filter(([name]) => !previousClientbound.has(name)),
    newServerbound: [...targetServerbound].filter(([name]) => !previousServerbound.has(name)) }));
}
