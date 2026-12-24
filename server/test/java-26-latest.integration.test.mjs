import test from "node:test";
import assert from "node:assert/strict";
import { advanceSession, createSession } from "../src/core/minecraft-status.mjs";
import {
  createJava1201BlockChangePacket,
  createJava1205ConfigurationPackets,
  createJava1205EnabledFeaturesPacket,
  createJava1205KnownPacksPacket,
  java1201BlockStateForItem,
  translateJava1201PacketTo776,
  translateJava1201PacketTo777,
  translateJava1201PacketTo778,
  translateJava1201PacketTo779
} from "../src/core/java-1_20_1-world.mjs";
import content776 from "../src/core/data/java-26.2-content-ids.json" with { type: "json" };
import content777 from "../src/core/data/java-26.3-content-ids.json" with { type: "json" };
import content778 from "../src/core/data/java-26.4-content-ids.json" with { type: "json" };
import content779 from "../src/core/data/java-26.4.1-content-ids.json" with { type: "json" };
import states776 from "../src/core/data/java-26.2-block-state-ids.json" with { type: "json" };
import states777 from "../src/core/data/java-26.3-block-state-ids.json" with { type: "json" };
import states778 from "../src/core/data/java-26.4-block-state-ids.json" with { type: "json" };
import states779 from "../src/core/data/java-26.4.1-block-state-ids.json" with { type: "json" };
import registries776 from "../src/core/data/java-26.2-network-registries.json" with { type: "json" };
import registries777 from "../src/core/data/java-26.3-network-registries.json" with { type: "json" };
import registries778 from "../src/core/data/java-26.4-network-registries.json" with { type: "json" };
import registries779 from "../src/core/data/java-26.4.1-network-registries.json" with { type: "json" };

const versions = [
  { protocol: 776, version: "26.2", content: content776, states: states776, registries: registries776, translate: translateJava1201PacketTo776, feature: 0x0c, packs: 0x0e, tags: 0x0d },
  { protocol: 777, version: "26.3", content: content777, states: states777, registries: registries777, translate: translateJava1201PacketTo777, feature: 0x0d, packs: 0x0f, tags: 0x0e },
  { protocol: 778, version: "26.4", content: content778, states: states778, registries: registries778, translate: translateJava1201PacketTo778, feature: 0x0d, packs: 0x0f, tags: 0x0e },
  { protocol: 779, version: "26.4.1", content: content779, states: states779, registries: registries779, translate: translateJava1201PacketTo779, feature: 0x0d, packs: 0x0f, tags: 0x0e }
];

for (const release of versions) {
  test(`Java ${release.version} negotiates native login, known packs, registries, and tags`, () => {
    const session = createSession();
    const start = advanceSession(session, joinFrames(release.protocol));
    assert.equal(start.session.phase, "configuration-start");
    const loginSuccess = decodePackets(concat(...start.writes))[0];
    assert.equal(loginSuccess.id, 2);
    assert.equal(loginSuccess.body.length, 16 + encodeString("McsrProtocol").length + 1 + 16 + (release.protocol >= 778 ? 1 : 0),
      "login profile contains this release's session/options fields");

    const negotiation = advanceSession(start.session, encodePacket(3));
    const negotiationPackets = decodePackets(concat(...negotiation.writes));
    assert.deepEqual(negotiationPackets.map((packet) => packet.id), [release.feature, release.packs]);
    assert.equal(decodePackets(createJava1205EnabledFeaturesPacket(release.protocol))[0].id, release.feature);
    assert.equal(decodePackets(createJava1205KnownPacksPacket(release.protocol))[0].id, release.packs);

    const packBody = concat(encodeVarInt(1), encodeString("minecraft"), encodeString("core"), encodeString(release.version));
    const configured = advanceSession(negotiation.session, encodePacket(7, packBody));
    assert.equal(configured.session.phase, "configuration");
    const packets = decodePackets(concat(...configured.writes));
    const registryPackets = packets.filter((packet) => packet.id === 7);
    assert.equal(registryPackets.length, release.registries.source.registryPacketBodies.length);
    assert.equal(registryPackets.length, Object.keys(release.registries.registries).length);
    for (let index = 0; index < registryPackets.length; index++) {
      assert.deepEqual(registryPackets[index].body,
        Uint8Array.from(Buffer.from(release.registries.source.registryPacketBodies[index], "base64")),
        `registry ${index} is byte-for-byte from Mojang ${release.version}`);
    }
    const tags = packets.find((packet) => packet.id === release.tags);
    assert.ok(tags, "the vanilla update-tags packet is delivered");
    assert.deepEqual(tags.body, Uint8Array.from(Buffer.from(release.registries.source.updateTagsBody, "base64")));
    assert.equal(packets.at(-1).id, 3, "configuration is finished after tags");
    assert.equal(decodePackets(concat(...createJava1205ConfigurationPackets(release.protocol))).at(-1).id, 3);
  });

  test(`Java ${release.version} block changes use its native block-state ID`, () => {
    const itemId = release.content.items.pale_oak_planks;
    const nativeState = release.content.itemBlockStates[itemId];
    const canonicalState = release.states.toCanonical[nativeState];
    assert.equal(java1201BlockStateForItem(itemId, release.protocol), Number(canonicalState));
    const encoded = release.translate(createJava1201BlockChangePacket(3, 64, -2, Number(canonicalState)));
    const packet = decodePackets(encoded)[0];
    const state = readVarInt(packet.body, 8);
    assert.equal(state.value, nativeState);
    assert.equal(state.next, packet.body.length);
  });
}

function joinFrames(protocol) {
  const handshake = concat(encodeVarInt(protocol), encodeString("localhost"), Uint8Array.of(0x63, 0xe7), encodeVarInt(2));
  const login = concat(encodeString("McsrProtocol"), new Uint8Array(16));
  return concat(encodePacket(0, handshake), encodePacket(0, login));
}

function encodePacket(id, body = new Uint8Array()) {
  const payload = concat(encodeVarInt(id), body);
  return concat(encodeVarInt(payload.length), payload);
}

function decodePackets(bytes) {
  const packets = [];
  let offset = 0;
  while (offset < bytes.length) {
    const length = readVarInt(bytes, offset);
    const end = length.next + length.value;
    if (end > bytes.length) throw new Error("truncated encoded packet");
    const packetId = readVarInt(bytes, length.next);
    packets.push({ id: packetId.value, body: bytes.subarray(packetId.next, end) });
    offset = end;
  }
  return packets;
}

function encodeVarInt(value) {
  const bytes = [];
  let rest = value >>> 0;
  do {
    let byte = rest & 0x7f;
    rest >>>= 7;
    if (rest) byte |= 0x80;
    bytes.push(byte);
  } while (rest);
  return Uint8Array.from(bytes);
}

function readVarInt(bytes, offset) {
  let value = 0;
  let shift = 0;
  let cursor = offset;
  while (cursor < bytes.length && shift < 35) {
    const byte = bytes[cursor++];
    value |= (byte & 0x7f) << shift;
    if ((byte & 0x80) === 0) return { value: value >>> 0, next: cursor };
    shift += 7;
  }
  throw new Error("invalid VarInt");
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
}

function concat(...parts) {
  const output = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
  let offset = 0;
  for (const part of parts) { output.set(part, offset); offset += part.length; }
  return output;
}
