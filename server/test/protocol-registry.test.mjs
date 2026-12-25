import test from "node:test";
import assert from "node:assert/strict";
import { ProtocolRegistry, protocolRegistry } from "../src/core/protocol-registry.mjs";

test("registry selects exact edition and protocol without cross-edition fallback", () => {
  assert.equal(protocolRegistry.resolve("java", 315).gameVersion, "1.11");
  assert.deepEqual(protocolRegistry.resolve("java", 315).releaseVersions, ["1.11"]);
  assert.equal(protocolRegistry.resolve("java", 4).gameVersion, "1.7.5");
  assert.deepEqual(protocolRegistry.resolve("java", 4).releaseVersions, ["1.7.2", "1.7.3", "1.7.4", "1.7.5"]);
  assert.equal(protocolRegistry.resolve("java", 5).gameVersion, "1.7.10");
  assert.deepEqual(protocolRegistry.resolve("java", 5).releaseVersions, ["1.7.6", "1.7.7", "1.7.8", "1.7.9", "1.7.10"]);
  assert.equal(protocolRegistry.resolve("java", 735).gameVersion, "1.16");
  assert.deepEqual(protocolRegistry.resolve("java", 735).releaseVersions, ["1.16"]);
  assert.equal(protocolRegistry.resolve("java", 736).gameVersion, "1.16.1");
  assert.deepEqual(protocolRegistry.resolve("java", 736).releaseVersions, ["1.16.1"]);
  assert.equal(protocolRegistry.resolve("java", 751).gameVersion, "1.16.2");
  assert.deepEqual(protocolRegistry.resolve("java", 751).releaseVersions, ["1.16.2"]);
  assert.equal(protocolRegistry.resolve("java", 753).gameVersion, "1.16.3");
  assert.deepEqual(protocolRegistry.resolve("java", 753).releaseVersions, ["1.16.3"]);
  assert.equal(protocolRegistry.resolve("java", 754).gameVersion, "1.16.5");
  assert.deepEqual(protocolRegistry.resolve("java", 754).releaseVersions, ["1.16.4", "1.16.5"]);
  assert.equal(protocolRegistry.resolve("java", 755).gameVersion, "1.17");
  assert.deepEqual(protocolRegistry.resolve("java", 755).releaseVersions, ["1.17"]);
  assert.equal(protocolRegistry.resolve("java", 756).gameVersion, "1.17.1");
  assert.deepEqual(protocolRegistry.resolve("java", 756).releaseVersions, ["1.17.1"]);
  assert.equal(protocolRegistry.resolve("java", 757).gameVersion, "1.18.1");
  assert.deepEqual(protocolRegistry.resolve("java", 757).releaseVersions, ["1.18", "1.18.1"]);
  assert.equal(protocolRegistry.resolve("java", 758).gameVersion, "1.18.2");
  assert.deepEqual(protocolRegistry.resolve("java", 758).releaseVersions, ["1.18.2"]);
  const java = protocolRegistry.resolve("java", 763);
  assert.equal(protocolRegistry.resolve("java", 759).gameVersion, "1.19");
  assert.deepEqual(protocolRegistry.resolve("java", 759).releaseVersions, ["1.19"]);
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
  assert.equal(protocolRegistry.resolve("java", 109).gameVersion, "1.9.2");
  assert.deepEqual(protocolRegistry.resolve("java", 109).releaseVersions, ["1.9.2"]);
  assert.equal(protocolRegistry.resolve("java", 108).gameVersion, "1.9.1");
  assert.deepEqual(protocolRegistry.resolve("java", 108).releaseVersions, ["1.9.1"]);
  assert.equal(protocolRegistry.resolve("java", 107).gameVersion, "1.9");
  assert.deepEqual(protocolRegistry.resolve("java", 107).releaseVersions, ["1.9"]);
  assert.equal(protocolRegistry.resolve("java", 47).gameVersion, "1.8.9");
  assert.deepEqual(protocolRegistry.resolve("java", 47).releaseVersions,
    ["1.8", "1.8.1", "1.8.2", "1.8.3", "1.8.4", "1.8.5", "1.8.6", "1.8.7", "1.8.8", "1.8.9"]);
  assert.equal(protocolRegistry.resolve("java", 110).gameVersion, "1.9.4");
  assert.deepEqual(protocolRegistry.resolve("java", 110).releaseVersions, ["1.9.3", "1.9.4"]);
  assert.equal(protocolRegistry.resolve("java", 210).gameVersion, "1.10.2");
  assert.equal(protocolRegistry.resolve("java", 316).gameVersion, "1.11.2");
  assert.equal(protocolRegistry.resolve("java", 335).gameVersion, "1.12");
  assert.equal(protocolRegistry.resolve("java", 338).gameVersion, "1.12.1");
  assert.equal(protocolRegistry.resolve("java", 340).gameVersion, "1.12.2");
  assert.equal(protocolRegistry.resolve("java", 393).gameVersion, "1.13");
  assert.equal(protocolRegistry.resolve("java", 401).gameVersion, "1.13.1");
  assert.equal(protocolRegistry.resolve("java", 404).gameVersion, "1.13.2");
  assert.equal(protocolRegistry.resolve("java", 477).gameVersion, "1.14");
  assert.equal(protocolRegistry.resolve("java", 480).gameVersion, "1.14.1");
  assert.equal(protocolRegistry.resolve("java", 485).gameVersion, "1.14.2");
  assert.equal(protocolRegistry.resolve("java", 490).gameVersion, "1.14.3");
  assert.equal(protocolRegistry.resolve("java", 498).gameVersion, "1.14.4");
  assert.equal(protocolRegistry.resolve("java", 573).gameVersion, "1.15");
  assert.equal(protocolRegistry.resolve("java", 575).gameVersion, "1.15.1");
  assert.equal(protocolRegistry.resolve("java", 578).gameVersion, "1.15.2");
  assert.deepEqual(protocolRegistry.resolve("java", 578).transports, ["tcp", "websocket"]);
  assert.deepEqual(all.filter((entry) => entry.edition === "java").map((entry) => entry.protocolVersion), [4, 5, 47, 107, 108, 109, 110, 210, 315, 316, 335, 338, 340, 393, 401, 404, 477, 480, 485, 490, 498, 573, 575, 578, 735, 736, 751, 753, 754, 755, 756, 757, 758, 759, 760, 761, 762, 763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779]);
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
