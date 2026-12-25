import { protocolRegistry } from "./protocol-registry.mjs";
import {
  translateJava1201PacketTo761,
  translateJava1201PacketTo760,
  translateJava1201PacketTo762,
  createJava1201BlockChangePacket,
  createJava1201ChunkWindow,
  createJava1201LoginPackets,
  createJava1202ConfigurationPackets,
  createJava1203ConfigurationPackets,
  createJava1205ConfigurationPackets,
  createJava1205EnabledFeaturesPacket,
  createJava1205KnownPacksPacket,
  decodeJava1201Position,
  encodeJava1201Position,
  java1201BlockStateForItem,
  java1201BiomeIdForProtocol,
  java1201IsItem,
  translateJava1201PacketTo763,
  translateJava1201PacketTo764,
  translateJava764PacketTo765,
  translateJava1201PacketTo765,
  translateJava765PacketTo766,
  translateJava1201PacketTo766,
  translateJava765PacketTo767,
  translateJava1201PacketTo767,
  translateJava765PacketTo768,
  translateJava1201PacketTo768,
  translateJava765PacketTo769,
  translateJava1201PacketTo769,
  translateJava765PacketTo770,
  translateJava1201PacketTo770,
  translateJava765PacketTo771,
  translateJava1201PacketTo771,
  translateJava765PacketTo772,
  translateJava1201PacketTo772,
  translateJava765PacketTo773,
  translateJava1201PacketTo773,
  translateJava765PacketTo774,
  translateJava1201PacketTo774,
  translateJava765PacketTo775,
  translateJava1201PacketTo775,
  translateJava765PacketTo776,
  translateJava1201PacketTo776,
  translateJava765PacketTo777,
  translateJava1201PacketTo777,
  translateJava765PacketTo778,
  translateJava1201PacketTo778,
  translateJava765PacketTo779,
  translateJava1201PacketTo779
} from "./java-1_20_1-world.mjs";
import protocolIds761 from "./data/java-1.19.3-protocol-ids.json" with { type: "json" };
import protocolIds760 from "./data/java-1.19.2-protocol-ids.json" with { type: "json" };
import protocolIds768 from "./data/java-1.21.3-protocol-ids.json" with { type: "json" };
import protocolIds769 from "./data/java-1.21.4-protocol-ids.json" with { type: "json" };
import protocolIds770 from "./data/java-1.21.5-protocol-ids.json" with { type: "json" };
import protocolIds771 from "./data/java-1.21.6-protocol-ids.json" with { type: "json" };
import protocolIds772 from "./data/java-1.21.8-protocol-ids.json" with { type: "json" };
import protocolIds773 from "./data/java-1.21.10-protocol-ids.json" with { type: "json" };
import protocolIds774 from "./data/java-1.21.11-protocol-ids.json" with { type: "json" };
import protocolIds775 from "./data/java-26.1.2-protocol-ids.json" with { type: "json" };
import protocolIds776 from "./data/java-26.2-protocol-ids.json" with { type: "json" };
import protocolIds777 from "./data/java-26.3-protocol-ids.json" with { type: "json" };
import protocolIds778 from "./data/java-26.4-protocol-ids.json" with { type: "json" };
import protocolIds779 from "./data/java-26.4.1-protocol-ids.json" with { type: "json" };

const MAX_FRAME_BYTES = 8 * 1024;
const MAX_PENDING_BYTES = 8 * 1024;
const CONFIGURATION_PROTOCOLS = new Set([764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779]);
const PROTOCOL_766_LAYOUTS = new Set([766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779]);
const PROTOCOL_768_NOOP_SERVERBOUND_IDS = new Set([0x02, 0x0b]); // select bundle item, client tick end
const PROTOCOL_769_NOOP_SERVERBOUND_IDS = new Set([0x02, 0x0b, 0x22, 0x23, 0x2a]); // bundle, tick end, pick-item, player loaded
const PROTOCOL_770_NOOP_SERVERBOUND_IDS = new Set([0x02, 0x0b, 0x22, 0x23, 0x2a, 0x39, 0x3c]); // p769 no-ops plus test-only packets
const PROTOCOL_771_NEW_NOOP_SERVERBOUND_IDS = new Set([0x04, 0x41]); // change-gamemode request and custom dialog click action
const SERVERBOUND_764_IDS = new Map([
  [0x08, 0x07], [0x09, 0x08], [0x12, 0x10], [0x14, 0x12], [0x16, 0x14], [0x17, 0x15],
  [0x18, 0x16], [0x19, 0x17], [0x20, 0x1d], [0x2b, 0x28], [0x2e, 0x2b], [0x34, 0x31]
]);
const SERVERBOUND_765_IDS = new Map([
  [0x09, 0x08], [0x13, 0x10], [0x15, 0x12], [0x17, 0x14], [0x18, 0x15],
  [0x19, 0x16], [0x21, 0x1d], [0x2c, 0x28], [0x2f, 0x2b], [0x35, 0x31]
]);
const SERVERBOUND_766_IDS = new Map([
  [0x0a, 0x08], [0x16, 0x10], [0x18, 0x12], [0x1a, 0x14], [0x1b, 0x15],
  [0x1c, 0x16], [0x1d, 0x17], [0x24, 0x1d], [0x2f, 0x28], [0x32, 0x2b], [0x38, 0x31]
]);
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

export function createSession(config = {}) {
  return {
    phase: "handshake",
    pendingB64: "",
    protocolVersion: null,
    pendingKeepAliveId: null,
    entityId: Number.isInteger(config.entityId) ? Math.max(1, config.entityId & 0x7fffffff) : 1,
    config: { maintenance: config.maintenance === true, motd: normalizeMotd(config.motd) }
  };
}

export function issueKeepAlive(previous, id) {
  const session = previous && typeof previous === "object" ? { ...previous } : createSession();
  if (session.phase !== "play" || !session.player) return { session, packet: null };
  session.pendingKeepAliveId = typeof session.pendingKeepAliveId === "string" ? session.pendingKeepAliveId : null;
  if (session.pendingKeepAliveId !== null) return { session, packet: null };
  if (typeof id !== "bigint" || id < -(1n << 63n) || id > (1n << 63n) - 1n) {
    throw new TypeError("keep alive id must be a signed 64-bit integer");
  }
  const payload = new Uint8Array(8);
  new DataView(payload.buffer).setBigInt64(0, id, false);
  session.pendingKeepAliveId = id.toString();
  const packetId = PROTOCOL_766_LAYOUTS.has(session.protocolVersion) ? 0x26 : CONFIGURATION_PROTOCOLS.has(session.protocolVersion) ? 0x24 : 0x23;
  return { session, packet: encodePacket(packetId, payload) };
}

export function advanceSession(previous, chunk, options = {}) {
  const session = normalizeSession(previous);
  const input = toBytes(chunk);
  const buffered = concat(decodeBase64(session.pendingB64), input);
  const next = { ...session, pendingB64: "" };
  const output = [];
  const events = [];
  if (next.player && options.worldBlocks && typeof options.worldBlocks === "object") {
    next.player.worldBlocks = options.worldBlocks;
  }
  let offset = 0;

  if (buffered.byteLength > MAX_PENDING_BYTES + MAX_FRAME_BYTES) {
    return closeResult(next, "input buffer limit exceeded");
  }

  try {
    while (offset < buffered.byteLength) {
      const frame = readFrame(buffered, offset);
      if (frame === null) break;
      offset = frame.end;

      const packet = readVarInt(frame.payload, 0);
      if (packet === null) throw new Error("truncated packet id");
      let body = frame.payload.subarray(packet.next);

      if (next.phase === "handshake") {
        if (packet.value !== 0) throw new Error("expected handshake packet");
        const handshake = readHandshake(body);
        next.protocolVersion = handshake.protocolVersion;
        if (handshake.nextState === 1) {
          next.phase = "status";
        } else if (handshake.nextState === 2) {
          if (options.maintenance === true) return closeResult(next, "server is in maintenance mode");
          if (Number.isInteger(options.maxPlayers) && Number.isInteger(options.onlinePlayers) &&
              options.onlinePlayers >= options.maxPlayers) return closeResult(next, "server is full");
          const adapter = protocolRegistry.resolve("java", handshake.protocolVersion);
          if (!adapter) return closeResult(next, `unsupported Java protocol ${handshake.protocolVersion}`);
          next.phase = "login";
        } else {
          throw new Error("unsupported handshake intent");
        }
        continue;
      }

      if (next.phase === "status") {
        if (packet.value === 0) {
          if (body.byteLength !== 0) throw new Error("status request must be empty");
          const adapter = protocolRegistry.resolve("java", next.protocolVersion);
          const statusOptions = adapter
            ? { ...options, protocol: adapter.protocolVersion, versionName: adapter.gameVersion }
            : options;
          const status = makeStatus(statusOptions);
          output.push(encodePacket(0, encodeString(JSON.stringify(status))));
        } else if (packet.value === 1) {
          if (body.byteLength !== 8) throw new Error("ping payload must contain 8 bytes");
          output.push(encodePacket(1, body));
        } else {
          throw new Error("unsupported status packet id");
        }
        continue;
      }

      if (next.phase === "login") {
        if (packet.value !== 0) throw new Error("expected login start packet");
        const login = readLoginStart(body, next.protocolVersion);
        if (Array.isArray(options.onlineNames) && options.onlineNames.some((name) =>
          typeof name === "string" && name.toLowerCase() === login.username.toLowerCase())) {
          return closeResult(next, "username is already online");
        }
        if (Array.isArray(options.bannedPlayers) && options.bannedPlayers.includes(login.username.toLowerCase())) {
          return closeResult(next, "this player is banned from the server");
        }
        if (CONFIGURATION_PROTOCOLS.has(next.protocolVersion)) {
          next.loginUsername = login.username;
          const identity = createJava1201LoginPackets(login.username);
          output.push(encodePacket(2, encodeLoginSuccess(identity.uuid, login.username, next.protocolVersion)));
          next.phase = "configuration-start";
        } else {
          const joined = createJava1201LoginPackets(login.username, {
            entityId: next.entityId,
            worldBlocks: options.worldBlocks,
            entities: options.entities,
            spawnYaw: options.spawnYaw,
            spawnPitch: options.spawnPitch,
            protocolVersion: next.protocolVersion
          });
          next.player = joined.player;
          next.phase = "play";
          output.push(encodePacket(2, encodeLoginSuccess(joined.uuid, login.username, next.protocolVersion)));
          output.push(...joined.packets.map((frame) =>
            translateOutboundPacket(frame, next.protocolVersion, next.entityId)));
          events.push({ type: "player-join", player: { ...joined.player, loadedChunks: undefined, worldBlocks: undefined, hotbar: undefined } });
        }
        continue;
      }

      if (next.phase === "configuration-start") {
        if (!CONFIGURATION_PROTOCOLS.has(next.protocolVersion) || packet.value !== 3 || body.byteLength !== 0) {
          throw new Error("expected Java 1.20.2+ login acknowledgement");
        }
        if (PROTOCOL_766_LAYOUTS.has(next.protocolVersion)) {
          if (next.protocolVersion >= 776) output.push(createJava1205EnabledFeaturesPacket(next.protocolVersion));
          output.push(createJava1205KnownPacksPacket(next.protocolVersion));
          next.phase = "configuration-known-packs";
        } else {
          output.push(...createConfigurationPackets(next.protocolVersion));
          next.phase = "configuration";
        }
        continue;
      }

      if (next.phase === "configuration-known-packs") {
        if (!PROTOCOL_766_LAYOUTS.has(next.protocolVersion) || packet.value !== 7) {
          throw new Error("expected Java configuration known-packs response");
        }
        validateKnownPacksResponse(body);
        output.push(...createConfigurationPackets(next.protocolVersion));
        next.phase = "configuration";
        continue;
      }

      if (next.phase === "configuration") {
        if (!CONFIGURATION_PROTOCOLS.has(next.protocolVersion)) throw new Error("invalid protocol configuration state");
        const ignorableConfigurationPackets = PROTOCOL_766_LAYOUTS.has(next.protocolVersion)
          ? next.protocolVersion === 767 ? new Set([0, 1, 2, 4, 5, 6, 7, 8, 9]) : new Set([0, 1, 2, 4, 5, 6, 7])
          : new Set([0, 1, 3, 4, 5]);
        if (ignorableConfigurationPackets.has(packet.value)) continue;
        const finishConfigurationAck = PROTOCOL_766_LAYOUTS.has(next.protocolVersion) ? 3 : 2;
        if (packet.value !== finishConfigurationAck || body.byteLength !== 0) {
          throw new Error("expected finish configuration acknowledgement");
        }
        const joined = createJava1201LoginPackets(next.loginUsername, {
          entityId: next.entityId,
          worldBlocks: options.worldBlocks,
          entities: options.entities,
          spawnYaw: options.spawnYaw,
          spawnPitch: options.spawnPitch,
          protocolVersion: next.protocolVersion
        });
        next.player = joined.player;
        next.phase = "play";
        output.push(...(next.protocolVersion === 779
          ? joined.packets.map((frame) => translateJava765PacketTo779(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 778
          ? joined.packets.map((frame) => translateJava765PacketTo778(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 777
          ? joined.packets.map((frame) => translateJava765PacketTo777(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 776
          ? joined.packets.map((frame) => translateJava765PacketTo776(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 775
          ? joined.packets.map((frame) => translateJava765PacketTo775(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 774
          ? joined.packets.map((frame) => translateJava765PacketTo774(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 773
          ? joined.packets.map((frame) => translateJava765PacketTo773(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 772
          ? joined.packets.map((frame) => translateJava765PacketTo772(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 771
          ? joined.packets.map((frame) => translateJava765PacketTo771(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 770
          ? joined.packets.map((frame) => translateJava765PacketTo770(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 769
          ? joined.packets.map((frame) => translateJava765PacketTo769(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 768
          ? joined.packets.map((frame) => translateJava765PacketTo768(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 767
          ? joined.packets.map((frame) => translateJava765PacketTo767(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 766
            ? joined.packets.map((frame) => translateJava765PacketTo766(translateJava764PacketTo765(frame), next.entityId))
          : next.protocolVersion === 765
            ? joined.packets.map(translateJava764PacketTo765)
            : joined.packets));
        events.push({ type: "player-join", player: { ...joined.player, loadedChunks: undefined, worldBlocks: undefined, hotbar: undefined } });
        continue;
      }

      if (next.phase === "play") {
        if (next.protocolVersion === 760 && protocolIds760.ignoredServerboundIds.includes(packet.value)) continue;
        if (next.protocolVersion === 776 && packet.value === 0x3e) {
          validateOptionalEntityId(body);
          continue;
        }
        if (next.protocolVersion >= 777 && packet.value === 0x2e) {
          if (body.byteLength !== 0) throw new Error("invalid punch packet");
          continue;
        }
        if (next.protocolVersion >= 777 && packet.value === 0x3f) {
          validateOptionalEntityId(body);
          continue;
        }
        if (next.protocolVersion === 768 && PROTOCOL_768_NOOP_SERVERBOUND_IDS.has(packet.value)) {
          if (packet.value === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
          continue;
        }
        if (next.protocolVersion === 769 && PROTOCOL_769_NOOP_SERVERBOUND_IDS.has(packet.value)) {
          if (packet.value === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
          continue;
        }
        if (next.protocolVersion === 770 && PROTOCOL_770_NOOP_SERVERBOUND_IDS.has(packet.value)) {
          if (packet.value === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
          continue;
        }
        if (next.protocolVersion === 771 && PROTOCOL_771_NEW_NOOP_SERVERBOUND_IDS.has(packet.value)) continue;
        if (next.protocolVersion === 771 && PROTOCOL_770_NOOP_SERVERBOUND_IDS.has(
          Number(protocolIds771.serverboundTo770[packet.value] ?? packet.value)
        )) {
          if (Number(protocolIds771.serverboundTo770[packet.value] ?? packet.value) === 0x0b && body.byteLength !== 0) {
            throw new Error("invalid client tick end packet");
          }
          continue;
        }
        const modern775PacketId = next.protocolVersion >= 776
          ? mapModernServerboundTo775(next.protocolVersion, packet.value)
          : packet.value;
        if ((next.protocolVersion >= 775 && modern775PacketId === 0x17) ||
            ((next.protocolVersion === 773 || next.protocolVersion === 774) && packet.value === 0x16)) continue;
        if (next.protocolVersion >= 775 && modern775PacketId === 0x39) {
          validateGameRuleValues(body);
          continue;
        }
        if (next.protocolVersion >= 775 && modern775PacketId === 0x3e) {
          const target = readVarInt(body, 0);
          if (target === null || target.value < 0 || target.next !== body.byteLength) {
            throw new Error("invalid spectate-entity request");
          }
          continue;
        }
        if (next.protocolVersion >= 775 && modern775PacketId === 0x01) {
          const target = readVarInt(body, 0);
          if (target === null || target.value < 0 || target.next !== body.byteLength) {
            throw new Error("invalid entity attack packet");
          }
          body = concat(concat(encodeVarInt(target.value), encodeVarInt(1)), Uint8Array.of(0));
        }
        if (next.protocolVersion >= 775 && modern775PacketId === 0x1a) {
          const target = readVarInt(body, 0);
          if (target === null || target.value < 0) throw new Error("invalid entity interaction target");
          const hand = readVarInt(body, target.next);
          if (hand === null || (hand.value !== 0 && hand.value !== 1)) throw new Error("invalid entity interaction hand");
          const flagOffset = readLpVec3End(body, hand.next);
          if (flagOffset + 1 !== body.byteLength || body[flagOffset] > 1) {
            throw new Error("invalid entity interaction flags");
          }
          body = concat(concat(concat(encodeVarInt(target.value), encodeVarInt(0)), encodeVarInt(hand.value)),
            Uint8Array.of(body[flagOffset]));
        }
        if (next.protocolVersion >= 775) {
          const protocol774Id = Number(protocolIds775.serverboundTo774[modern775PacketId] ?? modern775PacketId);
          const protocol773Id = Number(protocolIds774.serverboundTo773[protocol774Id] ?? protocol774Id);
          const protocol772Id = Number(protocolIds773.serverboundTo772[protocol773Id] ?? protocol773Id);
          const protocol771Id = Number(protocolIds772.serverboundTo771[protocol772Id] ?? protocol772Id);
          if (PROTOCOL_771_NEW_NOOP_SERVERBOUND_IDS.has(protocol771Id)) continue;
          const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
          if (PROTOCOL_770_NOOP_SERVERBOUND_IDS.has(protocol770Id)) {
            if (protocol770Id === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
            continue;
          }
        }
        if (next.protocolVersion === 774) {
          const protocol773Id = Number(protocolIds774.serverboundTo773[packet.value] ?? packet.value);
          const protocol772Id = Number(protocolIds773.serverboundTo772[protocol773Id] ?? protocol773Id);
          const protocol771Id = Number(protocolIds772.serverboundTo771[protocol772Id] ?? protocol772Id);
          if (PROTOCOL_771_NEW_NOOP_SERVERBOUND_IDS.has(protocol771Id)) continue;
          const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
          if (PROTOCOL_770_NOOP_SERVERBOUND_IDS.has(protocol770Id)) {
            if (protocol770Id === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
            continue;
          }
        }
        if (next.protocolVersion === 773) {
          const protocol772Id = Number(protocolIds773.serverboundTo772[packet.value] ?? packet.value);
          const protocol771Id = Number(protocolIds772.serverboundTo771[protocol772Id] ?? protocol772Id);
          if (PROTOCOL_771_NEW_NOOP_SERVERBOUND_IDS.has(protocol771Id)) continue;
          const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
          if (PROTOCOL_770_NOOP_SERVERBOUND_IDS.has(protocol770Id)) {
            if (protocol770Id === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
            continue;
          }
        }
        if (next.protocolVersion === 772) {
          const protocol771Id = Number(protocolIds772.serverboundTo771[packet.value] ?? packet.value);
          if (PROTOCOL_771_NEW_NOOP_SERVERBOUND_IDS.has(protocol771Id)) continue;
          const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
          if (PROTOCOL_770_NOOP_SERVERBOUND_IDS.has(protocol770Id)) {
            if (protocol770Id === 0x0b && body.byteLength !== 0) throw new Error("invalid client tick end packet");
            continue;
          }
        }
        const packetId = PROTOCOL_766_LAYOUTS.has(next.protocolVersion)
          ? next.protocolVersion >= 775
            ? modern775PacketId === 0x01 ? 0x10 : map775ServerboundPacket(modern775PacketId)
            : next.protocolVersion === 774
            ? map774ServerboundPacket(packet.value)
            : next.protocolVersion === 773
            ? map773ServerboundPacket(packet.value)
            : next.protocolVersion === 772
            ? map772ServerboundPacket(packet.value)
            : next.protocolVersion === 771
            ? map771ServerboundPacket(packet.value)
            : next.protocolVersion === 770
            ? map770ServerboundPacket(packet.value)
            : next.protocolVersion === 768
            ? map766ServerboundPacket(protocolIds768.serverboundTo767[packet.value] === undefined
              ? packet.value : protocolIds768.serverboundTo767[packet.value])
            : next.protocolVersion === 769
              ? map766ServerboundPacket(protocolIds768.serverboundTo767[
                protocolIds769.serverboundTo768[packet.value] === undefined
                  ? packet.value : protocolIds769.serverboundTo768[packet.value]
              ] ?? protocolIds769.serverboundTo768[packet.value] ?? packet.value)
            : map766ServerboundPacket(packet.value)
          : next.protocolVersion === 760
          ? map760ServerboundPacket(packet.value)
          : next.protocolVersion === 761
          ? map761ServerboundPacket(packet.value)
          : next.protocolVersion === 764
          ? map764ServerboundPacket(packet.value)
          : next.protocolVersion === 765
            ? map765ServerboundPacket(packet.value)
            : packet.value;
        // The opt-in local acceptance harness records packet numbers only (never
        // packet bodies) so a failed interaction can be distinguished from a
        // client-input/focus problem without logging player message contents.
        if (options.traceProtocolPackets === true) {
          events.push({ type: "protocol-trace", packetId, username: next.player?.username });
        }
        const writes = advancePlayPacket(next, packetId, body, events, options);
        output.push(...writes.map((frame) => translateOutboundPacket(frame, next.protocolVersion, next.entityId)));
        continue;
      }

      throw new Error("invalid session phase");
    }
  } catch (error) {
    return closeResult(next, error instanceof Error ? error.message : "malformed packet");
  }

  const remainder = buffered.subarray(offset);
  if (remainder.byteLength > MAX_PENDING_BYTES) {
    return closeResult(next, "pending input limit exceeded");
  }
  next.pendingB64 = encodeBase64(remainder);
  return { session: next, writes: output, events, close: false };
}

const RAKNET_MAGIC = Uint8Array.of(
  0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
  0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
);

/**
 * Handles a single legacy Bedrock/RakNet unconnected-ping datagram.
 * This is only the legacy RakNet unconnected-ping query path. Bedrock 1.26.50+
 * defaults to NetherNet for server gameplay, so a pong is not a game session.
 */
export function advanceUdpDatagram(datagram, options = {}) {
  const input = toBytes(datagram);
  if (input.byteLength !== 33 || input[0] !== 0x01) {
    return { writes: [], drop: true, reason: "unsupported UDP datagram" };
  }
  for (let index = 0; index < RAKNET_MAGIC.byteLength; index++) {
    if (input[9 + index] !== RAKNET_MAGIC[index]) {
      return { writes: [], drop: true, reason: "invalid RakNet magic" };
    }
  }

  const motd = typeof options.motd === "string" ? options.motd : "MCSR research server";
  const protocol = Number.isInteger(options.protocol) ? options.protocol : 0;
  const version = typeof options.versionName === "string" ? options.versionName : "MCSR";
  const online = Number.isInteger(options.onlinePlayers) ? Math.max(0, options.onlinePlayers) : 0;
  const max = Number.isInteger(options.maxPlayers) ? Math.max(0, options.maxPlayers) : 20;
  const serverGuid = typeof options.serverGuid === "bigint" ? options.serverGuid : 0x4d435352n;
  const status = `MCPE;${motd};${protocol};${version};${online};${max};${serverGuid};MCSR;Survival;1;19132;19133;`;
  const statusBytes = encoder.encode(status);
  if (statusBytes.byteLength > 1100) return { writes: [], drop: true, reason: "UDP status too large" };

  const pong = new Uint8Array(1 + 8 + 8 + RAKNET_MAGIC.byteLength + 2 + statusBytes.byteLength);
  pong[0] = 0x1c;
  pong.set(input.subarray(1, 9), 1);
  writeUint64BE(pong, 9, serverGuid);
  pong.set(RAKNET_MAGIC, 17);
  pong[33] = (statusBytes.byteLength >>> 8) & 0xff;
  pong[34] = statusBytes.byteLength & 0xff;
  pong.set(statusBytes, 35);
  return { writes: [pong], drop: false };
}

function translateOutboundPacket(frame, protocolVersion, entityId) {
  if (protocolVersion === 760) return translateJava1201PacketTo760(frame);
  if (protocolVersion === 779) return translateJava1201PacketTo779(frame, entityId);
  if (protocolVersion === 778) return translateJava1201PacketTo778(frame, entityId);
  if (protocolVersion === 777) return translateJava1201PacketTo777(frame, entityId);
  if (protocolVersion === 776) return translateJava1201PacketTo776(frame, entityId);
  if (protocolVersion === 775) return translateJava1201PacketTo775(frame, entityId);
  if (protocolVersion === 774) return translateJava1201PacketTo774(frame, entityId);
  if (protocolVersion === 773) return translateJava1201PacketTo773(frame, entityId);
  if (protocolVersion === 772) return translateJava1201PacketTo772(frame, entityId);
  if (protocolVersion === 771) return translateJava1201PacketTo771(frame, entityId);
  if (protocolVersion === 770) return translateJava1201PacketTo770(frame, entityId);
  if (protocolVersion === 769) return translateJava1201PacketTo769(frame, entityId);
  if (protocolVersion === 768) return translateJava1201PacketTo768(frame, entityId);
  if (protocolVersion === 767) return translateJava1201PacketTo767(frame, entityId);
  if (protocolVersion === 766) return translateJava1201PacketTo766(frame, entityId);
  if (protocolVersion === 765) return translateJava1201PacketTo765(frame);
  if (protocolVersion === 764) return translateJava1201PacketTo764(frame, entityId);
  if (protocolVersion === 763) return translateJava1201PacketTo763(frame);
  if (protocolVersion === 762) return translateJava1201PacketTo762(frame);
  if (protocolVersion === 761) return translateJava1201PacketTo761(frame);
  return frame;
}

function normalizeSession(session) {
  if (!session || typeof session !== "object") return createSession();
  const phase = ["handshake", "status", "login", "configuration-start", "configuration-known-packs", "configuration", "play"].includes(session.phase)
    ? session.phase : "handshake";
  const pendingB64 = typeof session.pendingB64 === "string" ? session.pendingB64 : "";
  const protocolVersion = Number.isInteger(session.protocolVersion) ? session.protocolVersion : null;
  const config = session.config && typeof session.config === "object" ? session.config : {};
  return {
    phase,
    pendingB64,
    protocolVersion,
    loginUsername: typeof session.loginUsername === "string" ? session.loginUsername : null,
    pendingKeepAliveId: typeof session.pendingKeepAliveId === "string" ? session.pendingKeepAliveId : null,
    entityId: Number.isInteger(session.entityId) ? Math.max(1, session.entityId & 0x7fffffff) : 1,
    config: { maintenance: config.maintenance === true, motd: normalizeMotd(config.motd) },
    player: normalizePlayer(session.player)
  };
}

function map764ServerboundPacket(packetId) {
  return SERVERBOUND_764_IDS.get(packetId) ?? packetId;
}

function map761ServerboundPacket(packetId) {
  return Number(protocolIds761.serverboundTo763[packetId] ?? packetId);
}

function map760ServerboundPacket(packetId) {
  return Number(protocolIds760.serverboundTo763[packetId] ?? packetId);
}

function map765ServerboundPacket(packetId) {
  return SERVERBOUND_765_IDS.get(packetId) ?? packetId;
}

function map766ServerboundPacket(packetId) {
  return SERVERBOUND_766_IDS.get(packetId) ?? packetId;
}

function normalizePlayer(player) {
  if (!player || typeof player !== "object") return null;
  return {
    ...player,
    x: Number.isFinite(player.x) ? player.x : 0.5,
    y: Number.isFinite(player.y) ? player.y : 65,
    z: Number.isFinite(player.z) ? player.z : 0.5,
    yaw: Number.isFinite(player.yaw) ? player.yaw : 0,
    pitch: Number.isFinite(player.pitch) ? player.pitch : 0,
    chunkCenterX: Number.isInteger(player.chunkCenterX) ? player.chunkCenterX : 0,
    chunkCenterZ: Number.isInteger(player.chunkCenterZ) ? player.chunkCenterZ : 0,
    loadedChunks: Array.isArray(player.loadedChunks) ? [...player.loadedChunks].slice(-64) : [],
    worldBlocks: player.worldBlocks && typeof player.worldBlocks === "object" ? { ...player.worldBlocks } : {},
    hotbar: Array.isArray(player.hotbar) ? [...player.hotbar].slice(0, 9) : Array(9).fill(0),
    selectedHotbar: Number.isInteger(player.selectedHotbar) ? Math.max(0, Math.min(8, player.selectedHotbar)) : 0
  };
}

function readLoginStart(bytes, protocolVersion) {
  const username = readString(bytes, 0, 16);
  if (!/^[A-Za-z0-9_]{1,16}$/.test(username.value)) throw new Error("invalid offline username");
  const remaining = bytes.byteLength - username.next;
  const validUuid = CONFIGURATION_PROTOCOLS.has(protocolVersion) ? remaining === 16 :
    remaining === 0 || (remaining === 1 && bytes[username.next] === 0) ||
      (remaining === 17 && bytes[username.next] === 1);
  if (!validUuid) {
    throw new Error("invalid login start UUID field");
  }
  return { username: username.value };
}

function encodeLoginSuccess(uuid, username, protocolVersion) {
  const parts = [uuid, encodeString(username), Uint8Array.of(0)];
  if (protocolVersion === 766 || protocolVersion === 767) parts.push(Uint8Array.of(1)); // strict error handling was removed in protocol 768
  if (protocolVersion >= 776) parts.push(new Uint8Array(16)); // session id
  if (protocolVersion >= 778) parts.push(Uint8Array.of(0)); // connection options
  return parts.reduce((left, right) => concat(left, right), new Uint8Array(0));
}

function createConfigurationPackets(protocolVersion) {
  if (protocolVersion >= 776) return createJava1205ConfigurationPackets(protocolVersion);
  if (protocolVersion === 775) return createJava1205ConfigurationPackets(775);
  if (protocolVersion === 774) return createJava1205ConfigurationPackets(774);
  if (protocolVersion === 773) return createJava1205ConfigurationPackets(773);
  if (protocolVersion === 772) return createJava1205ConfigurationPackets(772);
  if (protocolVersion === 771) return createJava1205ConfigurationPackets(771);
  if (protocolVersion === 770) return createJava1205ConfigurationPackets(770);
  if (protocolVersion === 769) return createJava1205ConfigurationPackets(769);
  if (protocolVersion === 768) return createJava1205ConfigurationPackets(768);
  if (protocolVersion === 767) return createJava1205ConfigurationPackets(767);
  if (protocolVersion === 766) return createJava1205ConfigurationPackets();
  if (protocolVersion === 765) return createJava1203ConfigurationPackets();
  return createJava1202ConfigurationPackets();
}

function validateKnownPacksResponse(body) {
  const count = readVarInt(body, 0);
  if (count === null || count.value < 0 || count.value > 64) throw new Error("invalid known-packs count");
  let cursor = count.next;
  for (let index = 0; index < count.value; index++) {
    cursor = readString(body, cursor, 32767).next;
    cursor = readString(body, cursor, 32767).next;
    cursor = readString(body, cursor, 32767).next;
  }
  if (cursor !== body.byteLength) throw new Error("known-packs response has trailing data");
}

function advancePlayPacket(session, packetId, body, events, options) {
  const player = session.player;
  if (!player) throw new Error("play packet before login");
  if (packetId === 0x00) { // teleport confirmation
    const teleport = readVarInt(body, 0);
    if (teleport === null || teleport.next !== body.byteLength) throw new Error("invalid teleport confirmation");
    return [];
  }
  if (packetId === 0x12) { // keep alive reply
    if (body.byteLength !== 8) throw new Error("invalid keep alive reply");
    const id = new DataView(body.buffer, body.byteOffset, body.byteLength).getBigInt64(0, false).toString();
    if (session.pendingKeepAliveId === null || id !== session.pendingKeepAliveId) {
      throw new Error("unexpected keep alive reply");
    }
    session.pendingKeepAliveId = null;
    return [];
  }
  if (packetId === 0x08) return []; // client settings
  if (packetId === 0x28) { // selected hotbar slot
    if (body.byteLength !== 2) throw new Error("invalid held-item slot");
    player.selectedHotbar = new DataView(body.buffer, body.byteOffset, 2).getInt16(0, false);
    if (player.selectedHotbar < 0 || player.selectedHotbar > 8) throw new Error("held-item slot out of bounds");
    return [];
  }
  if (packetId === 0x2b) {
    const writes = acceptCreativeSlot(player, body, player.protocolVersion);
    if (options.traceProtocolPackets === true && body.byteLength >= 4) {
      const slot = new DataView(body.buffer, body.byteOffset, body.byteLength).getInt16(0, false);
      const itemId = readVarInt(body, 3);
      events.push({ type: "protocol-trace", packetId, username: player.username, action: "creative-slot",
        slot, itemId: itemId?.value ?? null, blockState: java1201BlockStateForItem(itemId?.value ?? 0, player.protocolVersion) });
    }
    return writes;
  }
  if (packetId === 0x14 || packetId === 0x15) {
    const minimum = packetId === 0x14 ? 25 : 33;
    if (body.byteLength !== minimum) throw new Error("invalid player movement packet");
    const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
    player.x = view.getFloat64(0, false);
    player.y = view.getFloat64(8, false);
    player.z = view.getFloat64(16, false);
    if (packetId === 0x15) {
      player.yaw = view.getFloat32(24, false);
      player.pitch = view.getFloat32(28, false);
    }
    if (![player.x, player.y, player.z, player.yaw, player.pitch].every(Number.isFinite)) {
      throw new Error("non-finite player position");
    }
    events.push({ type: "player-move", player: publicPlayerState(player) });
    return updatePlayerChunks(player);
  }
  if (packetId === 0x16) {
    if (body.byteLength !== 9) throw new Error("invalid player look packet");
    const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
    player.yaw = view.getFloat32(0, false);
    player.pitch = view.getFloat32(4, false);
    return [];
  }
  if (packetId === 0x10) return handleEntityInteraction(player, body, events, options.entities);
  if (packetId === 0x17) {
    if (body.byteLength !== 1) throw new Error("invalid player ground-state packet");
    return [];
  }
  if (packetId === 0x1d) return handleBlockDig(player, body, events, options.traceProtocolPackets === true);
  if (packetId === 0x31) return handleBlockPlace(player, body, events, options.traceProtocolPackets === true, player.protocolVersion);
  if (packetId === 0x05) return []; // signed chat is not enabled in this research runtime
  return [];
}

function handleEntityInteraction(player, body, events, entities) {
  const target = readVarInt(body, 0);
  if (target === null) throw new Error("truncated entity interaction target");
  const action = readVarInt(body, target.next);
  if (action === null || action.value < 0 || action.value > 2) throw new Error("invalid entity interaction action");
  let cursor = action.next;
  let hand = -1;
  if (action.value === 0 || action.value === 2) {
    const handValue = readVarInt(body, cursor);
    if (handValue === null || (handValue.value !== 0 && handValue.value !== 1)) throw new Error("invalid entity interaction hand");
    hand = handValue.value;
    cursor = handValue.next;
    if (action.value === 2) {
      if (cursor + 12 > body.byteLength) throw new Error("truncated entity interaction target point");
      cursor += 12;
    }
  }
  if (cursor + 1 !== body.byteLength || body[cursor] > 1) throw new Error("invalid entity interaction sneaking flag");
  const entity = Array.isArray(entities) ? entities.find((item) => item.entityId === target.value && item.alive !== false) : null;
  if (!entity || distanceSquaredToEntity(player, entity) > 36) return [];

  if (action.value === 1) {
    // An unarmed vanilla player starts with one point of attack damage. Keep
    // each accepted attack incremental; killing an eight-health sheep in one
    // packet made the client-facing interaction unlike Minecraft.
    entity.health = Math.max(0, entity.health - 1);
    entity.alive = entity.health > 0;
    events.push({ type: "entity-change", entityId: entity.entityId });
    events.push(entity.alive
      ? { type: "entity-hurt", entityId: entity.entityId, health: entity.health }
      : { type: "entity-death", entityId: entity.entityId });
    return [];
  }
  if (action.value !== 0 || hand !== 0 || entity.type !== "sheep") return [];

  const heldItem = player.hotbar[player.selectedHotbar] ?? 0;
  if (java1201IsItem(heldItem, "wheat", player.protocolVersion) && !entity.fed) {
    entity.fed = true;
    events.push({ type: "entity-change", entityId: entity.entityId });
    events.push({ type: "entity-feed", entityId: entity.entityId, username: player.username });
    const partner = entities.find((candidate) => candidate !== entity && candidate.type === "sheep" &&
      candidate.alive !== false && candidate.fed === true && distanceSquared(entity, candidate) <= 64);
    if (partner) {
      partner.fed = false;
      entity.fed = false;
      const entityId = Math.max(0x7fff0002, ...entities.map((candidate) => candidate.entityId)) + 1;
      const uuid = `8bf75f5f-1b02-4ab0-aaf9-${entityId.toString(16).padStart(12, "0")}`;
      const baby = {
        entityId, uuid, type: "sheep", x: (entity.x + partner.x) / 2, y: Math.max(entity.y, partner.y),
        z: (entity.z + partner.z) / 2, health: 8, baby: true, sheared: false, fed: false, alive: true
      };
      entities.push(baby);
      events.push({ type: "entity-change", entityId: partner.entityId });
      events.push({ type: "entity-breed", entity: { ...baby } });
    }
    return [];
  }
  if (java1201IsItem(heldItem, "shears", player.protocolVersion) && !entity.sheared) {
    entity.sheared = true;
    events.push({ type: "entity-change", entityId: entity.entityId });
    events.push({ type: "entity-shear", entityId: entity.entityId, username: player.username });
  }
  return [];
}

function distanceSquaredToEntity(player, entity) {
  const dx = player.x - entity.x;
  const dy = (player.y + 1.62) - (entity.y + 0.65);
  const dz = player.z - entity.z;
  return dx * dx + dy * dy + dz * dz;
}

function distanceSquared(left, right) {
  const dx = left.x - right.x;
  const dy = left.y - right.y;
  const dz = left.z - right.z;
  return dx * dx + dy * dy + dz * dz;
}

function updatePlayerChunks(player) {
  if (Math.abs(player.x) > 29_999_984 || Math.abs(player.z) > 29_999_984 || player.y < -64 || player.y > 320) {
    throw new Error("player position outside world bounds");
  }
  const centerX = Math.floor(player.x) >> 4;
  const centerZ = Math.floor(player.z) >> 4;
  if (centerX === player.chunkCenterX && centerZ === player.chunkCenterZ) return [];
  player.chunkCenterX = centerX;
  player.chunkCenterZ = centerZ;
  const retained = [];
  const writes = [];
  for (const key of player.loadedChunks) {
    const [x, z] = key.split(",").map(Number);
    if (Math.abs(x - centerX) <= 1 && Math.abs(z - centerZ) <= 1) retained.push(key);
    else {
      const unload = new Uint8Array(8);
      new DataView(unload.buffer).setInt32(0, x, false);
      new DataView(unload.buffer).setInt32(4, z, false);
      writes.push(encodePacket(0x1e, unload));
    }
  }
  const viewPosition = new Uint8Array(encodeVarInt(centerX).byteLength + encodeVarInt(centerZ).byteLength);
  viewPosition.set(encodeVarInt(centerX), 0);
  viewPosition.set(encodeVarInt(centerZ), encodeVarInt(centerX).byteLength);
  const biomeId = java1201BiomeIdForProtocol(player.protocolVersion);
  const window = createJava1201ChunkWindow(centerX, centerZ, retained, player.worldBlocks, biomeId, player.protocolVersion);
  player.loadedChunks = window.loadedKeys;
  return [encodePacket(0x4e, viewPosition), ...writes, ...window.writes];
}

function handleBlockDig(player, body, events, trace = false) {
  const status = readVarInt(body, 0);
  if (status === null) throw new Error("truncated block-dig status");
  const location = decodeJava1201Position(body, status.next);
  const sequence = readVarInt(body, location.next + 1);
  if (sequence === null || sequence.next !== body.byteLength) throw new Error("invalid block-dig sequence");
  if (trace) events.push({ type: "protocol-trace", packetId: 0x1d, username: player.username,
    action: status.value, x: location.x, y: location.y, z: location.z, sequence: sequence.value });
  const writes = [encodePacket(0x06, encodeVarInt(sequence.value))];
  const breaksBlock = status.value === 2 || (status.value === 0 && player.gameMode === 1);
  if (!breaksBlock) return writes;
  if (location.y < -64 || location.y > 319) return writes;
  if (!isBlockReachable(player, location.x, location.y, location.z)) return writes;
  const key = `${location.x},${location.y},${location.z}`;
  if (player.worldBlocks[key] === 0) return writes;
  player.worldBlocks[key] = 0;
  events.push({ type: "block-change", x: location.x, y: location.y, z: location.z, stateId: 0 });
  writes.push(createJava1201BlockChangePacket(location.x, location.y, location.z, 0));
  return writes;
}

function handleBlockPlace(player, body, events, trace = false, protocolVersion = 763) {
  const hand = readVarInt(body, 0);
  if (hand === null || hand.value !== 0) throw new Error("invalid block-place hand");
  const location = decodeJava1201Position(body, hand.next);
  if (location.next + 14 > body.byteLength) throw new Error("truncated block-place packet");
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  const face = readVarInt(body, location.next);
  if (face === null) throw new Error("truncated block-place face");
  const cursor = face.next + 12;
  const flagCount = protocolVersion >= 775 ? 2 : 1;
  if (cursor + flagCount > body.byteLength) throw new Error("truncated block-place flags");
  for (let index = 0; index < flagCount; index++) {
    if (body[cursor + index] > 1) throw new Error("invalid block-place flag");
  }
  const sequence = readVarInt(body, cursor + flagCount);
  if (sequence === null || sequence.next !== body.byteLength) throw new Error("invalid block-place sequence");
  const directions = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]];
  const direction = directions[face.value];
  const itemId = player.hotbar[player.selectedHotbar] ?? 0;
  const blockState = java1201BlockStateForItem(itemId, player.protocolVersion);
  const reachable = isBlockReachable(player, location.x, location.y, location.z);
  if (trace) events.push({ type: "protocol-trace", packetId: 0x31, username: player.username,
    action: "block-place", x: location.x, y: location.y, z: location.z, face: face.value,
    selectedHotbar: player.selectedHotbar, hotbar: [...player.hotbar], itemId, blockState, reachable });
  const writes = [encodePacket(0x06, encodeVarInt(sequence.value))];
  if (!direction || blockState === 0) return writes;
  if (!reachable) return writes;
  const x = location.x + direction[0];
  const y = location.y + direction[1];
  const z = location.z + direction[2];
  if (y < -64 || y > 319) return writes;
  player.worldBlocks[`${x},${y},${z}`] = blockState;
  events.push({ type: "block-change", x, y, z, stateId: blockState });
  writes.push(createJava1201BlockChangePacket(x, y, z, blockState));
  return writes;
}

function isBlockReachable(player, x, y, z) {
  if (Math.abs(x) > 29_999_984 || Math.abs(z) > 29_999_984 || y < -64 || y > 319) return false;
  const dx = x + 0.5 - player.x;
  const dy = y + 0.5 - (player.y + 1.62);
  const dz = z + 0.5 - player.z;
  return dx * dx + dy * dy + dz * dz <= 36;
}

function publicPlayerState(player) {
  return {
    username: player.username,
    uuid: player.uuid,
    entityId: player.entityId,
    x: player.x,
    y: player.y,
    z: player.z,
    yaw: player.yaw,
    pitch: player.pitch
  };
}

function acceptCreativeSlot(player, body, protocolVersion = 763) {
  if (body.byteLength < 3) throw new Error("truncated creative slot packet");
  const slot = new DataView(body.buffer, body.byteOffset, body.byteLength).getInt16(0, false);
  let cursor = 2;
  const itemCount = PROTOCOL_766_LAYOUTS.has(protocolVersion)
    ? readVarInt(body, cursor)
    : { value: body[cursor], next: cursor + 1 };
  if (!itemCount) throw new Error("truncated creative slot item count");
  cursor = itemCount.next;
  if (itemCount.value === 0) {
    if (cursor !== body.byteLength) throw new Error("creative slot trailing data");
    if (slot >= 36 && slot <= 44) player.hotbar[slot - 36] = 0;
    return [];
  }
  if (PROTOCOL_766_LAYOUTS.has(protocolVersion) ? itemCount.value < 0 : itemCount.value !== 1) {
    throw new Error("invalid creative slot marker");
  }
  const itemId = readVarInt(body, cursor);
  if (itemId === null) throw new Error("truncated creative item id");
  if (slot >= 36 && slot <= 44) player.hotbar[slot - 36] = itemId.value;
  return [];
}

function map770ServerboundPacket(packetId) {
  const protocol769Id = Number(protocolIds770.serverboundTo769[packetId] ?? packetId);
  const protocol768Id = Number(protocolIds769.serverboundTo768[protocol769Id] ?? protocol769Id);
  const protocol767Id = Number(protocolIds768.serverboundTo767[protocol768Id] ?? protocol768Id);
  return map766ServerboundPacket(protocol767Id);
}

function map771ServerboundPacket(packetId) {
  const protocol770Id = Number(protocolIds771.serverboundTo770[packetId] ?? packetId);
  const protocol769Id = Number(protocolIds770.serverboundTo769[protocol770Id] ?? protocol770Id);
  const protocol768Id = Number(protocolIds769.serverboundTo768[protocol769Id] ?? protocol769Id);
  const protocol767Id = Number(protocolIds768.serverboundTo767[protocol768Id] ?? protocol768Id);
  return map766ServerboundPacket(protocol767Id);
}

function map772ServerboundPacket(packetId) {
  const protocol771Id = Number(protocolIds772.serverboundTo771[packetId] ?? packetId);
  const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
  const protocol769Id = Number(protocolIds770.serverboundTo769[protocol770Id] ?? protocol770Id);
  const protocol768Id = Number(protocolIds769.serverboundTo768[protocol769Id] ?? protocol769Id);
  const protocol767Id = Number(protocolIds768.serverboundTo767[protocol768Id] ?? protocol768Id);
  return map766ServerboundPacket(protocol767Id);
}

function map773ServerboundPacket(packetId) {
  const protocol772Id = Number(protocolIds773.serverboundTo772[packetId] ?? packetId);
  const protocol771Id = Number(protocolIds772.serverboundTo771[protocol772Id] ?? protocol772Id);
  const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
  const protocol769Id = Number(protocolIds770.serverboundTo769[protocol770Id] ?? protocol770Id);
  const protocol768Id = Number(protocolIds769.serverboundTo768[protocol769Id] ?? protocol769Id);
  const protocol767Id = Number(protocolIds768.serverboundTo767[protocol768Id] ?? protocol768Id);
  return map766ServerboundPacket(protocol767Id);
}

function map774ServerboundPacket(packetId) {
  const protocol773Id = Number(protocolIds774.serverboundTo773[packetId] ?? packetId);
  const protocol772Id = Number(protocolIds773.serverboundTo772[protocol773Id] ?? protocol773Id);
  const protocol771Id = Number(protocolIds772.serverboundTo771[protocol772Id] ?? protocol772Id);
  const protocol770Id = Number(protocolIds771.serverboundTo770[protocol771Id] ?? protocol771Id);
  const protocol769Id = Number(protocolIds770.serverboundTo769[protocol770Id] ?? protocol770Id);
  const protocol768Id = Number(protocolIds769.serverboundTo768[protocol769Id] ?? protocol769Id);
  const protocol767Id = Number(protocolIds768.serverboundTo767[protocol768Id] ?? protocol768Id);
  return map766ServerboundPacket(protocol767Id);
}

function map775ServerboundPacket(packetId) {
  const protocol774Id = Number(protocolIds775.serverboundTo774[packetId] ?? packetId);
  return map774ServerboundPacket(protocol774Id);
}

function mapModernServerboundTo775(protocolVersion, packetId) {
  let mapped = packetId;
  if (protocolVersion >= 779) mapped = Number(protocolIds779.serverboundTo778[mapped] ?? mapped);
  if (protocolVersion >= 778) mapped = Number(protocolIds778.serverboundTo777[mapped] ?? mapped);
  if (protocolVersion >= 777) mapped = Number(protocolIds777.serverboundTo776[mapped] ?? mapped);
  if (protocolVersion >= 776) mapped = Number(protocolIds776.serverboundTo775[mapped] ?? mapped);
  return mapped;
}

function validateGameRuleValues(body) {
  const count = readVarInt(body, 0);
  if (count === null || count.value < 0 || count.value > 256) throw new Error("invalid game-rule entry count");
  let cursor = count.next;
  for (let index = 0; index < count.value; index++) {
    cursor = readString(body, cursor, 32767).next;
    cursor = readString(body, cursor, 32767).next;
  }
  if (cursor !== body.byteLength) throw new Error("unexpected game-rule packet data");
}

function validateOptionalEntityId(body) {
  if (body.byteLength === 1 && body[0] === 0) return;
  if (body.byteLength < 2 || body[0] !== 1) throw new Error("invalid spectator entity selection");
  const entityId = readVarInt(body, 1);
  if (!entityId || entityId.value < 0 || entityId.next !== body.byteLength) {
    throw new Error("invalid spectator entity selection");
  }
}

function readLpVec3End(body, offset) {
  if (offset >= body.byteLength) throw new Error("truncated entity interaction location");
  if (body[offset] === 0) return offset + 1;
  if (offset + 6 > body.byteLength) throw new Error("truncated entity interaction location");
  let cursor = offset + 6;
  if ((body[offset] & 0x04) !== 0) {
    const scale = readVarInt(body, cursor);
    if (scale === null || scale.value < 0) throw new Error("invalid entity interaction location scale");
    cursor = scale.next;
  }
  return cursor;
}

function closeResult(session, reason) {
  return { session, writes: [], close: true, reason };
}

function makeStatus(options) {
  const protocol = Number.isInteger(options.protocol) ? options.protocol : 763;
  const versionName = typeof options.versionName === "string" ? options.versionName : "1.20.1";
  const description = typeof options.description === "string" ? options.description : "MCSR research server";
  const maxPlayers = Number.isInteger(options.maxPlayers) ? Math.max(0, options.maxPlayers) : 20;
  const onlinePlayers = Number.isInteger(options.onlinePlayers) ? Math.max(0, options.onlinePlayers) : 0;
  return {
    version: { name: versionName, protocol },
    players: { max: maxPlayers, online: Math.min(maxPlayers, onlinePlayers) },
    description: { text: description }
  };
}

function normalizeMotd(value) {
  return typeof value === "string" ? value.slice(0, 96) : "MCSR serverless research runtime";
}

function readHandshake(bytes) {
  let cursor = 0;
  const protocol = readVarInt(bytes, cursor);
  if (protocol === null) throw new Error("truncated protocol version");
  cursor = protocol.next;
  const host = readString(bytes, cursor, 255);
  cursor = host.next;
  if (cursor + 2 > bytes.byteLength) throw new Error("truncated server port");
  cursor += 2;
  const intent = readVarInt(bytes, cursor);
  if (intent === null) throw new Error("truncated next state");
  if (intent.next !== bytes.byteLength) throw new Error("unexpected handshake trailing data");
  return { protocolVersion: protocol.value, nextState: intent.value };
}

function readString(bytes, offset, maxBytes) {
  const length = readVarInt(bytes, offset);
  if (length === null) throw new Error("truncated string length");
  if (length.value < 0 || length.value > maxBytes) throw new Error("string length out of bounds");
  const end = length.next + length.value;
  if (end > bytes.byteLength) throw new Error("truncated string");
  const value = decoder.decode(bytes.subarray(length.next, end));
  return { value, next: end };
}

function readFrame(bytes, offset) {
  const length = readVarInt(bytes, offset);
  if (length === null) return null;
  if (length.value < 1 || length.value > MAX_FRAME_BYTES) throw new Error("invalid frame length");
  const end = length.next + length.value;
  if (end > bytes.byteLength) return null;
  return { payload: bytes.subarray(length.next, end), end };
}

function readVarInt(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    const position = offset + index;
    if (position >= bytes.byteLength) return null;
    const byte = bytes[position];
    if (index === 4 && (byte & 0xf0) !== 0) throw new Error("VarInt exceeds 32 bits");
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: position + 1 };
  }
  throw new Error("VarInt exceeds 5 bytes");
}

function encodePacket(packetId, body) {
  const packet = concat(encodeVarInt(packetId), body);
  return concat(encodeVarInt(packet.byteLength), packet);
}

function encodeString(value) {
  const bytes = encoder.encode(value);
  return concat(encodeVarInt(bytes.byteLength), bytes);
}

function encodeVarInt(value) {
  let remaining = value | 0;
  const bytes = [];
  while ((remaining & ~0x7f) !== 0) {
    bytes.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}

function toBytes(value) {
  if (value instanceof Uint8Array) return value;
  if (value instanceof ArrayBuffer) return new Uint8Array(value);
  if (ArrayBuffer.isView(value)) return new Uint8Array(value.buffer, value.byteOffset, value.byteLength);
  throw new TypeError("input must be a byte buffer");
}

function concat(left, right) {
  const result = new Uint8Array(left.byteLength + right.byteLength);
  result.set(left, 0);
  result.set(right, left.byteLength);
  return result;
}

function writeUint64BE(bytes, offset, value) {
  for (let index = 7; index >= 0; index--) {
    bytes[offset + index] = Number(value & 0xffn);
    value >>= 8n;
  }
}

function encodeBase64(bytes) {
  if (bytes.byteLength === 0) return "";
  let binary = "";
  for (let offset = 0; offset < bytes.byteLength; offset += 0x4000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x4000));
  }
  return btoa(binary);
}

function decodeBase64(value) {
  if (value.length === 0) return new Uint8Array(0);
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return bytes;
}
