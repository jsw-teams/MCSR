import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { createConnection } from "node:net";
import { createSocket } from "node:dgram";
import { once } from "node:events";
import { inflateSync } from "node:zlib";
import { createTcpServer } from "../src/local/tcp-server.mjs";
import { createUdpServer } from "../src/local/udp-server.mjs";
import { protocolRegistry } from "../src/core/protocol-registry.mjs";
import {
  translateJava1201PacketTo578,
  translateJava1201PacketTo47,
  translateJava1201PacketTo110,
  translateJava1201PacketTo109,
  translateJava1201PacketTo107,
  translateJava1201PacketTo210,
  translateJava1201PacketTo315,
  translateJava1201PacketTo316,
  translateJava1201PacketTo338,
  translateJava1201PacketTo335,
  translateJava1201PacketTo340,
  translateJava1201PacketTo404,
  translateJava1201PacketTo401,
  translateJava1201PacketTo393,
  translateJava1201PacketTo498,
  translateJava1201PacketTo490,
  translateJava1201PacketTo485,
  translateJava1201PacketTo480,
  translateJava1201PacketTo477,
  translateJava1201PacketTo573,
  translateJava1201PacketTo575,
  translateJava1201PacketTo735,
  translateJava1201PacketTo736,
  translateJava1201PacketTo751,
  translateJava1201PacketTo753,
  translateJava1201PacketTo754,
  createJava1201BlockChangePacket,
  createJava1201ChunkPacket,
  deriveJava1201OfflineUuid,
  encodeJava1201Position,
  java1201BiomeIdForProtocol,
  java1201BlockStateForItem,
  java1201NativeBlockStateForCanonical,
  java1201IsItem,
  translateJava1201PacketTo763,
  translateJava1201PacketTo755,
  translateJava1201PacketTo756,
  translateJava1201PacketTo757,
  translateJava1201PacketTo758,
  translateJava1201PacketTo759,
  translateJava1201PacketTo760,
  translateJava1201PacketTo761,
  translateJava1201PacketTo762,
  translateJava1201PacketTo764,
  translateJava1201PacketTo765,
  translateJava1201PacketTo766,
  translateJava1201PacketTo767,
  translateJava1201PacketTo768,
  translateJava1201PacketTo769,
  translateJava1201PacketTo770,
  translateJava1201PacketTo771,
  translateJava1201PacketTo772,
  translateJava1201PacketTo773,
  translateJava1201PacketTo774,
  translateJava1201PacketTo775,
  translateJava1201PacketTo776,
  translateJava1201PacketTo777,
  translateJava1201PacketTo778,
  translateJava1201PacketTo779,
  translateJava765PacketTo776,
  translateJava765PacketTo777,
  translateJava765PacketTo778,
  translateJava765PacketTo779,
  createJava1201LoginPackets,
  createJava1201PlayerInfoAddPacket,
  createJava1201PlayerRemovePacket,
  translateJava764PacketTo765,
  createJava1205ConfigurationPackets
} from "../src/core/java-1_20_1-world.mjs";

const javaReleaseData = JSON.parse(readFileSync(new URL("../src/core/data/java-release-protocols.json", import.meta.url)));
const bedrockProtocolData = JSON.parse(readFileSync(new URL("../src/core/data/bedrock-protocol-milestones.json", import.meta.url)));
const canonicalBlockStates = JSON.parse(readFileSync(new URL("../src/core/data/canonical-block-states.json", import.meta.url)));
const contentIds578 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15.2-content-ids.json", import.meta.url)));
const blockStateIds578 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15.2-block-state-ids.json", import.meta.url)));
const protocolIds578 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15.2-protocol-ids.json", import.meta.url)));
const contentIds340 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12.2-content-ids.json", import.meta.url)));
const blockStateIds340 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12.2-block-state-ids.json", import.meta.url)));
const protocolIds340 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12.2-protocol-ids.json", import.meta.url)));
const contentIds316 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.11.2-content-ids.json", import.meta.url)));
const contentIds315 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.11-content-ids.json", import.meta.url)));
const blockStateIds316 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.11.2-block-state-ids.json", import.meta.url)));
const protocolIds316 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.11.2-protocol-ids.json", import.meta.url)));
const protocolIds315 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.11-protocol-ids.json", import.meta.url)));
const contentIds210 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.10.2-content-ids.json", import.meta.url)));
const contentIds110 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.9.4-content-ids.json", import.meta.url)));
const blockStateIds210 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.10.2-block-state-ids.json", import.meta.url)));
const blockStateIds110 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.9.4-block-state-ids.json", import.meta.url)));
const protocolIds210 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.10.2-protocol-ids.json", import.meta.url)));
const protocolIds110 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.9.4-protocol-ids.json", import.meta.url)));
const protocolIds109 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.9.2-protocol-ids.json", import.meta.url)));
const protocolIds108 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.9.1-protocol-ids.json", import.meta.url)));
const protocolIds107 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.9-protocol-ids.json", import.meta.url)));
const protocolIds47 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.8.9-protocol-ids.json", import.meta.url)));
const protocolIds5 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.7.10-protocol-ids.json", import.meta.url)));
const protocolIds4 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.7.5-protocol-ids.json", import.meta.url)));
const contentIds47 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.8.9-content-ids.json", import.meta.url)));
const blockStateIds47 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.8.9-block-state-ids.json", import.meta.url)));
const protocolIds338 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12.1-protocol-ids.json", import.meta.url)));
const protocolIds335 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12-protocol-ids.json", import.meta.url)));
const contentIds335 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12-content-ids.json", import.meta.url)));
const blockStateIds335 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12-block-state-ids.json", import.meta.url)));
const contentIds338 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12.1-content-ids.json", import.meta.url)));
const blockStateIds338 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.12.1-block-state-ids.json", import.meta.url)));
const protocolIds404 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13.2-protocol-ids.json", import.meta.url)));
const protocolIds401 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13.1-protocol-ids.json", import.meta.url)));
const protocolIds393 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13-protocol-ids.json", import.meta.url)));
const contentIds404 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13.2-content-ids.json", import.meta.url)));
const blockStateIds404 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13.2-block-state-ids.json", import.meta.url)));
const contentIds401 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13.1-content-ids.json", import.meta.url)));
const blockStateIds401 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13.1-block-state-ids.json", import.meta.url)));
const contentIds393 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13-content-ids.json", import.meta.url)));
const blockStateIds393 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.13-block-state-ids.json", import.meta.url)));
const playRegistrations578 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15.2-play-registrations.json", import.meta.url)));
const protocolIds573 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15-protocol-ids.json", import.meta.url)));
const protocolIds575 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15.1-protocol-ids.json", import.meta.url)));
const playRegistrations573 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15-play-registrations.json", import.meta.url)));
const playRegistrations575 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.15.1-play-registrations.json", import.meta.url)));
const protocolIds498 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.4-protocol-ids.json", import.meta.url)));
const protocolIds490 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.3-protocol-ids.json", import.meta.url)));
const protocolIds485 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.2-protocol-ids.json", import.meta.url)));
const protocolIds480 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.1-protocol-ids.json", import.meta.url)));
const protocolIds477 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14-protocol-ids.json", import.meta.url)));
const playRegistrations498 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.4-play-registrations.json", import.meta.url)));
const contentIds498 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.4-content-ids.json", import.meta.url)));
const blockStateIds498 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.14.4-block-state-ids.json", import.meta.url)));
const contentIds758 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.18.2-content-ids.json", import.meta.url)));
const contentIds754 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.5-content-ids.json", import.meta.url)));
const contentIds753 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.3-content-ids.json", import.meta.url)));
const contentIds751 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.2-content-ids.json", import.meta.url)));
const contentIds736 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.1-content-ids.json", import.meta.url)));
const contentIds735 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16-content-ids.json", import.meta.url)));
const contentIds755 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.17-content-ids.json", import.meta.url)));
const contentIds756 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.17.1-content-ids.json", import.meta.url)));
const contentIds757 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.18.1-content-ids.json", import.meta.url)));
const blockStateIds758 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.18.2-block-state-ids.json", import.meta.url)));
const blockStateIds754 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.5-block-state-ids.json", import.meta.url)));
const blockStateIds753 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.3-block-state-ids.json", import.meta.url)));
const blockStateIds751 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.2-block-state-ids.json", import.meta.url)));
const blockStateIds736 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.1-block-state-ids.json", import.meta.url)));
const blockStateIds735 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16-block-state-ids.json", import.meta.url)));
const blockStateIds755 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.17-block-state-ids.json", import.meta.url)));
const blockStateIds756 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.17.1-block-state-ids.json", import.meta.url)));
const blockStateIds763 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.20.1-block-state-ids.json", import.meta.url)));
const blockStateIds757 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.18.1-block-state-ids.json", import.meta.url)));
const protocolIds758 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.18.2-protocol-ids.json", import.meta.url)));
const protocolIds754 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.5-protocol-ids.json", import.meta.url)));
const protocolIds753 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.3-protocol-ids.json", import.meta.url)));
const protocolIds751 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.2-protocol-ids.json", import.meta.url)));
const protocolIds736 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16.1-protocol-ids.json", import.meta.url)));
const protocolIds735 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.16-protocol-ids.json", import.meta.url)));
const protocolIds755 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.17-protocol-ids.json", import.meta.url)));
const protocolIds756 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.17.1-protocol-ids.json", import.meta.url)));
const protocolIds757 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.18.1-protocol-ids.json", import.meta.url)));
const contentIds759 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19-content-ids.json", import.meta.url)));
const blockStateIds759 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19-block-state-ids.json", import.meta.url)));
const protocolIds759 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19-protocol-ids.json", import.meta.url)));
const contentIds760 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.2-content-ids.json", import.meta.url)));
const blockStateIds760 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.2-block-state-ids.json", import.meta.url)));
const protocolIds760 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.2-protocol-ids.json", import.meta.url)));
const contentIds761 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.3-content-ids.json", import.meta.url)));
const blockStateIds761 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.3-block-state-ids.json", import.meta.url)));
const protocolIds761 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.3-protocol-ids.json", import.meta.url)));
const contentIds762 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.4-content-ids.json", import.meta.url)));
const blockStateIds762 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.4-block-state-ids.json", import.meta.url)));
const protocolIds762 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.19.4-protocol-ids.json", import.meta.url)));
const networkRegistryData768 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.3-network-registries.json", import.meta.url)));
const protocolIds768 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.3-protocol-ids.json", import.meta.url)));
const networkRegistryData769 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.4-network-registries.json", import.meta.url)));
const protocolIds769 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.4-protocol-ids.json", import.meta.url)));
const networkRegistryData770 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.5-network-registries.json", import.meta.url)));
const protocolIds770 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.5-protocol-ids.json", import.meta.url)));
const networkRegistryData771 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.6-network-registries.json", import.meta.url)));
const protocolIds771 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.6-protocol-ids.json", import.meta.url)));
const networkRegistryData772 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.8-network-registries.json", import.meta.url)));
const protocolIds772 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.8-protocol-ids.json", import.meta.url)));
const networkRegistryData773 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.10-network-registries.json", import.meta.url)));
const protocolIds773 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.10-protocol-ids.json", import.meta.url)));
const networkRegistryData774 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.11-network-registries.json", import.meta.url)));
const protocolIds774 = JSON.parse(readFileSync(new URL("../src/core/data/java-1.21.11-protocol-ids.json", import.meta.url)));
const networkRegistryData775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-network-registries.json", import.meta.url)));
const protocolIds775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-protocol-ids.json", import.meta.url)));
const contentIds775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-content-ids.json", import.meta.url)));
const blockStateIds775 = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-block-state-ids.json", import.meta.url)));
const latestProtocolIds = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-protocol-ids.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-protocol-ids.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-protocol-ids.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-protocol-ids.json", import.meta.url)))]
]);
const latestContent = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-content-ids.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-content-ids.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-content-ids.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-content-ids.json", import.meta.url)))]
]);
const latestStates = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-block-state-ids.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-block-state-ids.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-block-state-ids.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-block-state-ids.json", import.meta.url)))]
]);
const latestRegistries = new Map([
  [776, JSON.parse(readFileSync(new URL("../src/core/data/java-26.2-network-registries.json", import.meta.url)))],
  [777, JSON.parse(readFileSync(new URL("../src/core/data/java-26.3-network-registries.json", import.meta.url)))],
  [778, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4-network-registries.json", import.meta.url)))],
  [779, JSON.parse(readFileSync(new URL("../src/core/data/java-26.4.1-network-registries.json", import.meta.url)))]
]);
const latestTranslators = new Map([
  [776, translateJava1201PacketTo776], [777, translateJava1201PacketTo777],
  [778, translateJava1201PacketTo778], [779, translateJava1201PacketTo779]
]);

test("native TCP status exchange accepts handshakes from every Java release in the catalog", async () => {
  assert.equal(javaReleaseData.releaseCount, javaReleaseData.protocols.length);
  assert.equal(javaReleaseData.protocols.length, 105);
  assert.match(javaReleaseData.protocolSourceCommit, /^[a-f0-9]{40}$/);
  for (const override of javaReleaseData.protocolOverrides) {
    assert.equal(javaReleaseData.protocols.find((release) => release.version === override.version)?.protocol, override.protocol);
  }

  const server = createTcpServer({
    host: "127.0.0.1",
    port: 0,
    options: { protocol: 763, versionName: "1.20.1", description: "MCSR version matrix" }
  });
  await once(server, "listening");
  try {
    for (const release of javaReleaseData.protocols) {
      const client = createConnection({ host: "127.0.0.1", port: server.address().port });
      const reader = createFrameReader(client);
      try {
        await once(client, "connect");
        const statusPromise = reader.next();
        const pingPromise = reader.next();
        const nonce = Uint8Array.of(0x4d, 0x43, 0x53, 0x52, release.protocol & 0xff, 1, 2, 3);
        const exchange = concatAll(
          makeHandshake(release.protocol, 1),
          encodeFrame(Uint8Array.of(0)),
          encodeFrame(concat(Uint8Array.of(1), nonce))
        );
        const cuts = release.protocol % 2 === 0
          ? [1, 2, 5, exchange.length - 1]
          : [2, 3, 8, exchange.length - 2];
        await writeInFragments(client, exchange, cuts);

        const statusFrame = await statusPromise;
        const statusPacket = decodeVarInt(statusFrame, 0);
        assert.equal(statusPacket.value, 0, `${release.version} status packet id`);
        const jsonLength = decodeVarInt(statusFrame, statusPacket.next);
        const status = JSON.parse(new TextDecoder().decode(statusFrame.subarray(jsonLength.next)));
        const adapter = protocolRegistry.resolve("java", release.protocol);
        const expectedProtocol = adapter ? release.protocol : 763;
        assert.equal(status.version.protocol, expectedProtocol, `${release.version} sees a compatible status version`);
        const expectedVersionName = adapter ? adapter.gameVersion : "1.20.1";
        assert.equal(status.version.name, expectedVersionName, `${release.version} sees a compatible status name`);

        const pingFrame = await pingPromise;
        assert.deepEqual(Buffer.from(pingFrame), Buffer.from(concat(Uint8Array.of(1), nonce)), `${release.version} ping echo`);
      } finally {
        client.destroy();
      }
    }
  } finally {
    server.close();
    await once(server, "close");
  }
});

test("native TCP login plays the complete registered Java protocol across its release aliases", async () => {
  const aliases = javaReleaseData.protocols.filter((release) => release.protocol === 763).map((release) => release.version);
  assert.deepEqual(aliases, ["1.20.1", "1.20"]);
  assert.deepEqual(protocolRegistry.resolve("java", 763).releaseVersions, aliases.slice().reverse());

  for (const release of javaReleaseData.protocols.filter((item) => item.protocol === 763)) {
    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    try {
      await once(client, "connect");
      client.write(concatAll(
        makeHandshake(release.protocol, 2),
        encodeFrame(concat(Uint8Array.of(0), encodeString("McsrAliasTest")))
      ));
      const first = await reader.next();
      assert.equal(decodeVarInt(first, 0).value, 2, `${release.version} receives Login Success`);
      const packetIds = [decodeVarInt(first, 0).value];
      for (let index = 0; index < 21; index++) packetIds.push(decodeVarInt(await reader.next(), 0).value);
      assert.ok(packetIds.includes(0x28), `${release.version} receives Join Game`);
      assert.ok(packetIds.includes(0x3c), `${release.version} receives initial position`);
      assert.equal(packetIds.filter((id) => id === 0x24).length, 9, `${release.version} receives nine chunks`);
    } finally {
      client.destroy();
      server.close();
      await once(server, "close");
    }
  }
});

test("native TCP fails closed for every catalogued Java protocol without a play adapter", async () => {
  const protocols = [...new Set(javaReleaseData.protocols.map((release) => release.protocol))];
  assert.equal(protocols.length, 66);
  assert.ok(protocolRegistry.resolve("java", 763));

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  try {
    for (const protocol of protocols.filter((value) => !protocolRegistry.resolve("java", value))) {
      const client = createConnection({ host: "127.0.0.1", port: server.address().port });
      try {
        await once(client, "connect");
        const ended = once(client, "end");
        client.write(concatAll(makeHandshake(protocol, 2), encodeFrame(Uint8Array.of(0))));
        await ended;
      } finally {
        client.destroy();
      }
    }
  } finally {
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes the Java 1.20.2 configuration exchange before entering play", async () => {
  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(764, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString("ModernTcpTest"), deriveJava1201OfflineUuid("ModernTcpTest")
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 764 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
      decodeVarInt(await reader.next(), 0).value], [5, 7, 2], "server sends Registry Data, feature flags, then finish");
    client.write(encodeFrame(Uint8Array.of(2)));
    const packetIds = [];
    for (let index = 0; index < 22; index++) packetIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.ok(packetIds.includes(0x29));
    assert.equal(packetIds.filter((id) => id === 0x25).length, 9);
    assert.ok(packetIds.includes(0x0d), "initial chunks start with a protocol 764 batch");
    assert.ok(packetIds.includes(0x0c), "initial chunks finish with a protocol 764 batch");
    assert.ok(packetIds.includes(0x3e));
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.12.2 protocol 340 encodes legacy chunks and translates metadata block interactions", async () => {
  assert.equal(protocolRegistry.resolve("java", 340).gameVersion, "1.12.2");
  assert.equal(blockStateIds340.source.nativeStateCount, 4096);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.12.2-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "b359be5ecf1334e61985a5f252ec77cc1fb9c10ce389dc4fe649718c7b2bfa82");
  assert.equal(Object.keys(protocolIds340.clientboundFrom763).length, 69);
  assert.equal(Object.keys(protocolIds340.serverboundTo763).length, 31);
  assert.equal(protocolIds340.clientboundFrom763[0x24], 0x20);
  assert.equal(protocolIds340.serverboundTo763[0x1b], 0x2b);
  assert.equal(protocolIds340.serverboundTo763[0x1f], 0x31);
  assert.equal(protocolIds340.serverboundTo763[0x14], 0x1d);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(340, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1122Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds340.clientboundFrom763[sourceId]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.length < 64, "protocol 340 receives initial position");
    assert.equal(decodeVarInt(initialFrames[0], 0).value, 2, "protocol 340 receives Login Success");
    assert.deepEqual(readJava113JoinGame(initialFrames.find((frame) =>
      decodeVarInt(frame, 0).value === nativeClientbound(0x28)), nativeClientbound(0x28)), {
      entityId: 1, gameMode: 1, dimension: 0, difficulty: 2, maxPlayers: 20, levelType: "flat", reducedDebugInfo: false
    });
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9, "protocol 340 receives nine native chunk columns");
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds340.biomes.plains)),
      "protocol 340 chunk sections contain big-endian block states, both light arrays, and biome bytes");

    const putLegacyBlock = (slot, itemId, damage, x) => {
      const slotBody = concatAll(Uint8Array.of(0, slot, (itemId >>> 8) & 0xff, itemId & 0xff, 1,
        (damage >>> 8) & 0xff, damage & 0xff, 0));
      const position = new Uint8Array(8);
      new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, 64, 0), false);
      const placeBody = concatAll(position, encodeVarInt(1), encodeVarInt(0), new Uint8Array(12));
      client.write(concatAll(encodeFrame(concatAll(encodeVarInt(0x1b), slotBody)),
        encodeFrame(concatAll(encodeVarInt(0x1f), placeBody))));
    };
    putLegacyBlock(36, contentIds340.items.stone, 0, 0);
    const stonePlacement = await reader.next();
    assert.equal(readBlockChangeState(stonePlacement, nativeClientbound(0x0a)), blockStateIds340.toProtocol[1]);
    assert.equal(server.worldBlocks["0,65,0"], 1, "legacy stone metadata maps to the canonical stone state");

    putLegacyBlock(36, contentIds340.items.wool, 14, 1);
    const woolPlacement = await reader.next();
    const redWoolState = Number(contentIds340.itemDamageStates[`${contentIds340.items.wool}:14`]);
    assert.ok(Number.isInteger(redWoolState) && redWoolState > 0, "legacy wool metadata resolves to a canonical colored state");
    assert.equal(readBlockChangeState(woolPlacement, nativeClientbound(0x0a)), blockStateIds340.toProtocol[redWoolState]);
    assert.equal(server.worldBlocks["1,65,0"], redWoolState, "legacy block metadata is retained in the shared world");

    const breakPosition = new Uint8Array(8);
    new DataView(breakPosition.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(0x14), encodeVarInt(2), breakPosition, Uint8Array.of(1))));
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0,
      "protocol 340 can break a canonical block without sequence acknowledgements");
    assert.equal(server.worldBlocks["0,65,0"], 0);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.11 protocol 315 uses its native schema and excludes the 1.11.1 iron nugget", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 315).releaseVersions, ["1.11"]);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.11-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "85ef5199dcc37713a07f43c45af1bb16f45d050fde712816dd1fd7131fe79b71");
  assert.equal(protocolIds315.source.protocolVersion, 315);
  assert.equal(Object.keys(protocolIds315.clientboundFrom763).length, 65);
  assert.equal(Object.keys(protocolIds315.serverboundTo763).length, 29);
  assert.equal(contentIds315.items.iron_nugget, undefined);
  assert.equal(contentIds316.items.iron_nugget, 452);

  const keepAlive = translateJava1201PacketTo315(encodeFrame(concatAll(
    encodeVarInt(0x23), new Uint8Array([0, 0, 0, 0, 0, 0, 0x30, 0x39])
  )));
  assert.equal(readFramedPacketId(keepAlive), 0x1f);
  assert.equal(decodeVarInt(packetBody(keepAlive), 0).value, 12345);

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let stage = "connect";
  let initialFrames = [];
  try {
    await once(client, "connect");
    stage = "initial world frames";
    client.write(concatAll(makeHandshake(315, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java111Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds315.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds315.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)));
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9);
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds315.biomes.plains)));

    stage = "keep-alive reply";
    const keepAliveFrame = await reader.next(1000);
    const keepAliveId = decodeVarInt(keepAliveFrame, decodeVarInt(keepAliveFrame, 0).next);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));

    const slot = Uint8Array.of(0, 36, 0, contentIds315.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concatAll(position, encodeVarInt(1), encodeVarInt(0), new Uint8Array(12));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)), slot)),
      encodeFrame(concat(encodeVarInt(nativeServerbound(0x31)), place))
    ));
    stage = "block placement";
    const placed = await reader.next();
    const woolState = Number(contentIds315.itemDamageStates[`${contentIds315.items.wool}:14`]);
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), Number(blockStateIds316.toProtocol[woolState]));
    assert.equal(server.worldBlocks["0,65,0"], woolState);

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(2), dig, Uint8Array.of(1))));
    stage = "block breaking";
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0);
    assert.equal(server.worldBlocks["0,65,0"], 0);
  } catch (error) {
    throw new Error(`protocol 315 failed during ${stage} after packets ${initialFrames?.map((frame) => decodeVarInt(frame, 0).value.toString(16)).join(",") ?? "none"}: ${error.message}`, { cause: error });
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.11.1 and 1.11.2 protocol 316 use native IDs, legacy chunks, and VarInt keep-alives", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 316).releaseVersions, ["1.11.1", "1.11.2"]);
  assert.equal(blockStateIds316.source.nativeStateCount, 4096);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.11.2-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "995abb2898d0c21ca01f5ea26618a862ffde8388872f674ef796d7034f9496fb");
  assert.equal(protocolIds316.source.schemaBasisProtocol, 315);
  assert.equal(protocolIds316.source.packetIdsVerifiedAgainstProtocol, 316);
  assert.equal(Object.keys(protocolIds316.clientboundFrom763).length, 65);
  assert.equal(Object.keys(protocolIds316.serverboundTo763).length, 29);
  assert.ok(protocolIds316.ignoredServerboundIds.includes(5), "unsupported transaction confirmations are ignored");
  assert.equal(protocolIds316.clientboundFrom763[0x24], 0x20, "316 chunk packet uses its registered map_chunk ID");
  assert.equal(protocolIds316.clientboundFrom763[0x23], 0x1f, "316 keep-alive uses its registered ID");

  const nativeKeepAlive = translateJava1201PacketTo316(encodeFrame(concatAll(
    encodeVarInt(0x23), new Uint8Array([0, 0, 0, 0, 0, 0, 0x30, 0x39])
  )));
  assert.equal(readFramedPacketId(nativeKeepAlive), 0x1f);
  assert.equal(decodeVarInt(packetBody(nativeKeepAlive), 0).value, 12345,
    "protocol 316 serializes keep-alive IDs as signed VarInts");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(316, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1112Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds316.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds316.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)),
      "protocol 316 receives native Join Game");
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9, "protocol 316 receives nine native chunk columns");
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds316.biomes.plains)),
      "protocol 316 chunks carry legacy states, light, and biome bytes");

    const keepAlive = await reader.next(1000);
    assert.equal(decodeVarInt(keepAlive, 0).value, nativeClientbound(0x23));
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    assert.notEqual(keepAliveId.value, 0);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));

    const slot = Uint8Array.of(0, 36, 0, contentIds316.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concatAll(position, encodeVarInt(1), encodeVarInt(0), new Uint8Array(12));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(protocolIds316.ignoredServerboundIds[0]), Uint8Array.of(0, 0, 0, 0))),
      encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)), slot)),
      encodeFrame(concat(encodeVarInt(nativeServerbound(0x31)), place))
    ));
    const placed = await reader.next();
    const woolState = Number(contentIds316.itemDamageStates[`${contentIds316.items.wool}:14`]);
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), Number(blockStateIds316.toProtocol[woolState]));
    assert.equal(server.worldBlocks["0,65,0"], woolState, "1.11 wool metadata becomes canonical shared state");

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(2), dig, Uint8Array.of(1))));
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0,
      "protocol 316 breaks blocks without sequence acknowledgements");
    assert.equal(server.worldBlocks["0,65,0"], 0);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.9.3 and 1.9.4 protocol 110 translates byte cursors and legacy living spawns", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 110).releaseVersions, ["1.9.3", "1.9.4"]);
  assert.equal(blockStateIds110.source.nativeStateCount, 4096);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.9.4-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "28af57d90fc002c3496fa5a679c7b9569bbd2eaee140e846c0afb3427dd8d2ae");
  assert.equal(Object.keys(protocolIds110.clientboundFrom763).length, 65);
  assert.equal(Object.keys(protocolIds110.serverboundTo763).length, 29);
  assert.ok(protocolIds110.ignoredServerboundIds.includes(5));
  assert.equal(protocolIds110.clientboundFrom763[0x23], 0x1f);

  const translatedTitle = (id, body) => translateJava1201PacketTo110(encodeFrame(concat(encodeVarInt(id), body)));
  const title = packetBody(translatedTitle(0x5f, encodeString("{\"text\":\"MCSR\"}")));
  assert.equal(decodeVarInt(title, 0).value, 0, "protocol 110 uses its native title action enum");
  assert.equal(readProtocolString(title, decodeVarInt(title, 0).next).value, "{\"text\":\"MCSR\"}");
  const subtitle = packetBody(translatedTitle(0x5d, encodeString("{\"text\":\"Research\"}")));
  assert.equal(decodeVarInt(subtitle, 0).value, 1);
  const titleTimes = packetBody(translatedTitle(0x60, new Uint8Array([0, 0, 0, 5, 0, 0, 0, 40, 0, 0, 0, 5])));
  assert.equal(decodeVarInt(titleTimes, 0).value, 2);
  assert.deepEqual([...titleTimes.subarray(1)], [0, 0, 0, 5, 0, 0, 0, 40, 0, 0, 0, 5]);
  assert.equal(decodeVarInt(packetBody(translatedTitle(0x0e, Uint8Array.of(0))), 0).value, 3,
    "clear without reset maps to the legacy clear action");
  assert.equal(decodeVarInt(packetBody(translatedTitle(0x0e, Uint8Array.of(1))), 0).value, 4,
    "clear with reset maps to the legacy reset action");
  const actionBarFrame = translatedTitle(0x46, encodeString("{\"text\":\"Ready\"}"));
  assert.equal(readFramedPacketId(actionBarFrame), protocolIds110.specialClientbound.chat);
  const actionBar = packetBody(actionBarFrame);
  assert.equal(readProtocolString(actionBar, 0).value, "{\"text\":\"Ready\"}");
  assert.equal(actionBar.at(-1), 2, "legacy chat position 2 displays action-bar content");
  const collectedFrame = translatedTitle(0x67, concatAll(encodeVarInt(17), encodeVarInt(4), encodeVarInt(64)));
  assert.equal(readFramedPacketId(collectedFrame), protocolIds110.clientboundFrom763[0x67]);
  const collectedBody = packetBody(collectedFrame);
  const collectedEntity = decodeVarInt(collectedBody, 0);
  const collectorEntity = decodeVarInt(collectedBody, collectedEntity.next);
  assert.equal(collectedEntity.value, 17);
  assert.equal(collectorEntity.value, 4);
  assert.equal(collectorEntity.next, collectedBody.length,
    "protocol 110 collect packets omit the newer pickup item count field");

  const soundBody = new Uint8Array(2 + 12 + 4 + 4 + 8);
  let soundCursor = 0;
  soundBody.set(encodeVarInt(3), soundCursor); soundCursor += 1;
  soundBody.set(encodeVarInt(4), soundCursor); soundCursor += 1;
  const soundView = new DataView(soundBody.buffer);
  soundView.setInt32(soundCursor, 80, false); soundCursor += 4;
  soundView.setInt32(soundCursor, 520, false); soundCursor += 4;
  soundView.setInt32(soundCursor, -40, false); soundCursor += 4;
  soundView.setFloat32(soundCursor, 0.75, false); soundCursor += 4;
  soundView.setFloat32(soundCursor, 1.0, false); soundCursor += 4;
  soundView.setBigInt64(soundCursor, 123456n, false);
  const nativeSound = translateJava1201PacketTo110(encodeFrame(concat(encodeVarInt(0x62), soundBody)));
  assert.equal(readFramedPacketId(nativeSound), protocolIds110.clientboundFrom763[0x62]);
  assert.equal(packetBody(nativeSound).at(-1), 63,
    "protocol 110 encodes unit sound pitch as 63 and omits the newer sound seed");
  const customSoundBody = concatAll(encodeVarInt(0), encodeString("minecraft:block.amethyst_block.chime"), Uint8Array.of(0),
    encodeVarInt(4), new Uint8Array(12), new Uint8Array([0x3f, 0x40, 0, 0]),
    new Uint8Array([0x3f, 0x80, 0, 0]), new Uint8Array(8));
  const customSound = translateJava1201PacketTo110(encodeFrame(concat(encodeVarInt(0x62), customSoundBody)));
  assert.equal(readFramedPacketId(customSound), protocolIds110.specialClientbound.namedSound,
    "protocol 110 uses its name-based sound packet for registry fallback sound events");
  const customSoundPacket = packetBody(customSound);
  assert.equal(readProtocolString(customSoundPacket, 0).value, "minecraft:block.amethyst_block.chime");
  assert.equal(customSoundPacket.at(-1), 63);

  const nativeKeepAlive = translateJava1201PacketTo110(encodeFrame(concatAll(
    encodeVarInt(0x23), new Uint8Array([0, 0, 0, 0, 0, 0, 0x30, 0x39])
  )));
  assert.equal(readFramedPacketId(nativeKeepAlive), 0x1f);
  assert.equal(decodeVarInt(packetBody(nativeKeepAlive), 0).value, 12345);

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(110, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java194Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds110.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds110.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)),
      "protocol 110 receives native Join Game");
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9);
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds110.biomes.plains)));
    const sheepSpawn = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x01));
    assert.ok(sheepSpawn, "protocol 110 receives native living-entity spawn packets");
    const sheepBody = sheepSpawn.subarray(decodeVarInt(sheepSpawn, 0).next);
    const sheepEntityId = decodeVarInt(sheepBody, 0);
    assert.equal(sheepBody[sheepEntityId.next + 16], contentIds110.entityTypes.sheep,
      "protocol 110 encodes the living entity type as its historical byte field");

    const keepAlive = await reader.next(1000);
    assert.equal(decodeVarInt(keepAlive, 0).value, nativeClientbound(0x23));
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));

    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)],
      "protocol 110 attack input updates sheep health and emits the entity status");
    assert.equal(server.worldEntities[0].health, 7,
      "legacy use-entity attack reaches the authoritative shared entity state");

    const slot = Uint8Array.of(0, 36, 0, contentIds110.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concatAll(position, encodeVarInt(1), encodeVarInt(0), Uint8Array.of(8, 8, 8));
    client.write(concatAll(encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)), slot)),
      encodeFrame(concat(encodeVarInt(nativeServerbound(0x31)), place))));
    const placed = await reader.next();
    const woolState = Number(contentIds110.itemDamageStates[`${contentIds110.items.wool}:14`]);
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), Number(blockStateIds110.toProtocol[woolState]));
    assert.equal(server.worldBlocks["0,65,0"], woolState,
      "protocol 110 byte cursor fields normalize into the shared block interaction state");

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(2), dig, Uint8Array.of(1))));
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.9.2 protocol 109 keeps its own packet IDs and plays through native TCP", async () => {
  assert.equal(protocolRegistry.resolve("java", 109).gameVersion, "1.9.2");
  assert.equal(protocolIds109.source.protocolVersion, 109);
  assert.equal(protocolIds109.specialClientbound.updateSign, 0x46);
  assert.equal(protocolIds109.clientboundFrom763[0x62], 0x47,
    "the protocol 109 update-sign registration shifts the sound packet by one ID");
  assert.equal(Object.keys(protocolIds109.clientboundFrom763).length, 65);
  assert.equal(Object.keys(protocolIds109.serverboundTo763).length, 29);
  assert.ok(protocolIds109.ignoredServerboundIds.includes(5));

  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.9.2-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "b76f3a38f3e5525b440d56b5c840a6d11ef23a1b262f3a401e76704dca24828d");

  const actionBar = translateJava1201PacketTo109(encodeFrame(concat(
    encodeVarInt(0x46), encodeString("{\"text\":\"Ready\"}")
  )));
  assert.equal(readFramedPacketId(actionBar), protocolIds109.specialClientbound.chat);
  assert.equal(packetBody(actionBar).at(-1), 2);
  const soundBody = new Uint8Array(2 + 12 + 4 + 4 + 8);
  soundBody.set(encodeVarInt(3), 0);
  soundBody.set(encodeVarInt(4), 1);
  const soundView = new DataView(soundBody.buffer);
  soundView.setInt32(2, 80, false);
  soundView.setInt32(6, 520, false);
  soundView.setInt32(10, -40, false);
  soundView.setFloat32(14, 0.75, false);
  soundView.setFloat32(18, 1, false);
  soundView.setBigInt64(22, 987654n, false);
  const sound = translateJava1201PacketTo109(encodeFrame(concat(encodeVarInt(0x62), soundBody)));
  assert.equal(readFramedPacketId(sound), 0x47);
  assert.equal(packetBody(sound).at(-1), 63, "protocol 109 pitch uses its historical unsigned byte");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(109, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java192Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds109.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds109.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)),
      "protocol 109 receives native Join Game");
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9);
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds110.biomes.plains)));

    const keepAlive = await reader.next(1000);
    assert.equal(decodeVarInt(keepAlive, 0).value, nativeClientbound(0x23));
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x52));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x1c));
    assert.equal(server.worldEntities[0].health, 7, "protocol 109 attack reaches shared entity state");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.9.1 protocol 108 uses the exact pinned schema and native TCP play path", async () => {
  assert.equal(protocolRegistry.resolve("java", 108).gameVersion, "1.9.1");
  assert.equal(protocolIds108.source.protocolVersion, 108);
  assert.equal(protocolIds108.specialClientbound.updateSign, 0x46);
  assert.equal(protocolIds108.clientboundFrom763[0x62], 0x47);
  assert.equal(Object.keys(protocolIds108.clientboundFrom763).length, 65);
  assert.equal(Object.keys(protocolIds108.serverboundTo763).length, 29);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.9.1-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "b76f3a38f3e5525b440d56b5c840a6d11ef23a1b262f3a401e76704dca24828d");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(108, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java191Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds108.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds108.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    const frames = [];
    while (frames.length < 64) {
      const frame = await reader.next();
      frames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(frames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)));
    assert.equal(frames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24)).length, 9);
    const keepAlive = await reader.next(1000);
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x52));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x1c));
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.7.2–1.7.5 protocol 4 keeps its pre-1.7.6 login profile and native chunks", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 4).releaseVersions, ["1.7.2", "1.7.3", "1.7.4", "1.7.5"]);
  assert.equal(protocolIds4.source.protocolVersion, 4);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.7.5-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "ec78f3565bf5444c6c9e78fc4a268cdd13e1fe243bbba8652b0774e6b98923e4");
  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 5_000 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  const nativeClientbound = (sourceId) => Number(protocolIds4.clientboundFrom763[sourceId]);
  const nativeBody = (frame) => frame.subarray(decodeVarInt(frame, 0).next);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(4, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java175Client")))));
    const frames = [];
    while (frames.length < 64) {
      const frame = await reader.next();
      frames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const loginUuid = readProtocolString(nativeBody(frames[0]), 0).value;
    assert.match(loginUuid, /^[0-9a-f]{32}$/i, "protocol 4 carries the undashed 1.7.5 UUID string");
    const chunks = frames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9);
    const body = nativeBody(chunks[0]);
    const compressedLength = new DataView(body.buffer, body.byteOffset + 13, 4).getInt32(0, false);
    assert.equal(inflateSync(body.subarray(17, 17 + compressedLength)).byteLength,
      16 * (4096 + 3 * 2048) + 256, "protocol 4 uses the full legacy section layout");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.7.6–1.7.10 protocol 5 uses compressed native chunks and playable block interactions", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 5).releaseVersions,
    ["1.7.6", "1.7.7", "1.7.8", "1.7.9", "1.7.10"]);
  assert.equal(protocolIds5.source.protocolVersion, 5);
  assert.equal(Object.keys(protocolIds5.clientboundFrom763).length, 53);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.7.10-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "7e15a38660faed1797a22a8de029eaa9ee80a922f441fd960831e68304fe40fa");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 5_000 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  const nativeClientbound = (sourceId) => Number(protocolIds5.clientboundFrom763[sourceId]);
  const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds5.serverboundTo763)
    .find(([, value]) => Number(value) === canonicalId)?.[0]);
  const nativeBody = (frame) => frame.subarray(decodeVarInt(frame, 0).next);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(5, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1710Client")))));
    const frames = [];
    while (frames.length < 64) {
      const frame = await reader.next();
      frames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(frames.length < 64, "protocol 5 receives its initial position");
    const loginSuccess = nativeBody(frames[0]);
    const loginUuid = readProtocolString(loginSuccess, 0);
    assert.match(loginUuid.value, /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i);
    assert.ok(frames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)),
      "protocol 5 receives the native 1.7 Join Game layout");
    const chunks = frames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9, "protocol 5 receives nine full chunk columns");
    for (const frame of chunks) {
      const body = nativeBody(frame);
      assert.equal(body[8], 1, "protocol 5 chunk marks a full column");
      assert.equal(new DataView(body.buffer, body.byteOffset + 9, 2).getUint16(0, false), 0xffff,
        "protocol 5 chunk includes all sixteen sections");
      assert.equal(new DataView(body.buffer, body.byteOffset + 11, 2).getUint16(0, false), 0,
        "current world content fits the legacy block-ID range");
      const compressedLength = new DataView(body.buffer, body.byteOffset + 13, 4).getInt32(0, false);
      const raw = inflateSync(body.subarray(17, 17 + compressedLength));
      assert.equal(raw.byteLength, 16 * (4096 + 3 * 2048) + 256);
      assert.equal(raw.at(-1), 1, "compressed chunk carries the plains biome ID");
    }
    assert.ok(frames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x01)),
      "protocol 5 receives a legacy living-entity spawn");

    const stoneId = 1;
    const creativeSlot = concatAll(Uint8Array.of(0, 36, 0, stoneId, 1, 0, 0, 0));
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)), creativeSlot)));
    const legacyPosition = (x, y, z) => {
      const bytes = new Uint8Array(9);
      const view = new DataView(bytes.buffer);
      view.setInt32(0, x, false); view.setUint8(4, y); view.setInt32(5, z, false);
      return bytes;
    };
    const place = concatAll(legacyPosition(0, 64, 0), Uint8Array.of(1),
      Uint8Array.of(0, stoneId, 1, 0, 0, 0), Uint8Array.of(8, 8, 8));
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x31)), place)));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x0a),
      "protocol 5 receives the placed-block update in its native packet layout");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 5 places a block in shared world state");

    const dig = concatAll(Uint8Array.of(2), legacyPosition(0, 65, 0), Uint8Array.of(1));
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x1d)), dig)));
    const changed = await reader.next();
    assert.equal(decodeVarInt(changed, 0).value, nativeClientbound(0x0a));
    assert.equal(server.worldBlocks["0,65,0"], 0, "protocol 5 breaks the placed block");
    const changedBody = nativeBody(changed);
    assert.equal(new DataView(changedBody.buffer, changedBody.byteOffset, 4).getInt32(0, false), 0);
    assert.equal(changedBody[4], 65);
    assert.equal(new DataView(changedBody.buffer, changedBody.byteOffset + 5, 4).getInt32(0, false), 0);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.8.x protocol 47 uses native chunks, mob metadata, block interactions, and keep-alive", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 47).releaseVersions,
    ["1.8", "1.8.1", "1.8.2", "1.8.3", "1.8.4", "1.8.5", "1.8.6", "1.8.7", "1.8.8", "1.8.9"]);
  assert.equal(protocolIds47.source.protocolVersion, 47);
  assert.equal(Object.keys(protocolIds47.clientboundFrom763).length, 57);
  assert.equal(Object.keys(protocolIds47.serverboundTo763).length, 25);
  assert.equal(blockStateIds47.source.nativeStateCount, 4096);
  assert.equal(contentIds47.biomes.plains, 1);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.8.9-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "299f2e9734215e7c479b9170702cddae8563c0359e65797a542d0066c9e3cfcd");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 1_000 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  const nativeClientbound = (sourceId) => Number(protocolIds47.clientboundFrom763[sourceId]);
  const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds47.serverboundTo763)
    .find(([, value]) => Number(value) === canonicalId)?.[0]);
  const nativeBody = (frame) => frame.subarray(decodeVarInt(frame, 0).next);
  const nextGameplayFrame = async () => {
    while (true) {
      const frame = await reader.next();
      if (decodeVarInt(frame, 0).value !== nativeClientbound(0x23)) return frame;
      const keepAlive = decodeVarInt(frame, decodeVarInt(frame, 0).next);
      client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAlive.value))));
    }
  };
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(47, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java18Client")))));
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.length < 64, "protocol 47 receives its initial position");
    assert.equal(decodeVarInt(initialFrames[0], 0).value, 2, "protocol 47 receives Login Success");
    const join = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28));
    assert.ok(join, "protocol 47 receives native Join Game");
    const joinBody = nativeBody(join);
    assert.equal(joinBody.byteLength, 14);
    assert.equal(new DataView(joinBody.buffer, joinBody.byteOffset).getInt32(0, false), 1);
    assert.equal(joinBody[4], 1);
    assert.equal(new DataView(joinBody.buffer, joinBody.byteOffset).getInt8(5), 0);
    assert.equal(joinBody[6], 2);
    const positionFrame = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x3c));
    assert.equal(nativeBody(positionFrame).byteLength, 33, "protocol 47 position excludes modern teleport bookkeeping");

    const chunkFrames = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunkFrames.length, 9, "protocol 47 receives nine native chunk columns");
    for (const frame of chunkFrames) {
      const body = nativeBody(frame);
      assert.equal(body[8], 1, "protocol 47 chunks mark the full column");
      assert.equal(new DataView(body.buffer, body.byteOffset + 9, 2).getUint16(0, false), 0xffff);
      const length = decodeVarInt(body, 11);
      assert.equal(length.value, 16 * (4096 * 2 + 2048 + 2048) + 256);
      assert.equal(length.next + length.value, body.byteLength);
    }
    const sheepSpawn = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x01));
    assert.ok(sheepSpawn, "protocol 47 receives the sheep spawn packet");
    assert.equal(nativeBody(sheepSpawn).at(-1), 0x7f, "protocol 47 living spawn uses the 1.8 metadata terminator");

    const keepAlive = await reader.next();
    assert.equal(decodeVarInt(keepAlive, 0).value, nativeClientbound(0x23));
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    assert.notEqual(keepAliveId.value, 0);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));

    const stoneId = contentIds47.items.stone;
    const creativeSlot = concatAll(Uint8Array.of(0, 36, (stoneId >>> 8) & 0xff, stoneId & 0xff, 1, 0, 0, 0));
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)), creativeSlot)));
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const placeBody = concatAll(position, Uint8Array.of(1), Uint8Array.of((stoneId >>> 8) & 0xff, stoneId & 0xff, 1, 0, 0, 0),
      Uint8Array.of(8, 8, 8));
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x31)), placeBody)));
    const placed = await nextGameplayFrame();
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), Number(blockStateIds47.toProtocol[1]));
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 47 places a shared stone block");

    const digPosition = new Uint8Array(8);
    new DataView(digPosition.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(2), digPosition, Uint8Array.of(1))));
    assert.equal(readBlockChangeState(await nextGameplayFrame(), nativeClientbound(0x0a)), 0,
      "protocol 47 breaks blocks without a sequence field");
    assert.equal(server.worldBlocks["0,65,0"], 0);

    const legacySlotPacket = (itemId) => encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)),
      Uint8Array.of(0, 36, (itemId >>> 8) & 0xff, itemId & 0xff, 1, 0, 0, 0)));
    client.write(legacySlotPacket(contentIds47.items.shears));
    client.write(concatAll(
      encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
        encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(2), new Uint8Array(12))),
      encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
        encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(0)))
    ));
    const shearedMetadata = await nextGameplayFrame();
    assert.equal(decodeVarInt(shearedMetadata, 0).value, nativeClientbound(0x52),
      "protocol 47 interact-at with shears reaches sheep interaction logic");
    const shearedBody = nativeBody(shearedMetadata);
    const shearedTarget = decodeVarInt(shearedBody, 0);
    assert.equal(shearedTarget.value, server.worldEntities[0].entityId);
    assert.equal(shearedBody[shearedTarget.next], 17, "1.8 sheep shearing is encoded as metadata index 17/type 0");
    assert.equal(shearedBody[shearedTarget.next + 1], 0x10);
    assert.equal(shearedBody.at(-1), 0x7f);
    assert.equal(server.worldEntities[0].sheared, true);

    client.write(legacySlotPacket(contentIds47.items.wheat));
    client.write(concatAll(
      encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)), encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(0))),
      encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)), encodeVarInt(server.worldEntities[1].entityId), encodeVarInt(0)))
    ));
    const breedingFrames = [await nextGameplayFrame(), await nextGameplayFrame(), await nextGameplayFrame()];
    assert.deepEqual(breedingFrames.map((frame) => decodeVarInt(frame, 0).value),
      [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)],
      "protocol 47 receives breeding hearts, baby spawn, and baby metadata");
    const babyFrame = breedingFrames[1];
    assert.equal(nativeBody(babyFrame).at(-1), 0x7f, "protocol 47 baby spawn uses the native metadata terminator");
    assert.equal(server.worldEntities.length, 3);
    assert.equal(server.worldEntities[2].baby, true);

    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1))));
    const metadataId = nativeClientbound(0x52);
    let metadata;
    while (!metadata) {
      const frame = await nextGameplayFrame();
      if (decodeVarInt(frame, 0).value === metadataId) metadata = frame;
    }
    const metadataBody = nativeBody(metadata);
    const target = decodeVarInt(metadataBody, 0);
    assert.equal(target.value, server.worldEntities[0].entityId);
    assert.equal(metadataBody[target.next], (3 << 5) | 9, "1.8 health uses packed metadata type and index");
    assert.equal(new DataView(metadataBody.buffer, metadataBody.byteOffset + target.next + 1).getFloat32(0, false), 7);
    assert.equal(metadataBody.at(-1), 0x7f);
    assert.equal(server.worldEntities[0].health, 7, "protocol 47 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.9 protocol 107 preserves its signed-byte Join Game dimension field", async () => {
  assert.equal(protocolRegistry.resolve("java", 107).gameVersion, "1.9");
  assert.equal(protocolIds107.source.protocolVersion, 107);
  assert.equal(protocolIds107.specialClientbound.updateSign, 0x46);
  assert.equal(protocolIds107.clientboundFrom763[0x62], 0x47);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.9-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "5a7416bd561ee4f9f6fafeb35cfb0803d2053219f21723983795c64d541ab5bf");

  const nativeJoin = translateJava1201PacketTo107(encodeFrame(concatAll(
    encodeVarInt(0x28), new Uint8Array([0, 0, 0, 73])
  )));
  const nativeJoinBody = packetBody(nativeJoin);
  assert.equal(nativeJoinBody.byteLength, 14);
  assert.equal(new DataView(nativeJoinBody.buffer, nativeJoinBody.byteOffset).getInt32(0, false), 73);
  assert.equal(nativeJoinBody[4], 1);
  assert.equal(new DataView(nativeJoinBody.buffer, nativeJoinBody.byteOffset).getInt8(5), 0);
  assert.equal(nativeJoinBody[6], 2);

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(107, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java19Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds107.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds107.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    const frames = [];
    while (frames.length < 64) {
      const frame = await reader.next();
      frames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const join = frames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28));
    assert.ok(join);
    assert.equal(join[decodeVarInt(join, 0).next + 6], 2);
    assert.equal(frames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24)).length, 9);
    const keepAlive = await reader.next(1000);
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x52));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x1c));
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.10 through 1.10.2 protocol 210 translates byte cursors and legacy living spawns", async () => {
  assert.deepEqual(protocolRegistry.resolve("java", 210).releaseVersions, ["1.10", "1.10.1", "1.10.2"]);
  assert.equal(blockStateIds210.source.nativeStateCount, 4096);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.10.2-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "53aff1402988d9c450c69398705f8a91ef67f58c34f7411ff9776a2aef6289cf");
  assert.equal(Object.keys(protocolIds210.clientboundFrom763).length, 65);
  assert.equal(Object.keys(protocolIds210.serverboundTo763).length, 29);
  assert.ok(protocolIds210.ignoredServerboundIds.includes(5));
  assert.equal(protocolIds210.clientboundFrom763[0x23], 0x1f);

  const translatedTitle = (id, body) => translateJava1201PacketTo210(encodeFrame(concat(encodeVarInt(id), body)));
  const title = packetBody(translatedTitle(0x5f, encodeString("{\"text\":\"MCSR\"}")));
  assert.equal(decodeVarInt(title, 0).value, 0, "protocol 210 uses its native title action enum");
  assert.equal(readProtocolString(title, decodeVarInt(title, 0).next).value, "{\"text\":\"MCSR\"}");
  const subtitle = packetBody(translatedTitle(0x5d, encodeString("{\"text\":\"Research\"}")));
  assert.equal(decodeVarInt(subtitle, 0).value, 1);
  const titleTimes = packetBody(translatedTitle(0x60, new Uint8Array([0, 0, 0, 5, 0, 0, 0, 40, 0, 0, 0, 5])));
  assert.equal(decodeVarInt(titleTimes, 0).value, 2);
  assert.deepEqual([...titleTimes.subarray(1)], [0, 0, 0, 5, 0, 0, 0, 40, 0, 0, 0, 5]);
  assert.equal(decodeVarInt(packetBody(translatedTitle(0x0e, Uint8Array.of(0))), 0).value, 3,
    "clear without reset maps to the legacy clear action");
  assert.equal(decodeVarInt(packetBody(translatedTitle(0x0e, Uint8Array.of(1))), 0).value, 4,
    "clear with reset maps to the legacy reset action");
  const actionBarFrame = translatedTitle(0x46, encodeString("{\"text\":\"Ready\"}"));
  assert.equal(readFramedPacketId(actionBarFrame), protocolIds210.specialClientbound.chat);
  const actionBar = packetBody(actionBarFrame);
  assert.equal(readProtocolString(actionBar, 0).value, "{\"text\":\"Ready\"}");
  assert.equal(actionBar.at(-1), 2, "legacy chat position 2 displays action-bar content");
  const collectedFrame = translatedTitle(0x67, concatAll(encodeVarInt(17), encodeVarInt(4), encodeVarInt(64)));
  assert.equal(readFramedPacketId(collectedFrame), protocolIds210.clientboundFrom763[0x67]);
  const collectedBody = packetBody(collectedFrame);
  const collectedEntity = decodeVarInt(collectedBody, 0);
  const collectorEntity = decodeVarInt(collectedBody, collectedEntity.next);
  assert.equal(collectedEntity.value, 17);
  assert.equal(collectorEntity.value, 4);
  assert.equal(collectorEntity.next, collectedBody.length,
    "protocol 210 collect packets omit the newer pickup item count field");

  const nativeKeepAlive = translateJava1201PacketTo210(encodeFrame(concatAll(
    encodeVarInt(0x23), new Uint8Array([0, 0, 0, 0, 0, 0, 0x30, 0x39])
  )));
  assert.equal(readFramedPacketId(nativeKeepAlive), 0x1f);
  assert.equal(decodeVarInt(packetBody(nativeKeepAlive), 0).value, 12345);
  const soundBody210 = new Uint8Array(30);
  soundBody210.set(encodeVarInt(3), 0);
  soundBody210.set(encodeVarInt(4), 1);
  const soundView210 = new DataView(soundBody210.buffer);
  soundView210.setInt32(2, 80, false);
  soundView210.setInt32(6, 520, false);
  soundView210.setInt32(10, -40, false);
  soundView210.setFloat32(14, 0.75, false);
  soundView210.setFloat32(18, 1.0, false);
  soundView210.setBigInt64(22, 123456n, false);
  const nativeSound210 = translateJava1201PacketTo210(encodeFrame(concat(encodeVarInt(0x62), soundBody210)));
  const nativeSoundBody210 = packetBody(nativeSound210);
  assert.equal(nativeSoundBody210.byteLength, 22, "protocol 210 omits the newer sound seed field");
  assert.equal(new DataView(nativeSoundBody210.buffer, nativeSoundBody210.byteOffset).getFloat32(18, false), 1.0,
    "protocol 210 preserves floating-point sound pitch");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(210, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1102Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds210.clientboundFrom763[sourceId]);
    const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds210.serverboundTo763)
      .find(([, value]) => Number(value) === canonicalId)?.[0]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)),
      "protocol 210 receives native Join Game");
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9);
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds210.biomes.plains)));
    const sheepSpawn = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x01));
    assert.ok(sheepSpawn, "protocol 210 receives native living-entity spawn packets");
    const sheepBody = sheepSpawn.subarray(decodeVarInt(sheepSpawn, 0).next);
    const sheepEntityId = decodeVarInt(sheepBody, 0);
    assert.equal(sheepBody[sheepEntityId.next + 16], contentIds210.entityTypes.sheep,
      "protocol 210 encodes the living entity type as its historical byte field");

    const keepAlive = await reader.next(1000);
    assert.equal(decodeVarInt(keepAlive, 0).value, nativeClientbound(0x23));
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x12)), encodeVarInt(keepAliveId.value))));

    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x10)),
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)],
      "protocol 210 attack input updates sheep health and emits the entity status");
    assert.equal(server.worldEntities[0].health, 7,
      "legacy use-entity attack reaches the authoritative shared entity state");

    const slot = Uint8Array.of(0, 36, 0, contentIds210.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concatAll(position, encodeVarInt(1), encodeVarInt(0), Uint8Array.of(8, 8, 8));
    client.write(concatAll(encodeFrame(concat(encodeVarInt(nativeServerbound(0x2b)), slot)),
      encodeFrame(concat(encodeVarInt(nativeServerbound(0x31)), place))));
    const placed = await reader.next();
    const woolState = Number(contentIds210.itemDamageStates[`${contentIds210.items.wool}:14`]);
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), Number(blockStateIds210.toProtocol[woolState]));
    assert.equal(server.worldBlocks["0,65,0"], woolState,
      "protocol 210 byte cursor fields normalize into the shared block interaction state");

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(2), dig, Uint8Array.of(1))));
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.12 protocol 335 uses shifted packet IDs, ignored crafting input, and VarInt keep-alives", async () => {
  assert.equal(protocolRegistry.resolve("java", 335).gameVersion, "1.12");
  assert.equal(blockStateIds335.source.nativeStateCount, 4096);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.12-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "074ad04477e4f77830a2c8ad2c2219c1b143ffc384bc7d0c082286a792d8f6d3");
  assert.equal(Object.keys(protocolIds335.clientboundFrom763).length, 68);
  assert.equal(Object.keys(protocolIds335.serverboundTo763).length, 30);
  assert.ok(protocolIds335.ignoredServerboundIds.includes(1), "1.12 recipe-grid packet is safely ignored");
  assert.notDeepEqual(protocolIds335.clientboundFrom763, protocolIds338.clientboundFrom763,
    "protocol 335 preserves its earlier packet IDs instead of reusing protocol 338 IDs");

  const nativeKeepAlive = translateJava1201PacketTo335(encodeFrame(concatAll(
    encodeVarInt(0x23), new Uint8Array([0, 0, 0, 0, 0, 0, 0x30, 0x39])
  )));
  assert.equal(readFramedPacketId(nativeKeepAlive), Number(protocolIds335.clientboundFrom763[0x23]));
  assert.equal(decodeVarInt(packetBody(nativeKeepAlive), 0).value, 12345);

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(335, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java112Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds335.clientboundFrom763[sourceId]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)));
    const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(chunks.length, 9);
    assert.ok(chunks.every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds335.biomes.plains)));

    const keepAlive = await reader.next(1000);
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    assert.notEqual(keepAliveId.value, 0);
    client.write(encodeFrame(concat(encodeVarInt(0x0c), encodeVarInt(keepAliveId.value))));
    client.write(encodeFrame(concat(encodeVarInt(0x01), Uint8Array.of(0))));
    const slot = Uint8Array.of(0, 36, 0, contentIds335.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concatAll(encodeVarInt(0x1f), position, encodeVarInt(1), encodeVarInt(0), new Uint8Array(12));
    client.write(concat(encodeFrame(concat(encodeVarInt(0x1b), slot)), encodeFrame(place)));
    const placed = await reader.next();
    const packetId = decodeVarInt(placed, 0);
    assert.equal(packetId.value, nativeClientbound(0x0a));
    const nativeState = contentIds335.itemDamageStates[`${contentIds335.items.wool}:14`];
    assert.equal(decodeVarInt(placed, packetId.next + 8).value, blockStateIds335.toProtocol[nativeState]);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.12.1 protocol 338 uses its native schema and VarInt keep-alive layout", async () => {
  assert.equal(protocolRegistry.resolve("java", 338).gameVersion, "1.12.1");
  assert.equal(blockStateIds338.source.nativeStateCount, 4096);
  const schema = readFileSync(new URL("../src/core/data/protocol-schemas/java-1.12.1-protocol.json", import.meta.url));
  assert.equal(createHash("sha256").update(schema).digest("hex"),
    "08bd44847ca3003ddf9018a7e21f780a3e7505368fa53b47aeeedcf25e6af962");
  assert.equal(Object.keys(protocolIds338.clientboundFrom763).length, 69);
  assert.equal(Object.keys(protocolIds338.serverboundTo763).length, 31);
  assert.equal(protocolIds338.clientboundFrom763[0x23], 0x1f);
  assert.equal(protocolIds338.serverboundTo763[0x0b], 0x12);
  assert.deepEqual(protocolIds338.clientboundFrom763, protocolIds340.clientboundFrom763);
  assert.deepEqual(protocolIds338.serverboundTo763, protocolIds340.serverboundTo763);

  const nativeKeepAlive = translateJava1201PacketTo338(encodeFrame(concatAll(
    encodeVarInt(0x23), new Uint8Array([0, 0, 0, 0, 0, 0, 0x30, 0x39])
  )));
  assert.equal(readFramedPacketId(nativeKeepAlive), 0x1f);
  assert.equal(decodeVarInt(packetBody(nativeKeepAlive), 0).value, 12345,
    "Java 1.12.1 serializes its keep-alive ID as a signed VarInt");

  const server = createTcpServer({ host: "127.0.0.1", port: 0, keepAliveIntervalMs: 40 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(338, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1121Client")))));
    const nativeClientbound = (sourceId) => Number(protocolIds338.clientboundFrom763[sourceId]);
    const initialFrames = [];
    while (initialFrames.length < 64) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    assert.ok(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28)));
    assert.equal(initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24)).length, 9);
    assert.ok(initialFrames.filter((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24))
      .every((frame) => readJava1122Chunk(frame, nativeClientbound(0x24), contentIds338.biomes.plains)));

    const keepAlive = await reader.next(1000);
    assert.equal(decodeVarInt(keepAlive, 0).value, 0x1f);
    const keepAliveId = decodeVarInt(keepAlive, decodeVarInt(keepAlive, 0).next);
    assert.notEqual(keepAliveId.value, 0);
    client.write(encodeFrame(concat(encodeVarInt(0x0b), encodeVarInt(keepAliveId.value))));

    const slot = Uint8Array.of(0, 36, 0, contentIds338.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    client.write(concatAll(encodeFrame(concat(encodeVarInt(0x1b), slot)),
      encodeFrame(concatAll(encodeVarInt(0x1f), position, encodeVarInt(1), encodeVarInt(0), new Uint8Array(12)))));
    const placed = await reader.next();
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)),
      blockStateIds338.toProtocol[contentIds338.itemDamageStates[`${contentIds338.items.wool}:14`]],
      "protocol 338 accepts its VarInt keep-alive reply and places metadata-aware wool");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("Java 1.13, 1.13.1 and 1.13.2 use native chunk, join and multiplayer interaction layouts", async () => {
  const targets = [
    [393, "1.13", protocolIds393, contentIds393, blockStateIds393, translateJava1201PacketTo393,
      "765df79825add71a7995baf6771b238482c9bddd0d710f06d3b042ea400fe998"],
    [401, "1.13.1", protocolIds401, contentIds401, blockStateIds401, translateJava1201PacketTo401,
      "01c3ffb68abae98dfa71e8d5f5281b156c44776fe04e91bf762c755ab18c56d6"],
    [404, "1.13.2", protocolIds404, contentIds404, blockStateIds404, translateJava1201PacketTo404,
      "78e0588ef06f3563df8f161948083ce4e1a4ea26b98fa3746fa86a9c17176819"]
  ];
  for (const [protocolVersion, gameVersion, protocolIds, contentIds, blockStateIds, translate, schemaSha] of targets) {
    const schema = readFileSync(new URL(`../src/core/data/protocol-schemas/java-${gameVersion}-protocol.json`, import.meta.url));
    assert.equal(createHash("sha256").update(schema).digest("hex"), schemaSha,
      `Java ${gameVersion} protocol schema matches the committed snapshot`);
    assert.equal(protocolRegistry.resolve("java", protocolVersion).gameVersion, gameVersion);
    assert.equal(blockStateIds.source.nativeStateCount, protocolVersion === 393 || protocolVersion === 401 ? 8582 : 8599);
    assert.ok(Number.isInteger(contentIds.items.acacia_button));
    assert.equal(protocolIds.clientboundFrom763[0x24], 0x22, "chunk packet ID follows the historical Play registration");
    assert.equal(protocolIds.clientboundFrom763[0x28], 0x25, "Join Game packet ID follows the historical Play registration");
    assert.equal(protocolIds.serverboundTo763[0x29], 0x31, "block placement maps to the shared interaction handler");

    const respawn = translate(encodeFrame(concatAll(
      encodeVarInt(0x41), encodeString("minecraft:overworld"), encodeString("mcsr:overworld"),
      new Uint8Array(8), Uint8Array.of(1, 0xff, 0, 1, 0)
    )));
    assert.equal(readFramedPacketId(respawn), 0x38);
    assert.deepEqual([...packetBody(respawn)], [0, 0, 0, 0, 2, 1, 4, 102, 108, 97, 116],
      `${gameVersion} respawn includes dimension, difficulty, game mode, and level type`);

    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    let modernClient;
    try {
      await once(client, "connect");
      client.write(concatAll(makeHandshake(protocolVersion, 2),
        encodeFrame(concat(Uint8Array.of(0), encodeString(`Java${protocolVersion}Client`)))));
      const nativeClientbound = (sourceId) => Number(protocolIds.clientboundFrom763[sourceId]);
      const initialFrames = [];
      while (initialFrames.length < 64) {
        const frame = await reader.next();
        initialFrames.push(frame);
        let packetId;
        try { packetId = decodeVarInt(frame, 0).value; }
        catch (error) {
          throw new Error(`${gameVersion} received malformed frame ${Buffer.from(frame.subarray(0, 12)).toString("hex")}`, { cause: error });
        }
        if (packetId === nativeClientbound(0x3c)) break;
      }
      assert.ok(initialFrames.length < 64, `${gameVersion} reaches initial player position`);
      assert.equal(decodeVarInt(initialFrames[0], 0).value, 2, `${gameVersion} receives Login Success`);
      const joinId = nativeClientbound(0x28);
      assert.deepEqual(readJava113JoinGame(initialFrames.find((frame) => decodeVarInt(frame, 0).value === joinId), joinId), {
        entityId: 1, gameMode: 1, dimension: 0, difficulty: 2, maxPlayers: 20, levelType: "flat", reducedDebugInfo: false
      });
      const chunkId = nativeClientbound(0x24);
      const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === chunkId);
      assert.equal(chunks.length, 9, `${gameVersion} receives nine native chunk packets`);
      assert.ok(chunks.every((frame) => readJava113Chunk(frame, chunkId, contentIds.biomes.plains)),
        `${gameVersion} chunk packets contain 16 packed sections, block/sky light, and 256 biome samples`);
      assert.equal(initialFrames.some((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x27)), false,
        "Java 1.13 carries light arrays inside Chunk Data");

      if (protocolVersion !== 404) continue;

      modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
      const modernReader = createFrameReader(modernClient);
      await once(modernClient, "connect");
      modernClient.write(concatAll(makeHandshake(763, 2),
        encodeFrame(concat(Uint8Array.of(0), encodeString("JavaCross1201")))));
      let modernPositionSeen = false;
      for (let index = 0; index < 48 && !modernPositionSeen; index++) {
        modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
      }
      assert.equal(modernPositionSeen, true, "protocol 763 joins the same 1.13.2 multiplayer world");
      assert.equal(decodeVarInt(await reader.next(), 0).value, 0x30, "1.13.2 receives the shared player-info event");
      const legacyPlayerSpawn = await reader.next();
      assert.equal(decodeVarInt(legacyPlayerSpawn, 0).value, 0x05, "1.13.2 receives the shared player spawn event");
      assert.equal(legacyPlayerSpawn.at(-1), 0xff, "legacy player spawn has the required empty metadata terminator");
      assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x3a);
      assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03);

      const nativeServerbound = (canonicalId) => Number(Object.entries(protocolIds.serverboundTo763)
        .find(([, targetId]) => Number(targetId) === canonicalId)?.[0]);
      const buttonItem = contentIds.items.acacia_button;
      const nativeButtonState = contentIds.itemBlockStates[buttonItem];
      const canonicalButtonState = Number(blockStateIds.toCanonical[nativeButtonState]);
      const position = new Uint8Array(8);
      new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
      const blockPlace = concatAll(encodeVarInt(nativeServerbound(0x31)), position, encodeVarInt(1),
        encodeVarInt(0), new Uint8Array(12));
      client.write(concatAll(makeProtocol1152CreativeSlotPacket(nativeServerbound(0x2b), 36, buttonItem),
        encodeFrame(blockPlace)));
      const placed = await reader.next();
      assert.equal(decodeVarInt(placed, 0).value, 0x0b, "1.13.2 receives its native Block Change packet after placement");
      assert.equal(readBlockChangeState(placed, 0x0b), nativeButtonState);
      assert.equal(readBlockChangeState(await modernReader.next()), canonicalButtonState,
        "the 1.20.1 client sees the same placed block state");

      const breakPosition = new Uint8Array(8);
      new DataView(breakPosition.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
      client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(2),
        breakPosition, Uint8Array.of(1))));
      const broken = await reader.next();
      assert.equal(decodeVarInt(broken, 0).value, 0x0b);
      assert.equal(readBlockChangeState(broken, 0x0b), 0, "1.13.2 can break the placed block");
      assert.equal(readBlockChangeState(await modernReader.next()), 0,
        "the 1.20.1 client receives the same multiplayer block break");
      assert.equal(server.worldBlocks["0,65,0"], 0);
    } finally {
      client.destroy();
      modernClient?.destroy();
      server.close();
      await once(server, "close");
    }
  }
});

test("native TCP completes Java 1.14 through 1.17.1 legacy world and gameplay paths", async () => {
  for (const [version, sha256] of [
    ["1.14", "df013d78291fd36bd0bb0fcdfc78669540ab2c444fc528ebe993472b79110065"],
    ["1.14.1", "df013d78291fd36bd0bb0fcdfc78669540ab2c444fc528ebe993472b79110065"],
    ["1.14.2", "df013d78291fd36bd0bb0fcdfc78669540ab2c444fc528ebe993472b79110065"],
    ["1.14.3", "2bce5cd98f1f08191ca1a6c613ee137ba5d558d680999a0d7ab262f0fbf6c550"],
    ["1.14.4", "9da6f2c819123aee8afe16b1396ecaa57d89ae90d6ff77fd83bec5f2465554d2"]
  ]) {
    const schema = readFileSync(new URL(`../src/core/data/protocol-schemas/java-${version}-protocol.json`, import.meta.url));
    assert.equal(createHash("sha256").update(schema).digest("hex"), sha256,
      `Java ${version} schema snapshot matches its pinned SHA-256`);
  }
  assert.equal(protocolIds490.source.protocolVersion, 490);
  assert.match(protocolIds490.source.reference, /d0d0fe2b1dc6ab4c65554cb734270872b72dadd6/);
  assert.equal(Object.keys(protocolIds490.clientboundFrom763).length, 82);
  assert.equal(Object.keys(protocolIds490.serverboundTo763).length, 46);
  assert.equal(protocolIds490.clientboundFrom763[0x06], undefined,
    "Java 1.14.3 omits the digging acknowledgement added by protocol 498");
  const protocol498WithoutDigAck = { ...protocolIds498.clientboundFrom763 };
  delete protocol498WithoutDigAck[0x06];
  assert.deepEqual(protocolIds490.clientboundFrom763, protocol498WithoutDigAck,
    "1.14.3 packet IDs match 1.14.4 apart from its new digging acknowledgement");
  assert.deepEqual(protocolIds490.serverboundTo763, protocolIds498.serverboundTo763,
    "1.14.3 serverbound packet IDs match the 1.14.4 patch-line schema");
  for (const [version, protocolIds] of [["1.14", protocolIds477], ["1.14.1", protocolIds480],
    ["1.14.2", protocolIds485]]) {
    assert.equal(protocolIds.source.protocolVersion, ({ "1.14": 477, "1.14.1": 480, "1.14.2": 485 })[version]);
    assert.deepEqual(protocolIds.clientboundFrom763, protocolIds490.clientboundFrom763,
      `${version} clientbound adapter follows its pinned packet ID schema`);
    assert.deepEqual(protocolIds.serverboundTo763, protocolIds490.serverboundTo763,
      `${version} serverbound adapter follows its pinned packet ID schema`);
  }
  assert.equal(playRegistrations498.source.protocolVersion, 498);
  assert.equal(playRegistrations498.source.serverSha1, "3dc3d84a581f14691199cf6831b71ed1296a9fdf");
  assert.equal(playRegistrations498.source.mappingsSha1, "c604a623b416a88a844979a6c55862c8a97510a9");
  assert.equal(playRegistrations498.clientbound.length, 93);
  assert.equal(playRegistrations498.serverbound.length, 46);
  assert.equal(registeredPacketId(playRegistrations498.clientbound, "ClientboundLoginPacket"), 0x25);
  assert.equal(registeredPacketId(playRegistrations498.clientbound, "ClientboundLevelChunkPacket"), 0x21);
  assert.equal(registeredPacketId(playRegistrations498.clientbound, "ClientboundLightUpdatePacket"), 0x24);
  assert.equal(registeredPacketId(playRegistrations498.clientbound, "ClientboundRespawnPacket"), 0x3a);
  assert.equal(registeredPacketId(playRegistrations498.serverbound, "ServerboundPlayerActionPacket"), 0x1a);
  assert.equal(registeredPacketId(playRegistrations498.serverbound, "ServerboundUseItemOnPacket"), 0x2c);
  assert.equal(registeredPacketId(playRegistrations498.serverbound, "ServerboundSetCreativeModeSlotPacket"), 0x26);
  assert.equal(Number(protocolIds498.clientboundFrom763[0x28]), 0x25);
  assert.equal(Number(protocolIds498.clientboundFrom763[0x24]), 0x21);
  assert.equal(Number(protocolIds498.clientboundFrom763[0x27]), 0x24);
  const respawn1144 = translateJava1201PacketTo498(encodeFrame(concatAll(
    encodeVarInt(0x41), encodeString("minecraft:overworld"), encodeString("mcsr:overworld"),
    new Uint8Array(8), Uint8Array.of(1, 0xff, 0, 1, 0)
  )));
  assert.equal(readFramedPacketId(respawn1144), 0x3a);
  assert.deepEqual([...packetBody(respawn1144)], [0, 0, 0, 0, 1, 4, 102, 108, 97, 116],
    "respawn converts to the Java 1.14.4 dimension/game-mode/level-type layout");
  for (const [protocolVersion, protocolIds, registrations] of [
    [573, protocolIds573, playRegistrations573], [575, protocolIds575, playRegistrations575],
    [578, protocolIds578, playRegistrations578]
  ]) {
    assert.equal(registrations.source.protocolVersion, protocolVersion);
    assert.equal(registrations.clientbound.length, 93);
    assert.equal(registrations.serverbound.length, 46);
    assert.equal(registeredPacketId(registrations.clientbound, "ClientboundLoginPacket"), 0x26);
    assert.equal(registeredPacketId(registrations.clientbound, "ClientboundLevelChunkPacket"), 0x22);
    assert.equal(registeredPacketId(registrations.clientbound, "ClientboundLightUpdatePacket"), 0x25);
    assert.equal(registeredPacketId(registrations.serverbound, "ServerboundPlayerActionPacket"), 0x1a);
    assert.equal(registeredPacketId(registrations.serverbound, "ServerboundUseItemOnPacket"), 0x2c);
    assert.deepEqual(protocolIds.serverboundTo763, protocolIds578.serverboundTo763,
      `protocol ${protocolVersion} maps exact native PLAY IDs`);
    assert.deepEqual(protocolIds.clientboundFrom763, protocolIds578.clientboundFrom763,
      `protocol ${protocolVersion} maps exact outbound PLAY IDs`);
  }
  assert.equal(playRegistrations573.source.serverSha1, "e9f105b3c5c7e85c7b445249a93362a22f62442d");
  assert.equal(playRegistrations573.source.mappingsSha1, "25ff0e2b1104b8f06fe55b7675dd11b05c72f5f4");
  assert.equal(playRegistrations575.source.serverSha1, "4d1826eebac84847c71a77f9349cc22afd0cf0a1");
  assert.equal(playRegistrations575.source.mappingsSha1, "3a818e8d2f85b4a1ca6a35bac57be84e81d907a7");
  assert.equal(playRegistrations578.clientbound.length, 93);
  assert.equal(playRegistrations578.serverbound.length, 46);
  assert.equal(registeredPacketId(playRegistrations578.clientbound, "ClientboundLoginPacket"), 0x26);
  assert.equal(registeredPacketId(playRegistrations578.clientbound, "ClientboundLevelChunkPacket"), 0x22);
  assert.equal(registeredPacketId(playRegistrations578.clientbound, "ClientboundLightUpdatePacket"), 0x25);
  assert.equal(registeredPacketId(playRegistrations578.clientbound, "ClientboundBlockUpdatePacket"), 0x0c);
  assert.equal(registeredPacketId(playRegistrations578.clientbound, "ClientboundRespawnPacket"), 0x3b);
  assert.equal(registeredPacketId(playRegistrations578.serverbound, "ServerboundPlayerActionPacket"), 0x1a);
  assert.equal(registeredPacketId(playRegistrations578.serverbound, "ServerboundUseItemOnPacket"), 0x2c);
  assert.equal(registeredPacketId(playRegistrations578.serverbound, "ServerboundSetCreativeModeSlotPacket"), 0x26);
  assert.equal(registeredPacketId(playRegistrations578.serverbound, "ServerboundInteractPacket"), 0x0e);
  assert.equal(Number(protocolIds578.clientboundFrom763[0x28]), 0x26);
  assert.equal(Number(protocolIds578.clientboundFrom763[0x24]), 0x22);
  assert.equal(Number(protocolIds578.clientboundFrom763[0x27]), 0x25);
  assert.equal(Number(protocolIds578.serverboundTo763[0x1a]), 0x1d);
  assert.equal(Number(protocolIds578.serverboundTo763[0x2c]), 0x31);
  const translatedRespawn = translateJava1201PacketTo578(encodeFrame(concatAll(
    encodeVarInt(0x41), encodeString("minecraft:overworld"), encodeString("mcsr:overworld"),
    new Uint8Array(8), Uint8Array.of(1, 0xff, 0, 1, 0)
  )));
  assert.equal(readFramedPacketId(translatedRespawn), 0x3b);
  assert.deepEqual([...packetBody(translatedRespawn)], [0, 0, 0, 0, ...new Array(8).fill(0), 1, 4, 102, 108, 97, 116],
    "respawn is converted to the Java 1.15.x integer dimension and level-type layout");
  const targets = [
    [477, "1.14", protocolIds477, contentIds498, blockStateIds498, translateJava1201PacketTo477],
    [480, "1.14.1", protocolIds480, contentIds498, blockStateIds498, translateJava1201PacketTo480],
    [485, "1.14.2", protocolIds485, contentIds498, blockStateIds498, translateJava1201PacketTo485],
    [490, "1.14.3", protocolIds490, contentIds498, blockStateIds498, translateJava1201PacketTo490],
    [490, "1.14.3", protocolIds490, contentIds498, blockStateIds498, translateJava1201PacketTo490],
    [498, "1.14.4", protocolIds498, contentIds498, blockStateIds498, translateJava1201PacketTo498],
    [573, "1.15", protocolIds573, contentIds578, blockStateIds578, translateJava1201PacketTo573],
    [575, "1.15.1", protocolIds575, contentIds578, blockStateIds578, translateJava1201PacketTo575],
    [578, "1.15.2", protocolIds578, contentIds578, blockStateIds578, translateJava1201PacketTo578],
    [735, "1.16", protocolIds735, contentIds735, blockStateIds735, translateJava1201PacketTo735],
    [736, "1.16.1", protocolIds736, contentIds736, blockStateIds736, translateJava1201PacketTo736],
    [751, "1.16.2", protocolIds751, contentIds751, blockStateIds751, translateJava1201PacketTo751],
    [753, "1.16.3", protocolIds753, contentIds753, blockStateIds753, translateJava1201PacketTo753],
    [754, "1.16.5", protocolIds754, contentIds754, blockStateIds754, translateJava1201PacketTo754],
    [755, "1.17", protocolIds755, contentIds755, blockStateIds755, translateJava1201PacketTo755],
    [756, "1.17.1", protocolIds756, contentIds756, blockStateIds756, translateJava1201PacketTo756]
  ];
  for (const [protocolVersion, protocolIds, translate] of [
    [573, protocolIds573, translateJava1201PacketTo573],
    [575, protocolIds575, translateJava1201PacketTo575],
    [578, protocolIds578, translateJava1201PacketTo578],
    [735, protocolIds735, translateJava1201PacketTo735],
    [736, protocolIds736, translateJava1201PacketTo736],
    [751, protocolIds751, translateJava1201PacketTo751],
    [753, protocolIds753, translateJava1201PacketTo753], [754, protocolIds754, translateJava1201PacketTo754]
  ]) {
    const effect = translate(encodeFrame(concatAll(
      encodeVarInt(0x6c), encodeVarInt(321), encodeVarInt(4), Uint8Array.of(2), encodeVarInt(200), Uint8Array.of(1)
    )));
    assert.equal(readFramedPacketId(effect), Number(protocolIds.clientboundFrom763[0x6c]));
    const effectBody = packetBody(effect);
    const effectEntity = decodeVarInt(effectBody, 0);
    assert.equal(effectBody[effectEntity.next], 4, `protocol ${protocolVersion} encodes the effect ID as a byte`);
    assert.equal(decodeVarInt(effectBody, effectEntity.next + 1).value, 2,
      `protocol ${protocolVersion} keeps effect amplifier and duration aligned`);
    const remove = translate(encodeFrame(concatAll(encodeVarInt(0x3f), encodeVarInt(321), encodeVarInt(4))));
    assert.deepEqual([...packetBody(remove)], [...encodeVarInt(321), 4]);
  }
  for (const [protocolVersion, gameVersion, protocolIds, contentIds, blockStateIds] of targets) {
    assert.deepEqual(javaReleaseData.protocols.filter((item) => item.protocol === protocolVersion)
      .map((item) => item.version).sort(), protocolVersion === 754 ? ["1.16.4", "1.16.5"] : [gameVersion]);
    assert.deepEqual(protocolRegistry.resolve("java", protocolVersion).releaseVersions,
      protocolVersion === 754 ? ["1.16.4", "1.16.5"] : [gameVersion]);
    assert.equal(Object.keys(protocolIds.serverboundTo763).length,
      protocolVersion <= 578 ? 46 : protocolVersion <= 736 ? 47 : 48);
    assert.equal(Object.keys(blockStateIds.toCanonical).length, protocolVersion <= 498 ? 11271 : protocolVersion <= 578 ? 11337 :
      protocolVersion <= 736 ? 17104 : protocolVersion <= 754 ? 17112 : 20342);
    assert.equal(blockStateIds.source.unionStateCount, canonicalBlockStates.states.length);
    const nativeClientbound = (sourceId) => Number(protocolIds.clientboundFrom763[sourceId]);
    const nativeServerbound = (sourceId) => {
      const mapping = Object.entries(protocolIds.serverboundTo763).find(([, targetId]) => Number(targetId) === sourceId);
      assert.ok(mapping, `protocol ${protocolVersion} maps protocol 763 serverbound packet ${sourceId}`);
      return Number(mapping[0]);
    };

    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    let modernClient;
    try {
      await once(client, "connect");
      client.write(concatAll(makeHandshake(protocolVersion, 2),
        encodeFrame(concat(Uint8Array.of(0), encodeString(`Java${protocolVersion}Client`)))));
      const initialFrames = [];
      while (initialFrames.length < 64) {
        const frame = await reader.next();
        initialFrames.push(frame);
        if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
      }
      assert.ok(initialFrames.length < 64, `protocol ${protocolVersion} receives initial position`);
      assert.equal(initialFrames[0] && decodeVarInt(initialFrames[0], 0).value, 2,
        `protocol ${protocolVersion} enters Play after Login Success`);
      if (protocolVersion <= 498) {
        const joinPacket = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28));
        assert.deepEqual(readJava1144JoinGame(joinPacket, nativeClientbound(0x28)), {
          entityId: 1, gameMode: 1, dimension: 0, maxPlayers: 20, levelType: "flat", viewDistance: 2,
          reducedDebugInfo: false
        }, `Java ${gameVersion} receives its exact native Join Game layout`);
      } else if (protocolVersion <= 578) {
        const joinPacket = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28));
        assert.deepEqual(readJava115JoinGame(joinPacket, nativeClientbound(0x28)), {
          entityId: 1, gameMode: 1, dimension: 0, seed: 0n, maxPlayers: 20, levelType: "flat",
          viewDistance: 2, reducedDebugInfo: false, enableRespawnScreen: true
        }, `Java ${gameVersion} receives its exact legacy Join Game layout`);
        assert.equal(contentIds.biomes.plains, 1, `Java ${gameVersion} chunk biome uses the verified 1.15.x registry ID`);
      }
      const chunkId = nativeClientbound(0x24);
      const lightId = nativeClientbound(0x27);
      const chunks = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === chunkId);
      const lights = initialFrames.filter((frame) => decodeVarInt(frame, 0).value === lightId);
      if (protocolVersion <= 754) {
        const positionFrame = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x3c));
        const positionPacketId = decodeVarInt(positionFrame, 0);
        assert.equal(positionFrame.byteLength - positionPacketId.next, 34,
          "protocol 754 position has no later dismountVehicle field");
      }
      assert.equal(chunks.length, 9, `protocol ${protocolVersion} receives nine 16-section chunks`);
      assert.equal(lights.length, 9, `protocol ${protocolVersion} receives a separate light packet for each chunk`);
      const chunkShape = protocolVersion <= 754 ? readJava116Chunk(chunks[0], chunkId, protocolVersion) : readLegacy117Chunk(chunks[0], chunkId);
      assert.deepEqual(chunkShape, { sectionMask: 0xffff, biomeSamples: protocolVersion <= 498 ? 256 : 1024, sectionCount: 16 });
      assert.equal(protocolVersion <= 754 ? readJava116Light(lights[0], lightId, protocolVersion) : readLegacy117Light(lights[0], lightId),
        true, "legacy light masks and 17 sky arrays are fully framed");

      modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
      const modernReader = createFrameReader(modernClient);
      await once(modernClient, "connect");
      modernClient.write(concatAll(makeHandshake(763, 2),
        encodeFrame(concat(Uint8Array.of(0), encodeString(`Java1201For${protocolVersion}`)))));
      let modernPositionSeen = false;
      for (let index = 0; index < 40 && !modernPositionSeen; index++) {
        modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
      }
      assert.equal(modernPositionSeen, true, "protocol 763 joins the same legacy-version room");
      assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x3a));
      assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x03));
      assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x3a);
      assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03);

      const moved = new Uint8Array(25);
      new DataView(moved.buffer).setFloat64(0, 2.5, false);
      new DataView(moved.buffer).setFloat64(8, 65, false);
      new DataView(moved.buffer).setFloat64(16, 0.5, false);
      moved[24] = 1;
      client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x14)), moved)));
      assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x68, "legacy movement reaches protocol 763");

      const buttonItem = contentIds.items.acacia_button;
      const nativeState = contentIds.itemBlockStates[buttonItem];
      const canonicalState = Number(blockStateIds.toCanonical[nativeState]);
      const runtimeState = Number(blockStateIds763.toProtocol[canonicalState]);
      client.write(concatAll(protocolVersion <= 578
        ? makeProtocol1152CreativeSlotPacket(nativeServerbound(0x2b), 36, buttonItem)
        : makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, buttonItem),
        makeProtocol758BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1)));
      const placed = await reader.next();
      assert.equal(decodeVarInt(placed, 0).value, nativeClientbound(0x0a));
      assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), nativeState);
      assert.equal(readBlockChangeState(await modernReader.next()), runtimeState);

      const position = new Uint8Array(8);
      new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
      client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(0), position, Uint8Array.of(1))));
      if (protocolVersion < 498) {
        assert.equal(protocolIds.clientboundFrom763[0x06], undefined,
          `Java ${gameVersion} has no acknowledge-player-digging packet`);
      } else {
        const acknowledgement = await reader.next();
        assert.equal(decodeVarInt(acknowledgement, 0).value, nativeClientbound(0x06));
        const ackBody = acknowledgement.subarray(decodeVarInt(acknowledgement, 0).next);
        const ackState = decodeVarInt(ackBody, 8);
        const ackAction = decodeVarInt(ackBody, ackState.next);
        assert.equal(ackState.value, 0);
        assert.equal(ackAction.value, 0);
        assert.equal(ackBody.at(-1), 1, "old protocol digging acknowledgement reports the creative break");
      }
      assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0);
      assert.equal(readBlockChangeState(await modernReader.next()), 0);

      client.write(concatAll(protocolVersion <= 578
        ? makeProtocol1152EntityInteractAtPacket(nativeServerbound(0x10), server.worldEntities[0].entityId)
        : new Uint8Array(0),
        protocolVersion <= 578
        ? makeProtocol1152CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds.items.wheat)
        : makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds.items.wheat),
        protocolVersion <= 578
          ? makeProtocol1152EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[0].entityId)
          : makeProtocol758EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[0].entityId),
        protocolVersion <= 578
          ? makeProtocol1152EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[1].entityId)
          : makeProtocol758EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[1].entityId)));
      assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
        decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)],
      `protocol ${protocolVersion} receives sheep breeding events`);
      assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value,
        decodeVarInt(await modernReader.next(), 0).value], [0x1c, 0x01, 0x52]);
      if (protocolVersion <= 578) {
        client.write(makeProtocol1152EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
        assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
          [nativeClientbound(0x52), nativeClientbound(0x1c)], "Java 1.15.x attack action updates sheep health and status");
        assert.equal(server.worldEntities[0].health, 7);
      }
    } finally {
      client.destroy();
      modernClient?.destroy();
      server.close();
      await once(server, "close");
    }
  }
});

test("native TCP completes Java 1.18 and 1.18.1 protocol 757 login, world interaction, and protocol-specific effect payloads", async () => {
  assert.deepEqual(javaReleaseData.protocols.filter((item) => item.protocol === 757).map((item) => item.version).sort(), ["1.18", "1.18.1"]);
  assert.deepEqual(protocolRegistry.resolve("java", 757).releaseVersions, ["1.18", "1.18.1"]);
  assert.equal(Object.keys(protocolIds757.clientboundFrom763).length, 99);
  assert.equal(Object.keys(protocolIds757.serverboundTo763).length, 48);
  assert.equal(Object.keys(blockStateIds757.toCanonical).length, 20342);
  assert.equal(blockStateIds757.source.unionStateCount, canonicalBlockStates.states.length);
  assert.equal(protocolIds757.clientboundFrom763[0x01], 0x02);
  assert.equal(protocolIds757.serverboundTo763[0x03], 0x05);

  const effect = translateJava1201PacketTo757(encodeFrame(concatAll(
    encodeVarInt(0x6c), encodeVarInt(321), encodeVarInt(4), Uint8Array.of(2), encodeVarInt(200), Uint8Array.of(1)
  )));
  assert.equal(readFramedPacketId(effect), 0x65, "entity-effect packet ID maps to protocol 757");
  const effectBody = packetBody(effect);
  const effectEntityId = decodeVarInt(effectBody, 0);
  assert.equal(effectEntityId.value, 321);
  assert.equal(effectBody[effectEntityId.next], 4, "protocol 757 encodes the effect registry ID as one signed byte");
  assert.equal(decodeVarInt(effectBody, effectEntityId.next + 1).value, 2, "effect amplifier remains aligned after the byte conversion");
  const removed = translateJava1201PacketTo757(encodeFrame(concatAll(encodeVarInt(0x3f), encodeVarInt(321), encodeVarInt(4))));
  assert.equal(readFramedPacketId(removed), 0x3b);
  assert.deepEqual([...packetBody(removed)], [...encodeVarInt(321), 4]);

  const nativeClientbound = (sourceId) => Number(protocolIds757.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds757.serverboundTo763).find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 757 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };
  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(757, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1181Client")))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2);
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 757 receives the native NBT dimension Join Game");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9);
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 757 chunk includes trustEdges and complete native light masks");
    assert.equal(initialFrames.at(-1).at(-1), 0, "protocol 757 position includes dismountVehicle=false");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1201For1181")))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    assert.equal(modernPositionSeen, true);
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x3a));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x03));
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x3a);
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03);

    const moved = new Uint8Array(25);
    new DataView(moved.buffer).setFloat64(0, 2.5, false);
    new DataView(moved.buffer).setFloat64(8, 65, false);
    new DataView(moved.buffer).setFloat64(16, 0.5, false);
    moved[24] = 1;
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x14)), moved)));
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x68);

    const buttonItem = contentIds757.items.acacia_button;
    const buttonState = contentIds757.itemBlockStates[buttonItem];
    const canonicalButton = blockStateIds757.toCanonical[buttonState];
    client.write(concatAll(makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, buttonItem),
      makeProtocol758BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1)));
    const placed = await reader.next();
    assert.equal(decodeVarInt(placed, 0).value, nativeClientbound(0x0a));
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), buttonState);
    assert.equal(readBlockChangeState(await modernReader.next()), canonicalButton);

    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(0), position, Uint8Array.of(1))));
    const digAck = await reader.next();
    assert.equal(decodeVarInt(digAck, 0).value, nativeClientbound(0x06));
    const ackBody = digAck.subarray(decodeVarInt(digAck, 0).next);
    const ackState = decodeVarInt(ackBody, 8);
    const ackAction = decodeVarInt(ackBody, ackState.next);
    assert.equal(ackState.value, 0);
    assert.equal(ackAction.value, 0);
    assert.equal(ackBody.at(-1), 1);
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0);
    assert.equal(readBlockChangeState(await modernReader.next()), 0);

    client.write(concatAll(makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds757.items.wheat),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[0].entityId),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[1].entityId)));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
      decodeVarInt(await reader.next(), 0).value], [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)]);
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value,
      decodeVarInt(await modernReader.next(), 0).value], [0x1c, 0x01, 0x52]);
    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)]);
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value], [0x52, 0x1c]);
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.18.2 protocol 758 login, legacy chunks, block edits, breeding, and combat", async () => {
  assert.deepEqual(javaReleaseData.protocols.filter((item) => item.protocol === 758).map((item) => item.version), ["1.18.2"]);
  assert.deepEqual(protocolRegistry.resolve("java", 758).releaseVersions, ["1.18.2"]);
  assert.equal(Object.keys(protocolIds758.clientboundFrom763).length, 99);
  assert.equal(Object.keys(protocolIds758.serverboundTo763).length, 48);
  assert.equal(Object.keys(blockStateIds758.toCanonical).length, blockStateIds758.source.targetStateCount);
  assert.equal(blockStateIds758.source.targetStateCount, 20342);
  assert.equal(blockStateIds758.source.unionStateCount, canonicalBlockStates.states.length);
  assert.equal(protocolIds758.clientboundFrom763[0x01], 0x02, "1.20 mob spawns map to 1.18 living-entity spawns");
  assert.equal(protocolIds758.serverboundTo763[0x03], 0x05, "legacy chat input maps to the runtime chat no-op");
  const nativeClientbound = (sourceId) => Number(protocolIds758.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds758.serverboundTo763).find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 758 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(758, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java1182Client")))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2, "protocol 758 enters Play directly after Login Success");
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 758 receives the NBT dimension Join Game layout");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9,
      "protocol 758 receives all nine native chunk packets");
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 758 chunk includes trustEdges and complete native light masks");
    assert.equal(initialFrames.at(-1).at(-1), 0, "protocol 758 position includes dismountVehicle=false");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concat(
      Uint8Array.of(0), encodeString("Java1201For1182")
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same multiplayer room");
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x3a),
      "protocol 758 receives native legacy player info");
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x03),
      "protocol 758 receives the other player's entity spawn");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x3a,
      "protocol 763 receives protocol 758 player info");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03,
      "protocol 763 receives protocol 758 player spawn");

    const moved = new Uint8Array(25);
    new DataView(moved.buffer).setFloat64(0, 2.5, false);
    new DataView(moved.buffer).setFloat64(8, 65, false);
    new DataView(moved.buffer).setFloat64(16, 0.5, false);
    moved[24] = 1;
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x14)), moved)));
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x68,
      "protocol 763 receives native protocol 758 player movement");

    const buttonItem = contentIds758.items.acacia_button;
    const buttonState = contentIds758.itemBlockStates[buttonItem];
    const canonicalButton = blockStateIds758.toCanonical[buttonState];
    client.write(concatAll(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, buttonItem),
      makeProtocol758BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1)
    ));
    const placed = await reader.next();
    assert.equal(decodeVarInt(placed, 0).value, nativeClientbound(0x0a));
    assert.equal(readBlockChangeState(placed, nativeClientbound(0x0a)), buttonState,
      "protocol 758 receives the official native button state");
    assert.equal(readBlockChangeState(await modernReader.next()), canonicalButton,
      "protocol 763 receives the same canonical button state");
    assert.equal(server.worldBlocks["0,65,0"], canonicalButton);

    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    client.write(encodeFrame(concatAll(encodeVarInt(nativeServerbound(0x1d)), encodeVarInt(0), position, Uint8Array.of(1))));
    const digAck = await reader.next();
    assert.equal(decodeVarInt(digAck, 0).value, 0x08, "protocol 758 receives its pre-sequence dig acknowledgement");
    const ackPacketId = decodeVarInt(digAck, 0);
    const ackBody = digAck.subarray(ackPacketId.next);
    const ackState = decodeVarInt(ackBody, 8);
    const ackAction = decodeVarInt(ackBody, ackState.next);
    assert.equal(ackState.value, 0, "protocol 758 acknowledgement carries the resulting native air state");
    assert.equal(ackAction.value, 0, "protocol 758 acknowledgement echoes the native dig action");
    assert.equal(ackAction.next + 1, ackBody.byteLength, "protocol 758 acknowledgement has no trailing data");
    assert.equal(ackBody.at(-1), 1, "protocol 758 acknowledgement reports a successful creative break");
    assert.equal(readBlockChangeState(await reader.next(), nativeClientbound(0x0a)), 0,
      "protocol 758 receives the native air state after breaking the block");
    assert.equal(readBlockChangeState(await modernReader.next()), 0,
      "protocol 763 receives the same air-state update");
    assert.equal(server.worldBlocks["0,65,0"], 0);

    const wheatItem = contentIds758.items.wheat;
    client.write(concatAll(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, wheatItem),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[0].entityId),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), server.worldEntities[1].entityId)
    ));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
      decodeVarInt(await reader.next(), 0).value],
    [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)],
    "protocol 758 receives breeding hearts, sheep spawn, and baby metadata");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value,
      decodeVarInt(await modernReader.next(), 0).value],
    [0x1c, 0x01, 0x52], "protocol 763 receives the same native sheep interaction result");
    assert.equal(server.worldEntities.length, 3);
    assert.equal(server.worldEntities[2].baby, true);

    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)], "protocol 758 receives sheep metadata and hurt event");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x52, 0x1c], "protocol 763 receives the translated sheep attack");
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.19 protocol 759 login, legacy chunks, player-list translation, block placement, and entity interaction", async () => {
  assert.deepEqual(javaReleaseData.protocols.filter((item) => item.protocol === 759).map((item) => item.version), ["1.19"]);
  assert.deepEqual(protocolRegistry.resolve("java", 759).releaseVersions, ["1.19"]);
  assert.equal(Object.keys(protocolIds759.clientboundFrom763).length, 102);
  assert.equal(Object.keys(protocolIds759.serverboundTo763).length, 49);
  assert.deepEqual(protocolIds759.ignoredServerboundIds, [5], "chat preview is an explicit protocol 759 no-op");
  const nativeClientbound = (sourceId) => Number(protocolIds759.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds759.serverboundTo763)
      .find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 759 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(759, 2), encodeFrame(concat(Uint8Array.of(0), encodeString("Java119Client")))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2, "protocol 759 enters Play directly after Login Success");
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 759 receives native Join Game");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9,
      "protocol 759 receives all nine native chunk packets");
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 759 chunk data contains trustEdges after block entities");
    assert.equal(initialFrames.at(-1).at(-1), 0, "protocol 759 position includes dismountVehicle=false");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concat(
      Uint8Array.of(0), encodeString("Java1201For119")
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same multiplayer room");
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x3a),
      "protocol 759 receives the legacy player-info action packet");
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x03),
      "protocol 759 receives the other player's entity spawn");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x3a,
      "protocol 763 receives protocol 759 player info");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03,
      "protocol 763 receives protocol 759 player spawn");

    const moved = new Uint8Array(25);
    const movedView = new DataView(moved.buffer);
    movedView.setFloat64(0, 2.5, false);
    movedView.setFloat64(8, 65, false);
    movedView.setFloat64(16, 0.5, false);
    moved[24] = 1;
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x14)), moved)));
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x68,
      "protocol 763 receives protocol 759 player movement");

    const itemId = contentIds759.items.acacia_button;
    const nativeStateId = contentIds759.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds759.toCanonical[nativeStateId];
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(protocolIds759.ignoredServerboundIds[0]), Uint8Array.of(0, 0, 0, 1), encodeString("preview"))),
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, itemId),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1, 41)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x06),
      "protocol 759 ignores chat preview and processes the following block action");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, nativeClientbound(0x0a));
    assert.equal(readBlockChangeState(change, nativeClientbound(0x0a)), nativeStateId,
      "protocol 759 receives its official block-state ID");
    assert.equal(readBlockChangeState(await modernReader.next()), canonicalStateId,
      "protocol 763 receives the shared canonical state");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId);

    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)], "protocol 759 receives sheep metadata and hurt event");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x52, 0x1c], "protocol 763 receives the translated sheep interaction");
    assert.equal(server.worldEntities[0].health, 7);

    const modernClosed = once(modernClient, "close");
    modernClient.destroy();
    await modernClosed;
    const removePlayer = await reader.next();
    assert.equal(decodeVarInt(removePlayer, 0).value, nativeClientbound(0x3a),
      "protocol 759 receives the player-list removal packet");
    assert.equal(decodeVarInt(removePlayer, decodeVarInt(removePlayer, 0).next).value, 4,
      "protocol 759 player removal uses its remove_player action enum");
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x3e),
      "protocol 759 destroys the disconnected player entity");
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.19.2 protocol 760 login, legacy chunks, player-list translation, block placement, and entity interaction", async () => {
  assert.deepEqual(javaReleaseData.protocols.filter((item) => item.protocol === 760).map((item) => item.version).sort(), ["1.19.1", "1.19.2"]);
  assert.deepEqual(protocolRegistry.resolve("java", 760).releaseVersions, ["1.19.1", "1.19.2"]);
  assert.equal(Object.keys(protocolIds760.clientboundFrom763).length, 104);
  assert.equal(Object.keys(protocolIds760.serverboundTo763).length, 50);
  assert.deepEqual(protocolIds760.ignoredServerboundIds, [6], "chat preview is an explicit protocol 760 no-op");
  const nativeClientbound = (sourceId) => Number(protocolIds760.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds760.serverboundTo763)
      .find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 760 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    client.write(concatAll(makeHandshake(760, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString("Java1192Client")
    ))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2, "protocol 760 enters Play directly after Login Success");
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 760 receives native Join Game");
    const join = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x28));
    assert.equal(join.at(-1), 0, "protocol 760 Join Game omits the portal-cooldown field");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9,
      "protocol 760 receives all nine native chunk packets");
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 760 chunk data contains trustEdges after block entities");
    assert.equal(initialFrames.at(-1).at(-1), 0, "protocol 760 position packet includes dismountVehicle=false");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString("Java1201For1192")
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same live multiplayer room");
    const p760PlayerInfo = await reader.next();
    assert.equal(decodeVarInt(p760PlayerInfo, 0).value, nativeClientbound(0x3a));
    assert.equal(decodeVarInt(p760PlayerInfo, decodeVarInt(p760PlayerInfo, 0).next).value, 0,
      "protocol 760 player info uses its add_player action enum");
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [nativeClientbound(0x03), 0x3a], "player-list and player-spawn announcements cross the protocol boundary");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x03,
      "protocol 763 receives the protocol 760 player's entity spawn");

    const moved = new Uint8Array(25);
    const movedView = new DataView(moved.buffer);
    movedView.setFloat64(0, 2.5, false);
    movedView.setFloat64(8, 65, false);
    movedView.setFloat64(16, 0.5, false);
    moved[24] = 1;
    client.write(encodeFrame(concat(encodeVarInt(nativeServerbound(0x14)), moved)));
    const movement = await modernReader.next();
    assert.equal(decodeVarInt(movement, 0).value, 0x68, "protocol 763 receives translated protocol 760 movement");
    const movementBodyOffset = decodeVarInt(movement, 0).next;
    const movementEntityId = decodeVarInt(movement, movementBodyOffset);
    assert.equal(new DataView(movement.buffer, movement.byteOffset + movementEntityId.next,
      movement.byteLength - movementEntityId.next).getFloat64(0, false), 2.5,
    "the translated entity teleport carries the protocol 760 player position");

    const itemId = contentIds760.items.acacia_button;
    const nativeStateId = contentIds760.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds760.toCanonical[nativeStateId];
    client.write(concatAll(
      encodeFrame(concatAll(encodeVarInt(6), Uint8Array.of(0, 0, 0, 1), encodeString("preview"))),
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, itemId),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1, 31)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x06),
      "protocol 760 ignores chat preview and processes the following block action");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, nativeClientbound(0x0a));
    assert.equal(readBlockChangeState(change, nativeClientbound(0x0a)), nativeStateId,
      "protocol 760 receives its official block-state ID");
    const modernChange = await modernReader.next();
    assert.equal(readBlockChangeState(modernChange), 8716, "protocol 763 receives the shared canonical state natively");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId);

    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)], "protocol 760 receives sheep metadata and hurt event");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x52, 0x1c], "protocol 763 receives the same shared entity interaction");
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("protocol 760 packet translation covers player-list and legacy Join Game, chunk, light, respawn, sign, and position layouts", () => {
  const lightBody = concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(0x41, 0x42));
  const light = translateJava1201PacketTo760(encodeFrame(concat(encodeVarInt(0x27), lightBody)));
  assert.equal(readFramedPacketId(light), protocolIds760.clientboundFrom763[0x27]);
  assert.deepEqual(packetBody(light), concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(1, 0x41, 0x42)));
  const position = translateJava1201PacketTo760(encodeFrame(concat(encodeVarInt(0x3c), Uint8Array.of(1, 2, 3))));
  assert.deepEqual(packetBody(position), Uint8Array.of(1, 2, 3, 0));
  const respawn = translateJava1201PacketTo760(encodeFrame(concat(encodeVarInt(0x41), Uint8Array.of(0x11, 0x22, 0))));
  assert.deepEqual(packetBody(respawn), Uint8Array.of(0x11, 0x22));
  const coordinates = Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8);
  const multiBlock = translateJava1201PacketTo760(encodeFrame(concatAll(
    encodeVarInt(0x43), coordinates, Uint8Array.of(0x31, 0x32)
  )));
  assert.deepEqual(packetBody(multiBlock), concatAll(coordinates, Uint8Array.of(0), Uint8Array.of(0x31, 0x32)));
  const sign = translateJava1201PacketTo760(encodeFrame(concatAll(
    encodeVarInt(0x31), coordinates, Uint8Array.of(1)
  )));
  assert.deepEqual(packetBody(sign), coordinates);
  const add = translateJava1201PacketTo760(createJava1201PlayerInfoAddPacket({
    uuid: "00000000-0000-0000-0000-000000000001", username: "Protocol760", entityId: 4,
    x: 0, y: 65, z: 0, yaw: 0, pitch: 0
  }));
  assert.equal(readFramedPacketId(add), protocolIds760.clientboundFrom763[0x3a]);
  assert.equal(decodeVarInt(packetBody(add), 0).value, 0);
  const remove = translateJava1201PacketTo760(createJava1201PlayerRemovePacket("00000000-0000-0000-0000-000000000001"));
  assert.equal(readFramedPacketId(remove), protocolIds760.clientboundFrom763[0x3a]);
  assert.equal(decodeVarInt(packetBody(remove), 0).value, 4);
});

test("native TCP completes Java 1.19.3 protocol 761 login, chunks, block placement, and mixed-version entity interaction", async () => {
  const release = javaReleaseData.protocols.find((item) => item.version === "1.19.3");
  assert.equal(release?.protocol, 761);
  assert.equal(protocolRegistry.resolve("java", 761).gameVersion, "1.19.3");
  assert.equal(Object.keys(protocolIds761.clientboundFrom763).length, 107);
  assert.equal(Object.keys(protocolIds761.serverboundTo763).length, 51);
  const nativeClientbound = (sourceId) => Number(protocolIds761.clientboundFrom763[sourceId]);
  const nativeServerbound = (sourceId) => {
    const mapping = Object.entries(protocolIds761.serverboundTo763)
      .find(([, targetId]) => Number(targetId) === sourceId);
    assert.ok(mapping, `protocol 761 has a native serverbound mapping for protocol 763 packet ${sourceId}`);
    return Number(mapping[0]);
  };

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    const username = "Java1193Client";
    client.write(concatAll(makeHandshake(761, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username)
    ))));
    const initialFrames = [];
    while (initialFrames.length < 40) {
      const frame = await reader.next();
      initialFrames.push(frame);
      if (decodeVarInt(frame, 0).value === nativeClientbound(0x3c)) break;
    }
    const initialIds = initialFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(initialIds[0], 2, "protocol 761 enters Play directly after Login Success");
    assert.ok(initialIds.includes(nativeClientbound(0x28)), "protocol 761 receives Join Game");
    assert.equal(initialIds.filter((id) => id === nativeClientbound(0x24)).length, 9,
      "protocol 761 receives all nine native chunk packets");
    const firstChunk = initialFrames.find((frame) => decodeVarInt(frame, 0).value === nativeClientbound(0x24));
    assert.equal(readProtocol762ChunkTrustEdges(firstChunk, nativeClientbound(0x24)), true,
      "protocol 761 chunk data contains trustEdges after block entities");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    const modernName = "Java1201For1193";
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(modernName)
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same live multiplayer room");
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x3a), nativeClientbound(0x03)], "protocol 761 sees the newer peer's player and entity spawn");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x3a, 0x03], "protocol 763 sees the protocol 761 peer's player and entity spawn");

    const itemId = contentIds761.items.acacia_button;
    const nativeStateId = contentIds761.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds761.toCanonical[nativeStateId];
    client.write(concatAll(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, itemId),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 0, 64, 0, 1, 31)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, nativeClientbound(0x06),
      "protocol 761 receives its block sequence acknowledgement");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, nativeClientbound(0x0a), "protocol 761 receives native block update");
    assert.equal(readBlockChangeState(change, nativeClientbound(0x0a)), nativeStateId,
      "protocol 761 receives its official state ID");
    const modernChange = await modernReader.next();
    assert.equal(decodeVarInt(modernChange, 0).value, 0x0a, "protocol 763 receives the shared block update");
    assert.equal(readBlockChangeState(modernChange), 8716, "protocol 763 receives its native acacia-button state ID");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId, "both clients share the canonical world state");

    client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [nativeClientbound(0x52), nativeClientbound(0x1c)], "protocol 761 receives sheep metadata and hurt event");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x52, 0x1c], "protocol 763 receives the same entity interaction");
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.19.4 protocol 762 login, legacy chunks, and native block placement", async () => {
  const release = javaReleaseData.protocols.find((item) => item.version === "1.19.4");
  assert.equal(release?.protocol, 762);
  assert.equal(protocolRegistry.resolve("java", 762).gameVersion, "1.19.4");
  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  let modernClient;
  try {
    await once(client, "connect");
    const username = "Java1194Client";
    client.write(concatAll(makeHandshake(762, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username)
    ))));
    const frames = [];
    while (frames.length < 40) {
      const frame = await reader.next();
      frames.push(frame);
      if (decodeVarInt(frame, 0).value === 0x3c) break;
    }
    const packetIds = frames.map((frame) => decodeVarInt(frame, 0).value);
    assert.equal(packetIds[0], 2, "protocol 762 enters Play directly after Login Success");
    assert.equal(packetIds.filter((id) => id === 0x24).length, 9, "protocol 762 receives nine native chunk packets");
    const join = frames.find((frame) => decodeVarInt(frame, 0).value === 0x28);
    assert.ok(join, "protocol 762 receives Join Game");
    assert.equal(join.at(-1), 0, "protocol 762 Join Game ends at the optional death-location flag");
    const chunk = frames.find((frame) => decodeVarInt(frame, 0).value === 0x24);
    assert.equal(readProtocol762ChunkTrustEdges(chunk), true, "legacy chunk layout includes trustEdges before light masks");

    modernClient = createConnection({ host: "127.0.0.1", port: server.address().port });
    const modernReader = createFrameReader(modernClient);
    await once(modernClient, "connect");
    const modernName = "Java1201RoomPeer";
    modernClient.write(concatAll(makeHandshake(763, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(modernName)
    ))));
    let modernPositionSeen = false;
    for (let index = 0; index < 40 && !modernPositionSeen; index++) {
      modernPositionSeen = decodeVarInt(await modernReader.next(), 0).value === 0x3c;
    }
    assert.equal(modernPositionSeen, true, "protocol 763 joins the same live multiplayer room");
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [0x3a, 0x03], "protocol 762 receives the protocol 763 peer's player and entity entries");
    assert.deepEqual([decodeVarInt(await modernReader.next(), 0).value, decodeVarInt(await modernReader.next(), 0).value],
      [0x3a, 0x03], "protocol 763 receives the protocol 762 peer's player and entity entries");

    const itemId = contentIds762.items.acacia_button;
    const nativeStateId = contentIds762.itemBlockStates[itemId];
    const canonicalStateId = blockStateIds762.toCanonical[nativeStateId];
    client.write(concatAll(
      makeProtocol762CreativeSlotPacket(36, itemId),
      makeProtocol762BlockPlacePacket(0, 64, 0, 1, 31)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x06, "protocol 762 receives its block sequence acknowledgement");
    const change = await reader.next();
    assert.equal(decodeVarInt(change, 0).value, 0x0a, "protocol 762 receives a native block update");
    assert.equal(readBlockChangeState(change), nativeStateId, "outbound block update uses the official protocol 762 state ID");
    const modernChange = await modernReader.next();
    assert.equal(decodeVarInt(modernChange, 0).value, 0x0a, "protocol 763 receives the mixed-version block update");
    assert.equal(readBlockChangeState(modernChange), 8716, "protocol 763 receives its native acacia-button state ID");
    assert.equal(server.worldBlocks["0,65,0"], canonicalStateId, "placement mutates the shared canonical world");

    client.write(makeProtocol762EntityAttackPacket(server.worldEntities[0].entityId));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x52, "protocol 762 receives sheep metadata after an attack");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x1c, "protocol 762 receives the sheep hurt event");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x52, "protocol 763 receives the same sheep metadata");
    assert.equal(decodeVarInt(await modernReader.next(), 0).value, 0x1c, "protocol 763 receives the same hurt event");
    assert.equal(server.worldEntities[0].health, 7, "the sheep transition is shared across both protocol clients");
  } finally {
    client.destroy();
    modernClient?.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.20.3 and 1.20.4 protocol 765 configuration and play entry", async () => {
  const aliases = javaReleaseData.protocols.filter((release) => release.protocol === 765)
    .map((release) => release.version).sort((left, right) => left.localeCompare(right));
  assert.deepEqual(aliases, ["1.20.3", "1.20.4"]);
  assert.deepEqual(protocolRegistry.resolve("java", 765).releaseVersions, aliases);

  for (const release of javaReleaseData.protocols.filter((item) => item.protocol === 765)) {
    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    try {
      await once(client, "connect");
      client.write(concatAll(makeHandshake(765, 2), encodeFrame(concatAll(
        Uint8Array.of(0), encodeString(`Java${release.version.replaceAll(".", "")}`),
        deriveJava1201OfflineUuid(`Java${release.version.replaceAll(".", "")}`)
      ))));
      assert.equal(decodeVarInt(await reader.next(), 0).value, 2, `${release.version} receives Login Success`);
      client.write(encodeFrame(Uint8Array.of(3)));
      assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value,
        decodeVarInt(await reader.next(), 0).value], [5, 8, 2], `${release.version} receives 765 configuration packets`);
      client.write(encodeFrame(Uint8Array.of(2)));
      const packetIds = [];
      for (let index = 0; index < 22; index++) packetIds.push(decodeVarInt(await reader.next(), 0).value);
      assert.ok(packetIds.includes(0x29), `${release.version} receives Join Game`);
      assert.ok(packetIds.includes(0x5b), `${release.version} receives update health, not entity equipment`);
      assert.ok(packetIds.includes(0x60), `${release.version} receives simulation distance, not a team packet`);
      assert.equal(packetIds.filter((id) => id === 0x25).length, 9, `${release.version} receives nine chunks`);
      assert.ok(packetIds.includes(0x0d), `${release.version} opens a chunk batch`);
      assert.ok(packetIds.includes(0x0c), `${release.version} finishes a chunk batch`);
      assert.ok(packetIds.includes(0x3e), `${release.version} receives initial position`);
    } finally {
      client.destroy();
      server.close();
      await once(server, "close");
    }
  }
});

test("protocol 762 packet IDs match 763 while its changed Play payload fields are translated", () => {
  assert.equal(Object.keys(protocolIds762.clientboundFrom763).length, 111);
  assert.equal(Object.keys(protocolIds762.serverboundTo763).length, 51);
  assert.ok(Object.entries(protocolIds762.clientboundFrom763).every(([source, target]) => Number(source) === target));
  assert.ok(Object.entries(protocolIds762.serverboundTo763).every(([source, target]) => Number(source) === target));

  const lightBody = concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(0x41, 0x42));
  const light = translateJava1201PacketTo762(encodeFrame(concat(encodeVarInt(0x27), lightBody)));
  assert.deepEqual(packetBody(light), concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(1, 0x41, 0x42)),
    "protocol 762 Update Light carries its trustEdges byte");

  const respawnBody = Uint8Array.of(0x11, 0x22, 0);
  assert.deepEqual(packetBody(translateJava1201PacketTo762(encodeFrame(concat(encodeVarInt(0x41), respawnBody)))),
    respawnBody.subarray(0, 2), "protocol 762 Respawn omits portal cooldown");

  const coordinates = Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8);
  const records = Uint8Array.of(0x31, 0x32);
  const multiBlock = translateJava1201PacketTo762(encodeFrame(concatAll(
    encodeVarInt(0x43), coordinates, records
  )));
  assert.deepEqual(packetBody(multiBlock), concatAll(coordinates, Uint8Array.of(0), records),
    "protocol 762 Multi Block Change carries suppressLightUpdates");

  const sign = translateJava1201PacketTo762(encodeFrame(concatAll(
    encodeVarInt(0x31), coordinates, Uint8Array.of(1)
  )));
  assert.deepEqual(packetBody(sign), coordinates, "protocol 762 Open Sign omits the front-text flag");
});

test("protocol 761 packet IDs and legacy Play payloads translate from the shared 763 representation", () => {
  assert.equal(Object.keys(protocolIds761.clientboundFrom763).length, 107);
  assert.equal(Object.keys(protocolIds761.serverboundTo763).length, 51);
  assert.equal(protocolIds761.clientboundFrom763[0x24], 0x20, "protocol 761 has its native map-chunk ID");
  assert.equal(protocolIds761.clientboundFrom763[0x0a], 0x09, "protocol 761 has its native block-change ID");
  assert.equal(protocolIds761.serverboundTo763[0x0f], 0x10, "protocol 761 entity interactions map by packet name");

  const lightBody = concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(0x41, 0x42));
  const light = translateJava1201PacketTo761(encodeFrame(concat(encodeVarInt(0x27), lightBody)));
  assert.equal(readFramedPacketId(light), protocolIds761.clientboundFrom763[0x27]);
  assert.deepEqual(packetBody(light), concatAll(encodeVarInt(3), encodeVarInt(-2), Uint8Array.of(1, 0x41, 0x42)),
    "protocol 761 Update Light carries its trustEdges byte");

  const respawnBody = Uint8Array.of(0x11, 0x22, 0);
  const respawn = translateJava1201PacketTo761(encodeFrame(concat(encodeVarInt(0x41), respawnBody)));
  assert.equal(readFramedPacketId(respawn), protocolIds761.clientboundFrom763[0x41]);
  assert.deepEqual(packetBody(respawn), respawnBody.subarray(0, 2), "protocol 761 Respawn omits portal cooldown");

  const coordinates = Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8);
  const records = Uint8Array.of(0x31, 0x32);
  const multiBlock = translateJava1201PacketTo761(encodeFrame(concatAll(
    encodeVarInt(0x43), coordinates, records
  )));
  assert.equal(readFramedPacketId(multiBlock), protocolIds761.clientboundFrom763[0x43]);
  assert.deepEqual(packetBody(multiBlock), concatAll(coordinates, Uint8Array.of(0), records),
    "protocol 761 Multi Block Change carries suppressLightUpdates");

  const sign = translateJava1201PacketTo761(encodeFrame(concatAll(
    encodeVarInt(0x31), coordinates, Uint8Array.of(1)
  )));
  assert.equal(readFramedPacketId(sign), protocolIds761.clientboundFrom763[0x31]);
  assert.deepEqual(packetBody(sign), coordinates, "protocol 761 Open Sign omits the front-text flag");
});

test("native TCP completes Java 1.20.5 and 1.20.6 protocol 766 gameplay interactions", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 766);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.20.5", "1.20.6"]);
  assert.deepEqual(protocolRegistry.resolve("java", 766).releaseVersions, ["1.20.5", "1.20.6"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1205Client";
    client.write(concatAll(makeHandshake(766, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 766 receives Login Success");
    assert.equal(loginSuccess.at(-1), 1, "protocol 766 Login Success includes strict error handling");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.20.6" }],
      "protocol 766 requests the matching core pack");
    client.write(makeKnownPacksResponse()); // 1.20.5 reports no matching 1.20.6 core pack
    const configurationIds = [];
    for (let index = 0; index < 10; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [7, 7, 7, 7, 7, 7, 7, 7, 12, 3],
      "protocol 766 receives each configuration registry followed by feature flags and finish");

    client.write(encodeFrame(Uint8Array.of(3)));
    const playFrames = [];
    for (let index = 0; index < 22; index++) playFrames.push(await reader.next());
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(0x2b), "protocol 766 receives the current Join Game schema");
    assert.ok(playIds.includes(0x5d), "protocol 766 receives update health, not entity equipment");
    assert.ok(playIds.includes(0x62), "protocol 766 receives simulation distance, not a team packet");
    assert.equal(playIds.filter((id) => id === 0x27).length, 9, "protocol 766 receives nine chunks");
    assert.ok(playIds.includes(0x54), "protocol 766 receives the translated view position");
    assert.ok(playIds.includes(0x56), "protocol 766 receives the translated spawn position");
    assert.ok(playIds.includes(0x40), "protocol 766 receives the translated player position");

    const joinFrame = playFrames[playIds.indexOf(0x2b)];
    const join = joinFrame.subarray(decodeVarInt(joinFrame, 0).next);
    assert.equal(new DataView(join.buffer, join.byteOffset, 4).getInt32(0, false), 1);
    assert.equal(join[4], 0, "protocol 766 Join Game is not hardcore");
    const worlds = decodeVarInt(join, 5);
    assert.equal(worlds.value, 1);
    const worldKey = readProtocolString(join, worlds.next);
    assert.equal(worldKey.value, "minecraft:overworld");
    let joinCursor = worldKey.next;
    for (const expected of [20, 2, 2]) {
      const value = decodeVarInt(join, joinCursor);
      assert.equal(value.value, expected);
      joinCursor = value.next;
    }
    assert.deepEqual([...join.subarray(joinCursor, joinCursor + 3)], [0, 1, 0]);
    joinCursor += 3;
    const dimensionId = decodeVarInt(join, joinCursor);
    assert.equal(dimensionId.value, 0);
    const currentWorld = readProtocolString(join, dimensionId.next);
    assert.equal(currentWorld.value, "minecraft:overworld");
    joinCursor = currentWorld.next + 8;
    assert.deepEqual([...join.subarray(joinCursor, joinCursor + 6)], [1, 0xff, 0, 1, 0, 0]);
    joinCursor += 5;
    const portalCooldown = decodeVarInt(join, joinCursor);
    assert.equal(portalCooldown.value, 0);
    assert.equal(join[portalCooldown.next], 0, "offline protocol 766 session does not enforce secure chat");
    assert.equal(portalCooldown.next + 1, join.byteLength);

    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x32), creativeSlot)),
      makeProtocol766BlockPlacePacket(0, 64, 0, 1, 71)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x05, "protocol 766 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x09, "protocol 766 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 766 creative stack places a shared stone block");

    client.write(makeProtocol766EntityAttackPacket(server.worldEntities[0].entityId));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x58, "protocol 766 receives sheep metadata after attack");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x1f, "protocol 766 receives entity hurt status");
    assert.equal(server.worldEntities[0].health, 7, "protocol 766 entity attack updates shared authoritative health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21 and 1.21.1 protocol 767 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 767);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21", "1.21.1"]);
  assert.deepEqual(protocolRegistry.resolve("java", 767).releaseVersions, ["1.21", "1.21.1"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1211Client";
    client.write(concatAll(makeHandshake(767, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 767 receives Login Success");
    assert.equal(loginSuccess.at(-1), 1, "protocol 767 Login Success includes strict error handling");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.1" }],
      "protocol 767 requests the matching core pack");
    client.write(makeKnownPacksResponse("1.21.1"));
    const configurationIds = [];
    for (let index = 0; index < 13; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(11).fill(7), 12, 3],
      "protocol 767 receives all eleven registries, feature flags, and finish configuration");

    client.write(encodeFrame(Uint8Array.of(3)));
    const playFrames = [];
    for (let index = 0; index < 22; index++) playFrames.push(await reader.next());
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(0x2b), "protocol 767 receives the current Join Game schema");
    assert.equal(playIds.filter((id) => id === 0x27).length, 9, "protocol 767 receives nine chunks");
    assert.ok(playIds.includes(0x5d), "protocol 767 receives update health");
    assert.ok(playIds.includes(0x62), "protocol 767 receives simulation distance");

    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x32), creativeSlot)),
      makeProtocol766BlockPlacePacket(0, 64, 0, 1, 73)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x05, "protocol 767 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, 0x09, "protocol 767 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 767 places the shared stone block");

    client.write(makeProtocol766EntityAttackPacket(server.worldEntities[0].entityId));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [0x58, 0x1f], "protocol 767 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 767 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.2 and 1.21.3 protocol 768 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 768);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21.2", "1.21.3"]);
  assert.deepEqual(protocolRegistry.resolve("java", 768).releaseVersions, ["1.21.2", "1.21.3"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1213Client";
    client.write(concatAll(makeHandshake(768, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 768 receives Login Success");
    assert.equal(loginSuccess.at(-1), 0, "protocol 768 omits the removed strict-error boolean");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.3" }],
      "protocol 768 requests the matching core pack");
    client.write(makeKnownPacksResponse()); // 1.21.2 reports no matching 1.21.3 core pack
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
      "protocol 768 receives twelve registries, feature flags, and finish configuration");
    assert.equal(Object.keys(networkRegistryData768.registries).length, 12);
    assert.ok(networkRegistryData768.registries["minecraft:instrument"]);

    client.write(encodeFrame(Uint8Array.of(3)));
    const playFrames = [];
    const positionPacketId = Number(protocolIds768.clientboundFrom767[0x40]);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 768 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    const mapClientbound = (id) => Number(protocolIds768.clientboundFrom767[id] ?? id);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 768 receives the remapped Join Game packet");
    assert.equal(playIds.filter((id) => id === mapClientbound(0x27)).length, 9,
      "protocol 768 receives nine remapped chunks");
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 768 receives update health");
    assert.ok(playIds.includes(mapClientbound(0x62)), "protocol 768 receives simulation distance");
    const join = playFrames.find((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x2b));
    assert.equal(readProtocol768SeaLevel(join), 63, "protocol 768 Join Game carries the overworld sea level");

    client.write(concatAll(encodeFrame(Uint8Array.of(2, 0)), encodeFrame(Uint8Array.of(0x0b))));
    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x34), creativeSlot)),
      makeProtocol768BlockPlacePacket(0, 64, 0, 1, 79)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 768 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 768 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 768 places a shared stone block");

    client.write(encodeFrame(concat(encodeVarInt(0x18), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)],
      "protocol 768 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 768 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.4 protocol 769 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 769);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.4"]);
  assert.deepEqual(protocolRegistry.resolve("java", 769).releaseVersions, ["1.21.4"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1214Client";
    client.write(concatAll(makeHandshake(769, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    const loginSuccess = await reader.next();
    assert.equal(decodeVarInt(loginSuccess, 0).value, 2, "protocol 769 receives Login Success");
    assert.equal(loginSuccess.at(-1), 0, "protocol 769 omits strict-error handling");

    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.4" }],
      "protocol 769 requests the 1.21.4 core pack");
    client.write(makeKnownPacksResponse("1.21.4"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
      "protocol 769 receives twelve versioned registries, feature flags, and finish configuration");
    assert.equal(Object.keys(networkRegistryData769.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      return Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 769 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 769 receives the remapped Join Game packet");
    assert.equal(playIds.filter((id) => id === mapClientbound(0x27)).length, 9,
      "protocol 769 receives nine remapped chunks");
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 769 receives update health");
    assert.ok(playIds.includes(mapClientbound(0x62)), "protocol 769 receives simulation distance");
    const join = playFrames.find((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x2b));
    assert.equal(readProtocol768SeaLevel(join), 63, "protocol 769 Join Game carries the overworld sea level");

    client.write(concatAll(encodeFrame(Uint8Array.of(0x02)), encodeFrame(Uint8Array.of(0x0b)), encodeFrame(Uint8Array.of(0x2a))));
    const creativeSlot = concatAll(Uint8Array.of(0, 36, 64), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x36), creativeSlot)),
      makeProtocol769BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 769 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 769 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 769 places a shared stone block");

    client.write(encodeFrame(concat(encodeVarInt(0x18), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)],
      "protocol 769 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 769 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.5 protocol 770 configuration, chunk decoding, and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 770);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.5"]);
  assert.deepEqual(protocolRegistry.resolve("java", 770).releaseVersions, ["1.21.5"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1215Client";
    client.write(concatAll(makeHandshake(770, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 770 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.5" }],
      "protocol 770 requests the 1.21.5 core pack");
    client.write(makeKnownPacksResponse("1.21.5"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData770.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      return Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 770 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 770 receives the remapped Join Game packet");
    const chunks = playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27));
    assert.equal(chunks.length, 9, "protocol 770 receives nine remapped chunks");
    for (const frame of chunks) {
      const id = decodeVarInt(frame, 0);
      const body = frame.subarray(id.next);
      const count = decodeVarInt(body, 8);
      assert.equal(count.value, 2, "1.21.5 chunk uses two typed heightmaps");
      let cursor = count.next;
      const firstType = decodeVarInt(body, cursor); cursor = firstType.next;
      const firstLength = decodeVarInt(body, cursor); cursor = firstLength.next + firstLength.value * 8;
      const secondType = decodeVarInt(body, cursor); cursor = secondType.next;
      const secondLength = decodeVarInt(body, cursor);
      assert.deepEqual([firstType.value, secondType.value], [1, 4]);
      assert.equal(firstLength.value, 37);
      assert.equal(secondLength.value, 37);
      assert.ok(cursor <= body.byteLength, "heightmap arrays fit before chunk data");
    }
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 770 receives update health");
    assert.ok(playIds.includes(mapClientbound(0x62)), "protocol 770 receives simulation distance");
    const join = playFrames.find((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x2b));
    assert.equal(readProtocol768SeaLevel(join), 63);

    client.write(concatAll(encodeFrame(Uint8Array.of(0x02)), encodeFrame(Uint8Array.of(0x0b)), encodeFrame(Uint8Array.of(0x2a))));
    const creativeSlot = concatAll(Uint8Array.of(0, 36), encodeVarInt(1), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x36), creativeSlot)),
      makeProtocol770BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 770 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 770 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1, "protocol 770 places a shared stone block");

    client.write(encodeFrame(concat(encodeVarInt(0x18), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)],
      "protocol 770 receives sheep metadata and hurt status after an attack");
    assert.equal(server.worldEntities[0].health, 7, "protocol 770 attack updates authoritative sheep health");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.6 protocol 771 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 771);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.6"]);
  assert.deepEqual(protocolRegistry.resolve("java", 771).releaseVersions, ["1.21.6"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1216Client";
    client.write(concatAll(makeHandshake(771, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 771 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.6" }]);
    client.write(makeKnownPacksResponse("1.21.6"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData771.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      return Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 771 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 771 receives the remapped Join Game packet");
    const chunks = playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27));
    assert.equal(chunks.length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 771 receives update health");
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x04), encodeVarInt(1))), // change_gamemode
      encodeFrame(Uint8Array.of(0x0b)), // tick_end
      encodeFrame(Uint8Array.of(0x2b)), // player_loaded
      encodeFrame(Uint8Array.of(0x3a)), // set_test_block
      encodeFrame(Uint8Array.of(0x3e)), // test_instance_block_action
      encodeFrame(Uint8Array.of(0x41)) // custom_click_action
    ));
    const creativeSlot = concatAll(Uint8Array.of(0, 36), encodeVarInt(1), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x37), creativeSlot)),
      makeProtocol771BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05),
      "protocol 771 receives block acknowledgement");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09),
      "protocol 771 receives block state update");
    assert.equal(server.worldBlocks["0,65,0"], 1);

    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes the Java 1.21.7 and 1.21.8 protocol 772 configuration and gameplay path", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 772);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21.7", "1.21.8"]);
  assert.deepEqual(protocolRegistry.resolve("java", 772).releaseVersions, ["1.21.7", "1.21.8"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java1218Client";
    client.write(concatAll(makeHandshake(772, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2);
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.8" }]);
    client.write(makeKnownPacksResponse("1.21.8"));
    const configurationIds = [];
    for (let index = 0; index < 14; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData772.registries).length, 12);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
      return Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 772 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)));
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)));
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    const creativeSlot = concatAll(Uint8Array.of(0, 36), encodeVarInt(1), encodeVarInt(1), encodeVarInt(0), encodeVarInt(0));
    client.write(concatAll(
      encodeFrame(concat(encodeVarInt(0x37), creativeSlot)),
      makeProtocol772BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09));
    assert.equal(server.worldBlocks["0,65,0"], 1);
    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.9 and 1.21.10 protocol 773 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 773);
  assert.deepEqual(releases.map((release) => release.version).sort(), ["1.21.10", "1.21.9"]);
  assert.deepEqual(protocolRegistry.resolve("java", 773).releaseVersions, ["1.21.9", "1.21.10"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java12110Client";
    client.write(concatAll(makeHandshake(773, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 773 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.10" }]);
    client.write(makeKnownPacksResponse("1.21.10"));
    const configurationIds = [];
    for (let index = 0; index < 13; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(11).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData773.registries).length, 11);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
      const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
      return Number(protocolIds773.clientboundFrom772[from772] ?? from772);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 773 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 773 receives Join Game");
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 773 receives health state");
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    client.write(concatAll(
      makeProtocol773CreativeSlotPacket(36, 1),
      makeProtocol773BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05), "block acknowledgement is remapped");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09), "block state is remapped");
    assert.equal(server.worldBlocks["0,65,0"], 1);
    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("native TCP completes Java 1.21.11 protocol 774 configuration and gameplay", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 774);
  assert.deepEqual(releases.map((release) => release.version), ["1.21.11"]);
  assert.deepEqual(protocolRegistry.resolve("java", 774).releaseVersions, ["1.21.11"]);

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  try {
    await once(client, "connect");
    const username = "Java12111Client";
    client.write(concatAll(makeHandshake(774, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 774 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "1.21.11" }]);
    client.write(makeKnownPacksResponse("1.21.11"));
    const configurationIds = [];
    for (let index = 0; index < 25; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(23).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData774.registries).length, 23);

    client.write(encodeFrame(Uint8Array.of(3)));
    const mapClientbound = (id) => {
      const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
      const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
      const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
      const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
      const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
      const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
      return Number(protocolIds774.clientboundFrom773[from773] ?? from773);
    };
    const playFrames = [];
    const positionPacketId = mapClientbound(0x40);
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 774 position packet was not received");
    }
    const playIds = playFrames.map((frame) => decodeVarInt(frame, 0).value);
    assert.ok(playIds.includes(mapClientbound(0x2b)), "protocol 774 receives Join Game");
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9);
    assert.ok(playIds.includes(mapClientbound(0x5d)), "protocol 774 receives health state");
    assert.equal(readProtocol768SeaLevel(playFrames.find((frame) =>
      decodeVarInt(frame, 0).value === mapClientbound(0x2b))), 63);

    client.write(concatAll(
      makeProtocol774CreativeSlotPacket(36, 1),
      makeProtocol774BlockPlacePacket(0, 64, 0, 1, 83)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05), "block acknowledgement is remapped");
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x09), "block state is remapped");
    assert.equal(server.worldBlocks["0,65,0"], 1);
    client.write(encodeFrame(concat(encodeVarInt(0x19), concatAll(
      encodeVarInt(server.worldEntities[0].entityId), encodeVarInt(1), Uint8Array.of(0)
    ))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)]);
    assert.equal(server.worldEntities[0].health, 7);
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

test("official block-state mappings round-trip nontrivial item states across every implemented Java protocol", () => {
  const releases = [
    [578, "1.15.2"], [736, "1.16.1"], [751, "1.16.2"], [753, "1.16.3"], [754, "1.16.5"], [755, "1.17"], [756, "1.17.1"], [757, "1.18.1"], [763, "1.20.1"],
    [758, "1.18.2"],
    [759, "1.19"],
    [760, "1.19.2"],
    [761, "1.19.3"],
    [762, "1.19.4"],
    [764, "1.20.2"], [765, "1.20.4"], [766, "1.20.5"], [767, "1.21.1"],
    [768, "1.21.3"], [769, "1.21.4"], [770, "1.21.5"], [771, "1.21.6"],
    [772, "1.21.8"], [773, "1.21.10"], [774, "1.21.11"], [775, "26.1.2"],
    [776, "26.2"], [777, "26.3"], [778, "26.4"], [779, "26.4.1"]
  ];
  const translators = new Map([
    [578, translateJava1201PacketTo578],
    [736, translateJava1201PacketTo736],
    [751, translateJava1201PacketTo751],
    [753, translateJava1201PacketTo753], [754, translateJava1201PacketTo754],
    [755, translateJava1201PacketTo755], [756, translateJava1201PacketTo756],
    [757, translateJava1201PacketTo757], [763, translateJava1201PacketTo763],
    [758, translateJava1201PacketTo758],
    [759, translateJava1201PacketTo759],
    [760, translateJava1201PacketTo760],
    [761, translateJava1201PacketTo761],
    [762, translateJava1201PacketTo762],
    [764, translateJava1201PacketTo764], [765, translateJava1201PacketTo765],
    [766, translateJava1201PacketTo766], [767, translateJava1201PacketTo767],
    [768, translateJava1201PacketTo768], [769, translateJava1201PacketTo769],
    [770, translateJava1201PacketTo770], [771, translateJava1201PacketTo771],
    [772, translateJava1201PacketTo772], [773, translateJava1201PacketTo773],
    [774, translateJava1201PacketTo774], [775, translateJava1201PacketTo775],
    ...latestTranslators
  ]);
  const canonicalState = 8716; // default minecraft:acacia_button in protocol 763
  for (const [protocolVersion, gameVersion] of releases) {
    const content = JSON.parse(readFileSync(new URL(`../src/core/data/java-${gameVersion}-content-ids.json`, import.meta.url)));
    const stateMap = JSON.parse(readFileSync(new URL(`../src/core/data/java-${gameVersion}-block-state-ids.json`, import.meta.url)));
    const nativeItemId = content.items.acacia_button;
    const nativeStateId = content.itemBlockStates[nativeItemId];
    assert.equal(stateMap.toCanonical[nativeStateId], canonicalState, `${gameVersion} maps the button state to canonical`);
    assert.equal(java1201BlockStateForItem(nativeItemId, protocolVersion), canonicalState,
      `${gameVersion} stores the canonical button state after placement`);
    assert.equal(java1201IsItem(content.items.wheat, "wheat", protocolVersion), true,
      `${gameVersion} recognizes its native wheat item ID`);
    assert.equal(java1201IsItem(content.items.shears, "shears", protocolVersion), true,
      `${gameVersion} recognizes its native shears item ID`);
    assert.equal(Object.keys(stateMap.toCanonical).length, stateMap.source.targetStateCount,
      `${gameVersion} maps every native block state`);
    assert.equal(Object.keys(stateMap.toProtocol).length, canonicalBlockStates.states.length,
      `${gameVersion} can render every state in the persistent canonical registry`);
    for (const canonicalId of Object.values(stateMap.toCanonical)) {
      assert.ok(canonicalBlockStates.states[canonicalId], `${gameVersion} native state maps into the canonical registry`);
    }

    const translated = translators.get(protocolVersion)(createJava1201BlockChangePacket(2, 64, 3, canonicalState));
    const frameLength = decodeVarInt(translated, 0);
    const packetId = decodeVarInt(translated, frameLength.next);
    const body = translated.subarray(packetId.next);
    assert.equal(decodeVarInt(body, 8).value, nativeStateId, `${gameVersion} receives its native button state ID`);

    const chunk = translators.get(protocolVersion)(createJava1201ChunkPacket(0, 0,
      { "0,64,0": canonicalState }, java1201BiomeIdForProtocol(protocolVersion), protocolVersion));
    const chunkSection = readTranslatedChunkSection(chunk, protocolVersion, protocolVersion <= 756 ? 4 : 8);
    assert.ok(chunkSection.blockPalette.includes(nativeStateId), `${gameVersion} chunk palette carries its native button state`);
    assert.equal(chunkSection.biomeId, java1201BiomeIdForProtocol(protocolVersion),
      `${gameVersion} chunk palette uses the announced biome ID`);
  }

  const newestContent = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-content-ids.json", import.meta.url)));
  const newestStates = JSON.parse(readFileSync(new URL("../src/core/data/java-26.1.2-block-state-ids.json", import.meta.url)));
  const legacyStates = JSON.parse(readFileSync(new URL("../src/core/data/java-1.20.1-block-state-ids.json", import.meta.url)));
  const paleOakNativeState = newestContent.itemBlockStates[newestContent.items.pale_oak_planks];
  const paleOakCanonicalState = newestStates.toCanonical[paleOakNativeState];
  assert.ok(paleOakCanonicalState >= canonicalBlockStates.originalCanonicalStateCount,
    "new 26.1.2 blocks receive stable canonical IDs after the original 1.20.1 range");
  assert.equal(canonicalBlockStates.states[paleOakCanonicalState].name, "minecraft:pale_oak_planks");
  assert.equal(java1201BlockStateForItem(newestContent.items.pale_oak_planks, 775), paleOakCanonicalState,
    "new-version block item placement persists its native block identity");
  const newestChunk = translators.get(775)(createJava1201ChunkPacket(0, 0,
    { "0,64,0": paleOakCanonicalState }, java1201BiomeIdForProtocol(775), 775));
  assert.ok(readTranslatedChunkSection(newestChunk, 775, 8).blockPalette.includes(paleOakNativeState),
    "26.1 chunk palettes keep the native pale-oak state in the world update");
  for (const [protocolVersion, gameVersion] of releases) {
    const stateMap = JSON.parse(readFileSync(new URL(`../src/core/data/java-${gameVersion}-block-state-ids.json`, import.meta.url)));
    const translated = translators.get(protocolVersion)(createJava1201BlockChangePacket(2, 64, 3, paleOakCanonicalState));
    const frameLength = decodeVarInt(translated, 0);
    const packetId = decodeVarInt(translated, frameLength.next);
    const body = translated.subarray(packetId.next);
    assert.equal(decodeVarInt(body, 8).value, stateMap.toProtocol[paleOakCanonicalState],
      `${gameVersion} maps the union state directly instead of passing through an intermediate fallback`);
  }
  assert.ok(legacyStates.toProtocol[paleOakCanonicalState] > 0,
    "old clients receive a visible mapped block state for content introduced after 1.20.1");
  const legacyChunk = createJava1201ChunkPacket(0, 0, { "0,64,0": paleOakCanonicalState }, 0, 763);
  const legacySection = readTranslatedChunkSection(legacyChunk, 763, 8);
  assert.ok(legacySection.blockPalette.includes(legacyStates.toProtocol[paleOakCanonicalState]),
    "the old-version chunk contains the selected non-air compatibility block");
});

test("native TCP completes Java 26.1 protocol 775 configuration, block placement, and native entity attack", async () => {
  const releases = javaReleaseData.protocols.filter((release) => release.protocol === 775);
  assert.deepEqual(releases.map((release) => release.version), ["26.1.2", "26.1.1", "26.1"]);
  assert.deepEqual(protocolRegistry.resolve("java", 775).releaseVersions, ["26.1", "26.1.1", "26.1.2"]);
  assert.equal(Object.keys(blockStateIds775.toCanonical).length, blockStateIds775.source.targetStateCount,
    "all native 26.1.2 block states map into persistent canonical IDs");
  assert.equal(Object.keys(blockStateIds775.toProtocol).length, canonicalBlockStates.states.length,
    "all persistent canonical states have a 26.1.2 rendering");

  const acaciaItemId = contentIds775.items.acacia_button;
  const acaciaNativeState = contentIds775.itemBlockStates[acaciaItemId];
  const acaciaCanonicalState = blockStateIds775.toCanonical[acaciaNativeState];
  assert.equal(acaciaCanonicalState, 8716, "26.1.2 acacia button resolves to the canonical 1.20.1 state");
  const generatedChunk = createJava1201ChunkPacket(0, 0, { "0,64,0": acaciaCanonicalState }, java1201BiomeIdForProtocol(775), 775);
  const translatedChunk = translateJava1201PacketTo775(generatedChunk);
  const translatedChunkLength = decodeVarInt(translatedChunk, 0);
  const translatedChunkId = decodeVarInt(translatedChunk, translatedChunkLength.next);
  const translatedChunkBody = translatedChunk.subarray(translatedChunkId.next);
  let heightmapCursor = 8;
  const heightmapCount = decodeVarInt(translatedChunkBody, heightmapCursor);
  assert.equal(heightmapCount.value, 2, "26.1.2 chunk emits typed heightmaps");
  heightmapCursor = heightmapCount.next;
  for (let index = 0; index < heightmapCount.value; index++) {
    heightmapCursor = decodeVarInt(translatedChunkBody, heightmapCursor).next;
    const length = decodeVarInt(translatedChunkBody, heightmapCursor);
    heightmapCursor = length.next + length.value * 8;
  }
  const chunkDataLength = decodeVarInt(translatedChunkBody, heightmapCursor);
  const chunkData = translatedChunkBody.subarray(chunkDataLength.next, chunkDataLength.next + chunkDataLength.value);
  assert.equal(chunkData.byteLength, chunkDataLength.value);
  const section = readProtocolChunkSection(chunkData, 8, 775);
  assert.equal(section.fluidCount, 0, "the flat world section reports its empty fluid count");
  assert.equal(section.biomeId, java1201BiomeIdForProtocol(775), "chunk biome IDs match the announced registry");
  assert.ok(section.blockPalette.includes(acaciaNativeState), "chunk palette carries the target-version acacia-button state");

  const server = createTcpServer({ host: "127.0.0.1", port: 0 });
  await once(server, "listening");
  const client = createConnection({ host: "127.0.0.1", port: server.address().port });
  const reader = createFrameReader(client);
  const nativeServerbound = (protocol774Id) => {
    const match = Object.entries(protocolIds775.serverboundTo774)
      .find(([, previousId]) => Number(previousId) === protocol774Id);
    assert.ok(match, `protocol 775 has a mapping for protocol 774 serverbound packet ${protocol774Id}`);
    return Number(match[0]);
  };
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
    const from774 = Number(protocolIds774.clientboundFrom773[from773] ?? from773);
    return Number(protocolIds775.clientboundFrom774[from774] ?? from774);
  };
  try {
    await once(client, "connect");
    const username = "Java261Client";
    client.write(concatAll(makeHandshake(775, 2), encodeFrame(concatAll(
      Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
    ))));
    assert.equal(decodeVarInt(await reader.next(), 0).value, 2, "protocol 775 receives Login Success");
    client.write(encodeFrame(Uint8Array.of(3)));
    assert.deepEqual(readKnownPacks(await reader.next()), [{ namespace: "minecraft", id: "core", version: "26.1.2" }]);
    client.write(makeKnownPacksResponse("26.1.2"));
    const configurationIds = [];
    for (let index = 0; index < 30; index++) configurationIds.push(decodeVarInt(await reader.next(), 0).value);
    assert.deepEqual(configurationIds, [...Array(28).fill(7), 12, 3]);
    assert.equal(Object.keys(networkRegistryData775.registries).length, 28);

    client.write(encodeFrame(Uint8Array.of(3)));
    const positionPacketId = mapClientbound(0x40);
    const playFrames = [];
    for (let index = 0; index < 64; index++) {
      const frame = await reader.next();
      playFrames.push(frame);
      if (decodeVarInt(frame, 0).value === positionPacketId) break;
      if (index === 63) throw new Error("initial protocol 775 position packet was not received");
    }
    assert.equal(playFrames.filter((frame) => decodeVarInt(frame, 0).value === mapClientbound(0x27)).length, 9,
      `protocol 775 receives all nine chunks (observed ${playFrames.map((frame) => decodeVarInt(frame, 0).value).join(",")})`);
    assert.equal(server.worldEntities[0].type, "sheep");
    assert.equal(server.worldEntities[0].health, 8);

    client.write(encodeFrame(Uint8Array.of(0x2c))); // player_loaded
    client.write(concatAll(
      makeProtocol774CreativeSlotPacket(36, acaciaItemId, nativeServerbound(0x37)),
      makeProtocol774BlockPlacePacket(0, 64, 0, 1, 93, nativeServerbound(0x3f), true)
    ));
    assert.equal(decodeVarInt(await reader.next(), 0).value, mapClientbound(0x05), "protocol 775 block acknowledgement is translated");
    const blockUpdate = await reader.next();
    const blockUpdateId = decodeVarInt(blockUpdate, 0);
    assert.equal(blockUpdateId.value, mapClientbound(0x09), "protocol 775 block update is translated");
    assert.equal(decodeVarInt(blockUpdate, blockUpdateId.next + 8).value, acaciaNativeState,
      "block update carries the native 26.1.2 block state ID");
    assert.equal(server.worldBlocks["0,65,0"], acaciaCanonicalState,
      "the authoritative world stores the canonical 1.20.1 state");

    client.write(encodeFrame(concatAll(encodeVarInt(0x01), encodeVarInt(server.worldEntities[0].entityId))));
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x58), mapClientbound(0x1f)], "native protocol 775 attack changes and broadcasts sheep health");
    assert.equal(server.worldEntities[0].health, 7);

    client.write(encodeFrame(concatAll(encodeVarInt(0x39), encodeVarInt(0)))); // empty set_game_rule list
    client.write(encodeFrame(concatAll(encodeVarInt(0x3e), encodeVarInt(server.worldEntities[0].entityId))));
    client.write(makeProtocol774CreativeSlotPacket(36, contentIds775.items.wheat, nativeServerbound(0x37)));
    client.write(encodeFrame(concatAll(encodeVarInt(0x1a), encodeVarInt(server.worldEntities[0].entityId),
      encodeVarInt(0), Uint8Array.of(0, 0)))); // main hand, zero LP Vec3, not sneaking
    client.write(encodeFrame(concatAll(encodeVarInt(0x1a), encodeVarInt(server.worldEntities[1].entityId),
      encodeVarInt(0), Uint8Array.of(0, 0)))); // feeding both nearby sheep breeds a baby
    assert.deepEqual([decodeVarInt(await reader.next(), 0).value, decodeVarInt(await reader.next(), 0).value],
      [mapClientbound(0x1f), mapClientbound(0x01)],
      "native protocol 775 wheat interactions emit breeding hearts and the baby sheep spawn");
    assert.equal(server.worldEntities.length, 3);
    assert.equal(server.worldEntities[2].baby, true, "native protocol 775 interaction reaches authoritative breeding logic");
  } finally {
    client.destroy();
    server.close();
    await once(server, "close");
  }
});

for (const [protocolVersion, gameVersion] of [[776, "26.2"], [777, "26.3"], [778, "26.4"], [779, "26.4.1"]]) {
  test(`native TCP completes Java ${gameVersion} configuration and native block placement`, async () => {
    const content = latestContent.get(protocolVersion);
    const states = latestStates.get(protocolVersion);
    const registries = latestRegistries.get(protocolVersion);
    const clientboundFeatureId = protocolVersion >= 777 ? 0x0d : 0x0c;
    const clientboundKnownPacksId = protocolVersion >= 777 ? 0x0f : 0x0e;
    const clientboundTagsId = protocolVersion >= 777 ? 0x0e : 0x0d;
    const server = createTcpServer({ host: "127.0.0.1", port: 0 });
    await once(server, "listening");
    const client = createConnection({ host: "127.0.0.1", port: server.address().port });
    const reader = createFrameReader(client);
    const username = `Java${gameVersion.replaceAll(".", "")}`;
    const nativeServerbound = (protocol774Id) => {
      const protocol775 = Object.entries(protocolIds775.serverboundTo774)
        .find(([, previousId]) => Number(previousId) === protocol774Id);
      assert.ok(protocol775, `${gameVersion} has a protocol 775 equivalent for packet ${protocol774Id}`);
      let packetId = Number(protocol775[0]);
      for (let version = 776; version <= protocolVersion; version++) {
        const map = latestProtocolIds.get(version)[`serverboundTo${version - 1}`];
        const match = Object.entries(map).find(([, previousId]) => Number(previousId) === packetId);
        assert.ok(match, `${gameVersion} maps protocol ${version - 1} packet ${packetId}`);
        packetId = Number(match[0]);
      }
      return packetId;
    };
    const translate765 = (frame) => protocolVersion === 776 ? translateJava765PacketTo776(frame) :
      protocolVersion === 777 ? translateJava765PacketTo777(frame) :
      protocolVersion === 778 ? translateJava765PacketTo778(frame) : translateJava765PacketTo779(frame);
    const readPacketId = (frame) => decodeVarInt(frame, 0).value;
    const readFramedPacketId = (frame) => {
      const length = decodeVarInt(frame, 0);
      return decodeVarInt(frame, length.next).value;
    };
    try {
      await once(client, "connect");
      client.write(concatAll(makeHandshake(protocolVersion, 2), encodeFrame(concatAll(
        Uint8Array.of(0), encodeString(username), deriveJava1201OfflineUuid(username)
      ))));
      const loginSuccess = await reader.next();
      assert.equal(decodeVarInt(loginSuccess, 0).value, 2, `${gameVersion} Login Success`);
      const expectedLoginBodyLength = 16 + encodeString(username).length + 1 + 16 + (protocolVersion >= 778 ? 1 : 0);
      assert.equal(loginSuccess.byteLength - decodeVarInt(loginSuccess, 0).next, expectedLoginBodyLength,
        `${gameVersion} login session/options fields`);

      client.write(encodeFrame(Uint8Array.of(3)));
      assert.equal(readPacketId(await reader.next()), clientboundFeatureId, `${gameVersion} sends enabled features first`);
      assert.equal(readPacketId(await reader.next()), clientboundKnownPacksId, `${gameVersion} requests the matching core pack`);
      client.write(makeKnownPacksResponse(gameVersion));
      const configurationIds = [];
      for (let index = 0; index < Object.keys(registries.registries).length + 2; index++) {
        configurationIds.push(readPacketId(await reader.next()));
      }
      assert.deepEqual(configurationIds,
        [...Array(Object.keys(registries.registries).length).fill(7), clientboundTagsId, 3],
        `${gameVersion} receives Mojang registries, tags, then finish`);
      const generatedConfigurationIds = createJava1205ConfigurationPackets(protocolVersion).map(readFramedPacketId);
      assert.equal(generatedConfigurationIds.at(-1), 3);

      const join = createJava1201LoginPackets(username, { protocolVersion });
      const expectedPositionId = readFramedPacketId(translate765(translateJava764PacketTo765(join.packets.at(-1))));
      client.write(encodeFrame(Uint8Array.of(3)));
      for (let index = 0; index < 64; index++) {
        const frame = await reader.next();
        if (readPacketId(frame) === expectedPositionId) break;
        if (index === 63) throw new Error(`${gameVersion} did not enter play and position the client`);
      }

      const itemId = content.items.pale_oak_planks;
      const nativeStateId = content.itemBlockStates[itemId];
      const canonicalStateId = Number(states.toCanonical[nativeStateId]);
      const expectedBlockUpdate = latestTranslators.get(protocolVersion)(
        createJava1201BlockChangePacket(0, 65, 0, canonicalStateId));
      const expectedBlockUpdateId = readFramedPacketId(expectedBlockUpdate);
      const ack = encodeFrame(concatAll(encodeVarInt(0x06), encodeVarInt(133)));
      const expectedAckId = readFramedPacketId(latestTranslators.get(protocolVersion)(ack));
      client.write(concatAll(
        makeProtocol774CreativeSlotPacket(36, itemId, nativeServerbound(0x37)),
        makeProtocol774BlockPlacePacket(0, 64, 0, 1, 133, nativeServerbound(0x3f), true)
      ));
      const acknowledgement = await reader.next();
      assert.equal(readPacketId(acknowledgement), expectedAckId, `${gameVersion} block acknowledgement ID`);
      const blockUpdate = await reader.next();
      assert.equal(readPacketId(blockUpdate), expectedBlockUpdateId, `${gameVersion} block update ID`);
      const bodyOffset = decodeVarInt(blockUpdate, 0).next;
      assert.equal(decodeVarInt(blockUpdate, bodyOffset + 8).value, nativeStateId,
        `${gameVersion} block update carries its native state`);
      assert.equal(server.worldBlocks["0,65,0"], canonicalStateId, `${gameVersion} mutates the canonical shared world`);
    } finally {
      client.destroy();
      server.close();
      await once(server, "close");
    }
  });
}

test("native UDP RakNet query response formats every catalogued Bedrock protocol milestone", async () => {
  assert.equal(bedrockProtocolData.protocolMilestoneCount, bedrockProtocolData.protocolMilestones.length);
  assert.equal(bedrockProtocolData.protocolMilestones.length, 60);
  assert.match(bedrockProtocolData.protocolSourceCommit, /^[a-f0-9]{40}$/);
  for (const override of bedrockProtocolData.protocolOverrides) {
    assert.equal(bedrockProtocolData.protocolMilestones.find((release) => release.version === override.version)?.protocol, override.protocol);
  }
  assert.equal(bedrockProtocolData.transportChanges[0].version, "1.26.50");
  assert.equal(bedrockProtocolData.transportChanges[0].serverDefault, "nethernet");
  assert.equal(bedrockProtocolData.transportChanges[1].version, "1.26.60");
  assert.deepEqual(bedrockProtocolData.transportChanges[1].ingress, ["tcp", "udp"]);
  assert.deepEqual(bedrockProtocolData.protocolMilestones[0], { version: "1.26.71", protocol: 2259 });

  const options = { motd: "MCSR UDP matrix", protocol: 0, versionName: "unknown", maxPlayers: 20, onlinePlayers: 0 };
  const server = createUdpServer({ host: "127.0.0.1", port: 0, options });
  const client = createSocket("udp4");
  try {
    await once(server, "listening");
    const address = server.address();
    for (const release of bedrockProtocolData.protocolMilestones) {
      options.protocol = release.protocol;
      options.versionName = release.version;
      const responsePromise = once(client, "message");
      client.send(makeRakNetPing(), address.port, "127.0.0.1");
      const [response] = await responsePromise;
      assert.equal(response[0], 0x1c, `${release.version} receives an unconnected pong`);
      const status = new TextDecoder().decode(response.subarray(35));
      assert.match(status, new RegExp(`^MCPE;MCSR UDP matrix;${release.protocol};${escapeRegex(release.version)};`));
    }
  } finally {
    client.close();
    server.close();
    await once(server, "close");
  }
});

test("native UDP drops malformed and oversized RakNet query traffic", async () => {
  const server = createUdpServer({
    host: "127.0.0.1",
    port: 0,
    options: { motd: "x".repeat(1100), protocol: 2259, versionName: "1.26.71" }
  });
  const client = createSocket("udp4");
  try {
    await once(server, "listening");
    const { port } = server.address();
    let responses = 0;
    client.on("message", () => { responses++; });
    client.send(makeRakNetPing().subarray(0, 32), port, "127.0.0.1");
    const badMagic = makeRakNetPing();
    badMagic[9] ^= 0xff;
    client.send(badMagic, port, "127.0.0.1");
    client.send(makeRakNetPing(), port, "127.0.0.1");
    await new Promise((resolve) => setTimeout(resolve, 80));
    assert.equal(responses, 0, "malformed datagrams and a response above the status bound are dropped");
  } finally {
    client.close();
    server.close();
    await once(server, "close");
  }
});

function makeHandshake(protocol, intent) {
  const host = new TextEncoder().encode("127.0.0.1");
  return encodeFrame(concatAll(
    Uint8Array.of(0), encodeVarInt(protocol), encodeVarInt(host.length), host,
    Uint8Array.of(0x63, 0xdd), encodeVarInt(intent)
  ));
}

async function writeInFragments(socket, bytes, cuts) {
  const offsets = [0, ...cuts.filter((cut) => cut > 0 && cut < bytes.length), bytes.length]
    .sort((left, right) => left - right)
    .filter((offset, index, all) => index === 0 || offset !== all[index - 1]);
  for (let index = 1; index < offsets.length; index++) {
    socket.write(bytes.subarray(offsets[index - 1], offsets[index]));
    await new Promise((resolve) => setImmediate(resolve));
  }
}

function makeRakNetPing() {
  const magic = Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  );
  const packet = new Uint8Array(33);
  packet[0] = 0x01;
  packet.set(Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8), 1);
  packet.set(magic, 9);
  return packet;
}

function makeProtocol761CreativeSlotPacket(packetId, slot, itemId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1),
    encodeVarInt(itemId)));
}

function makeProtocol1152CreativeSlotPacket(packetId, slot, itemId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1),
    encodeVarInt(itemId), Uint8Array.of(1, 0))); // item count, then optional-NBT TAG_End
}

function makeProtocol1152EntityInteractPacket(packetId, entityId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(entityId), encodeVarInt(0), encodeVarInt(0)));
}

function makeProtocol1152EntityInteractAtPacket(packetId, entityId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(entityId), encodeVarInt(2),
    new Uint8Array(12), encodeVarInt(0)));
}

function makeProtocol1152EntityAttackPacket(packetId, entityId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(entityId), encodeVarInt(1)));
}

function makeProtocol761BlockPlacePacket(packetId, x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol761EntityAttackPacket(packetId, entityId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0)));
}

function makeProtocol758EntityInteractPacket(packetId, entityId) {
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(entityId), encodeVarInt(0), encodeVarInt(0), Uint8Array.of(0)));
}

function makeProtocol758BlockPlacePacket(packetId, x, y, z, face) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0)));
}

function makeProtocol762CreativeSlotPacket(slot, itemId) {
  return makeProtocol761CreativeSlotPacket(0x2b, slot, itemId);
}

function makeProtocol762BlockPlacePacket(x, y, z, face, sequence) {
  return makeProtocol761BlockPlacePacket(0x31, x, y, z, face, sequence);
}

function makeProtocol762EntityAttackPacket(entityId) {
  return makeProtocol761EntityAttackPacket(0x10, entityId);
}

function readLegacy117Chunk(frame, expectedPacketId = 0x24) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = 8; // chunk X/Z
  const maskLength = decodeVarInt(body, cursor);
  cursor = maskLength.next;
  assert.equal(maskLength.value, 1, "legacy chunk has one section-mask long");
  assert.equal(new DataView(body.buffer, body.byteOffset + cursor, 8).getBigInt64(0, false), 0xffffn);
  cursor += 8;

  // 1.17 heightmaps are an unnamed compound containing long-array tags.
  assert.equal(body[cursor++], 10);
  const rootNameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
  cursor += 2 + rootNameLength;
  const heightmapNames = [];
  while (body[cursor] !== 0) {
    assert.equal(body[cursor++], 12, "heightmap entries are long arrays");
    const nameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
    cursor += 2;
    heightmapNames.push(new TextDecoder().decode(body.subarray(cursor, cursor + nameLength)));
    cursor += nameLength;
    const elements = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
    cursor += 4 + elements * 8;
  }
  cursor++;
  assert.deepEqual(heightmapNames, ["MOTION_BLOCKING", "WORLD_SURFACE"]);

  const biomeCount = decodeVarInt(body, cursor);
  cursor = biomeCount.next;
  assert.equal(biomeCount.value, 1024);
  for (let index = 0; index < biomeCount.value; index++) cursor = decodeVarInt(body, cursor).next;
  const sectionDataLength = decodeVarInt(body, cursor);
  cursor = sectionDataLength.next;
  const sectionEnd = cursor + sectionDataLength.value;
  assert.ok(sectionEnd <= body.byteLength);
  for (let section = 0; section < 16; section++) {
    cursor += 2; // non-air block count
    const bits = body[cursor++];
    if (bits === 0) {
      cursor = decodeVarInt(body, cursor).next;
      const longs = decodeVarInt(body, cursor);
      assert.equal(longs.value, 0);
      cursor = longs.next;
    } else {
      if (bits <= 8) {
        const paletteLength = decodeVarInt(body, cursor);
        cursor = paletteLength.next;
        for (let index = 0; index < paletteLength.value; index++) cursor = decodeVarInt(body, cursor).next;
      }
      const longs = decodeVarInt(body, cursor);
      cursor = longs.next + longs.value * 8;
    }
    assert.ok(cursor <= sectionEnd, `section ${section} palette fits in chunk data`);
  }
  assert.equal(cursor, sectionEnd, "all 16 block-state sections are fully framed");
  const blockEntities = decodeVarInt(body, cursor);
  assert.equal(blockEntities.value, 0);
  assert.equal(blockEntities.next, body.byteLength);
  return { sectionMask: 0xffff, biomeSamples: biomeCount.value, sectionCount: 16 };
}

function readJava116Chunk(frame, expectedPacketId = 0x20, protocolVersion = 751) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = 8;
  assert.equal(body[cursor++], 1, "1.16 chunk marks the column as ground-up complete");
  if (protocolVersion === 735 || protocolVersion === 736) assert.equal(body[cursor++], 0, "1.16 chunk ignoreOldData is false");
  const sectionMask = decodeVarInt(body, cursor);
  cursor = sectionMask.next;
  assert.equal(sectionMask.value, 0xffff);
  assert.equal(body[cursor++], 10);
  const rootNameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
  cursor += 2 + rootNameLength;
  const heightmapNames = [];
  while (body[cursor] !== 0) {
    assert.equal(body[cursor++], 12);
    const nameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
    cursor += 2;
    heightmapNames.push(new TextDecoder().decode(body.subarray(cursor, cursor + nameLength)));
    cursor += nameLength;
    const elements = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
    cursor += 4 + elements * 8;
  }
  cursor++;
  assert.deepEqual(heightmapNames, ["MOTION_BLOCKING", "WORLD_SURFACE"]);
  let biomeCount;
  if (protocolVersion <= 498) {
    biomeCount = { value: 256 };
  } else if (protocolVersion === 578 || protocolVersion <= 736) {
    biomeCount = { value: 1024 };
    cursor += 1024 * 4;
  } else {
    biomeCount = decodeVarInt(body, cursor);
    cursor = biomeCount.next;
    assert.equal(biomeCount.value, 1024);
    for (let index = 0; index < biomeCount.value; index++) cursor = decodeVarInt(body, cursor).next;
  }
  const sectionDataLength = decodeVarInt(body, cursor);
  cursor = sectionDataLength.next;
  const sectionDataEnd = cursor + sectionDataLength.value;
  const sectionEnd = protocolVersion <= 498 ? sectionDataEnd - 256 : sectionDataEnd;
  for (let section = 0; section < 16; section++) {
    cursor += 2;
    const bits = body[cursor++];
    if (bits === 0) {
      cursor = decodeVarInt(body, cursor).next;
      const longs = decodeVarInt(body, cursor);
      assert.equal(longs.value, 0);
      cursor = longs.next;
    } else {
      if (bits <= 8) {
      const paletteLength = decodeVarInt(body, cursor);
      cursor = paletteLength.next;
      for (let index = 0; index < paletteLength.value; index++) cursor = decodeVarInt(body, cursor).next;
      }
      const longs = decodeVarInt(body, cursor);
      cursor = longs.next + longs.value * 8;
    }
    assert.ok(cursor <= sectionEnd, `1.16 section ${section} palette fits in chunk data`);
  }
  assert.equal(cursor, sectionEnd);
  if (protocolVersion <= 498) {
    for (let index = 0; index < 256; index++) assert.equal(body[cursor++], 1, "1.14.4 chunk data has 256 byte biome IDs");
  }
  const blockEntities = decodeVarInt(body, cursor);
  assert.equal(blockEntities.value, 0);
  assert.equal(blockEntities.next, body.byteLength);
  return { sectionMask: sectionMask.value, biomeSamples: biomeCount.value, sectionCount: 16 };
}

function readJava113JoinGame(frame, expectedPacketId) {
  assert.ok(frame, "Java 1.13 receives a Join Game packet");
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  let cursor = 0;
  const entityId = view.getInt32(cursor, false); cursor += 4;
  const gameMode = body[cursor++];
  const dimension = view.getInt32(cursor, false); cursor += 4;
  const difficulty = body[cursor++];
  const maxPlayers = body[cursor++];
  const length = decodeVarInt(body, cursor); cursor = length.next;
  const levelType = new TextDecoder("utf-8", { fatal: true }).decode(body.subarray(cursor, cursor + length.value));
  cursor += length.value;
  assert.equal(cursor + 1, body.byteLength);
  return { entityId, gameMode, dimension, difficulty, maxPlayers, levelType, reducedDebugInfo: body[cursor] === 1 };
}

function readJava113Chunk(frame, expectedPacketId, plainsId) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  assert.equal(body.byteLength >= 8, true);
  let cursor = 8;
  assert.equal(body[cursor++], 1, "1.13 chunk has ground-up continuous enabled");
  const mask = decodeVarInt(body, cursor); cursor = mask.next;
  assert.equal(mask.value, 0xffff);
  const dataLength = decodeVarInt(body, cursor); cursor = dataLength.next;
  const dataEnd = cursor + dataLength.value;
  for (let section = 0; section < 16; section++) {
    const bits = body[cursor++];
    assert.ok(bits >= 4 && bits <= 13, `1.13 section ${section} has a valid palette width`);
    let indirect = bits <= 8;
    const paletteLength = decodeVarInt(body, cursor); cursor = paletteLength.next;
    if (indirect) {
      assert.ok(paletteLength.value > 0 && paletteLength.value <= 1 << bits);
      for (let entry = 0; entry < paletteLength.value; entry++) cursor = decodeVarInt(body, cursor).next;
    } else assert.equal(paletteLength.value, 0, "1.13 global palette has its zero-length marker");
    const packedLongs = decodeVarInt(body, cursor); cursor = packedLongs.next;
    assert.equal(packedLongs.value, Math.ceil(4096 * bits / 64), "1.13 state entries are packed across long boundaries");
    cursor += packedLongs.value * 8;
    assert.equal(body.subarray(cursor, cursor + 2048).every((value) => value === 0), true,
      "section block-light values are present and dark");
    cursor += 2048;
    assert.equal(body.subarray(cursor, cursor + 2048).every((value) => value === 0xff), true,
      "section sky-light values are present");
    cursor += 2048;
    assert.ok(cursor <= dataEnd, `1.13 section ${section} stays inside the declared chunk buffer`);
  }
  assert.equal(body.subarray(cursor, cursor + 256).every((value) => value === plainsId), true,
    "1.13 chunk includes all 256 biome IDs after the section arrays");
  cursor += 256;
  assert.equal(cursor, dataEnd, "1.13 chunk buffer ends after section, light, and biome data");
  const blockEntities = decodeVarInt(body, cursor);
  assert.equal(blockEntities.value, 0);
  assert.equal(blockEntities.next, body.byteLength);
  return true;
}

function readJava1122Chunk(frame, expectedPacketId, plainsId) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = 8;
  assert.equal(body[cursor++], 1, "protocol 340 full chunk includes its complete column");
  const mask = decodeVarInt(body, cursor); cursor = mask.next;
  assert.equal(mask.value, 0xffff, "protocol 340 includes all sixteen sections");
  const size = decodeVarInt(body, cursor); cursor = size.next;
  const dataEnd = cursor + size.value;
  assert.equal(size.value, 16 * (4096 * 2 + 2048 + 2048) + 256);
  for (let section = 0; section < 16; section++) {
    const blockStates = body.subarray(cursor, cursor + 4096 * 2);
    assert.equal(blockStates.byteLength, 8192);
    cursor += 8192;
    assert.equal(body.subarray(cursor, cursor + 2048).every((value) => value === 0), true,
      `protocol 340 section ${section} includes zeroed block light`);
    cursor += 2048;
    assert.equal(body.subarray(cursor, cursor + 2048).every((value) => value === 0xff), true,
      `protocol 340 section ${section} includes full sky light`);
    cursor += 2048;
  }
  assert.equal(body.subarray(cursor, cursor + 256).every((value) => value === plainsId), true,
    "protocol 340 appends its 256 biome IDs to the full chunk data");
  cursor += 256;
  assert.equal(cursor, dataEnd);
  const blockEntities = decodeVarInt(body, cursor);
  assert.equal(blockEntities.value, 0);
  assert.equal(blockEntities.next, body.byteLength);
  return true;
}

function readJava1144JoinGame(frame, expectedPacketId) {
  assert.ok(frame, "Java 1.14.4 receives a Join Game packet");
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  let cursor = 0;
  const entityId = view.getInt32(cursor, false); cursor += 4;
  const gameMode = body[cursor++];
  const dimension = view.getInt32(cursor, false); cursor += 4;
  const maxPlayers = body[cursor++];
  const levelTypeLength = decodeVarInt(body, cursor); cursor = levelTypeLength.next;
  const levelType = new TextDecoder("utf-8", { fatal: true }).decode(body.subarray(cursor, cursor + levelTypeLength.value));
  cursor += levelTypeLength.value;
  const viewDistance = decodeVarInt(body, cursor); cursor = viewDistance.next;
  assert.equal(cursor + 1, body.byteLength, "Java 1.14.4 Join Game ends after reducedDebugInfo");
  return { entityId, gameMode, dimension, maxPlayers, levelType, viewDistance: viewDistance.value,
    reducedDebugInfo: body[cursor] === 1 };
}

function readJava115JoinGame(frame, expectedPacketId) {
  assert.ok(frame, "Java 1.15.x receives a Join Game packet");
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  let cursor = 0;
  const entityId = view.getInt32(cursor, false); cursor += 4;
  const gameMode = body[cursor++];
  const dimension = view.getInt32(cursor, false); cursor += 4;
  const seed = view.getBigInt64(cursor, false); cursor += 8;
  const maxPlayers = body[cursor++];
  const levelTypeLength = decodeVarInt(body, cursor); cursor = levelTypeLength.next;
  const levelType = { value: new TextDecoder("utf-8", { fatal: true })
    .decode(body.subarray(cursor, cursor + levelTypeLength.value)), next: cursor + levelTypeLength.value };
  assert.ok(levelType.next <= body.byteLength, "Java 1.15.x level type fits in Join Game");
  cursor = levelType.next;
  const viewDistance = decodeVarInt(body, cursor); cursor = viewDistance.next;
  assert.equal(cursor + 2, body.byteLength, "Java 1.15.x Join Game has exactly two trailing flags");
  return { entityId, gameMode, dimension, seed, maxPlayers, levelType: levelType.value,
    viewDistance: viewDistance.value, reducedDebugInfo: body[cursor] === 1, enableRespawnScreen: body[cursor + 1] === 1 };
}

function registeredPacketId(registrations, packetClassSuffix) {
  const registration = registrations.find(({ packetClass }) => packetClass.endsWith(`.${packetClassSuffix}`));
  assert.ok(registration, `official Java packet registration includes ${packetClassSuffix}`);
  return registration.id;
}

function readJava116Light(frame, expectedPacketId = 0x23, protocolVersion = 751) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = decodeVarInt(body, 0).next;
  cursor = decodeVarInt(body, cursor).next;
  if (protocolVersion > 578) assert.equal(body[cursor++], 1, "1.16 update-light carries trustEdges");
  const masks = [];
  for (let index = 0; index < 4; index++) {
    const mask = decodeVarInt(body, cursor);
    cursor = mask.next;
    masks.push(mask.value);
  }
  assert.deepEqual(masks, [0x3fffe, 0, 1, 0x3ffff]);
  cursor += 17 * 2048;
  assert.equal(cursor, body.byteLength, "1.16 light packet contains exactly 17 raw sky arrays");
  return true;
}

function readLegacy117Light(frame, expectedPacketId = 0x27) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = 0;
  cursor = decodeVarInt(body, cursor).next; // chunk X
  cursor = decodeVarInt(body, cursor).next; // chunk Z
  assert.equal(body[cursor++], 1, "legacy update light carries trustEdges");
  const masks = [];
  for (let index = 0; index < 4; index++) {
    const count = decodeVarInt(body, cursor);
    cursor = count.next;
    assert.equal(count.value, index === 1 ? 0 : 1);
    const values = [];
    for (let word = 0; word < count.value; word++) {
      values.push(new DataView(body.buffer, body.byteOffset + cursor, 8).getBigInt64(0, false));
      cursor += 8;
    }
    masks.push(values);
  }
  assert.deepEqual(masks, [[0x3fffen], [], [1n], [0x3ffffn]]);
  const skyCount = decodeVarInt(body, cursor);
  cursor = skyCount.next;
  assert.equal(skyCount.value, 17);
  for (let index = 0; index < skyCount.value; index++) {
    const length = decodeVarInt(body, cursor);
    cursor = length.next + length.value;
    assert.equal(length.value, 2048);
  }
  const blockCount = decodeVarInt(body, cursor);
  cursor = blockCount.next;
  assert.equal(blockCount.value, 0);
  assert.equal(cursor, body.byteLength);
  return true;
}

function readProtocol762ChunkTrustEdges(frame, expectedPacketId = 0x24) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  const body = frame.subarray(packetId.next);
  let cursor = 8;
  assert.equal(body[cursor++], 10, "heightmaps use an NBT compound root");
  const rootNameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
  cursor += 2 + rootNameLength;
  while (body[cursor] !== 0) {
    assert.equal(body[cursor++], 12, "heightmap entries are long arrays");
    const nameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
    cursor += 2 + nameLength;
    const elementCount = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
    cursor += 4 + elementCount * 8;
  }
  cursor++;
  const chunkDataLength = decodeVarInt(body, cursor);
  cursor = chunkDataLength.next + chunkDataLength.value;
  const blockEntities = decodeVarInt(body, cursor);
  assert.equal(blockEntities.value, 0);
  cursor = blockEntities.next;
  assert.equal(body[cursor++], 1, "legacy chunk data includes trustEdges");
  const readMask = () => {
    const count = decodeVarInt(body, cursor);
    cursor = count.next + count.value * 8;
    assert.ok(cursor <= body.byteLength, "light mask fits in chunk data");
    return count.value;
  };
  assert.equal(readMask(), 1, "one sky light mask is present");
  assert.equal(readMask(), 0, "block light mask is empty");
  assert.equal(readMask(), 1, "empty sky light mask is present");
  assert.equal(readMask(), 1, "empty block light mask is present");
  const skyArrays = decodeVarInt(body, cursor);
  cursor = skyArrays.next;
  assert.equal(skyArrays.value, 17, "all 17 sky light arrays are present");
  for (let index = 0; index < skyArrays.value; index++) {
    const length = decodeVarInt(body, cursor);
    cursor = length.next + length.value;
    assert.equal(length.value, 2048, "sky light array has the protocol length");
  }
  const blockArrays = decodeVarInt(body, cursor);
  cursor = blockArrays.next;
  assert.equal(blockArrays.value, 0, "block light array set is empty");
  assert.equal(cursor, body.byteLength, "chunk packet ends after its light arrays");
  return true;
}

function readBlockChangeState(frame, expectedPacketId = 0x0a) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, expectedPacketId);
  return decodeVarInt(frame, packetId.next + 8).value;
}

function packetBody(frame) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.next + frameLength.value, frame.byteLength);
  const packetId = decodeVarInt(frame, frameLength.next);
  return frame.subarray(packetId.next);
}

function readFramedPacketId(frame) {
  const frameLength = decodeVarInt(frame, 0);
  return decodeVarInt(frame, frameLength.next).value;
}

function makeProtocol766BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x38), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeKnownPacksResponse(coreVersion = null) {
  return encodeFrame(coreVersion === null
    ? concat(encodeVarInt(0x07), encodeVarInt(0))
    : concatAll(encodeVarInt(0x07), encodeVarInt(1), encodeString("minecraft"), encodeString("core"), encodeString(coreVersion)));
}

function readKnownPacks(frame) {
  const packetId = decodeVarInt(frame, 0);
  assert.equal(packetId.value, 0x0e, "clientbound known-packs packet id");
  const count = decodeVarInt(frame, packetId.next);
  let cursor = count.next;
  const packs = [];
  for (let index = 0; index < count.value; index++) {
    const namespace = readProtocolString(frame, cursor); cursor = namespace.next;
    const id = readProtocolString(frame, cursor); cursor = id.next;
    const version = readProtocolString(frame, cursor); cursor = version.next;
    packs.push({ namespace: namespace.value, id: id.value, version: version.value });
  }
  assert.equal(cursor, frame.byteLength, "known-packs packet has no trailing data");
  return packs;
}

function makeProtocol768BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3a), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol769BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3c), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol770BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3e), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol771BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol772BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), concatAll(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol773CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concatAll(encodeVarInt(0x37),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol773BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(0x3f), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol774CreativeSlotPacket(slot, itemId, packetId = 0x37) {
  return encodeFrame(concatAll(encodeVarInt(packetId),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol774BlockPlacePacket(x, y, z, face, sequence, packetId = 0x3f, worldBorderHit = false) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concatAll(encodeVarInt(packetId), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), worldBorderHit ? Uint8Array.of(0, 0) : Uint8Array.of(0), encodeVarInt(sequence)));
}

function readProtocol768SeaLevel(frame) {
  const packetId = decodeVarInt(frame, 0);
  const body = frame.subarray(packetId.next);
  let cursor = 5; // entity id and hardcore
  const worldCount = decodeVarInt(body, cursor);
  cursor = worldCount.next;
  for (let index = 0; index < worldCount.value; index++) cursor = readProtocolString(body, cursor).next;
  for (let index = 0; index < 3; index++) cursor = decodeVarInt(body, cursor).next;
  cursor += 3; // reduced debug info, death screen, limited crafting
  cursor = decodeVarInt(body, cursor).next; // dimension type
  cursor = readProtocolString(body, cursor).next; // current dimension
  cursor += 8 + 5; // seed, game modes, debug/flat/death booleans
  cursor = decodeVarInt(body, cursor).next; // portal cooldown
  return decodeVarInt(body, cursor).value;
}

function readTranslatedChunkSection(frame, protocolVersion, sectionIndex) {
  const frameLength = decodeVarInt(frame, 0);
  assert.equal(frameLength.value, frame.byteLength - frameLength.next, "translated chunk frame length is valid");
  const packetId = decodeVarInt(frame, frameLength.next);
  const body = frame.subarray(packetId.next);
  let cursor = 8;
  if (protocolVersion <= 754) {
    assert.equal(body[cursor++], 1, "1.16 chunk carries a complete ground-up column");
    if (protocolVersion === 735 || protocolVersion === 736) assert.equal(body[cursor++], 0, "1.16 chunk ignoreOldData is false");
    cursor = decodeVarInt(body, cursor).next; // 16-bit section mask
  }
  if (protocolVersion >= 755 && protocolVersion <= 756) {
    const maskWords = decodeVarInt(body, cursor);
    cursor = maskWords.next + maskWords.value * 8;
  }
  if (protocolVersion >= 770) {
    const count = decodeVarInt(body, cursor);
    assert.equal(count.value, 2, "modern chunk has two typed heightmaps");
    cursor = count.next;
    for (let index = 0; index < count.value; index++) {
      cursor = decodeVarInt(body, cursor).next;
      const longCount = decodeVarInt(body, cursor);
      cursor = longCount.next + longCount.value * 8;
    }
  } else {
    assert.equal(body[cursor++], 10, "chunk heightmaps begin with a compound NBT root");
    if (protocolVersion <= 763) {
      const rootNameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
      cursor += 2 + rootNameLength;
    }
    while (cursor < body.byteLength && body[cursor] !== 0) {
      assert.equal(body[cursor++], 12, "flat-world heightmaps use long-array NBT tags");
      const nameLength = new DataView(body.buffer, body.byteOffset + cursor, 2).getUint16(0, false);
      cursor += 2 + nameLength;
      const longCount = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
      assert.ok(longCount >= 0 && longCount <= 4096, "heightmap NBT length is bounded");
      cursor += 4 + longCount * 8;
    }
    assert.equal(body[cursor++], 0, "chunk heightmap compound is terminated");
  }
  let legacyBiomeId;
  if ((protocolVersion >= 573 && protocolVersion <= 578) || protocolVersion === 735 || protocolVersion === 736) {
    const biome = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
    legacyBiomeId = biome;
    for (let index = 0; index < 1024; index++) {
      const entry = new DataView(body.buffer, body.byteOffset + cursor, 4).getInt32(0, false);
      assert.equal(entry, legacyBiomeId);
      cursor += 4;
    }
  } else if (protocolVersion >= 751 && protocolVersion <= 756) {
    const biomeCount = decodeVarInt(body, cursor);
    cursor = biomeCount.next;
    assert.equal(biomeCount.value, 1024);
    const biome = decodeVarInt(body, cursor);
    legacyBiomeId = biome.value;
    for (let index = 0; index < biomeCount.value; index++) {
      const entry = decodeVarInt(body, cursor);
      assert.equal(entry.value, legacyBiomeId);
      cursor = entry.next;
    }
  }
  const dataLength = decodeVarInt(body, cursor);
  cursor = dataLength.next;
  assert.ok(cursor + dataLength.value <= body.byteLength, "chunk section byte array fits in the packet");
  if (protocolVersion <= 756) {
    const section = readProtocolBlockOnlySection(body.subarray(cursor, cursor + dataLength.value), sectionIndex,
      protocolVersion <= 754 ? 14 : 15);
    return { ...section, biomeId: legacyBiomeId };
  }
  return readProtocolChunkSection(body.subarray(cursor, cursor + dataLength.value), sectionIndex, protocolVersion);
}

function readProtocolBlockOnlySection(bytes, sectionIndex, globalBits) {
  let cursor = 0;
  let selected;
  for (let index = 0; index <= sectionIndex; index++) {
    const nonAirCount = new DataView(bytes.buffer, bytes.byteOffset + cursor, 2).getUint16(0, false);
    cursor += 2;
    const blocks = readProtocolPalettedContainer(bytes, cursor, 4096, 4, globalBits, 763);
    cursor = blocks.next;
    if (index === sectionIndex) selected = { nonAirCount, blockPalette: blocks.palette };
  }
  return selected;
}

function readProtocolChunkSection(bytes, sectionIndex, protocolVersion) {
  let cursor = 0;
  let selected;
  for (let index = 0; index <= sectionIndex; index++) {
    const countBytes = protocolVersion >= 775 ? 4 : 2;
    assert.ok(cursor + countBytes <= bytes.byteLength, `chunk section ${index} has its block and fluid counts`);
    const counts = new DataView(bytes.buffer, bytes.byteOffset + cursor, countBytes);
    const nonAirCount = counts.getUint16(0, false);
    const fluidCount = protocolVersion >= 775 ? counts.getUint16(2, false) : null;
    cursor += countBytes;
    const blocks = readProtocolPalettedContainer(bytes, cursor, 4096, 4,
      protocolVersion <= 754 ? 14 : 15, protocolVersion);
    cursor = blocks.next;
    const biomes = readProtocolPalettedContainer(bytes, cursor, 64, 1, 6, protocolVersion);
    cursor = biomes.next;
    if (index === sectionIndex) selected = { nonAirCount, fluidCount, blockPalette: blocks.palette, biomeId: biomes.palette[0] };
  }
  return selected;
}

function readProtocolPalettedContainer(bytes, offset, valueCount, minimumBits, globalBits, protocolVersion) {
  assert.ok(offset < bytes.byteLength, "paletted container starts inside chunk data");
  const bits = bytes[offset++];
  if (bits === 0) {
    const value = decodeVarInt(bytes, offset);
    offset = value.next;
    if (protocolVersion < 775) {
      const wordCount = decodeVarInt(bytes, offset);
      assert.equal(wordCount.value, 0, "single-value palette has no packed long values");
      offset = wordCount.next;
    }
    return { palette: [value.value], next: offset };
  }
  const localPalette = bits < globalBits;
  const palette = [];
  if (localPalette) {
    assert.ok(bits >= minimumBits, "local palette uses the version minimum bit width");
    const size = decodeVarInt(bytes, offset);
    offset = size.next;
    for (let index = 0; index < size.value; index++) {
      const value = decodeVarInt(bytes, offset);
      palette.push(value.value);
      offset = value.next;
    }
  }
  const packedBits = localPalette ? bits : globalBits;
  const valuesPerLong = Math.floor(64 / packedBits);
  const longCount = Math.ceil(valueCount / valuesPerLong);
  if (protocolVersion < 775) {
    const encodedLongCount = decodeVarInt(bytes, offset);
    assert.equal(encodedLongCount.value, longCount, "palette array length matches its implied packed size");
    offset = encodedLongCount.next;
  }
  assert.ok(offset + longCount * 8 <= bytes.byteLength, "fixed-size packed palette data fits without a length prefix");
  return { palette: localPalette ? palette : [], next: offset + longCount * 8 };
}

function makeProtocol766EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x16), concatAll(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function createFrameReader(socket) {
  let bytes = Buffer.alloc(0);
  const frames = [];
  const waiters = [];
  socket.on("data", (chunk) => {
    bytes = Buffer.concat([bytes, chunk]);
    while (true) {
      const size = decodeVarIntMaybe(bytes, 0);
      if (!size) break;
      const end = size.next + size.value;
      if (bytes.length < end) break;
      const frame = bytes.subarray(size.next, end);
      bytes = bytes.subarray(end);
      const waiter = waiters.shift();
      if (waiter) waiter.resolve(frame);
      else frames.push(frame);
    }
  });
  socket.on("error", (error) => {
    while (waiters.length) waiters.shift().reject(error);
  });
  socket.on("end", () => {
    while (waiters.length) waiters.shift().reject(new Error("TCP socket ended before the expected packet"));
  });
  return {
    next() {
      if (frames.length) return Promise.resolve(frames.shift());
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          const index = waiters.findIndex((waiter) => waiter.resolve === wrappedResolve);
          if (index >= 0) waiters.splice(index, 1);
          reject(new Error("TCP packet timed out"));
        }, 5000);
        const wrappedResolve = (value) => { clearTimeout(timer); resolve(value); };
        waiters.push({ resolve: wrappedResolve, reject: (error) => { clearTimeout(timer); reject(error); } });
      });
    }
  };
}

function encodeFrame(payload) {
  return concat(encodeVarInt(payload.length), payload);
}

function encodeVarInt(value) {
  let remaining = value >>> 0;
  const bytes = [];
  while ((remaining & 0xffffff80) !== 0) {
    bytes.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}

function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
}

function readProtocolString(bytes, offset) {
  const length = decodeVarInt(bytes, offset);
  const end = length.next + length.value;
  if (end > bytes.length) throw new Error("truncated protocol string");
  return { value: new TextDecoder().decode(bytes.subarray(length.next, end)), next: end };
}

function decodeVarInt(bytes, offset) {
  const result = decodeVarIntMaybe(bytes, offset);
  if (!result) throw new Error("truncated VarInt");
  return result;
}

function decodeVarIntMaybe(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    const position = offset + index;
    if (position >= bytes.length) return null;
    const byte = bytes[position];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: position + 1 };
  }
  throw new Error("VarInt too long");
}

function concat(left, right) {
  const output = new Uint8Array(left.length + right.length);
  output.set(left, 0);
  output.set(right, left.length);
  return output;
}

function concatAll(...chunks) {
  return chunks.reduce((combined, chunk) => concat(combined, chunk), new Uint8Array(0));
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
