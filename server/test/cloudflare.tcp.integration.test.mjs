import test from "node:test";
import assert from "node:assert/strict";
import { createConnection } from "node:net";
import { once } from "node:events";
import { WebSocket } from "ws";
import protocolIds578 from "../src/core/data/java-1.15.2-protocol-ids.json" with { type: "json" };
import protocolIds404 from "../src/core/data/java-1.13.2-protocol-ids.json" with { type: "json" };
import protocolIds338 from "../src/core/data/java-1.12.1-protocol-ids.json" with { type: "json" };
import protocolIds335 from "../src/core/data/java-1.12-protocol-ids.json" with { type: "json" };
import contentIds338 from "../src/core/data/java-1.12.1-content-ids.json" with { type: "json" };
import contentIds335 from "../src/core/data/java-1.12-content-ids.json" with { type: "json" };
import blockStateIds338 from "../src/core/data/java-1.12.1-block-state-ids.json" with { type: "json" };
import blockStateIds335 from "../src/core/data/java-1.12-block-state-ids.json" with { type: "json" };
import protocolIds340 from "../src/core/data/java-1.12.2-protocol-ids.json" with { type: "json" };
import protocolIds316 from "../src/core/data/java-1.11.2-protocol-ids.json" with { type: "json" };
import protocolIds315 from "../src/core/data/java-1.11-protocol-ids.json" with { type: "json" };
import protocolIds210 from "../src/core/data/java-1.10.2-protocol-ids.json" with { type: "json" };
import protocolIds110 from "../src/core/data/java-1.9.4-protocol-ids.json" with { type: "json" };
import protocolIds109 from "../src/core/data/java-1.9.2-protocol-ids.json" with { type: "json" };
import protocolIds108 from "../src/core/data/java-1.9.1-protocol-ids.json" with { type: "json" };
import protocolIds107 from "../src/core/data/java-1.9-protocol-ids.json" with { type: "json" };
import protocolIds47 from "../src/core/data/java-1.8.9-protocol-ids.json" with { type: "json" };
import protocolIds5 from "../src/core/data/java-1.7.10-protocol-ids.json" with { type: "json" };
import protocolIds4 from "../src/core/data/java-1.7.5-protocol-ids.json" with { type: "json" };
import contentIds340 from "../src/core/data/java-1.12.2-content-ids.json" with { type: "json" };
import contentIds316 from "../src/core/data/java-1.11.2-content-ids.json" with { type: "json" };
import contentIds315 from "../src/core/data/java-1.11-content-ids.json" with { type: "json" };
import contentIds210 from "../src/core/data/java-1.10.2-content-ids.json" with { type: "json" };
import contentIds110 from "../src/core/data/java-1.9.4-content-ids.json" with { type: "json" };
import blockStateIds340 from "../src/core/data/java-1.12.2-block-state-ids.json" with { type: "json" };
import blockStateIds316 from "../src/core/data/java-1.11.2-block-state-ids.json" with { type: "json" };
import blockStateIds210 from "../src/core/data/java-1.10.2-block-state-ids.json" with { type: "json" };
import blockStateIds110 from "../src/core/data/java-1.9.4-block-state-ids.json" with { type: "json" };
import protocolIds498 from "../src/core/data/java-1.14.4-protocol-ids.json" with { type: "json" };
import protocolIds490 from "../src/core/data/java-1.14.3-protocol-ids.json" with { type: "json" };
import protocolIds485 from "../src/core/data/java-1.14.2-protocol-ids.json" with { type: "json" };
import protocolIds480 from "../src/core/data/java-1.14.1-protocol-ids.json" with { type: "json" };
import protocolIds477 from "../src/core/data/java-1.14-protocol-ids.json" with { type: "json" };
import protocolIds573 from "../src/core/data/java-1.15-protocol-ids.json" with { type: "json" };
import protocolIds575 from "../src/core/data/java-1.15.1-protocol-ids.json" with { type: "json" };
import contentIds498 from "../src/core/data/java-1.14.4-content-ids.json" with { type: "json" };
import blockStateIds498 from "../src/core/data/java-1.14.4-block-state-ids.json" with { type: "json" };
import protocolIds735 from "../src/core/data/java-1.16-protocol-ids.json" with { type: "json" };
import protocolIds736 from "../src/core/data/java-1.16.1-protocol-ids.json" with { type: "json" };
import protocolIds751 from "../src/core/data/java-1.16.2-protocol-ids.json" with { type: "json" };
import protocolIds753 from "../src/core/data/java-1.16.3-protocol-ids.json" with { type: "json" };
import protocolIds754 from "../src/core/data/java-1.16.5-protocol-ids.json" with { type: "json" };
import protocolIds755 from "../src/core/data/java-1.17-protocol-ids.json" with { type: "json" };
import protocolIds756 from "../src/core/data/java-1.17.1-protocol-ids.json" with { type: "json" };
import protocolIds768 from "../src/core/data/java-1.21.3-protocol-ids.json" with { type: "json" };
import protocolIds769 from "../src/core/data/java-1.21.4-protocol-ids.json" with { type: "json" };
import protocolIds770 from "../src/core/data/java-1.21.5-protocol-ids.json" with { type: "json" };
import protocolIds771 from "../src/core/data/java-1.21.6-protocol-ids.json" with { type: "json" };
import protocolIds772 from "../src/core/data/java-1.21.8-protocol-ids.json" with { type: "json" };
import protocolIds773 from "../src/core/data/java-1.21.10-protocol-ids.json" with { type: "json" };
import protocolIds774 from "../src/core/data/java-1.21.11-protocol-ids.json" with { type: "json" };
import protocolIds775 from "../src/core/data/java-26.1.2-protocol-ids.json" with { type: "json" };
import protocolIds776 from "../src/core/data/java-26.2-protocol-ids.json" with { type: "json" };
import protocolIds777 from "../src/core/data/java-26.3-protocol-ids.json" with { type: "json" };
import protocolIds778 from "../src/core/data/java-26.4-protocol-ids.json" with { type: "json" };
import protocolIds779 from "../src/core/data/java-26.4.1-protocol-ids.json" with { type: "json" };
import contentIds775 from "../src/core/data/java-26.1.2-content-ids.json" with { type: "json" };
import blockStateIds775 from "../src/core/data/java-26.1.2-block-state-ids.json" with { type: "json" };
import contentIds779 from "../src/core/data/java-26.4.1-content-ids.json" with { type: "json" };
import blockStateIds779 from "../src/core/data/java-26.4.1-block-state-ids.json" with { type: "json" };
import networkRegistryData779 from "../src/core/data/java-26.4.1-network-registries.json" with { type: "json" };
import protocolIds761 from "../src/core/data/java-1.19.3-protocol-ids.json" with { type: "json" };
import protocolIds758 from "../src/core/data/java-1.18.2-protocol-ids.json" with { type: "json" };
import protocolIds757 from "../src/core/data/java-1.18.1-protocol-ids.json" with { type: "json" };
import protocolIds759 from "../src/core/data/java-1.19-protocol-ids.json" with { type: "json" };
import protocolIds760 from "../src/core/data/java-1.19.2-protocol-ids.json" with { type: "json" };
import contentIds761 from "../src/core/data/java-1.19.3-content-ids.json" with { type: "json" };
import contentIds758 from "../src/core/data/java-1.18.2-content-ids.json" with { type: "json" };
import contentIds757 from "../src/core/data/java-1.18.1-content-ids.json" with { type: "json" };
import contentIds759 from "../src/core/data/java-1.19-content-ids.json" with { type: "json" };
import contentIds760 from "../src/core/data/java-1.19.2-content-ids.json" with { type: "json" };
import blockStateIds759 from "../src/core/data/java-1.19-block-state-ids.json" with { type: "json" };
import blockStateIds758 from "../src/core/data/java-1.18.2-block-state-ids.json" with { type: "json" };
import blockStateIds757 from "../src/core/data/java-1.18.1-block-state-ids.json" with { type: "json" };
import blockStateIds760 from "../src/core/data/java-1.19.2-block-state-ids.json" with { type: "json" };
import blockStateIds761 from "../src/core/data/java-1.19.3-block-state-ids.json" with { type: "json" };
import blockStateIds763 from "../src/core/data/java-1.20.1-block-state-ids.json" with { type: "json" };
import contentIds578 from "../src/core/data/java-1.15.2-content-ids.json" with { type: "json" };
import blockStateIds578 from "../src/core/data/java-1.15.2-block-state-ids.json" with { type: "json" };
import contentIds762 from "../src/core/data/java-1.19.4-content-ids.json" with { type: "json" };
import blockStateIds762 from "../src/core/data/java-1.19.4-block-state-ids.json" with { type: "json" };
import contentIds755 from "../src/core/data/java-1.17-content-ids.json" with { type: "json" };
import contentIds736 from "../src/core/data/java-1.16.1-content-ids.json" with { type: "json" };
import contentIds735 from "../src/core/data/java-1.16-content-ids.json" with { type: "json" };
import contentIds754 from "../src/core/data/java-1.16.5-content-ids.json" with { type: "json" };
import contentIds751 from "../src/core/data/java-1.16.2-content-ids.json" with { type: "json" };
import contentIds753 from "../src/core/data/java-1.16.3-content-ids.json" with { type: "json" };
import blockStateIds755 from "../src/core/data/java-1.17-block-state-ids.json" with { type: "json" };
import blockStateIds736 from "../src/core/data/java-1.16.1-block-state-ids.json" with { type: "json" };
import blockStateIds735 from "../src/core/data/java-1.16-block-state-ids.json" with { type: "json" };
import blockStateIds754 from "../src/core/data/java-1.16.5-block-state-ids.json" with { type: "json" };
import blockStateIds751 from "../src/core/data/java-1.16.2-block-state-ids.json" with { type: "json" };
import blockStateIds753 from "../src/core/data/java-1.16.3-block-state-ids.json" with { type: "json" };
import contentIds756 from "../src/core/data/java-1.17.1-content-ids.json" with { type: "json" };
import blockStateIds756 from "../src/core/data/java-1.17.1-block-state-ids.json" with { type: "json" };
import {
  createJava1201ChunkPacket,
  deriveJava1201OfflineUuid,
  encodeJava1201Position
} from "../src/core/java-1_20_1-world.mjs";

const tcpPort = Number.parseInt(process.env.MCSR_TCP_PORT ?? "", 10);
const httpPort = Number.parseInt(process.env.MCSR_HTTP_PORT ?? "", 10);
const adminUrl = process.env.MCSR_ADMIN_URL;
const adminToken = process.env.MCSR_ADMIN_TOKEN;

test("Wrangler native TCP and WebSocket clients share one Durable Object multiplayer room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const tcp = createConnection({ host: "127.0.0.1", port: tcpPort });
  const tcpReader = createTcpFrameReader(tcp);
  let ws;
  try {
    await once(tcp, "connect");
    tcp.write(concat(makeHandshake(2), makeLoginStart("NativePlayer")));
    for (let index = 0; index < 22; index++) await tcpReader.next();

    ws = await connectWebSocket(`ws://127.0.0.1:${process.env.MCSR_HTTP_PORT ?? "8788"}/ws/research`);
    const wsReader = createWebSocketFrameReader(ws);
    ws.send(makeHandshake(2));
    ws.send(makeLoginStart("WebSocketPlayer"));
    for (let index = 0; index < 22; index++) await wsReader.next();

    assert.equal(readPacketId(await tcpReader.next()), 0x3a, "native TCP player sees WebSocket player's player-list entry");
    assert.equal(readPacketId(await tcpReader.next()), 0x03, "native TCP player sees WebSocket player's entity");
    assert.equal(readPacketId(await wsReader.next()), 0x3a, "WebSocket player sees native TCP player's player-list entry");
    assert.equal(readPacketId(await wsReader.next()), 0x03, "WebSocket player sees native TCP player's entity");

    ws.send(makePositionPacket(4.5, 65, 0.5));
    assert.equal(readPacketId(await tcpReader.next()), 0x68, "WebSocket movement is relayed to native TCP");
    ws.send(makeBlockDigPacket(0, 64, 0));
    assert.equal(readPacketId(await wsReader.next()), 0x06, "block interaction receives its acknowledgement");
    assert.equal(readPacketId(await wsReader.next()), 0x0a, "block interaction updates the actor's world");
    assert.equal(readPacketId(await tcpReader.next()), 0x0a, "block interaction is broadcast to native TCP");

    ws.send(makeCreativeSlotPacket(36, 1));
    ws.send(makeBlockPlacePacket(0, 64, 0, 1, 1));
    assert.equal(readPacketId(await wsReader.next()), 0x06, "block placement receives its sequence acknowledgement");
    assert.equal(readPacketId(await wsReader.next()), 0x0a, "the actor receives the placed block state");
    assert.equal(readPacketId(await tcpReader.next()), 0x0a, "block placement is broadcast to native TCP");

    if (adminUrl && adminToken) {
      const playersResponse = await fetch(`${adminUrl}/admin/v1/players`, {
        headers: { authorization: `Bearer ${adminToken}` }
      });
      assert.equal(playersResponse.status, 200);
      const players = (await playersResponse.json()).players.map((player) => player.username).sort();
      assert.deepEqual(players, ["NativePlayer", "WebSocketPlayer"]);

      const kickResponse = await fetch(`${adminUrl}/admin/v1/commands`, {
        method: "POST",
        headers: { authorization: `Bearer ${adminToken}`, "content-type": "application/json" },
        body: JSON.stringify({ type: "kick", username: "NativePlayer", reason: "integration test" })
      });
      assert.equal(kickResponse.status, 200);
      assert.equal((await kickResponse.json()).kicked, true);
      assert.equal(readPacketId(await tcpReader.next()), 0x1a, "admin kick sends a clientbound disconnect packet");
    } else {
      tcp.destroy();
    }
    assert.equal(readPacketId(await wsReader.next()), 0x39, "native TCP disconnect removes its player-list entry");
    assert.equal(readPacketId(await wsReader.next()), 0x3e, "native TCP disconnect destroys its entity");

    if (adminUrl && adminToken) {
      const ban = await postAdmin({ type: "ban", username: "WebSocketPlayer" });
      assert.equal(ban.kicked, true, "ban removes an online player immediately");
      const blocked = await connectAndExpectClose(tcpPort, "WebSocketPlayer");
      assert.equal(blocked, true, "a banned username cannot log in again");
      await postAdmin({ type: "unban", username: "WebSocketPlayer" });
      const restored = await connectLoggedIn(tcpPort, "WebSocketPlayer");
      const sharedChunk = restored.initialFrames.filter((frame) => readPacketId(frame) === 0x24)[4];
      const expectedChunk = createJava1201ChunkPacket(0, 0, { "0,64,0": 0, "0,65,0": 1 });
      assert.deepEqual(Buffer.from(sharedChunk), Buffer.from(expectedChunk.subarray(readVarIntMaybe(expectedChunk, 0).next)),
        "a later player receives the world block edit in chunk data");
      restored.client.destroy();
      const saved = await postAdmin({ type: "save" });
      assert.equal(saved.ok, true, "admin can force a world save");
      assert.equal(saved.savedBlockOverrides, 2);
    }
  } finally {
    tcp.destroy();
    ws?.close();
  }
});

test("Durable Object routes protocol 765 mixed-version movement, block edits, and entity state", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201");
  let modern;
  try {
    // Breed a dedicated test sheep before the other protocol cases run. The
    // Durable Object is intentionally shared by this suite, so repeatedly
    // damaging one of the two default sheep would make later tests depend on
    // execution order and eventually turn a hurt packet into a death packet.
    legacy.client.write(makeCreativeSlotPacket(36, 814)); // protocol 763 minecraft:wheat
    legacy.client.write(makeSheepInteractPacket(0x7fff0001));
    legacy.client.write(makeSheepInteractPacket(0x7fff0002));
    let babySpawned = false;
    for (let index = 0; index < 32 && !babySpawned; index++) {
      const frame = await legacy.reader.next();
      const packetId = readPacketId(frame);
      if (packetId !== 0x01) continue;
      const entityId = readVarIntMaybe(frame, readVarIntMaybe(frame, 0).next);
      babySpawned = entityId?.value === 0x7fff0003;
    }
    assert.equal(babySpawned, true, "the shared world persists a newly bred sheep for later protocol tests");
    const babyMetadata = await legacy.reader.next();
    assert.equal(readPacketId(babyMetadata), 0x52, "the bred sheep's baby metadata follows its spawn");
    assert.equal(readVarIntMaybe(babyMetadata, readVarIntMaybe(babyMetadata, 0).next).value, 0x7fff0003);

    modern = await connectProtocol765(tcpPort, "DoJava1204");
    assert.equal(readPacketId(await modern.reader.next()), 0x3c, "protocol 765 receives the 763 peer list entry");
    assert.equal(readPacketId(await modern.reader.next()), 0x01, "protocol 765 receives the 763 peer entity");
    assert.equal(readPacketId(await legacy.reader.next()), 0x3a, "protocol 763 receives the 765 peer list entry");
    assert.equal(readPacketId(await legacy.reader.next()), 0x03, "protocol 763 receives the 765 peer entity");

    modern.client.write(makePositionPacketWithId(2.5, 65, 0.5, 0x17));
    assert.equal(readPacketId(await legacy.reader.next()), 0x68, "protocol 763 receives protocol 765 movement");

    modern.client.write(makeProtocol765CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol765BlockPlacePacket(1, 64, 0, 1, 41));
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next())], [0x05, 0x09]);
    assert.equal(readPacketId(await legacy.reader.next()), 0x0a, "protocol 763 gets the translated block update");

    modern.client.write(makeProtocol765EntityAttackPacket(0x7fff0001));
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next())], [0x56, 0x1d]);
    assert.deepEqual([readPacketId(await legacy.reader.next()), readPacketId(await legacy.reader.next())], [0x52, 0x1c]);

    modern.client.destroy();
    assert.deepEqual([readPacketId(await legacy.reader.next()), readPacketId(await legacy.reader.next())], [0x39, 0x3e],
      "Durable Object removes the closed protocol 765 player before this test exits");
    legacy.client.destroy();
    await waitForPlayersAbsent(["DoJava1204", "DoJava1201"]);
  } finally {
    modern?.client.destroy();
    legacy.client.destroy();
  }
});

test("Durable Object routes protocol 762 block placement and sheep attacks into the protocol 763 room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For762");
  const oldClient = await connectProtocol762(tcpPort, "DoJava1194");
  try {
    const oldItemId = contentIds762.items.acacia_button;
    const oldNativeState = contentIds762.itemBlockStates[oldItemId];
    const canonicalState = blockStateIds762.toCanonical[oldNativeState];
    const expectedLegacyState = blockStateIds763.toProtocol[canonicalState];
    oldClient.client.write(concat(
      makeProtocol762CreativeSlotPacket(36, oldItemId),
      makeProtocol762BlockPlacePacket(0, 64, 0, 1, 17)
    ));
    await expectPacketIdSkippingUnrelated(oldClient.reader, 0x06,
      "protocol 762 receives its native placement acknowledgement");
    const oldBlock = await expectPacketIdSkippingUnrelated(oldClient.reader, 0x0a,
      "protocol 762 receives its native block update");
    assert.equal(readVarIntMaybe(oldBlock, readVarIntMaybe(oldBlock, 0).next + 8).value, oldNativeState);
    const legacyBlock = await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 762 block update");
    assert.equal(readVarIntMaybe(legacyBlock, readVarIntMaybe(legacyBlock, 0).next + 8).value, expectedLegacyState,
      "Durable Object broadcasts the canonical block as the p763 native state");

    oldClient.client.write(makeProtocol762EntityAttackPacket(0x7fff0002));
    await expectPacketIdSkippingUnrelated(oldClient.reader, 0x52, "protocol 762 receives sheep metadata");
    await expectPacketIdSkippingUnrelated(oldClient.reader, 0x1c, "protocol 762 receives sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52, "protocol 763 receives the sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c, "protocol 763 receives the sheep hurt status");
  } finally {
    oldClient.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1194", "DoJava1201For762"]);
});

test("Durable Object routes protocol 758 login, block edits, breeding, and legacy acknowledgements through one room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const modern = await connectLoggedIn(tcpPort, "DoJava1201For758");
  const oldClient = await connectProtocol758(tcpPort, "DoJava1182");
  assert.equal(await roomHasPlayer("DoJava1182"), true, "protocol 758 remains attached to its Durable Object room");
  const nativeClientbound = (id) => Number(protocolIds758.clientboundFrom763[id]);
  const nativeServerbound = (id) => {
    const mapping = Object.entries(protocolIds758.serverboundTo763).find(([, target]) => Number(target) === id);
    assert.ok(mapping, `protocol 758 maps protocol 763 serverbound packet ${id}`);
    return Number(mapping[0]);
  };
  try {
    oldClient.client.write(makePositionPacketWithId(2.5, 65, 0.5, nativeServerbound(0x14)));
    await expectPacketIdSkippingUnrelated(modern.reader, 0x68,
      "protocol 758 movement reaches the protocol 763 peer");
    const nativeItem = contentIds758.items.acacia_button;
    const nativeState = contentIds758.itemBlockStates[nativeItem];
    const canonicalState = Number(blockStateIds758.toCanonical[nativeState]);
    const p763State = Number(blockStateIds763.toProtocol[canonicalState]);
    oldClient.client.write(concat(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, nativeItem),
      makeProtocol758BlockPlacePacket(nativeServerbound(0x31), 3, 64, 0, 1)
    ));
    const placed = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 758 receives its native block update without a sequence ack");
    assert.equal(readVarIntMaybe(placed, readVarIntMaybe(placed, 0).next + 8).value, nativeState);
    const placedModern = await expectPacketIdSkippingUnrelated(modern.reader, 0x0a,
      "protocol 763 receives the protocol 758 world edit");
    assert.equal(readVarIntMaybe(placedModern, readVarIntMaybe(placedModern, 0).next + 8).value, p763State);

    oldClient.client.write(makeProtocol758BlockDigPacket(nativeServerbound(0x1d), 3, 65, 0, 0));
    assert.equal(readPacketId(await oldClient.reader.next()), 0x08,
      "protocol 758 receives the native position/state/status digging acknowledgement");
    const broken = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 758 receives air after its creative break");
    assert.equal(readVarIntMaybe(broken, readVarIntMaybe(broken, 0).next + 8).value, 0);
    const brokenModern = await expectPacketIdSkippingUnrelated(modern.reader, 0x0a,
      "protocol 763 receives the same canonical air update");
    assert.equal(readVarIntMaybe(brokenModern, readVarIntMaybe(brokenModern, 0).next + 8).value, 0);

    oldClient.client.write(concat(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds758.items.wheat),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), 0x7fff0001),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), 0x7fff0002)
    ));
    assert.deepEqual([readPacketId(await oldClient.reader.next()), readPacketId(await oldClient.reader.next()),
      readPacketId(await oldClient.reader.next())],
    [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)],
    "protocol 758 receives breeding hearts, living-entity spawn, and baby metadata");
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next()),
      readPacketId(await modern.reader.next())], [0x1c, 0x01, 0x52],
    "protocol 763 receives the same breeding result from the authoritative room");
  } finally {
    oldClient.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1182", "DoJava1201For758"]);
});

test("Durable Object routes Java 1.14 through 1.17.1 movement, edits, and breeding through the same world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const targets = [
    [477, protocolIds477, contentIds498, blockStateIds498, "DoJava1140"],
    [480, protocolIds480, contentIds498, blockStateIds498, "DoJava1141"],
    [485, protocolIds485, contentIds498, blockStateIds498, "DoJava1142"],
    [490, protocolIds490, contentIds498, blockStateIds498, "DoJava1143"],
    [498, protocolIds498, contentIds498, blockStateIds498, "DoJava1144"],
    [573, protocolIds573, contentIds578, blockStateIds578, "DoJava115"],
    [575, protocolIds575, contentIds578, blockStateIds578, "DoJava1151"],
    [578, protocolIds578, contentIds578, blockStateIds578, "DoJava1152"],
    [735, protocolIds735, contentIds735, blockStateIds735, "DoJava116"],
    [736, protocolIds736, contentIds736, blockStateIds736, "DoJava1161"],
    [751, protocolIds751, contentIds751, blockStateIds751, "DoJava1162"],
    [753, protocolIds753, contentIds753, blockStateIds753, "DoJava1163"],
    [754, protocolIds754, contentIds754, blockStateIds754, "DoJava1165"],
    [755, protocolIds755, contentIds755, blockStateIds755, "DoJava117"],
    [756, protocolIds756, contentIds756, blockStateIds756, "DoJava1171"]
  ];
  for (const [protocolVersion, protocolIds, contentIds, blockStateIds, oldName] of targets) {
    const modern = await connectLoggedIn(tcpPort, `${oldName}Peer`);
    const oldClient = await connectProtocol117(tcpPort, oldName, protocolVersion, protocolIds);
    const nativeClientbound = (id) => Number(protocolIds.clientboundFrom763[id]);
    const nativeServerbound = (id) => {
      const mapping = Object.entries(protocolIds.serverboundTo763).find(([, target]) => Number(target) === id);
      assert.ok(mapping, `protocol ${protocolVersion} maps protocol 763 serverbound packet ${id}`);
      return Number(mapping[0]);
    };
    try {
      assert.equal(oldClient.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
        `protocol ${protocolVersion} receives nine legacy chunks`);
      assert.equal(oldClient.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x27)).length, 9,
        `protocol ${protocolVersion} receives a separate update-light packet for every chunk`);
      assert.equal(await roomHasPlayer(oldName), true, `protocol ${protocolVersion} remains attached to its Durable Object`);
      await expectPacketIdSkippingUnrelated(modern.reader, 0x3a, "protocol 763 receives the legacy player-list entry");
      await expectPacketIdSkippingUnrelated(modern.reader, 0x03, "protocol 763 receives the legacy player entity");

      oldClient.client.write(makePositionPacketWithId(2.5, 65, 0.5, nativeServerbound(0x14)));
      await expectPacketIdSkippingUnrelated(modern.reader, 0x68,
        `protocol 763 receives protocol ${protocolVersion} movement`);

      const oldItem = contentIds.items.acacia_button;
      const oldState = contentIds.itemBlockStates[oldItem];
      const canonicalState = Number(blockStateIds.toCanonical[oldState]);
      const modernState = Number(blockStateIds763.toProtocol[canonicalState]);
      oldClient.client.write(concat(
        protocolVersion <= 578
          ? makeProtocol1152CreativeSlotPacket(nativeServerbound(0x2b), 36, oldItem)
          : makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, oldItem),
        makeProtocol758BlockPlacePacket(nativeServerbound(0x31), 3, 64, 0, 1)
      ));
      const placed = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
        `protocol ${protocolVersion} receives its placed block`);
      assert.equal(readVarIntMaybe(placed, readVarIntMaybe(placed, 0).next + 8).value, oldState);
      const placedModern = await expectPacketIdSkippingUnrelated(modern.reader, 0x0a,
        `protocol 763 receives protocol ${protocolVersion}'s block edit`);
      assert.equal(readVarIntMaybe(placedModern, readVarIntMaybe(placedModern, 0).next + 8).value, modernState);

      oldClient.client.write(makeProtocol758BlockDigPacket(nativeServerbound(0x1d), 3, 65, 0, 0));
      if (protocolVersion >= 498) {
        await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x06),
          `protocol ${protocolVersion} receives its creative digging acknowledgement`);
      }
      const broken = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
        `protocol ${protocolVersion} receives air after breaking its block`);
      assert.equal(readVarIntMaybe(broken, readVarIntMaybe(broken, 0).next + 8).value, 0);
      const brokenModern = await expectPacketIdSkippingUnrelated(modern.reader, 0x0a,
        `protocol 763 receives the same block removal`);
      assert.equal(readVarIntMaybe(brokenModern, readVarIntMaybe(brokenModern, 0).next + 8).value, 0);

      oldClient.client.write(concat(
        protocolVersion <= 578
          ? makeProtocol1152CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds.items.wheat)
          : makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds.items.wheat),
        protocolVersion <= 578
          ? makeProtocol1152EntityInteractPacket(nativeServerbound(0x10), 0x7fff0001)
          : makeProtocol758EntityInteractPacket(nativeServerbound(0x10), 0x7fff0001),
        protocolVersion <= 578
          ? makeProtocol1152EntityInteractPacket(nativeServerbound(0x10), 0x7fff0002)
          : makeProtocol758EntityInteractPacket(nativeServerbound(0x10), 0x7fff0002)
      ));
      const breedingIds = [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)];
      for (const id of breedingIds) await expectPacketIdSkippingUnrelated(oldClient.reader, id,
        `protocol ${protocolVersion} receives a sheep breeding event`);
      for (const id of [0x1c, 0x01, 0x52]) await expectPacketIdSkippingUnrelated(modern.reader, id,
        "protocol 763 receives the same authoritative sheep breeding event");
    } finally {
      oldClient.client.destroy();
      modern.client.destroy();
    }
    await waitForPlayersAbsent([oldName, `${oldName}Peer`]);
  }
});

test("Durable Object serves Java 1.13.2 chunks and relays mixed-version player entities", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava1132", 404, protocolIds404);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P1132");
  const nativeClientbound = (sourceId) => Number(protocolIds404.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava1132"), true, "protocol 404 remains attached to its Durable Object room");
    assert.ok(legacy.initialFrames.some((frame) => readPacketId(frame) === nativeClientbound(0x28)),
      "Durable Object sends the protocol 404 Join Game packet");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "Durable Object sends nine 1.13.2 Chunk Data packets");
    assert.equal(protocolIds404.clientboundFrom763[0x27], undefined,
      "protocol 404 carries light data inside chunks and has no separate light packet");

    const legacyPeerInfo = await legacy.reader.next();
    assert.equal(readPacketId(legacyPeerInfo), nativeClientbound(0x3a),
      "protocol 404 receives the modern player's legacy player-info entry");
    const legacySpawn = await legacy.reader.next();
    assert.equal(readPacketId(legacySpawn), nativeClientbound(0x03),
      "protocol 404 receives the modern player's legacy entity spawn");
    assert.equal(legacySpawn.at(-1), 0xff, "legacy player spawn ends with an empty metadata terminator");
    assert.equal(readPacketId(await modern.reader.next()), 0x3a,
      "protocol 763 receives the protocol 404 player's player-info entry");
    assert.equal(readPacketId(await modern.reader.next()), 0x03,
      "protocol 763 receives the protocol 404 player's entity spawn");
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1132", "DoJava1201P1132"]);
});

test("Durable Object shares Java 1.12.2 metadata block edits with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava1122", 340, protocolIds340);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P1122");
  const nativeClientbound = (sourceId) => Number(protocolIds340.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava1122"), true,
      "protocol 340 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 340 receives nine legacy chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a),
      "protocol 340 receives protocol 763 player-list data");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03),
      "protocol 340 receives protocol 763 player entity data");
    assert.equal(readPacketId(await modern.reader.next()), 0x3a,
      "protocol 763 receives protocol 340 player-list data");
    assert.equal(readPacketId(await modern.reader.next()), 0x03,
      "protocol 763 receives protocol 340 player entity data");

    const placeLegacyBlock = (x, itemId, damage) => {
      const slot = concat(Uint8Array.of(0, 36, (itemId >>> 8) & 0xff, itemId & 0xff, 1,
        (damage >>> 8) & 0xff, damage & 0xff, 0));
      const position = new Uint8Array(8);
      new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, 64, 0), false);
      const place = concat(position, concat(Uint8Array.of(1, 0), new Uint8Array(12)));
      legacy.client.write(concat(
        encodeFrame(concat(encodeVarInt(0x1b), slot)),
        encodeFrame(concat(encodeVarInt(0x1f), place))
      ));
    };
    const p763StateFor = (canonicalState) => Number(blockStateIds763.toProtocol[canonicalState]);
    placeLegacyBlock(0, contentIds340.items.wool, 14);
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a),
      "protocol 340 receives the metadata-aware native block update");
    assert.equal(readPacketId(modernPlaced), 0x0a,
      "protocol 763 receives the same block update from the Durable Object");
    const legacyWoolState = Number(contentIds340.itemDamageStates[`${contentIds340.items.wool}:14`]);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds340.toProtocol[legacyWoolState]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      p763StateFor(legacyWoolState), "the canonical shared state preserves red-wool metadata");

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    legacy.client.write(encodeFrame(concat(encodeVarInt(0x14), concat(encodeVarInt(2), concat(dig, Uint8Array.of(1))))));
    const oldBroken = await legacy.reader.next();
    const modernBroken = await modern.reader.next();
    assert.equal(readPacketId(oldBroken), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernBroken), 0x0a);
    assert.equal(readVarIntMaybe(oldBroken, readVarIntMaybe(oldBroken, 0).next + 8).value, 0);
    assert.equal(readVarIntMaybe(modernBroken, readVarIntMaybe(modernBroken, 0).next + 8).value, 0,
      "the Durable Object broadcasts protocol 340 block breaking as canonical air");
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1122", "DoJava1201P1122"]);
});

test("Durable Object shares protocol 316 players and metadata block edits with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava1112", 316, protocolIds316);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P1112");
  const nativeClientbound = (sourceId) => Number(protocolIds316.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava1112"), true,
      "protocol 316 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 316 receives nine legacy chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a),
      "protocol 316 receives the modern player's legacy player-info entry");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03),
      "protocol 316 receives the modern player's legacy player spawn");
    assert.equal(readPacketId(await modern.reader.next()), 0x3a,
      "the modern client receives protocol 316 player-info data");
    assert.equal(readPacketId(await modern.reader.next()), 0x03,
      "the modern client receives the protocol 316 player spawn");

    const slot = Uint8Array.of(0, 36, 0, contentIds316.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0), new Uint8Array(12)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x18), slot)),
      encodeFrame(concat(encodeVarInt(0x1c), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalWool = Number(contentIds316.itemDamageStates[`${contentIds316.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds316.toProtocol[canonicalWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalWool]), "the shared world retains the 1.11 red-wool variant");

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    legacy.client.write(encodeFrame(concat(encodeVarInt(0x13), concat(encodeVarInt(2), concat(dig, Uint8Array.of(1))))));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x0a));
    assert.equal(readPacketId(await modern.reader.next()), 0x0a);
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1112", "DoJava1201P1112"]);
});

test("Durable Object routes Java 1.11 protocol 315 players and native block edits through the shared room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava111", 315, protocolIds315);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P111");
  const nativeClientbound = (sourceId) => Number(protocolIds315.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava111"), true);
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9);
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);

    const slot = Uint8Array.of(0, 36, 0, contentIds315.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0), new Uint8Array(12)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x18), slot)),
      encodeFrame(concat(encodeVarInt(0x1c), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalWool = Number(contentIds315.itemDamageStates[`${contentIds315.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds316.toProtocol[canonicalWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalWool]));
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava111", "DoJava1201P111"]);
});

test("Durable Object shares protocol 110 players and legacy block edits with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava194", 110, protocolIds110);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P194");
  const nativeClientbound = (sourceId) => Number(protocolIds110.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava194"), true,
      "protocol 110 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 110 receives nine legacy chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);

    const slot = Uint8Array.of(0, 36, 0, contentIds110.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0, 8, 8, 8)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x18), slot)),
      encodeFrame(concat(encodeVarInt(0x1c), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalWool = Number(contentIds110.itemDamageStates[`${contentIds110.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds110.toProtocol[canonicalWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalWool]));

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    legacy.client.write(encodeFrame(concat(encodeVarInt(0x13), concat(encodeVarInt(2), concat(dig, Uint8Array.of(1))))));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x0a));
    assert.equal(readPacketId(await modern.reader.next()), 0x0a);
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava194", "DoJava1201P194"]);
});

test("Durable Object shares protocol 109 players and legacy block edits with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava192", 109, protocolIds109);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P192");
  const nativeClientbound = (sourceId) => Number(protocolIds109.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava192"), true,
      "protocol 109 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 109 receives nine legacy chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);

    const slot = Uint8Array.of(0, 36, 0, contentIds110.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0, 8, 8, 8)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x18), slot)),
      encodeFrame(concat(encodeVarInt(0x1c), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalWool = Number(contentIds110.itemDamageStates[`${contentIds110.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds110.toProtocol[canonicalWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalWool]));

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    legacy.client.write(encodeFrame(concat(encodeVarInt(0x13), concat(encodeVarInt(2), concat(dig, Uint8Array.of(1))))));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x0a));
    assert.equal(readPacketId(await modern.reader.next()), 0x0a);
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava192", "DoJava1201P192"]);
});

test("Durable Object routes Java 1.9.1 protocol 108 through the multiplayer room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava191", 108, protocolIds108);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P191");
  const nativeClientbound = (sourceId) => Number(protocolIds108.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava191"), true);
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9);
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava191", "DoJava1201P191"]);
});

test("Durable Object routes Java 1.9 protocol 107 through the multiplayer room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava19", 107, protocolIds107);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P19");
  const nativeClientbound = (sourceId) => Number(protocolIds107.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava19"), true);
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9);
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava19", "DoJava1201P19"]);
});

test("Durable Object synchronizes Java 1.7.2–1.7.10 players using each native profile layout", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  for (const [protocolVersion, protocolIds] of [[4, protocolIds4], [5, protocolIds5]]) {
    const suffix = protocolVersion === 4 ? "Proto4" : "Proto5";
    const legacy = await connectProtocol113(tcpPort, `DoJava17${suffix}`, protocolVersion, protocolIds);
    const modernName = `DoModern${suffix}`;
    const modern = await connectLoggedIn(tcpPort, modernName);
    const nativeClientbound = (sourceId) => Number(protocolIds.clientboundFrom763[sourceId]);
    try {
      assert.equal(await roomHasPlayer(`DoJava17${suffix}`), true,
        `protocol ${protocolVersion} stays attached to the authoritative Durable Object room`);
      assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
        `protocol ${protocolVersion} receives its nine compressed legacy chunk columns`);
      const nativePlayerInfo = await legacy.reader.next();
      const nativePlayerSpawn = await legacy.reader.next();
      assert.equal(readPacketId(nativePlayerInfo), nativeClientbound(0x3a),
        `protocol ${protocolVersion} receives the 1.7 name-based player-list entry`);
      assert.equal(readPacketId(nativePlayerSpawn), nativeClientbound(0x03),
        `protocol ${protocolVersion} receives the native 1.7 named-player spawn`);
      const body = nativePlayerSpawn.subarray(readVarIntMaybe(nativePlayerSpawn, 0).next);
      let cursor = readVarIntMaybe(body, 0).next;
      if (protocolVersion === 5) {
        const uuid = readWireString(body, cursor); cursor = uuid.next;
        assert.match(uuid.value, /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i);
      }
      const username = readWireString(body, cursor); cursor = username.next;
      assert.equal(username.value, modernName,
        `protocol ${protocolVersion} carries the peer name in its correct Spawn Player field`);
      assert.equal(readPacketId(await modern.reader.next()), 0x3a,
        `Java 1.20.1 receives the matching player-list entry for protocol ${protocolVersion}`);
      assert.equal(readPacketId(await modern.reader.next()), 0x03,
        `Java 1.20.1 receives the matching player entity for protocol ${protocolVersion}`);
    } finally {
      legacy.client.destroy();
      modern.client.destroy();
    }
    await waitForPlayersAbsent([`DoJava17${suffix}`, `DoModern${suffix}`]);
  }
});

test("Durable Object routes Java 1.8 protocol 47 player synchronization through the multiplayer room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava18", 47, protocolIds47);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P18");
  const nativeClientbound = (sourceId) => Number(protocolIds47.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava18"), true,
      "protocol 47 stays attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 47 receives nine native chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a),
      "protocol 47 receives the native player-list entry");
    const playerSpawn = await legacy.reader.next();
    assert.equal(readPacketId(playerSpawn), nativeClientbound(0x03),
      "protocol 47 receives a native named-player spawn");
    const spawnBody = playerSpawn.subarray(readVarIntMaybe(playerSpawn, 0).next);
    const entityId = readVarIntMaybe(spawnBody, 0);
    const coordinatesOffset = entityId.next + 16;
    const spawnView = new DataView(spawnBody.buffer, spawnBody.byteOffset + coordinatesOffset, 16);
    assert.deepEqual([spawnView.getInt32(0, false), spawnView.getInt32(4, false), spawnView.getInt32(8, false)], [16, 2080, 16],
      "protocol 47 named-player coordinates use signed 1/32-block integers");
    assert.equal(spawnBody.at(-3), 0);
    assert.equal(spawnBody.at(-2), 0);
    assert.equal(spawnBody.at(-1), 0x7f, "protocol 47 player metadata ends with the 1.8 terminator");
    assert.equal(readPacketId(await modern.reader.next()), 0x3a,
      "modern client receives the existing protocol 47 player-list entry");
    assert.equal(readPacketId(await modern.reader.next()), 0x03,
      "modern client receives the existing protocol 47 player spawn");
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava18", "DoJava1201P18"]);
});

test("Durable Object shares protocol 210 players and legacy block edits with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava1102", 210, protocolIds210);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P1102");
  const nativeClientbound = (sourceId) => Number(protocolIds210.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava1102"), true,
      "protocol 210 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 210 receives nine legacy chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);

    const slot = Uint8Array.of(0, 36, 0, contentIds210.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0, 8, 8, 8)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x18), slot)),
      encodeFrame(concat(encodeVarInt(0x1c), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalWool = Number(contentIds210.itemDamageStates[`${contentIds210.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds210.toProtocol[canonicalWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalWool]));

    const dig = new Uint8Array(8);
    new DataView(dig.buffer).setBigInt64(0, encodeJava1201Position(0, 65, 0), false);
    legacy.client.write(encodeFrame(concat(encodeVarInt(0x13), concat(encodeVarInt(2), concat(dig, Uint8Array.of(1))))));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x0a));
    assert.equal(readPacketId(await modern.reader.next()), 0x0a);
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1102", "DoJava1201P1102"]);
});

test("Durable Object shares Java 1.12.1 metadata block edits with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava1121", 338, protocolIds338);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P1121");
  const nativeClientbound = (sourceId) => Number(protocolIds338.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava1121"), true,
      "protocol 338 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9,
      "protocol 338 receives nine legacy chunk columns");
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);

    const slot = Uint8Array.of(0, 36, 0, contentIds338.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0), new Uint8Array(12)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x1b), slot)),
      encodeFrame(concat(encodeVarInt(0x1f), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalRedWool = Number(contentIds338.itemDamageStates[`${contentIds338.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds338.toProtocol[canonicalRedWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalRedWool]), "protocol 338 metadata reaches the shared canonical world");
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1121", "DoJava1201P1121"]);
});

test("Durable Object shares Java 1.12 packet IDs and wool metadata with Java 1.20.1", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectProtocol113(tcpPort, "DoJava112", 335, protocolIds335);
  const modern = await connectLoggedIn(tcpPort, "DoJava1201P112");
  const nativeClientbound = (sourceId) => Number(protocolIds335.clientboundFrom763[sourceId]);
  try {
    assert.equal(await roomHasPlayer("DoJava112"), true,
      "protocol 335 remains attached to the authoritative Durable Object room");
    assert.equal(legacy.initialFrames.filter((frame) => readPacketId(frame) === nativeClientbound(0x24)).length, 9);
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x3a));
    assert.equal(readPacketId(await legacy.reader.next()), nativeClientbound(0x03));
    assert.equal(readPacketId(await modern.reader.next()), 0x3a);
    assert.equal(readPacketId(await modern.reader.next()), 0x03);

    const slot = Uint8Array.of(0, 36, 0, contentIds335.items.wool, 1, 0, 14, 0);
    const position = new Uint8Array(8);
    new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(0, 64, 0), false);
    const place = concat(position, concat(Uint8Array.of(1, 0), new Uint8Array(12)));
    legacy.client.write(concat(encodeFrame(concat(encodeVarInt(0x1b), slot)),
      encodeFrame(concat(encodeVarInt(0x1f), place))));
    const oldPlaced = await legacy.reader.next();
    const modernPlaced = await modern.reader.next();
    const canonicalRedWool = Number(contentIds335.itemDamageStates[`${contentIds335.items.wool}:14`]);
    assert.equal(readPacketId(oldPlaced), nativeClientbound(0x0a));
    assert.equal(readPacketId(modernPlaced), 0x0a);
    assert.equal(readVarIntMaybe(oldPlaced, readVarIntMaybe(oldPlaced, 0).next + 8).value,
      Number(blockStateIds335.toProtocol[canonicalRedWool]));
    assert.equal(readVarIntMaybe(modernPlaced, readVarIntMaybe(modernPlaced, 0).next + 8).value,
      Number(blockStateIds763.toProtocol[canonicalRedWool]),
      "protocol 335 metadata reaches the shared canonical world");
  } finally {
    legacy.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava112", "DoJava1201P112"]);
});

test("Durable Object routes Java 1.18/1.18.1 protocol 757 players, edits, breeding, and legacy acknowledgements", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const modern = await connectLoggedIn(tcpPort, "DoJava1201For757");
  const oldClient = await connectProtocol757(tcpPort, "DoJava1181");
  assert.equal(await roomHasPlayer("DoJava1181"), true, "protocol 757 remains attached to its Durable Object room");
  const nativeClientbound = (id) => Number(protocolIds757.clientboundFrom763[id]);
  const nativeServerbound = (id) => {
    const mapping = Object.entries(protocolIds757.serverboundTo763).find(([, target]) => Number(target) === id);
    assert.ok(mapping, `protocol 757 maps protocol 763 serverbound packet ${id}`);
    return Number(mapping[0]);
  };
  try {
    oldClient.client.write(makePositionPacketWithId(2.5, 65, 0.5, nativeServerbound(0x14)));
    await expectPacketIdSkippingUnrelated(modern.reader, 0x68, "protocol 757 movement reaches protocol 763");
    const nativeItem = contentIds757.items.acacia_button;
    const nativeState = contentIds757.itemBlockStates[nativeItem];
    const canonicalState = Number(blockStateIds757.toCanonical[nativeState]);
    const p763State = Number(blockStateIds763.toProtocol[canonicalState]);
    oldClient.client.write(concat(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, nativeItem),
      makeProtocol758BlockPlacePacket(nativeServerbound(0x31), 3, 64, 0, 1)
    ));
    const placed = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 757 receives its native block update without a sequence acknowledgement");
    assert.equal(readVarIntMaybe(placed, readVarIntMaybe(placed, 0).next + 8).value, nativeState);
    const placedModern = await expectPacketIdSkippingUnrelated(modern.reader, 0x0a,
      "protocol 763 receives the protocol 757 world edit");
    assert.equal(readVarIntMaybe(placedModern, readVarIntMaybe(placedModern, 0).next + 8).value, p763State);

    oldClient.client.write(makeProtocol758BlockDigPacket(nativeServerbound(0x1d), 3, 65, 0, 0));
    assert.equal(readPacketId(await oldClient.reader.next()), nativeClientbound(0x06),
      "protocol 757 receives its position/state/status digging acknowledgement");
    const broken = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 757 receives air after its creative break");
    assert.equal(readVarIntMaybe(broken, readVarIntMaybe(broken, 0).next + 8).value, 0);
    const brokenModern = await expectPacketIdSkippingUnrelated(modern.reader, 0x0a,
      "protocol 763 receives the same canonical air update");
    assert.equal(readVarIntMaybe(brokenModern, readVarIntMaybe(brokenModern, 0).next + 8).value, 0);

    oldClient.client.write(concat(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, contentIds757.items.wheat),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), 0x7fff0001),
      makeProtocol758EntityInteractPacket(nativeServerbound(0x10), 0x7fff0002)
    ));
    assert.deepEqual([readPacketId(await oldClient.reader.next()), readPacketId(await oldClient.reader.next()),
      readPacketId(await oldClient.reader.next())],
    [nativeClientbound(0x1c), nativeClientbound(0x01), nativeClientbound(0x52)],
    "protocol 757 receives sheep breeding events using its native packet IDs");
    assert.deepEqual([readPacketId(await modern.reader.next()), readPacketId(await modern.reader.next()),
      readPacketId(await modern.reader.next())], [0x1c, 0x01, 0x52],
    "protocol 763 receives the same authoritative sheep breeding result");
  } finally {
    oldClient.client.destroy();
    modern.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1181", "DoJava1201For757"]);
});

test("Durable Object routes protocol 759 players, block edits, and sheep attacks through one canonical world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For759");
  const oldClient = await connectProtocol759(tcpPort, "DoJava119");
  assert.equal(await roomHasPlayer("DoJava119"), true, "protocol 759 remains in the Durable Object after world entry");
  const nativeClientbound = (id) => Number(protocolIds759.clientboundFrom763[id]);
  const nativeServerbound = (id) => {
    const mapping = Object.entries(protocolIds759.serverboundTo763).find(([, target]) => Number(target) === id);
    assert.ok(mapping, `protocol 759 maps protocol 763 serverbound packet ${id}`);
    return Number(mapping[0]);
  };
  try {
    oldClient.client.write(makePositionPacketWithId(2.5, 65, 0.5, nativeServerbound(0x14)));
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x68,
      "protocol 759 movement reaches the protocol 763 peer");
    const nativeItem = contentIds759.items.acacia_button;
    const nativeState = contentIds759.itemBlockStates[nativeItem];
    const canonicalState = Number(blockStateIds759.toCanonical[nativeState]);
    const p763State = Number(blockStateIds763.toProtocol[canonicalState]);
    oldClient.client.write(concat(
      encodeFrame(concat(encodeVarInt(protocolIds759.ignoredServerboundIds[0]), Uint8Array.of(0, 0, 0, 1), encodeString("preview"))),
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, nativeItem),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 2, 64, 0, 1, 71)
    ));
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x06),
      "protocol 759 ignores chat preview and processes the following block action");
    const oldBlock = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 759 receives its native block state");
    assert.equal(readVarIntMaybe(oldBlock, readVarIntMaybe(oldBlock, 0).next + 8).value, nativeState,
      "protocol 759 block update uses the official 1.19 state ID");
    const p763Block = await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 759 world edit");
    assert.equal(readVarIntMaybe(p763Block, readVarIntMaybe(p763Block, 0).next + 8).value, p763State,
      "the shared Durable Object broadcasts the canonical block identity");

    oldClient.client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), 0x7fff0002));
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x52),
      "protocol 759 receives sheep metadata");
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x1c),
      "protocol 759 receives the sheep hurt event");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52, "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c, "protocol 763 receives the sheep hurt event");
  } finally {
    oldClient.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava119", "DoJava1201For759"]);
});

test("Durable Object routes protocol 760 players, block edits, and sheep attacks through one canonical world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For760");
  const oldClient = await connectProtocol760(tcpPort, "DoJava1192");
  assert.equal(await roomHasPlayer("DoJava1192"), true, "protocol 760 remains in the Durable Object after world entry");
  const nativeClientbound = (id) => Number(protocolIds760.clientboundFrom763[id]);
  const nativeServerbound = (id) => {
    const mapping = Object.entries(protocolIds760.serverboundTo763).find(([, target]) => Number(target) === id);
    assert.ok(mapping, `protocol 760 maps protocol 763 serverbound packet ${id}`);
    return Number(mapping[0]);
  };
  try {
    oldClient.client.write(makePositionPacketWithId(2.5, 65, 0.5, nativeServerbound(0x14)));
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x68,
      "protocol 760 movement reaches the protocol 763 peer");
    const nativeItem = contentIds760.items.acacia_button;
    const nativeState = contentIds760.itemBlockStates[nativeItem];
    const canonicalState = Number(blockStateIds760.toCanonical[nativeState]);
    const p763State = Number(blockStateIds763.toProtocol[canonicalState]);
    oldClient.client.write(concat(
      encodeFrame(concat(encodeVarInt(6), Uint8Array.of(0, 0, 0, 1), encodeString("preview"))),
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, nativeItem),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 2, 64, 0, 1, 67)
    ));
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x06),
      "protocol 760 ignores chat preview and processes the following block action");
    const oldBlock = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 760 receives its native block state");
    assert.equal(readVarIntMaybe(oldBlock, readVarIntMaybe(oldBlock, 0).next + 8).value, nativeState,
      "protocol 760 block update uses the official 1.19.2 state ID");
    const p763Block = await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 760 world edit");
    assert.equal(readVarIntMaybe(p763Block, readVarIntMaybe(p763Block, 0).next + 8).value, p763State,
      "the shared Durable Object broadcasts the canonical block identity");

    oldClient.client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), 0x7fff0002));
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x52),
      "protocol 760 receives sheep metadata");
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x1c),
      "protocol 760 receives the sheep hurt event");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52, "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c, "protocol 763 receives the sheep hurt event");
  } finally {
    oldClient.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1192", "DoJava1201For760"]);
});

test("Durable Object routes protocol 761 block placement and sheep attacks into the protocol 763 room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For761");
  const oldClient = await connectProtocol761(tcpPort, "DoJava1193");
  try {
    const oldItemId = contentIds761.items.acacia_button;
    const oldNativeState = contentIds761.itemBlockStates[oldItemId];
    const canonicalState = blockStateIds761.toCanonical[oldNativeState];
    const expectedLegacyState = blockStateIds763.toProtocol[canonicalState];
    const nativeServerbound = (protocol763Id) => {
      const mapping = Object.entries(protocolIds761.serverboundTo763)
        .find(([, targetId]) => Number(targetId) === protocol763Id);
      assert.ok(mapping, `protocol 761 has an input mapping for protocol 763 packet ${protocol763Id}`);
      return Number(mapping[0]);
    };
    const nativeClientbound = (protocol763Id) => Number(protocolIds761.clientboundFrom763[protocol763Id]);
    oldClient.client.write(concat(
      makeProtocol761CreativeSlotPacket(nativeServerbound(0x2b), 36, oldItemId),
      makeProtocol761BlockPlacePacket(nativeServerbound(0x31), 4, 64, 0, 1, 51)
    ));
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x06),
      "protocol 761 receives its native placement acknowledgement");
    const oldBlock = await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x0a),
      "protocol 761 receives its native block update");
    assert.equal(readVarIntMaybe(oldBlock, readVarIntMaybe(oldBlock, 0).next + 8).value, oldNativeState);
    const legacyBlock = await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 761 block update");
    assert.equal(readVarIntMaybe(legacyBlock, readVarIntMaybe(legacyBlock, 0).next + 8).value, expectedLegacyState,
      "Durable Object broadcasts the canonical block as the p763 native state");

    oldClient.client.write(makeProtocol761EntityAttackPacket(nativeServerbound(0x10), 0x7fff0002));
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x52),
      "protocol 761 receives sheep metadata");
    await expectPacketIdSkippingUnrelated(oldClient.reader, nativeClientbound(0x1c),
      "protocol 761 receives sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52, "protocol 763 receives the sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c, "protocol 763 receives the sheep hurt status");
  } finally {
    oldClient.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1193", "DoJava1201For761"]);
});

test("Durable Object routes protocol 766 block edits into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For766");
  const modern = await connectProtocol766(tcpPort, "DoJava1205");
  try {
    modern.client.write(makeProtocol766CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol766BlockPlacePacket(0, 64, 1, 1, 42));
    await expectPacketIdSkippingUnrelated(modern.reader, 0x05,
      "protocol 766 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, 0x09,
      "protocol 766 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 766 block update");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1205", "DoJava1201For766"]);
});

test("Durable Object routes protocol 767 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For767");
  const modern = await connectProtocol767(tcpPort, "DoJava1211");
  try {
    modern.client.write(makeProtocol766CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol766BlockPlacePacket(2, 64, 1, 1, 43));
    await expectPacketIdSkippingUnrelated(modern.reader, 0x05,
      "protocol 767 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, 0x09,
      "protocol 767 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 767 block update");

    modern.client.write(makeProtocol766EntityAttackPacket(0x7fff0001));
    await expectPacketIdSkippingUnrelated(modern.reader, 0x58,
      "protocol 767 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, 0x1f,
      "protocol 767 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives the translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives the translated sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1211", "DoJava1201For767"]);
});

test("Durable Object routes protocol 768 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For768");
  const modern = await connectProtocol768(tcpPort, "DoJava1213");
  const mapClientbound = (id) => Number(protocolIds768.clientboundFrom767[id] ?? id);
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x0b)));
    modern.client.write(makeProtocol768CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol768BlockPlacePacket(3, 64, 1, 1, 47));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 768 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 768 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 768 block update");

    modern.client.write(encodeFrame(concat(encodeVarInt(0x18), concat(
      encodeVarInt(0x7fff0001), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 768 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 768 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives translated sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1213", "DoJava1201For768"]);
});

test("Durable Object routes protocol 769 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For769");
  const modern = await connectProtocol769(tcpPort, "DoJava1214");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    return Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2a)));
    modern.client.write(makeProtocol769CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol769BlockPlacePacket(4, 64, 1, 1, 53));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 769 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 769 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 769 block update");

    modern.client.write(encodeFrame(concat(encodeVarInt(0x18), concat(
      encodeVarInt(0x7fff0001), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 769 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 769 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives translated sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1214", "DoJava1201For769"]);
});

test("Durable Object routes protocol 770 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For770");
  const modern = await connectProtocol770(tcpPort, "DoJava1215");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    return Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2a)));
    modern.client.write(makeProtocol770CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol770BlockPlacePacket(4, 64, 1, 1, 53));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 770 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 770 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 770 block update");

    modern.client.write(encodeFrame(concat(encodeVarInt(0x18), concat(
      encodeVarInt(0x7fff0001), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 770 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 770 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives translated sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1215", "DoJava1201For770"]);
});

test("Durable Object routes protocol 771 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For771");
  const modern = await connectProtocol771(tcpPort, "DoJava1216");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    return Number(protocolIds771.clientboundFrom770[from770] ?? from770);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2c))); // protocol 775 player_loaded
    modern.client.write(makeProtocol771CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol771BlockPlacePacket(4, 64, 1, 1, 53));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 771 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 771 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 771 block update");

    modern.client.write(encodeFrame(concat(encodeVarInt(0x19), concat(
      encodeVarInt(0x7fff0001), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 771 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 771 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives translated sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1216", "DoJava1201For771"]);
});

test("Durable Object routes protocol 772 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For772");
  const modern = await connectProtocol772(tcpPort, "DoJava1218");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    return Number(protocolIds772.clientboundFrom771[from771] ?? from771);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2b)));
    modern.client.write(makeProtocol772CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol772BlockPlacePacket(4, 64, 1, 1, 53));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 772 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 772 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 772 block update");
    modern.client.write(encodeFrame(concat(encodeVarInt(0x19), concat(
      encodeVarInt(0x7fff0001), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 772 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 772 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives translated sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava1218", "DoJava1201For772"]);
});

test("Durable Object routes protocol 773 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For773");
  const modern = await connectProtocol773(tcpPort, "DoJava12110");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    return Number(protocolIds773.clientboundFrom772[from772] ?? from772);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2b)));
    modern.client.write(makeProtocol773CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol773BlockPlacePacket(4, 64, 2, 1, 53));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 773 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 773 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 773 block update");
    modern.client.write(encodeFrame(concat(encodeVarInt(0x19), concat(
      encodeVarInt(0x7fff0002), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 773 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 773 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives the sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava12110", "DoJava1201For773"]);
});

test("Durable Object routes protocol 774 block edits and sheep attacks into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For774");
  const modern = await connectProtocol774(tcpPort, "DoJava12111");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
    return Number(protocolIds774.clientboundFrom773[from773] ?? from773);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2b)));
    modern.client.write(makeProtocol774CreativeSlotPacket(36, 1));
    modern.client.write(makeProtocol774BlockPlacePacket(4, 64, 3, 1, 53));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 774 receives its native block acknowledgement");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 774 receives its native block state packet");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 774 block update");
    modern.client.write(encodeFrame(concat(encodeVarInt(0x19), concat(
      encodeVarInt(0x7fff0002), encodeVarInt(1), Uint8Array.of(0)
    ))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 774 receives sheep metadata after its attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 774 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives the sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava12111", "DoJava1201For774"]);
});

test("Durable Object routes protocol 775 native attacks and block edits into the shared protocol 763 world", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For775");
  const modern = await connectProtocol775(tcpPort, "DoJava261");
  assert.equal(await roomHasPlayer("DoJava261"), true, "protocol 775 remains in the Durable Object after world entry");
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
  const nativeServerbound = (protocol774Id) => {
    const match = Object.entries(protocolIds775.serverboundTo774)
      .find(([, previousId]) => Number(previousId) === protocol774Id);
    assert.ok(match, `protocol 775 maps protocol 774 packet ${protocol774Id}`);
    return Number(match[0]);
  };
  try {
    modern.client.write(encodeFrame(Uint8Array.of(0x2c))); // protocol 775 player_loaded
    const paleOakItemId = contentIds775.items.pale_oak_planks;
    const paleOakNativeState = contentIds775.itemBlockStates[paleOakItemId];
    const paleOakCanonicalState = blockStateIds775.toCanonical[paleOakNativeState];
    const legacyPaleOakFallback = blockStateIds763.toProtocol[paleOakCanonicalState];
    modern.client.write(makeProtocol774CreativeSlotPacket(36, paleOakItemId, nativeServerbound(0x37)));
    modern.client.write(makeProtocol774BlockPlacePacket(5, 64, 0, 1, 113, nativeServerbound(0x3f), true));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 775 receives its native block acknowledgement");
    const modernBlockUpdate = await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 775 receives its native block state packet");
    const modernBlockUpdateId = readVarIntMaybe(modernBlockUpdate, 0);
    assert.equal(readVarIntMaybe(modernBlockUpdate, modernBlockUpdateId.next + 8).value, paleOakNativeState,
      "protocol 775 receives its own native pale-oak block state ID");
    const legacyBlockUpdate = await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the protocol 775 block update");
    const legacyBlockUpdateId = readVarIntMaybe(legacyBlockUpdate, 0);
    assert.equal(readVarIntMaybe(legacyBlockUpdate, legacyBlockUpdateId.next + 8).value, legacyPaleOakFallback,
      "protocol 763 receives its registered visible fallback for the newer pale-oak state");

    modern.client.write(encodeFrame(concat(encodeVarInt(0x01), encodeVarInt(0x7fff0002))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 775 receives sheep metadata after its native attack packet");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 775 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives the sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava261", "DoJava1201For775"]);
});

test("Durable Object routes Java 26.4.1 native block placement and attacks across the shared multiplayer room", {
  skip: !Number.isInteger(tcpPort)
}, async () => {
  const legacy = await connectLoggedIn(tcpPort, "DoJava1201For779");
  const modern = await connectProtocol779(tcpPort, "DoJava2641");
  assert.equal(await roomHasPlayer("DoJava2641"), true, "protocol 779 remains in the Durable Object after world entry");
  const mapClientbound = (id) => {
    const from768 = Number(protocolIds768.clientboundFrom767[id] ?? id);
    const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
    const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
    const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
    const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
    const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
    const from774 = Number(protocolIds774.clientboundFrom773[from773] ?? from773);
    const from775 = Number(protocolIds775.clientboundFrom774[from774] ?? from774);
    const from776 = Number(protocolIds776.clientboundFrom775[from775] ?? from775);
    const from777 = Number(protocolIds777.clientboundFrom776[from776] ?? from776);
    const from778 = Number(protocolIds778.clientboundFrom777[from777] ?? from777);
    return Number(protocolIds779.clientboundFrom778[from778] ?? from778);
  };
  const nativeServerbound = (protocol774Id) => {
    const match775 = Object.entries(protocolIds775.serverboundTo774)
      .find(([, previousId]) => Number(previousId) === protocol774Id);
    assert.ok(match775, `protocol 779 has a protocol 775 equivalent for packet ${protocol774Id}`);
    let packetId = Number(match775[0]);
    for (const map of [protocolIds776.serverboundTo775, protocolIds777.serverboundTo776,
      protocolIds778.serverboundTo777, protocolIds779.serverboundTo778]) {
      const match = Object.entries(map).find(([, previousId]) => Number(previousId) === packetId);
      assert.ok(match, `protocol 779 maps previous serverbound packet ${packetId}`);
      packetId = Number(match[0]);
    }
    return packetId;
  };
  try {
    const itemId = contentIds779.items.pale_oak_planks;
    const nativeState = contentIds779.itemBlockStates[itemId];
    const canonicalState = Number(blockStateIds779.toCanonical[nativeState]);
    const legacyFallback = blockStateIds763.toProtocol[canonicalState];
    modern.client.write(makeProtocol774CreativeSlotPacket(36, itemId, nativeServerbound(0x37)));
    modern.client.write(makeProtocol774BlockPlacePacket(5, 64, 0, 1, 413, nativeServerbound(0x3f), true));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x05),
      "protocol 779 receives its native sequence acknowledgement");
    const modernBlock = await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x09),
      "protocol 779 receives its native block state");
    const modernId = readVarIntMaybe(modernBlock, 0);
    assert.equal(readVarIntMaybe(modernBlock, modernId.next + 8).value, nativeState,
      "protocol 779 block update uses the 26.4.1 state ID");
    const legacyBlock = await expectPacketIdSkippingUnrelated(legacy.reader, 0x0a,
      "protocol 763 receives the 26.4.1 block edit");
    const legacyId = readVarIntMaybe(legacyBlock, 0);
    assert.equal(readVarIntMaybe(legacyBlock, legacyId.next + 8).value, legacyFallback,
      "protocol 763 receives the registered visible fallback");

    modern.client.write(encodeFrame(concat(encodeVarInt(0x01), encodeVarInt(0x7fff0003))));
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x58),
      "protocol 779 receives sheep metadata after its native attack");
    await expectPacketIdSkippingUnrelated(modern.reader, mapClientbound(0x1f),
      "protocol 779 receives the sheep hurt status");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x52,
      "protocol 763 receives translated sheep metadata");
    await expectPacketIdSkippingUnrelated(legacy.reader, 0x1c,
      "protocol 763 receives the sheep hurt status");
  } finally {
    modern.client.destroy();
    legacy.client.destroy();
  }
  await waitForPlayersAbsent(["DoJava2641", "DoJava1201For779"]);
});

test("Durable Object alarms send and validate keep-alives on native TCP and WebSocket", {
  skip: !Number.isInteger(tcpPort) || !Number.isInteger(httpPort)
}, async () => {
  const tcp = await connectLoggedIn(tcpPort, "AlarmTcpPlayer");
  let ws;
  try {
    ws = await connectWebSocket(`ws://127.0.0.1:${httpPort}/ws/research`);
    const wsReader = createWebSocketFrameReader(ws);
    ws.send(makeHandshake(2));
    ws.send(makeLoginStart("AlarmWsPlayer"));
    for (let index = 0; index < 64; index++) {
      const frame = await wsReader.next();
      if (readPacketId(frame) === 0x3c) break;
      if (index === 63) throw new Error("initial WebSocket player position packet was not received");
    }
    await expectPacketId(tcp.reader, tcp.client, 0x3a, "TCP player-list entry");
    await expectPacketId(tcp.reader, tcp.client, 0x03, "TCP player entity");
    await expectPacketId(wsReader, ws, 0x3a, "WebSocket player-list entry");
    await expectPacketId(wsReader, ws, 0x03, "WebSocket player entity");

    const [tcpKeepAlive, wsKeepAlive] = await Promise.all([
      tcp.reader.next(20_000),
      wsReader.next(20_000)
    ]);
    assert.equal(readPacketId(tcpKeepAlive), 0x23, "Durable Object alarm reaches native TCP");
    assert.equal(readPacketId(wsKeepAlive), 0x23, "Durable Object alarm reaches the WebSocket client");
    tcp.client.write(encodeFrame(concat(encodeVarInt(0x12), encodeInt64(readKeepAliveId(tcpKeepAlive)))));
    ws.send(encodeFrame(concat(encodeVarInt(0x12), encodeInt64(readKeepAliveId(wsKeepAlive)))));
    await assert.rejects(tcp.reader.next(250), /Minecraft frame timed out/, "TCP reply is consumed, not echoed");
    await assert.rejects(wsReader.next(250), /Minecraft frame timed out/, "WebSocket reply is consumed, not echoed");
  } finally {
    tcp.client.destroy();
    ws?.close();
  }
});

async function expectPacketId(reader, client, expectedId, description) {
  for (let index = 0; index < 64; index++) {
    const packet = await reader.next();
    const packetId = readPacketId(packet);
    if (packetId === expectedId) return packet;
    if (packetId === 0x23) {
      const reply = encodeFrame(concat(encodeVarInt(0x12), encodeInt64(readKeepAliveId(packet))));
      if (typeof client.write === "function") client.write(reply);
      else client.send(reply);
      continue;
    }
    throw new Error(`Expected ${description} packet 0x${expectedId.toString(16)}, received 0x${packetId.toString(16)}`);
  }
  throw new Error(`Too many keep-alives before ${description}`);
}

function createTcpFrameReader(socket) {
  let bytes = Buffer.alloc(0);
  const frames = [];
  const waiters = [];
  socket.on("data", (chunk) => {
    bytes = Buffer.concat([bytes, chunk]);
    while (true) {
      const length = readVarIntMaybe(bytes, 0);
      if (!length || bytes.length < length.next + length.value) break;
      const frame = bytes.subarray(length.next, length.next + length.value);
      bytes = bytes.subarray(length.next + length.value);
      deliver(waiters, frames, frame);
    }
  });
  socket.on("error", (error) => { while (waiters.length) waiters.shift().reject(error); });
  return { next: (timeoutMs = 5000) => nextFrame(frames, waiters, timeoutMs) };
}

async function postAdmin(body) {
  const response = await fetch(`${adminUrl}/admin/v1/commands`, {
    method: "POST",
    headers: { authorization: `Bearer ${adminToken}`, "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  assert.equal(response.status, 200);
  return response.json();
}

async function waitForPlayersAbsent(usernames) {
  if (!adminUrl || !adminToken) return;
  for (let attempt = 0; attempt < 80; attempt++) {
    const response = await fetch(`${adminUrl}/admin/v1/players`, {
      headers: { authorization: `Bearer ${adminToken}` }
    });
    assert.equal(response.status, 200);
    const players = new Set((await response.json()).players.map((player) => player.username));
    if (usernames.every((username) => !players.has(username))) return;
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  assert.fail(`Durable Object retained disconnected players: ${usernames.join(", ")}`);
}

async function roomHasPlayer(username) {
  if (!adminUrl || !adminToken) return true;
  const response = await fetch(`${adminUrl}/admin/v1/players`, {
    headers: { authorization: `Bearer ${adminToken}` }
  });
  assert.equal(response.status, 200);
  return (await response.json()).players.some((player) => player.username === username);
}

async function connectAndExpectClose(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  await once(client, "connect");
  client.write(concat(makeHandshake(2), makeLoginStart(username)));
  await once(client, "close");
  return true;
}

async function connectLoggedIn(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2), makeLoginStart(username)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x3c) break;
    if (index === 63) throw new Error("initial Java 1.20.1 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol113(port, username, protocolVersion, protocolIds) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, protocolVersion), makeLoginStart(username)));
  const positionId = Number(protocolIds.clientboundFrom763[0x3c]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    let frame;
    try { frame = await reader.next(); }
    catch (error) {
      throw new Error(`protocol ${protocolVersion} timed out after ${initialFrames.length} initial frames: ${initialFrames.map(readPacketId).join(",")}`, { cause: error });
    }
    initialFrames.push(frame);
    if (readPacketId(frame) === positionId) break;
    if (index === 63) throw new Error(`protocol ${protocolVersion} initial position packet was not received`);
  }
  return { client, reader, initialFrames };
}

async function connectProtocol762(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 762), makeLoginStart(username)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x3c) break;
    if (index === 63) throw new Error("initial Java 1.19.4 position packet was not received");
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === 0x28), "protocol 762 receives Join Game");
  return { client, reader, initialFrames };
}

async function connectProtocol760(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 760), makeLoginStart(username)));
  const positionPacketId = Number(protocolIds760.clientboundFrom763[0x3c]);
  const joinPacketId = Number(protocolIds760.clientboundFrom763[0x28]);
  const chunkPacketId = Number(protocolIds760.clientboundFrom763[0x24]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial Java 1.19.2 position packet was not received");
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === joinPacketId),
    "protocol 760 receives Join Game");
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === chunkPacketId).length, 9,
    "protocol 760 receives nine chunks");
  assert.equal(initialFrames.at(-1).at(-1), 0, "protocol 760 position includes dismountVehicle=false");
  return { client, reader, initialFrames };
}

async function connectProtocol759(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 759), makeLoginStart(username)));
  const positionPacketId = Number(protocolIds759.clientboundFrom763[0x3c]);
  const joinPacketId = Number(protocolIds759.clientboundFrom763[0x28]);
  const chunkPacketId = Number(protocolIds759.clientboundFrom763[0x24]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial Java 1.19 position packet was not received");
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === joinPacketId),
    "protocol 759 receives Join Game");
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === chunkPacketId).length, 9,
    "protocol 759 receives nine chunks");
  return { client, reader, initialFrames };
}

async function connectProtocol758(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 758), makeLoginStart(username)));
  const positionPacketId = Number(protocolIds758.clientboundFrom763[0x3c]);
  const joinPacketId = Number(protocolIds758.clientboundFrom763[0x28]);
  const chunkPacketId = Number(protocolIds758.clientboundFrom763[0x24]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial Java 1.18.2 position packet was not received");
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === joinPacketId),
    "protocol 758 receives its legacy NBT Join Game");
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === chunkPacketId).length, 9,
    "protocol 758 receives nine chunks");
  return { client, reader, initialFrames };
}

async function connectProtocol117(port, username, protocolVersion, protocolIds) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, protocolVersion), makeLoginStart(username)));
  const positionPacketId = Number(protocolIds.clientboundFrom763[0x3c]);
  const joinPacketId = Number(protocolIds.clientboundFrom763[0x28]);
  const chunkPacketId = Number(protocolIds.clientboundFrom763[0x24]);
  const lightPacketId = Number(protocolIds.clientboundFrom763[0x27]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error(`initial Java protocol ${protocolVersion} position packet was not received`);
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === joinPacketId),
    `protocol ${protocolVersion} receives the native NBT Join Game`);
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === chunkPacketId).length, 9,
    `protocol ${protocolVersion} receives nine chunks`);
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === lightPacketId).length, 9,
    `protocol ${protocolVersion} receives nine separate light updates`);
  return { client, reader, initialFrames };
}

async function connectProtocol757(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 757), makeLoginStart(username)));
  const positionPacketId = Number(protocolIds757.clientboundFrom763[0x3c]);
  const joinPacketId = Number(protocolIds757.clientboundFrom763[0x28]);
  const chunkPacketId = Number(protocolIds757.clientboundFrom763[0x24]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial Java 1.18/1.18.1 position packet was not received");
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === joinPacketId),
    "protocol 757 receives its 1.18.1 NBT Join Game");
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === chunkPacketId).length, 9,
    "protocol 757 receives nine chunks");
  return { client, reader, initialFrames };
}

async function connectProtocol761(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 761), makeLoginStart(username)));
  const positionPacketId = Number(protocolIds761.clientboundFrom763[0x3c]);
  const joinPacketId = Number(protocolIds761.clientboundFrom763[0x28]);
  const chunkPacketId = Number(protocolIds761.clientboundFrom763[0x24]);
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial Java 1.19.3 position packet was not received");
  }
  assert.ok(initialFrames.some((frame) => readPacketId(frame) === joinPacketId),
    "protocol 761 receives Join Game");
  assert.equal(initialFrames.filter((frame) => readPacketId(frame) === chunkPacketId).length, 9,
    "protocol 761 receives nine chunks");
  return { client, reader, initialFrames };
}

async function connectProtocol765(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 765), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 765 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.deepEqual([readPacketId(await reader.next()), readPacketId(await reader.next()), readPacketId(await reader.next())], [5, 8, 2]);
  client.write(encodeFrame(Uint8Array.of(2)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x3e) break;
    if (index === 63) throw new Error("initial protocol 765 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol766(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 766), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 766 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 766 requests known-pack selection");
  client.write(makeKnownPacksResponse());
  const configurationIds = [];
  for (let index = 0; index < 10; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [7, 7, 7, 7, 7, 7, 7, 7, 12, 3],
    "protocol 766 receives eight registry packets, feature flags, and finish configuration");
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x40) break;
    if (index === 63) throw new Error("initial protocol 766 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol767(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 767), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 767 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 767 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.1"));
  const configurationIds = [];
  for (let index = 0; index < 13; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(11).fill(7), 12, 3],
    "protocol 767 receives eleven registry packets, feature flags, and finish configuration");
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x40) break;
    if (index === 63) throw new Error("initial protocol 767 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol768(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 768), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 768 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 768 requests known-pack selection");
  client.write(makeKnownPacksResponse());
  const configurationIds = [];
  for (let index = 0; index < 14; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
    "protocol 768 receives twelve registry packets, feature flags, and finish configuration");
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const positionPacketId = Number(protocolIds768.clientboundFrom767[0x40]);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 768 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol769(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 769), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 769 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 769 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.4"));
  const configurationIds = [];
  for (let index = 0; index < 14; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
    "protocol 769 receives twelve registry packets, feature flags, and finish configuration");
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const positionPacketId = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 769 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol770(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 770), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 770 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 770 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.5"));
  const configurationIds = [];
  for (let index = 0; index < 14; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3],
    "protocol 770 receives twelve registry packets, feature flags, and finish configuration");
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  const positionPacketId = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 770 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol771(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 771), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 771 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 771 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.6"));
  const configurationIds = [];
  for (let index = 0; index < 14; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  const positionPacketId = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 771 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol772(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 772), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 772 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 772 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.8"));
  const configurationIds = [];
  for (let index = 0; index < 14; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(12).fill(7), 12, 3]);
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
  const positionPacketId = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 772 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol773(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 773), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 773 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 773 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.10"));
  const configurationIds = [];
  for (let index = 0; index < 13; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(11).fill(7), 12, 3]);
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
  const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
  const positionPacketId = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 773 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol774(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 774), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 774 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 774 requests known-pack selection");
  client.write(makeKnownPacksResponse("1.21.11"));
  const configurationIds = [];
  for (let index = 0; index < 25; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(23).fill(7), 12, 3]);
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
  const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
  const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
  const positionPacketId = Number(protocolIds774.clientboundFrom773[from773] ?? from773);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 774 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol775(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 775), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 775 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0e, "protocol 775 requests known-pack selection");
  client.write(makeKnownPacksResponse("26.1.2"));
  const configurationIds = [];
  for (let index = 0; index < 30; index++) configurationIds.push(readPacketId(await reader.next()));
  assert.deepEqual(configurationIds, [...Array(28).fill(7), 12, 3]);
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  const from768 = Number(protocolIds768.clientboundFrom767[0x40]);
  const from769 = Number(protocolIds769.clientboundFrom768[from768] ?? from768);
  const from770 = Number(protocolIds770.clientboundFrom769[from769] ?? from769);
  const from771 = Number(protocolIds771.clientboundFrom770[from770] ?? from770);
  const from772 = Number(protocolIds772.clientboundFrom771[from771] ?? from771);
  const from773 = Number(protocolIds773.clientboundFrom772[from772] ?? from772);
  const from774 = Number(protocolIds774.clientboundFrom773[from773] ?? from773);
  const positionPacketId = Number(protocolIds775.clientboundFrom774[from774] ?? from774);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 775 position packet was not received");
  }
  return { client, reader, initialFrames };
}

async function connectProtocol779(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createTcpFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(2, 779), makeLoginStart(username, deriveJava1201OfflineUuid(username))));
  assert.equal(readPacketId(await reader.next()), 2, "protocol 779 Login Success");
  client.write(encodeFrame(Uint8Array.of(3)));
  assert.equal(readPacketId(await reader.next()), 0x0d, "protocol 779 sends enabled features before pack negotiation");
  assert.equal(readPacketId(await reader.next()), 0x0f, "protocol 779 requests its matching known pack");
  client.write(makeKnownPacksResponse("26.4.1"));
  const configurationIds = [];
  for (let index = 0; index < Object.keys(networkRegistryData779.registries).length + 2; index++) {
    configurationIds.push(readPacketId(await reader.next()));
  }
  assert.deepEqual(configurationIds, [...Array(34).fill(7), 0x0e, 3]);
  client.write(encodeFrame(Uint8Array.of(3)));
  const initialFrames = [];
  let positionPacketId = 0x40;
  const transitions = [
    protocolIds768.clientboundFrom767,
    protocolIds769.clientboundFrom768,
    protocolIds770.clientboundFrom769,
    protocolIds771.clientboundFrom770,
    protocolIds772.clientboundFrom771,
    protocolIds773.clientboundFrom772,
    protocolIds774.clientboundFrom773,
    protocolIds775.clientboundFrom774,
    protocolIds776.clientboundFrom775,
    protocolIds777.clientboundFrom776,
    protocolIds778.clientboundFrom777,
    protocolIds779.clientboundFrom778
  ];
  for (const map of transitions) positionPacketId = Number(map[positionPacketId] ?? positionPacketId);
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === positionPacketId) break;
    if (index === 63) throw new Error("initial protocol 779 position packet was not received");
  }
  return { client, reader, initialFrames };
}

function createWebSocketFrameReader(socket) {
  const frames = [];
  const waiters = [];
  socket.addEventListener("message", (event) => {
    const bytes = new Uint8Array(event.data);
    const length = readVarIntMaybe(bytes, 0);
    if (!length || length.next + length.value !== bytes.byteLength) {
      while (waiters.length) waiters.shift().reject(new Error("Invalid framed WebSocket packet"));
      return;
    }
    deliver(waiters, frames, bytes.subarray(length.next));
  });
  socket.addEventListener("error", () => {
    while (waiters.length) waiters.shift().reject(new Error("WebSocket failed"));
  });
  socket.addEventListener("close", (event) => {
    while (waiters.length) waiters.shift().reject(new Error(`WebSocket closed ${event.code}`));
  });
  return { next: (timeoutMs = 5000) => nextFrame(frames, waiters, timeoutMs) };
}

function connectWebSocket(url) {
  const socket = new WebSocket(url);
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("WebSocket open timed out")), 5000);
    socket.addEventListener("open", () => { clearTimeout(timer); resolve(socket); }, { once: true });
    socket.addEventListener("error", () => { clearTimeout(timer); reject(new Error("WebSocket failed to open")); }, { once: true });
  });
}

function deliver(waiters, frames, frame) {
  const waiter = waiters.shift();
  if (waiter) waiter.resolve(frame);
  else frames.push(frame);
}

function nextFrame(frames, waiters, timeoutMs = 5000) {
  if (frames.length) return Promise.resolve(frames.shift());
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const index = waiters.findIndex((waiter) => waiter.resolve === wrappedResolve);
      if (index >= 0) waiters.splice(index, 1);
      reject(new Error("Minecraft frame timed out"));
    }, timeoutMs);
    const wrappedResolve = (frame) => { clearTimeout(timer); resolve(frame); };
    waiters.push({ resolve: wrappedResolve, reject: (error) => { clearTimeout(timer); reject(error); } });
  });
}

function readKeepAliveId(frame) {
  const packetId = readVarIntMaybe(frame, 0);
  assert.ok(packetId);
  assert.equal(frame.byteLength - packetId.next, 8);
  return new DataView(frame.buffer, frame.byteOffset + packetId.next, 8).getBigInt64(0, false);
}

function encodeInt64(value) {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setBigInt64(0, value, false);
  return bytes;
}

function makeHandshake(intent, protocol = 763) {
  return encodeFrame(concat(encodeVarInt(0), encodeVarInt(protocol), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(intent)));
}

function makeLoginStart(username, uuid = null) {
  return encodeFrame(concat(encodeVarInt(0), encodeString(username), ...(uuid ? [uuid] : [])));
}

function makePositionPacket(x, y, z) {
  return makePositionPacketWithId(x, y, z, 0x14);
}

function makePositionPacketWithId(x, y, z, packetId) {
  const body = new Uint8Array(25);
  const view = new DataView(body.buffer);
  view.setFloat64(0, x, false);
  view.setFloat64(8, y, false);
  view.setFloat64(16, z, false);
  body[24] = 1;
  return encodeFrame(concat(encodeVarInt(packetId), body));
}

function makeBlockDigPacket(x, y, z) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x1d), concat(encodeVarInt(2), position, Uint8Array.of(1), encodeVarInt(0))));
}

function makeCreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2b), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeSheepInteractPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x10), concat(
    encodeVarInt(entityId), encodeVarInt(0), encodeVarInt(0), Uint8Array.of(0)
  )));
}

function makeBlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x31), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12),
    Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol765CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2f), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeProtocol765BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x35), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol765EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x13), concat(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function makeProtocol766EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x16), concat(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function makeProtocol762CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(
    encodeVarInt(0x2b),
    concat(Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId))
  ));
}

function makeProtocol761CreativeSlotPacket(packetId, slot, itemId) {
  return encodeFrame(concat(encodeVarInt(packetId), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), encodeVarInt(itemId)
  )));
}

function makeProtocol1152CreativeSlotPacket(packetId, slot, itemId) {
  return encodeFrame(concat(encodeVarInt(packetId), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 1), concat(encodeVarInt(itemId), Uint8Array.of(1, 0))
  )));
}

function makeProtocol1152EntityInteractPacket(packetId, entityId) {
  return encodeFrame(concat(encodeVarInt(packetId), concat(encodeVarInt(entityId), concat(encodeVarInt(0), encodeVarInt(0)))));
}

function makeProtocol761BlockPlacePacket(packetId, x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(packetId), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol758BlockPlacePacket(packetId, x, y, z, face) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(packetId), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0)
  )));
}

function makeProtocol758BlockDigPacket(packetId, x, y, z, status) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(packetId), concat(encodeVarInt(status), position, Uint8Array.of(1))));
}

function makeProtocol758EntityInteractPacket(packetId, entityId) {
  return encodeFrame(concat(encodeVarInt(packetId), concat(encodeVarInt(entityId), encodeVarInt(0), encodeVarInt(0), Uint8Array.of(0))));
}

function makeProtocol761EntityAttackPacket(packetId, entityId) {
  return encodeFrame(concat(encodeVarInt(packetId), concat(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function makeProtocol762BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x31), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol762EntityAttackPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x10), concat(encodeVarInt(entityId), encodeVarInt(1), Uint8Array.of(0))));
}

function makeProtocol766CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x32), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 64), encodeVarInt(itemId)
  )));
}

function makeProtocol768CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x34), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 64), encodeVarInt(itemId)
  )));
}

function makeProtocol769CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x36), concat(
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff, 64), encodeVarInt(itemId)
  )));
}

function makeProtocol770CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x36),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol771CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x37),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol772CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x37),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol773CreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x37),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeProtocol774CreativeSlotPacket(slot, itemId, packetId = 0x37) {
  return encodeFrame(concat(encodeVarInt(packetId),
    Uint8Array.of((slot >>> 8) & 0xff, slot & 0xff), encodeVarInt(1), encodeVarInt(itemId), encodeVarInt(0), encodeVarInt(0)
  ));
}

function makeKnownPacksResponse(coreVersion = null) {
  return encodeFrame(coreVersion === null
    ? concat(encodeVarInt(0x07), encodeVarInt(0))
    : concat(encodeVarInt(0x07), encodeVarInt(1), encodeString("minecraft"), encodeString("core"), encodeString(coreVersion)));
}

function makeProtocol766BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x38), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol768BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3a), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol769BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3c), concat(
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  )));
}

function makeProtocol770BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3e),
    encodeVarInt(0), position, encodeVarInt(face), new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)
  ));
}

function makeProtocol771BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol772BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol773BlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x3f), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}

function makeProtocol774BlockPlacePacket(x, y, z, face, sequence, packetId = 0x3f, worldBorderHit = false) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(packetId), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), worldBorderHit ? Uint8Array.of(0, 0) : Uint8Array.of(0), encodeVarInt(sequence)));
}

async function expectPacketIdSkippingUnrelated(reader, expectedId, description) {
  const observed = [];
  for (let index = 0; index < 64; index++) {
    let packet;
    try { packet = await reader.next(); }
    catch (error) {
      let roomPlayers = "unavailable";
      if (adminUrl && adminToken) {
        try {
          const response = await fetch(`${adminUrl}/admin/v1/players`, { headers: { authorization: `Bearer ${adminToken}` } });
          roomPlayers = JSON.stringify((await response.json()).players.map((player) => player.username));
        } catch { /* keep the packet timeout as the primary failure */ }
      }
      throw new Error(`${description}: ${error instanceof Error ? error.message : "read failed"}; observed packet IDs ${observed.join(",") || "none"}; room players ${roomPlayers}`);
    }
    const packetId = readPacketId(packet);
    observed.push(packetId);
    if (packetId === expectedId) return packet;
    if (packetId === 0x23) continue;
  }
  throw new Error(`Did not receive ${description}`);
}

function encodeFrame(payload) { return concat(encodeVarInt(payload.length), payload); }
function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
}
function readWireString(bytes, offset) {
  const length = readVarIntMaybe(bytes, offset);
  if (!length || length.value < 0 || length.next + length.value > bytes.byteLength) {
    throw new Error("truncated Minecraft string");
  }
  return {
    value: new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(length.next, length.next + length.value)),
    next: length.next + length.value
  };
}
function encodeVarInt(value) {
  const bytes = [];
  let remaining = value | 0;
  while ((remaining & ~0x7f) !== 0) {
    bytes.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}
function readPacketId(frame) { return readVarIntMaybe(frame, 0).value; }
function readVarIntMaybe(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    if (offset + index >= bytes.length) return null;
    const byte = bytes[offset + index];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: offset + index + 1 };
  }
  throw new Error("Minecraft VarInt is too long");
}
function concat(...parts) {
  const output = new Uint8Array(parts.reduce((total, part) => total + part.length, 0));
  let offset = 0;
  for (const part of parts) { output.set(part, offset); offset += part.length; }
  return output;
}
