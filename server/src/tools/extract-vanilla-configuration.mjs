import fs from "node:fs";

const [capturePath, gameVersion, sha1, outputPath] = process.argv.slice(2);
if (!capturePath || !gameVersion || !sha1 || !outputPath) {
  throw new Error("usage: node extract-vanilla-configuration.mjs <capture.json> <game-version> <server-jar-sha1> <output.json>");
}

function main() {
const capture = JSON.parse(fs.readFileSync(capturePath, "utf8"));
const registryBodies = [];
const nbtTypes = {};
const registries = {};

for (const encoded of capture.registryBodies) {
  const reader = new Reader(Buffer.from(encoded, "base64"));
  const registryType = reader.mcString();
  const count = reader.varInt();
  const entries = [];
  for (let id = 0; id < count; id++) {
    const name = reader.mcString();
    const present = reader.u8();
    if (present > 1) throw new Error(`invalid registry element flag ${registryType}/${name}`);
    const element = present ? reader.rootCompound(registryType, nbtTypes) : {};
    entries.push({ name, id, element });
  }
  if (!reader.done) throw new Error(`trailing data in official registry ${registryType}`);
  if (registries[registryType]) throw new Error(`duplicate official registry ${registryType}`);
  registries[registryType] = { type: registryType, value: entries };
  registryBodies.push(encoded);
}

if (!registries["minecraft:dimension_type"] || !registries["minecraft:worldgen/biome"]) {
  throw new Error("official configuration did not include dimension and biome registries");
}
const updateTagsPacketId = gameVersion === "26.2" ? 13 : 14;
const updateTags = capture.log.find((item) => item.packetId === updateTagsPacketId);
if (!updateTags) throw new Error("official configuration did not include the update-tags packet");
const updateTagsBody = capture.registryBodies.length < capture.log.filter((item) => item.packetId === 7).length
  ? null : capture.updateTagsBody;
if (!updateTagsBody) throw new Error("capture is missing the update-tags packet body");

const output = {
  source: {
    gameVersion,
    reference: `Mojang official server JAR SHA-1 ${sha1}; captured native configuration packets`,
    nbtTypes,
    registryPacketBodies: registryBodies,
    updateTagsBody
  },
  registries
};
fs.writeFileSync(outputPath, `${JSON.stringify(output)}\n`);
console.log(`wrote ${Object.keys(registries).length} exact registries (${registryBodies.length} packets), ${Object.keys(nbtTypes).length} NBT type hints`);
}

function Reader(bytes) { this.bytes = bytes; this.offset = 0; }
Object.defineProperty(Reader.prototype, "done", { get() { return this.offset === this.bytes.length; } });
Reader.prototype.require = function (length) {
  if (length < 0 || this.offset + length > this.bytes.length) throw new Error("truncated vanilla configuration packet");
};
Reader.prototype.u8 = function () { this.require(1); return this.bytes[this.offset++]; };
Reader.prototype.i8 = function () { const value = this.u8(); return value > 127 ? value - 256 : value; };
Reader.prototype.i16 = function () { this.require(2); const value = this.bytes.readInt16BE(this.offset); this.offset += 2; return value; };
Reader.prototype.i32 = function () { this.require(4); const value = this.bytes.readInt32BE(this.offset); this.offset += 4; return value; };
Reader.prototype.i64 = function () { this.require(8); const value = this.bytes.readBigInt64BE(this.offset); this.offset += 8; return value.toString(); };
Reader.prototype.f32 = function () { this.require(4); const value = this.bytes.readFloatBE(this.offset); this.offset += 4; return value; };
Reader.prototype.f64 = function () { this.require(8); const value = this.bytes.readDoubleBE(this.offset); this.offset += 8; return value; };
Reader.prototype.string = function () {
  this.require(2); const length = this.bytes.readUInt16BE(this.offset); this.require(2 + length); this.offset += 2;
  const result = this.bytes.subarray(this.offset, this.offset + length).toString("utf8"); this.offset += length; return result;
};
Reader.prototype.mcString = function () {
  const length = this.varInt(); this.require(length);
  const result = this.bytes.subarray(this.offset, this.offset + length).toString("utf8"); this.offset += length; return result;
};
Reader.prototype.varInt = function () {
  let value = 0; let shift = 0;
  for (let index = 0; index < 5; index++) {
    const byte = this.u8(); value |= (byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return value >>> 0;
    shift += 7;
  }
  throw new Error("invalid registry VarInt");
};
Reader.prototype.rootCompound = function (registryType, types) {
  if (this.u8() !== 10) throw new Error(`expected anonymous NBT compound in ${registryType}`);
  return this.compound(registryType, "", types);
};
Reader.prototype.compound = function (registryType, parentPath, types) {
  const result = {};
  while (true) {
    const type = this.u8(); if (type === 0) return result;
    if (type > 12) throw new Error(`unknown NBT tag ${type} in ${registryType}`);
    const name = this.string(); const path = parentPath ? `${parentPath}.${name}` : name;
    types[`${registryType}.${path}`] = type;
    result[name] = this.payload(type, registryType, path, types);
  }
};
Reader.prototype.payload = function (type, registryType, path, types) {
  if (type === 1) return this.i8();
  if (type === 2) return this.i16();
  if (type === 3) return this.i32();
  if (type === 4) return this.i64();
  if (type === 5) return this.f32();
  if (type === 6) return this.f64();
  if (type === 7 || type === 11 || type === 12) {
    const length = this.i32();
    if (length < 0 || length > 1_000_000) throw new Error(`invalid NBT array length at ${registryType}.${path}`);
    const values = Array.from({ length }, () => type === 7 ? this.i8() : type === 11 ? this.i32() : this.i64());
    return { __mcsrNbtArrayType: type, values };
  }
  if (type === 8) return this.string();
  if (type === 9) {
    const elementType = this.u8(); const length = this.i32();
    if (length < 0 || length > 1_000_000 || (elementType === 0 && length > 0)) throw new Error(`invalid NBT list at ${registryType}.${path}`);
    types[`${registryType}.${path}`] = 9;
    return Array.from({ length }, () => this.payload(elementType, registryType, path, types));
  }
  if (type === 10) return this.compound(registryType, path, types);
  throw new Error(`unsupported NBT tag ${type} at ${registryType}.${path}`);
};

main();
