import test from "node:test";
import assert from "node:assert/strict";
import { ProtocolRegistry, protocolRegistry } from "../src/core/protocol-registry.mjs";

test("registry selects exact edition and protocol without cross-edition fallback", () => {
  const java = protocolRegistry.resolve("java", 763);
  assert.equal(java.gameVersion, "1.20.1");
  assert.deepEqual(java.releaseVersions, ["1.20", "1.20.1"]);
  assert.deepEqual(java.transports, ["tcp", "websocket"]);
  assert.equal(protocolRegistry.resolve("bedrock", 763), null);
  assert.equal(protocolRegistry.resolve("java", 764).gameVersion, "1.20.2");
  assert.equal(protocolRegistry.resolve("java", 765).gameVersion, "1.20.4");
  assert.deepEqual(protocolRegistry.resolve("java", 765).releaseVersions, ["1.20.3", "1.20.4"]);
  assert.equal(protocolRegistry.resolve("java", 99999), null);
});

test("registry lists only exact adapters with implemented login and play paths", () => {
  const all = protocolRegistry.list();
  assert.deepEqual(all.filter((entry) => entry.edition === "java").map((entry) => entry.protocolVersion), [763, 764, 765]);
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
