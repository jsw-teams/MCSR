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
const prismarine759 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.19-protocol.json", "utf8"));
const prismarine755 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.17/protocol.json", "utf8"));
const prismarine756 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.17.1/protocol.json", "utf8"));
const prismarine757 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.18/protocol.json", "utf8"));
const prismarine758 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.18.2/protocol.json", "utf8"));
const prismarine761 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.19.3-protocol.json", "utf8"));
const prismarine763 = JSON.parse(fs.readFileSync(".tooling/vm-test/prismarine-1.20-protocol.json", "utf8"));
const prismarine754 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.16.2/protocol.json", "utf8"));
const prismarine736 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.16.1/protocol.json", "utf8"));
const prismarine735 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.16/protocol.json", "utf8"));
const prismarine578 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.15.2/protocol.json", "utf8"));
const prismarine573 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.15/protocol.json", "utf8"));
const prismarine575 = JSON.parse(fs.readFileSync(".tooling/vm-test/protocol-oracle/node_modules/minecraft-data/minecraft-data/data/pc/1.15.1/protocol.json", "utf8"));
const prismarine498 = JSON.parse(fs.readFileSync("server/src/core/data/protocol-schemas/java-1.14.4-protocol.json", "utf8"));
const prismarine490 = JSON.parse(fs.readFileSync("server/src/core/data/protocol-schemas/java-1.14.3-protocol.json", "utf8"));
const prismarine485 = JSON.parse(fs.readFileSync("server/src/core/data/protocol-schemas/java-1.14.2-protocol.json", "utf8"));
const prismarine480 = JSON.parse(fs.readFileSync("server/src/core/data/protocol-schemas/java-1.14.1-protocol.json", "utf8"));
const prismarine477 = JSON.parse(fs.readFileSync("server/src/core/data/protocol-schemas/java-1.14-protocol.json", "utf8"));
const p762Clientbound = prismarinePlayPackets(prismarine762, "toClient");
const p763Clientbound = prismarinePlayPackets(prismarine763, "toClient");
const p762Serverbound = prismarinePlayPackets(prismarine762, "toServer");
const p763Serverbound = prismarinePlayPackets(prismarine763, "toServer");
const p760Clientbound = prismarinePlayPackets(prismarine760, "toClient");
const p760Serverbound = prismarinePlayPackets(prismarine760, "toServer");
const p759Clientbound = prismarinePlayPackets(prismarine759, "toClient");
const p759Serverbound = prismarinePlayPackets(prismarine759, "toServer");
const p755Clientbound = prismarinePlayPackets(prismarine755, "toClient");
const p755Serverbound = prismarinePlayPackets(prismarine755, "toServer");
const p756Clientbound = prismarinePlayPackets(prismarine756, "toClient");
const p756Serverbound = prismarinePlayPackets(prismarine756, "toServer");
const p754Clientbound = prismarinePlayPackets(prismarine754, "toClient");
const p754Serverbound = prismarinePlayPackets(prismarine754, "toServer");
const p736Clientbound = prismarinePlayPackets(prismarine736, "toClient");
const p736Serverbound = prismarinePlayPackets(prismarine736, "toServer");
const p735Clientbound = prismarinePlayPackets(prismarine735, "toClient");
const p735Serverbound = prismarinePlayPackets(prismarine735, "toServer");
const p578Clientbound = prismarinePlayPackets(prismarine578, "toClient");
const p578Serverbound = prismarinePlayPackets(prismarine578, "toServer");
const p573Clientbound = prismarinePlayPackets(prismarine573, "toClient");
const p573Serverbound = prismarinePlayPackets(prismarine573, "toServer");
const p575Clientbound = prismarinePlayPackets(prismarine575, "toClient");
const p575Serverbound = prismarinePlayPackets(prismarine575, "toServer");
const p498Clientbound = prismarinePlayPackets(prismarine498, "toClient");
const p498Serverbound = prismarinePlayPackets(prismarine498, "toServer");
const p490Clientbound = prismarinePlayPackets(prismarine490, "toClient");
const p490Serverbound = prismarinePlayPackets(prismarine490, "toServer");
const p485Clientbound = prismarinePlayPackets(prismarine485, "toClient");
const p485Serverbound = prismarinePlayPackets(prismarine485, "toServer");
const p480Clientbound = prismarinePlayPackets(prismarine480, "toClient");
const p480Serverbound = prismarinePlayPackets(prismarine480, "toServer");
const p477Clientbound = prismarinePlayPackets(prismarine477, "toClient");
const p477Serverbound = prismarinePlayPackets(prismarine477, "toServer");
const p757Clientbound = prismarinePlayPackets(prismarine757, "toClient");
const p757Serverbound = prismarinePlayPackets(prismarine757, "toServer");
const p758Clientbound = prismarinePlayPackets(prismarine758, "toClient");
const p758Serverbound = prismarinePlayPackets(prismarine758, "toServer");
function writeEarlyProtocol(protocolVersion, gameVersion, clientboundPackets, serverboundPackets, sourceReference = undefined) {
  const clientboundFrom763 = {};
  const serverboundTo763 = {};
  for (const [name, sourceId] of p763Clientbound) {
    const targetId = clientboundPackets.get(name);
    if (targetId !== undefined) clientboundFrom763[sourceId] = targetId;
  }
  clientboundFrom763[0x01] = clientboundPackets.get("spawn_entity_living");
  clientboundFrom763[0x3e] = clientboundPackets.get("entity_destroy") ?? clientboundPackets.get("destroy_entity");
  for (const [name, sourceId] of serverboundPackets) {
    const targetId = p763Serverbound.get(name);
    if (targetId !== undefined) serverboundTo763[sourceId] = targetId;
  }
  const legacyTransactionId = serverboundPackets.get("transaction");
  if (legacyTransactionId !== undefined) serverboundTo763[legacyTransactionId] = 0x7f; // unsupported transaction acknowledgements are ignored
  const legacyRecipeBookId = serverboundPackets.get("crafting_book_data");
  if (legacyRecipeBookId !== undefined) serverboundTo763[legacyRecipeBookId] = 0x7f; // recipe-book requests are unsupported and ignored
  serverboundTo763[serverboundPackets.get("chat")] = p763Serverbound.get("chat_message");
  fs.writeFileSync(`server/src/core/data/java-${gameVersion}-protocol-ids.json`, JSON.stringify({
    source: {
      protocolVersion,
      previousProtocolVersion: 763,
      reference: sourceReference ?? `PrismarineJS minecraft-data protocol.json for Java ${gameVersion} and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2`
    },
    clientboundFrom763,
    serverboundTo763
  }));
  console.log(JSON.stringify({ targetVersion: gameVersion, protocolVersion,
    clientboundMappings: Object.keys(clientboundFrom763).length,
    serverboundMappings: Object.keys(serverboundTo763).length }));
}
writeEarlyProtocol(736, "1.16.1", p736Clientbound, p736Serverbound,
  "Mojang official 1.16.1 server packet registration (SHA-1 a412fd69db1f81db3f511c1463fd304675244077); 139 Play registrations (92 clientbound, 47 serverbound), with packet schemas from pinned PrismarineJS Java 1.16.1 data");
writeEarlyProtocol(735, "1.16", p735Clientbound, p735Serverbound,
  "Mojang official 1.16 server packet registration (SHA-1 a0d03225615ba897619220e256a266cb33a44b6b); 139 Play registrations (92 clientbound, 47 serverbound), independently compared against 1.16.1; packet IDs and classes match, with schemas from pinned PrismarineJS Java 1.16 data");
writeEarlyProtocol(578, "1.15.2", p578Clientbound, p578Serverbound,
  "Mojang official 1.15.2 server artifact (SHA-1 bb2b6b1aefcd70dfd1892149ac3a215f6c636b07), packet schemas from pinned PrismarineJS Java 1.15.2 data");
writeEarlyProtocol(573, "1.15", p573Clientbound, p573Serverbound,
  "Mojang official 1.15 server artifact (SHA-1 e9f105b3c5c7e85c7b445249a93362a22f62442d); PLAY IDs/classes independently match 1.15.1 and 1.15.2; packet schemas from pinned PrismarineJS Java 1.15 data");
writeEarlyProtocol(575, "1.15.1", p575Clientbound, p575Serverbound,
  "Mojang official 1.15.1 server artifact (SHA-1 4d1826eebac84847c71a77f9349cc22afd0cf0a1); PLAY IDs/classes independently match 1.15 and 1.15.2; packet schemas from pinned PrismarineJS Java 1.15.1 data");
writeEarlyProtocol(498, "1.14.4", p498Clientbound, p498Serverbound,
  "Mojang official 1.14.4 server artifact (SHA-1 3dc3d84a581f14691199cf6831b71ed1296a9fdf); Play registrations extracted with official server mappings; protocol schema from PrismarineJS minecraft-data commit 38e804d023cdfe58cfb995fd4f90080c67c199eb, SHA-256 9da6f2c819123aee8afe16b1396ecaa57d89ae90d6ff77fd83bec5f2465554d2");
writeEarlyProtocol(490, "1.14.3", p490Clientbound, p490Serverbound,
  "Mojang official 1.14.3 server artifact (SHA-1 d0d0fe2b1dc6ab4c65554cb734270872b72dadd6); packet IDs and fields from PrismarineJS minecraft-data commit 38e804d023cdfe58cfb995fd4f90080c67c199eb, schema SHA-256 2bce5cd98f1f08191ca1a6c613ee137ba5d558d680999a0d7ab262f0fbf6c550; 1.14.3 and 1.14.4 packet maps are identical except 1.14.4 adds acknowledge_player_digging");
writeEarlyProtocol(485, "1.14.2", p485Clientbound, p485Serverbound,
  "Mojang official 1.14.2 server artifact (SHA-1 808be3869e2ca6b62378f9f4b33c946621620019); packet schema from PrismarineJS pull request 1329 commit bfb04a25c6d4790b169651f21c7e18ef9a217643, SHA-256 df013d78291fd36bd0bb0fcdfc78669540ab2c444fc528ebe993472b79110065");
writeEarlyProtocol(480, "1.14.1", p480Clientbound, p480Serverbound,
  "Mojang official 1.14.1 server artifact (SHA-1 ed76d597a44c5266be2a7fcd77a8270f1f0bc118); packet schema from PrismarineJS minecraft-data commit 38e804d023cdfe58cfb995fd4f90080c67c199eb, SHA-256 df013d78291fd36bd0bb0fcdfc78669540ab2c444fc528ebe993472b79110065");
writeEarlyProtocol(477, "1.14", p477Clientbound, p477Serverbound,
  "Mojang official 1.14 server artifact (SHA-1 f1a0073671057f01aa843443fef34330281333ce); packet schema from PrismarineJS minecraft-data commit 38e804d023cdfe58cfb995fd4f90080c67c199eb, SHA-256 df013d78291fd36bd0bb0fcdfc78669540ab2c444fc528ebe993472b79110065");
writeEarlyProtocol(751, "1.16.2", p754Clientbound, p754Serverbound,
  "Mojang official 1.16.2 server packet registration (SHA-1 c5f6fb23c3876461d46ec380421e42b289789530), independently cross-checked against official 1.16.3 and 1.16.5 registrations; all 140 Play packet class IDs match, using the pinned PrismarineJS 1.16.2 schemas");
writeEarlyProtocol(753, "1.16.3", p754Clientbound, p754Serverbound,
  "Mojang official 1.16.3 server packet registration (SHA-1 f02f4473dbf152c23d7d484952121db0b36698cb), cross-checked against the official 1.16.5 registration; all 140 play packet class IDs match, using the PrismarineJS 1.16.2 schemas");
writeEarlyProtocol(754, "1.16.5", p754Clientbound, p754Serverbound,
  "Mojang official 1.16.5 server packet registration (SHA-1 1b557e7b033b583cd9f66746b7a9ab1ec1673ced), cross-checked against Mojang 1.16.2 registration and PrismarineJS 1.16.2 packet schemas; registration IDs are identical");
writeEarlyProtocol(755, "1.17", p755Clientbound, p755Serverbound);
writeEarlyProtocol(756, "1.17.1", p756Clientbound, p756Serverbound);
const p757ClientboundFrom763 = {};
const p757ServerboundTo763 = {};
for (const [name, sourceId] of p763Clientbound) {
  const targetId = p757Clientbound.get(name);
  if (targetId !== undefined) p757ClientboundFrom763[sourceId] = targetId;
}
p757ClientboundFrom763[0x01] = p757Clientbound.get("spawn_entity_living");
for (const [name, sourceId] of p757Serverbound) {
  const targetId = p763Serverbound.get(name);
  if (targetId !== undefined) p757ServerboundTo763[sourceId] = targetId;
}
p757ServerboundTo763[p757Serverbound.get("chat")] = p763Serverbound.get("chat_message");
fs.writeFileSync("server/src/core/data/java-1.18.1-protocol-ids.json", JSON.stringify({
  source: {
    protocolVersion: 757,
    previousProtocolVersion: 763,
    reference: "PrismarineJS minecraft-data protocol.json for Java 1.18/1.18.1 and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2"
  },
  clientboundFrom763: p757ClientboundFrom763,
  serverboundTo763: p757ServerboundTo763
}));
console.log(JSON.stringify({
  targetVersion: "1.18.1",
  protocolVersion: 757,
  clientboundMappings: Object.keys(p757ClientboundFrom763).length,
  serverboundMappings: Object.keys(p757ServerboundTo763).length
}));
const p758ClientboundFrom763 = {};
const p758ServerboundTo763 = {};
for (const [name, sourceId] of p763Clientbound) {
  const targetId = p758Clientbound.get(name);
  if (targetId !== undefined) p758ClientboundFrom763[sourceId] = targetId;
}
p758ClientboundFrom763[0x01] = p758Clientbound.get("spawn_entity_living");
for (const [name, sourceId] of p758Serverbound) {
  const targetId = p763Serverbound.get(name);
  if (targetId !== undefined) p758ServerboundTo763[sourceId] = targetId;
}
p758ServerboundTo763[p758Serverbound.get("chat")] = p763Serverbound.get("chat_message");
fs.writeFileSync("server/src/core/data/java-1.18.2-protocol-ids.json", JSON.stringify({
  source: {
    protocolVersion: 758,
    previousProtocolVersion: 763,
    reference: "PrismarineJS minecraft-data protocol.json for Java 1.18.2 and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2"
  },
  clientboundFrom763: p758ClientboundFrom763,
  serverboundTo763: p758ServerboundTo763
}));
console.log(JSON.stringify({
  targetVersion: "1.18.2",
  protocolVersion: 758,
  clientboundMappings: Object.keys(p758ClientboundFrom763).length,
  serverboundMappings: Object.keys(p758ServerboundTo763).length
}));
const p759ClientboundFrom763 = {};
const p759ServerboundTo763 = {};
for (const [name, sourceId] of p763Clientbound) {
  const targetId = p759Clientbound.get(name);
  if (targetId !== undefined) p759ClientboundFrom763[sourceId] = targetId;
}
for (const [name, sourceId] of p759Serverbound) {
  const targetId = p763Serverbound.get(name);
  if (targetId !== undefined) p759ServerboundTo763[sourceId] = targetId;
}
fs.writeFileSync("server/src/core/data/java-1.19-protocol-ids.json", JSON.stringify({
  source: {
    protocolVersion: 759,
    previousProtocolVersion: 763,
    reference: "PrismarineJS minecraft-data protocol.json for Java 1.19 and 1.20; pinned protocol registry source commit 0472b895985a7be903a86dfd8ce814c1edb8d8d2"
  },
  clientboundFrom763: p759ClientboundFrom763,
  serverboundTo763: p759ServerboundTo763,
  ignoredServerboundIds: [p759Serverbound.get("chat_preview")]
}));
console.log(JSON.stringify({
  targetVersion: "1.19",
  protocolVersion: 759,
  clientboundMappings: Object.keys(p759ClientboundFrom763).length,
  serverboundMappings: Object.keys(p759ServerboundTo763).length,
  ignoredServerboundIds: [p759Serverbound.get("chat_preview")]
}));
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
