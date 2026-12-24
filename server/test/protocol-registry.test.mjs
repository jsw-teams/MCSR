import test from "node:test";
import assert from "node:assert/strict";
import { ProtocolRegistry, protocolRegistry } from "../src/core/protocol-registry.mjs";

test("registry selects exact edition and protocol without cross-edition fallback", () => {
  const java = protocolRegistry.resolve("java", 763);
  assert.equal(java.gameVersion, "1.20.1");
  assert.deepEqual(java.releaseVersions, ["1.20", "1.20.1"]);
  assert.deepEqual(java.capabilities, { status: true, login: true, play: true });
  assert.equal(protocolRegistry.resolve("bedrock", 763), null);
  assert.equal(protocolRegistry.resolve("java", 764), null);
});

test("registry rejects ambiguous duplicate protocol registrations", () => {
  const registry = new ProtocolRegistry();
  const adapter = {
    edition: "bedrock",
    gameVersion: "test-version",
    protocolVersion: 123,
    transports: ["udp"],
    capabilities: { status: true }
  };
  registry.register(adapter);
  assert.throws(() => registry.register(adapter), /already registered/);
});
