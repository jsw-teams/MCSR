import test from "node:test";
import assert from "node:assert/strict";
import { ProtocolRegistry, protocolRegistry } from "../src/core/protocol-registry.mjs";

test("registry selects exact edition and protocol without cross-edition fallback", () => {
  const java = protocolRegistry.resolve("java", 763);
  assert.equal(protocolRegistry.resolve("java", 760).gameVersion, "1.19.2");
  assert.deepEqual(protocolRegistry.resolve("java", 760).releaseVersions, ["1.19.1", "1.19.2"]);
  assert.equal(java.gameVersion, "1.20.1");
  assert.deepEqual(java.releaseVersions, ["1.20", "1.20.1"]);
  assert.deepEqual(java.transports, ["tcp", "websocket"]);
  assert.equal(protocolRegistry.resolve("java", 762).gameVersion, "1.19.4");
  assert.equal(protocolRegistry.resolve("bedrock", 763), null);
  assert.equal(protocolRegistry.resolve("java", 761).gameVersion, "1.19.3");
  assert.equal(protocolRegistry.resolve("java", 764).gameVersion, "1.20.2");
  assert.equal(protocolRegistry.resolve("java", 765).gameVersion, "1.20.4");
  assert.deepEqual(protocolRegistry.resolve("java", 765).releaseVersions, ["1.20.3", "1.20.4"]);
  assert.equal(protocolRegistry.resolve("java", 766).gameVersion, "1.20.6");
  assert.deepEqual(protocolRegistry.resolve("java", 766).releaseVersions, ["1.20.5", "1.20.6"]);
  assert.equal(protocolRegistry.resolve("java", 767).gameVersion, "1.21.1");
  assert.deepEqual(protocolRegistry.resolve("java", 767).releaseVersions, ["1.21", "1.21.1"]);
  assert.equal(protocolRegistry.resolve("java", 768).gameVersion, "1.21.3");
  assert.deepEqual(protocolRegistry.resolve("java", 768).releaseVersions, ["1.21.2", "1.21.3"]);
  assert.equal(protocolRegistry.resolve("java", 769).gameVersion, "1.21.4");
  assert.deepEqual(protocolRegistry.resolve("java", 769).releaseVersions, ["1.21.4"]);
  assert.equal(protocolRegistry.resolve("java", 770).gameVersion, "1.21.5");
  assert.deepEqual(protocolRegistry.resolve("java", 770).releaseVersions, ["1.21.5"]);
  assert.equal(protocolRegistry.resolve("java", 771).gameVersion, "1.21.6");
  assert.deepEqual(protocolRegistry.resolve("java", 771).releaseVersions, ["1.21.6"]);
  assert.equal(protocolRegistry.resolve("java", 772).gameVersion, "1.21.8");
  assert.deepEqual(protocolRegistry.resolve("java", 772).releaseVersions, ["1.21.7", "1.21.8"]);
  assert.equal(protocolRegistry.resolve("java", 773).gameVersion, "1.21.10");
  assert.deepEqual(protocolRegistry.resolve("java", 773).releaseVersions, ["1.21.9", "1.21.10"]);
  assert.equal(protocolRegistry.resolve("java", 774).gameVersion, "1.21.11");
  assert.deepEqual(protocolRegistry.resolve("java", 774).releaseVersions, ["1.21.11"]);
  assert.equal(protocolRegistry.resolve("java", 775).gameVersion, "26.1.2");
  assert.deepEqual(protocolRegistry.resolve("java", 775).releaseVersions, ["26.1", "26.1.1", "26.1.2"]);
  assert.equal(protocolRegistry.resolve("java", 776).gameVersion, "26.2");
  assert.equal(protocolRegistry.resolve("java", 777).gameVersion, "26.3");
  assert.equal(protocolRegistry.resolve("java", 778).gameVersion, "26.4");
  assert.equal(protocolRegistry.resolve("java", 779).gameVersion, "26.4.1");
  assert.equal(protocolRegistry.resolve("java", 99999), null);
});

test("registry lists only exact adapters with implemented login and play paths", () => {
  const all = protocolRegistry.list();
  assert.deepEqual(all.filter((entry) => entry.edition === "java").map((entry) => entry.protocolVersion), [760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779]);
  assert.deepEqual(all.filter((entry) => entry.edition === "bedrock"), []);
});

test("registry rejects ambiguous duplicate protocol registrations", () => {
  const registry = new ProtocolRegistry();
  const adapter = {
    edition: "bedrock",
    gameVersion: "test-version",
    protocolVersion: 123,
    transports: ["udp"],
  };
  registry.register(adapter);
  assert.throws(() => registry.register(adapter), /already registered/);
});
