import { protocolRegistry } from "./protocol-registry.mjs";
import {
  translateJava1201PacketTo578,
  translateJava1201PacketTo340,
  translateJava1201PacketTo110,
  translateJava1201PacketTo109,
  translateJava1201PacketTo108,
  translateJava1201PacketTo107,
  translateJava1201PacketTo47,
  translateJava1201PacketTo5,
  translateJava1201PacketTo4,
  translateJava1201PacketTo210,
  translateJava1201PacketTo316,
  translateJava1201PacketTo315,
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
  translateJava1201PacketTo755,
  translateJava1201PacketTo756,
  translateJava1201PacketTo757,
  translateJava1201PacketTo758,
  translateJava1201PacketTo759,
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
  java1201NativeBlockStateForCanonical,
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
  translateJava1201PacketTo335,
  translateJava1201PacketTo338,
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
import protocolIds578 from "./data/java-1.15.2-protocol-ids.json" with { type: "json" };
import protocolIds340 from "./data/java-1.12.2-protocol-ids.json" with { type: "json" };
import protocolIds210 from "./data/java-1.10.2-protocol-ids.json" with { type: "json" };
import protocolIds110 from "./data/java-1.9.4-protocol-ids.json" with { type: "json" };
import protocolIds109 from "./data/java-1.9.2-protocol-ids.json" with { type: "json" };
import protocolIds108 from "./data/java-1.9.1-protocol-ids.json" with { type: "json" };
import protocolIds107 from "./data/java-1.9-protocol-ids.json" with { type: "json" };
import protocolIds47 from "./data/java-1.8.9-protocol-ids.json" with { type: "json" };
import protocolIds5 from "./data/java-1.7.10-protocol-ids.json" with { type: "json" };
import protocolIds4 from "./data/java-1.7.5-protocol-ids.json" with { type: "json" };
import protocolIds316 from "./data/java-1.11.2-protocol-ids.json" with { type: "json" };
import protocolIds315 from "./data/java-1.11-protocol-ids.json" with { type: "json" };
import protocolIds338 from "./data/java-1.12.1-protocol-ids.json" with { type: "json" };
import protocolIds335 from "./data/java-1.12-protocol-ids.json" with { type: "json" };
import protocolIds404 from "./data/java-1.13.2-protocol-ids.json" with { type: "json" };
import protocolIds401 from "./data/java-1.13.1-protocol-ids.json" with { type: "json" };
import protocolIds393 from "./data/java-1.13-protocol-ids.json" with { type: "json" };
import protocolIds498 from "./data/java-1.14.4-protocol-ids.json" with { type: "json" };
import protocolIds490 from "./data/java-1.14.3-protocol-ids.json" with { type: "json" };
import protocolIds485 from "./data/java-1.14.2-protocol-ids.json" with { type: "json" };
import protocolIds480 from "./data/java-1.14.1-protocol-ids.json" with { type: "json" };
import protocolIds477 from "./data/java-1.14-protocol-ids.json" with { type: "json" };
import protocolIds573 from "./data/java-1.15-protocol-ids.json" with { type: "json" };
import protocolIds575 from "./data/java-1.15.1-protocol-ids.json" with { type: "json" };
import protocolIds736 from "./data/java-1.16.1-protocol-ids.json" with { type: "json" };
import protocolIds735 from "./data/java-1.16-protocol-ids.json" with { type: "json" };
import protocolIds751 from "./data/java-1.16.2-protocol-ids.json" with { type: "json" };
import protocolIds754 from "./data/java-1.16.5-protocol-ids.json" with { type: "json" };
import protocolIds753 from "./data/java-1.16.3-protocol-ids.json" with { type: "json" };
import protocolIds755 from "./data/java-1.17-protocol-ids.json" with { type: "json" };
import protocolIds756 from "./data/java-1.17.1-protocol-ids.json" with { type: "json" };
import protocolIds757 from "./data/java-1.18.1-protocol-ids.json" with { type: "json" };
import protocolIds758 from "./data/java-1.18.2-protocol-ids.json" with { type: "json" };
import protocolIds759 from "./data/java-1.19-protocol-ids.json" with { type: "json" };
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
  const normalizedId = session.protocolVersion === 4 || session.protocolVersion === 5 || session.protocolVersion === 47 || session.protocolVersion === 107 || session.protocolVersion === 108 || session.protocolVersion === 109 || session.protocolVersion === 110 || session.protocolVersion === 210 || session.protocolVersion === 315 || session.protocolVersion === 316 || session.protocolVersion === 335 || session.protocolVersion === 338 ? BigInt.asIntN(32, id) : id;
  const payload = new Uint8Array(8);
  new DataView(payload.buffer).setBigInt64(0, normalizedId, false);
  session.pendingKeepAliveId = normalizedId.toString();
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
            translateOutboundPacket(frame, next.protocolVersion, next.entityId)).filter((frame) => frame.byteLength > 0));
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
        if (next.protocolVersion === 4 || next.protocolVersion === 5 || next.protocolVersion === 47 || next.protocolVersion === 107 || next.protocolVersion === 108 || next.protocolVersion === 109 || next.protocolVersion === 110 || next.protocolVersion === 210 || next.protocolVersion === 315 || next.protocolVersion === 316 || next.protocolVersion === 335 || next.protocolVersion === 338 || next.protocolVersion === 340) {
          const protocolIds = next.protocolVersion === 4 ? protocolIds4 : next.protocolVersion === 5 ? protocolIds5 : next.protocolVersion === 47 ? protocolIds47 : next.protocolVersion === 107 ? protocolIds107 : next.protocolVersion === 108 ? protocolIds108 : next.protocolVersion === 109 ? protocolIds109 : next.protocolVersion === 110 ? protocolIds110 : next.protocolVersion === 210 ? protocolIds210 : next.protocolVersion === 315 ? protocolIds315 : next.protocolVersion === 316 ? protocolIds316 : next.protocolVersion === 335 ? protocolIds335 : next.protocolVersion === 338 ? protocolIds338 : protocolIds340;
          const canonicalPacket = Number(protocolIds.serverboundTo763[packet.value]);
          if ((next.protocolVersion === 4 || next.protocolVersion === 5) && canonicalPacket === 0x14) body = normalizeJava17Movement(body, false);
          else if ((next.protocolVersion === 4 || next.protocolVersion === 5) && canonicalPacket === 0x15) body = normalizeJava17Movement(body, true);
          else if ((next.protocolVersion === 4 || next.protocolVersion === 5) && canonicalPacket === 0x10) body = normalizeJava17EntityInteraction(body);
          else if ((next.protocolVersion === 4 || next.protocolVersion === 5) && canonicalPacket === 0x1d) body = normalizeJava17BlockDig(body);
          else if (canonicalPacket === 0x1d) body = concat(body, encodeVarInt(0));
          else if (canonicalPacket === 0x31) body = next.protocolVersion === 4 || next.protocolVersion === 5
            ? normalizeJava17BlockPlace(body)
            : next.protocolVersion === 47
            ? normalizeJava18BlockPlace(body)
            : next.protocolVersion === 107 || next.protocolVersion === 108 || next.protocolVersion === 109 || next.protocolVersion === 110 || next.protocolVersion === 210
            ? normalizeJava110BlockPlace(body) : normalizeJava113BlockPlace(body);
          else if (canonicalPacket === 0x10) body = next.protocolVersion === 47
            ? normalizeJava18EntityInteraction(body) : normalizeJava112EntityInteraction(body);
          else if (canonicalPacket === 0x2b) body = normalizeJava112CreativeSlot(body);
          else if ((next.protocolVersion === 4 || next.protocolVersion === 5) && canonicalPacket === 0x12) {
            if (body.byteLength !== 4) throw new Error("invalid Java protocol 5 keep-alive reply");
            const keepAliveId = new DataView(body.buffer, body.byteOffset, 4).getInt32(0, false);
            const canonicalKeepAlive = new Uint8Array(8);
            new DataView(canonicalKeepAlive.buffer).setBigInt64(0, BigInt(keepAliveId), false);
            body = canonicalKeepAlive;
          } else if ((next.protocolVersion === 47 || next.protocolVersion === 107 || next.protocolVersion === 108 || next.protocolVersion === 109 || next.protocolVersion === 110 || next.protocolVersion === 210 || next.protocolVersion === 315 || next.protocolVersion === 316 || next.protocolVersion === 335 || next.protocolVersion === 338) && canonicalPacket === 0x12) {
            const keepAliveId = readVarInt(body, 0);
            if (keepAliveId === null || keepAliveId.next !== body.byteLength) throw new Error("invalid Java 1.12.1 keep-alive reply");
            const canonicalKeepAlive = new Uint8Array(8);
            new DataView(canonicalKeepAlive.buffer).setBigInt64(0, BigInt(keepAliveId.value), false);
            body = canonicalKeepAlive;
          }
          if (protocolIds.ignoredServerboundIds.includes(packet.value)) continue;
        }
        if (next.protocolVersion >= 393 && next.protocolVersion <= 404) {
          if (packet.value === 0x18) body = concat(body, encodeVarInt(0)); // legacy digging has no sequence field
          else if (packet.value === 0x29) body = normalizeJava113BlockPlace(body);
        }
        if ((next.protocolVersion >= 477 && next.protocolVersion <= 498 || (next.protocolVersion >= 573 && next.protocolVersion <= 578) ||
            (next.protocolVersion >= 735 && next.protocolVersion <= 758)) &&
            (packet.value === (next.protocolVersion <= 578 || next.protocolVersion >= 755 ? 0x1a : 0x1b) ||
              packet.value === (next.protocolVersion <= 578 ? 0x2c : next.protocolVersion <= 736 ? 0x2d : 0x2e))) {
          body = concat(body, encodeVarInt(0)); // pre-sequence digging and block-use packets share the state machine
        }
        if (next.protocolVersion === 759 && protocolIds759.ignoredServerboundIds.includes(packet.value)) continue;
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
          : next.protocolVersion === 573
          ? map573ServerboundPacket(packet.value)
          : next.protocolVersion === 404
          ? map404ServerboundPacket(packet.value)
          : next.protocolVersion === 109
          ? map109ServerboundPacket(packet.value)
          : next.protocolVersion === 108
          ? map108ServerboundPacket(packet.value)
          : next.protocolVersion === 107
          ? map107ServerboundPacket(packet.value)
          : next.protocolVersion === 4
          ? map4ServerboundPacket(packet.value)
          : next.protocolVersion === 5
          ? map5ServerboundPacket(packet.value)
          : next.protocolVersion === 47
          ? map47ServerboundPacket(packet.value)
          : next.protocolVersion === 110
          ? map110ServerboundPacket(packet.value)
          : next.protocolVersion === 210
          ? map210ServerboundPacket(packet.value)
          : next.protocolVersion === 315
          ? map315ServerboundPacket(packet.value)
          : next.protocolVersion === 316
          ? map316ServerboundPacket(packet.value)
          : next.protocolVersion === 335
          ? map335ServerboundPacket(packet.value)
          : next.protocolVersion === 338
          ? map338ServerboundPacket(packet.value)
          : next.protocolVersion === 340
          ? map340ServerboundPacket(packet.value)
          : next.protocolVersion === 401
          ? map401ServerboundPacket(packet.value)
          : next.protocolVersion === 393
          ? map393ServerboundPacket(packet.value)
          : next.protocolVersion === 498
          ? map498ServerboundPacket(packet.value)
          : next.protocolVersion === 490
          ? map490ServerboundPacket(packet.value)
          : next.protocolVersion === 485
          ? map485ServerboundPacket(packet.value)
          : next.protocolVersion === 480
          ? map480ServerboundPacket(packet.value)
          : next.protocolVersion === 477
          ? map477ServerboundPacket(packet.value)
          : next.protocolVersion === 575
          ? map575ServerboundPacket(packet.value)
          : next.protocolVersion === 578
          ? map578ServerboundPacket(packet.value)
          : next.protocolVersion === 735
          ? map735ServerboundPacket(packet.value)
          : next.protocolVersion === 736
          ? map736ServerboundPacket(packet.value)
          : next.protocolVersion === 751
          ? map751ServerboundPacket(packet.value)
          : next.protocolVersion === 753
          ? map753ServerboundPacket(packet.value)
          : next.protocolVersion === 754
          ? map754ServerboundPacket(packet.value)
          : next.protocolVersion === 755
          ? map755ServerboundPacket(packet.value)
          : next.protocolVersion === 756
          ? map756ServerboundPacket(packet.value)
          : next.protocolVersion === 757
          ? map757ServerboundPacket(packet.value)
          : next.protocolVersion === 758
          ? map758ServerboundPacket(packet.value)
          : next.protocolVersion === 759
          ? map759ServerboundPacket(packet.value)
          : next.protocolVersion === 760
          ? map760ServerboundPacket(packet.value)
          : next.protocolVersion === 761
          ? map761ServerboundPacket(packet.value)
          : next.protocolVersion === 764
          ? map764ServerboundPacket(packet.value)
          : next.protocolVersion === 765
            ? map765ServerboundPacket(packet.value)
            : packet.value;
        if (((next.protocolVersion >= 477 && next.protocolVersion <= 498) || (next.protocolVersion <= 578 && next.protocolVersion >= 573)) && packetId === 0x10) {
          body = normalizeJava115EntityInteraction(body);
        }
        // The opt-in local acceptance harness records packet numbers only (never
        // packet bodies) so a failed interaction can be distinguished from a
        // client-input/focus problem without logging player message contents.
        if (options.traceProtocolPackets === true) {
          events.push({ type: "protocol-trace", packetId, username: next.player?.username });
        }
        const writes = advancePlayPacket(next, packetId, body, events, options);
        output.push(...writes.map((frame) => translateOutboundPacket(frame, next.protocolVersion, next.entityId))
          .filter((frame) => frame.byteLength > 0));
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
  if (protocolVersion === 4) return translateJava1201PacketTo4(frame);
  if (protocolVersion === 5) return translateJava1201PacketTo5(frame);
  if (protocolVersion === 47) return translateJava1201PacketTo47(frame);
  if (protocolVersion === 107) return translateJava1201PacketTo107(frame);
  if (protocolVersion === 108) return translateJava1201PacketTo108(frame);
  if (protocolVersion === 109) return translateJava1201PacketTo109(frame);
  if (protocolVersion === 110) return translateJava1201PacketTo110(frame);
  if (protocolVersion === 210) return translateJava1201PacketTo210(frame);
  if (protocolVersion === 315) return translateJava1201PacketTo315(frame);
  if (protocolVersion === 316) return translateJava1201PacketTo316(frame);
  if (protocolVersion === 335) return translateJava1201PacketTo335(frame);
  if (protocolVersion === 338) return translateJava1201PacketTo338(frame);
  if (protocolVersion === 340) return translateJava1201PacketTo340(frame);
  if (protocolVersion === 404) return translateJava1201PacketTo404(frame);
  if (protocolVersion === 401) return translateJava1201PacketTo401(frame);
  if (protocolVersion === 393) return translateJava1201PacketTo393(frame);
  if (protocolVersion === 477) return translateJava1201PacketTo477(frame);
  if (protocolVersion === 480) return translateJava1201PacketTo480(frame);
  if (protocolVersion === 485) return translateJava1201PacketTo485(frame);
  if (protocolVersion === 490) return translateJava1201PacketTo490(frame);
  if (protocolVersion === 498) return translateJava1201PacketTo498(frame);
  if (protocolVersion === 573) return translateJava1201PacketTo573(frame);
  if (protocolVersion === 575) return translateJava1201PacketTo575(frame);
  if (protocolVersion === 578) return translateJava1201PacketTo578(frame);
  if (protocolVersion === 735) return translateJava1201PacketTo735(frame);
  if (protocolVersion === 736) return translateJava1201PacketTo736(frame);
  if (protocolVersion === 751) return translateJava1201PacketTo751(frame);
  if (protocolVersion === 753) return translateJava1201PacketTo753(frame);
  if (protocolVersion === 754) return translateJava1201PacketTo754(frame);
  if (protocolVersion === 755) return translateJava1201PacketTo755(frame);
  if (protocolVersion === 756) return translateJava1201PacketTo756(frame);
  if (protocolVersion === 757) return translateJava1201PacketTo757(frame);
  if (protocolVersion === 758) return translateJava1201PacketTo758(frame);
  if (protocolVersion === 759) return translateJava1201PacketTo759(frame);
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

function map759ServerboundPacket(packetId) {
  return Number(protocolIds759.serverboundTo763[packetId] ?? packetId);
}

function map758ServerboundPacket(packetId) {
  return Number(protocolIds758.serverboundTo763[packetId] ?? packetId);
}

function map754ServerboundPacket(packetId) {
  return Number(protocolIds754.serverboundTo763[packetId] ?? packetId);
}

function map751ServerboundPacket(packetId) {
  return Number(protocolIds751.serverboundTo763[packetId] ?? packetId);
}

function map736ServerboundPacket(packetId) {
  return Number(protocolIds736.serverboundTo763[packetId] ?? packetId);
}

function map735ServerboundPacket(packetId) {
  return Number(protocolIds735.serverboundTo763[packetId] ?? packetId);
}

function map578ServerboundPacket(packetId) {
  return Number(protocolIds578.serverboundTo763[packetId] ?? packetId);
}

function map573ServerboundPacket(packetId) {
  return Number(protocolIds573.serverboundTo763[packetId] ?? packetId);
}

function map498ServerboundPacket(packetId) {
  return Number(protocolIds498.serverboundTo763[packetId] ?? packetId);
}

function map404ServerboundPacket(packetId) {
  return Number(protocolIds404.serverboundTo763[packetId] ?? packetId);
}

function map340ServerboundPacket(packetId) {
  return Number(protocolIds340.serverboundTo763[packetId] ?? packetId);
}

function map210ServerboundPacket(packetId) {
  return Number(protocolIds210.serverboundTo763[packetId] ?? packetId);
}

function map110ServerboundPacket(packetId) {
  return Number(protocolIds110.serverboundTo763[packetId] ?? packetId);
}

function map109ServerboundPacket(packetId) {
  return Number(protocolIds109.serverboundTo763[packetId] ?? packetId);
}

function map108ServerboundPacket(packetId) {
  return Number(protocolIds108.serverboundTo763[packetId] ?? packetId);
}

function map107ServerboundPacket(packetId) {
  return Number(protocolIds107.serverboundTo763[packetId] ?? packetId);
}

function map47ServerboundPacket(packetId) {
  return Number(protocolIds47.serverboundTo763[packetId] ?? packetId);
}

function map5ServerboundPacket(packetId) {
  return Number(protocolIds5.serverboundTo763[packetId] ?? packetId);
}

function map4ServerboundPacket(packetId) {
  return Number(protocolIds4.serverboundTo763[packetId] ?? packetId);
}

function normalizeJava17Movement(body, withLook) {
  const expectedLength = withLook ? 41 : 33;
  if (body.byteLength !== expectedLength) throw new Error("invalid Java protocol 5 movement packet");
  const output = new Uint8Array(withLook ? 33 : 25);
  output.set(body.subarray(0, 8), 0); // x
  output.set(body.subarray(16, 24), 8); // feet Y; stance was a redundant legacy field
  output.set(body.subarray(24, 32), 16); // z
  if (withLook) output.set(body.subarray(32, 40), 24);
  output[output.byteLength - 1] = body[expectedLength - 1];
  return output;
}

function normalizeJava17EntityInteraction(body) {
  if (body.byteLength < 5) throw new Error("truncated Java protocol 5 entity interaction");
  const target = new DataView(body.buffer, body.byteOffset, 4).getInt32(0, false);
  if (target < 0) throw new Error("invalid Java protocol 5 entity ID");
  const action = body[4];
  const targetBytes = encodeVarInt(target);
  if (action === 0 && body.byteLength === 5) {
    return concat(concat(targetBytes, encodeVarInt(0)), concat(encodeVarInt(0), Uint8Array.of(0)));
  }
  if (action === 1 && body.byteLength === 5) {
    return concat(concat(targetBytes, encodeVarInt(1)), Uint8Array.of(0));
  }
  if (action === 2 && body.byteLength === 17) {
    const output = new Uint8Array(targetBytes.byteLength + 1 + 1 + 12 + 1);
    let cursor = 0;
    output.set(targetBytes, cursor); cursor += targetBytes.byteLength;
    output[cursor++] = 2; // interact at
    output[cursor++] = 0; // main hand
    output.set(body.subarray(5), cursor); cursor += 12;
    output[cursor] = 0; // not sneaking
    return output;
  }
  throw new Error("invalid Java protocol 5 entity interaction action or length");
}

function readJava17Position(body, offset) {
  if (offset + 9 > body.byteLength) throw new Error("truncated Java protocol 5 block position");
  const view = new DataView(body.buffer, body.byteOffset + offset, 9);
  const packed = new Uint8Array(8);
  new DataView(packed.buffer).setBigInt64(0,
    encodeJava1201Position(view.getInt32(0, false), view.getUint8(4), view.getInt32(5, false)), false);
  return {
    packed,
    next: offset + 9
  };
}

function normalizeJava17BlockDig(body) {
  if (body.byteLength !== 11 || body[0] > 6 || body[10] > 5) {
    throw new Error("invalid Java protocol 5 block-dig packet");
  }
  const position = readJava17Position(body, 1);
  return concat(concat(concat(Uint8Array.of(body[0]), position.packed), Uint8Array.of(body[10])), encodeVarInt(0));
}

function normalizeJava17BlockPlace(body) {
  const position = readJava17Position(body, 0);
  if (position.next >= body.byteLength) throw new Error("truncated Java protocol 5 block-place direction");
  const direction = body[position.next];
  if (direction > 5) throw new Error("invalid Java protocol 5 block-place direction");
  let cursor = position.next + 1;
  if (cursor + 2 > body.byteLength) throw new Error("truncated Java protocol 5 held item");
  const itemId = new DataView(body.buffer, body.byteOffset + cursor, 2).getInt16(0, false);
  cursor += 2;
  if (itemId !== -1) {
    if (cursor + 3 > body.byteLength) throw new Error("truncated Java protocol 5 held item fields");
    cursor += 3;
    cursor = skipOptionalNbt(body, cursor);
  }
  if (cursor + 3 !== body.byteLength) throw new Error("invalid Java protocol 5 block-place item or cursor fields");
  const cursors = [body[cursor], body[cursor + 1], body[cursor + 2]];
  if (cursors.some((value) => value > 16)) throw new Error("Java protocol 5 block-place cursor is outside 0–16");
  const output = new Uint8Array(1 + 8 + 1 + 12 + 1 + 1);
  let offset = 0;
  output[offset++] = 0; // main hand
  output.set(position.packed, offset); offset += 8;
  output[offset++] = direction;
  const view = new DataView(output.buffer);
  for (const value of cursors) { view.setFloat32(offset, value / 16, false); offset += 4; }
  output[offset++] = 0; // outside a block
  output[offset] = 0; // legacy protocol has no interaction sequence
  return output;
}

function map316ServerboundPacket(packetId) {
  return Number(protocolIds316.serverboundTo763[packetId] ?? packetId);
}

function map315ServerboundPacket(packetId) {
  return Number(protocolIds315.serverboundTo763[packetId] ?? packetId);
}

function map338ServerboundPacket(packetId) {
  return Number(protocolIds338.serverboundTo763[packetId] ?? packetId);
}

function map335ServerboundPacket(packetId) {
  return Number(protocolIds335.serverboundTo763[packetId] ?? packetId);
}

function map401ServerboundPacket(packetId) {
  return Number(protocolIds401.serverboundTo763[packetId] ?? packetId);
}

function map393ServerboundPacket(packetId) {
  return Number(protocolIds393.serverboundTo763[packetId] ?? packetId);
}

function map490ServerboundPacket(packetId) {
  return Number(protocolIds490.serverboundTo763[packetId] ?? packetId);
}

function map485ServerboundPacket(packetId) {
  return Number(protocolIds485.serverboundTo763[packetId] ?? packetId);
}

function map480ServerboundPacket(packetId) {
  return Number(protocolIds480.serverboundTo763[packetId] ?? packetId);
}

function map477ServerboundPacket(packetId) {
  return Number(protocolIds477.serverboundTo763[packetId] ?? packetId);
}

function map575ServerboundPacket(packetId) {
  return Number(protocolIds575.serverboundTo763[packetId] ?? packetId);
}

function normalizeJava115EntityInteraction(body) {
  const target = readVarInt(body, 0);
  if (target === null) throw new Error("truncated Java 1.15.x entity interaction target");
  const action = readVarInt(body, target.next);
  if (action === null || action.value < 0 || action.value > 2) throw new Error("invalid Java 1.15.x entity interaction action");
  const targetAndAction = concat(encodeVarInt(target.value), encodeVarInt(action.value));
  if (action.value === 1) {
    if (action.next !== body.byteLength) throw new Error("Java 1.15.x attack packet has trailing data");
    return concat(targetAndAction, Uint8Array.of(0));
  }
  if (action.value === 0) {
    const hand = readVarInt(body, action.next);
    if (hand === null || (hand.value !== 0 && hand.value !== 1) || hand.next !== body.byteLength) {
      throw new Error("invalid Java 1.15.x interact packet");
    }
    return concat(concat(targetAndAction, encodeVarInt(hand.value)), Uint8Array.of(0));
  }
  if (action.next + 12 > body.byteLength) throw new Error("truncated Java 1.15.x interact-at packet");
  const location = body.subarray(action.next, action.next + 12);
  const hand = readVarInt(body, action.next + 12);
  if (hand === null || (hand.value !== 0 && hand.value !== 1) || hand.next !== body.byteLength) {
    throw new Error("invalid Java 1.15.x interact-at packet");
  }
  return concat(concat(concat(targetAndAction, encodeVarInt(hand.value)), location), Uint8Array.of(0));
}

function normalizeJava113BlockPlace(body) {
  if (body.byteLength < 10) throw new Error("truncated Java 1.13 block-place packet");
  const face = readVarInt(body, 8);
  if (face === null) throw new Error("truncated Java 1.13 block-place face");
  const hand = readVarInt(body, face.next);
  if (hand === null || (hand.value !== 0 && hand.value !== 1)) throw new Error("invalid Java 1.13 block-place hand");
  if (hand.next + 12 !== body.byteLength) throw new Error("invalid Java 1.13 block-place packet length");
  const output = new Uint8Array(encodeVarInt(hand.value).byteLength + 8 + encodeVarInt(face.value).byteLength + 12 + 2);
  let cursor = 0;
  const encodedHand = encodeVarInt(hand.value);
  output.set(encodedHand, cursor); cursor += encodedHand.byteLength;
  output.set(body.subarray(0, 8), cursor); cursor += 8;
  const encodedFace = encodeVarInt(face.value);
  output.set(encodedFace, cursor); cursor += encodedFace.byteLength;
  output.set(body.subarray(hand.next), cursor); cursor += 12;
  output[cursor++] = 0; // not inside a block
  output.set(encodeVarInt(0), cursor); // legacy clients have no interaction sequence
  return output;
}

function normalizeJava110BlockPlace(body) {
  if (body.byteLength < 11) throw new Error("truncated Java 1.10 block-place packet");
  const face = readVarInt(body, 8);
  if (face === null) throw new Error("truncated Java 1.10 block-place face");
  const hand = readVarInt(body, face.next);
  if (hand === null || (hand.value !== 0 && hand.value !== 1) || hand.next + 3 !== body.byteLength) {
    throw new Error("invalid Java 1.10 block-place hand or cursor fields");
  }
  const cursors = [body[hand.next], body[hand.next + 1], body[hand.next + 2]];
  if (cursors.some((value) => value > 16)) throw new Error("Java 1.10 block-place cursor is outside 0–16");
  const encodedHand = encodeVarInt(hand.value);
  const encodedFace = encodeVarInt(face.value);
  const output = new Uint8Array(encodedHand.byteLength + 8 + encodedFace.byteLength + 14);
  let cursor = 0;
  output.set(encodedHand, cursor); cursor += encodedHand.byteLength;
  output.set(body.subarray(0, 8), cursor); cursor += 8;
  output.set(encodedFace, cursor); cursor += encodedFace.byteLength;
  const view = new DataView(output.buffer);
  for (const value of cursors) { view.setFloat32(cursor, value / 16, false); cursor += 4; }
  output[cursor++] = 0; // outside a block
  output.set(encodeVarInt(0), cursor); // protocol 210 has no interaction sequence
  return output;
}

function normalizeJava18BlockPlace(body) {
  if (body.byteLength < 14) throw new Error("truncated Java 1.8 block-place packet");
  const direction = body[8];
  if (direction > 5) throw new Error("invalid Java 1.8 block-place direction");
  let cursor = 9;
  const itemId = new DataView(body.buffer, body.byteOffset + cursor, 2).getInt16(0, false);
  cursor += 2;
  if (itemId !== -1) {
    if (cursor + 3 > body.byteLength) throw new Error("truncated Java 1.8 held item");
    cursor += 3; // count and damage
    cursor = skipOptionalNbt(body, cursor);
  }
  if (cursor + 3 !== body.byteLength) throw new Error("invalid Java 1.8 block-place item or cursor fields");
  const cursors = [body[cursor], body[cursor + 1], body[cursor + 2]];
  if (cursors.some((value) => value > 15)) throw new Error("Java 1.8 block-place cursor is outside 0–15");
  const output = new Uint8Array(1 + 8 + 1 + 12 + 1 + 1);
  let offset = 0;
  output[offset++] = 0; // main hand
  output.set(body.subarray(0, 8), offset); offset += 8;
  output[offset++] = direction; // valid protocol values have the same one-byte VarInt encoding
  const view = new DataView(output.buffer);
  for (const value of cursors) { view.setFloat32(offset, value / 16, false); offset += 4; }
  output[offset++] = 0; // not inside a block
  output[offset] = 0; // interaction sequence
  return output;
}

function normalizeJava18EntityInteraction(body) {
  const target = readVarInt(body, 0);
  if (target === null || target.value < 0) throw new Error("invalid Java 1.8 entity interaction target");
  const action = readVarInt(body, target.next);
  if (action === null || action.value < 0 || action.value > 2) throw new Error("invalid Java 1.8 entity interaction action");
  const targetAndAction = concat(encodeVarInt(target.value), encodeVarInt(action.value));
  if (action.value === 1) {
    if (action.next !== body.byteLength) throw new Error("Java 1.8 attack packet has trailing data");
    return concat(targetAndAction, Uint8Array.of(0));
  }
  if (action.value === 0) {
    if (action.next !== body.byteLength) throw new Error("Java 1.8 interact packet has trailing data");
    return concat(concat(targetAndAction, encodeVarInt(0)), Uint8Array.of(0));
  }
  if (action.next + 12 !== body.byteLength) throw new Error("invalid Java 1.8 interact-at packet length");
  return concat(concat(concat(targetAndAction, encodeVarInt(0)), body.subarray(action.next)), Uint8Array.of(0));
}

function normalizeJava112EntityInteraction(body) {
  const target = readVarInt(body, 0);
  const action = target && readVarInt(body, target.next);
  if (target === null || action === null || action.value < 0 || action.value > 2) {
    throw new Error(`invalid Java 1.12 entity interaction target=${target?.value ?? "truncated"} action=${action?.value ?? "truncated"}`);
  }
  let cursor = action.next;
  if (action.value === 2) {
    if (cursor + 12 > body.byteLength) throw new Error("truncated Java 1.12 interact-at packet");
    cursor += 12;
  }
  if (action.value === 0 || action.value === 2) {
    const hand = readVarInt(body, cursor);
    if (hand === null || (hand.value !== 0 && hand.value !== 1)) throw new Error("invalid Java 1.12 interaction hand");
    cursor = hand.next;
  }
  if (cursor !== body.byteLength) throw new Error(`Java 1.12 entity interaction has ${body.byteLength - cursor} trailing byte(s)`);
  return concat(body, Uint8Array.of(0)); // protocol 340 has no sneaking flag
}

function normalizeJava112CreativeSlot(body) {
  if (body.byteLength < 4) throw new Error("truncated Java 1.12 creative slot");
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  const slot = body.subarray(0, 2);
  const itemId = view.getInt16(2, false);
  if (itemId === -1) {
    if (body.byteLength !== 4) throw new Error("invalid empty Java 1.12 creative slot");
    return concat(slot, Uint8Array.of(0));
  }
  if (body.byteLength < 7 || body[4] === 0 || body[4] > 127) throw new Error("invalid Java 1.12 creative item count");
  const damage = view.getUint16(5, false);
  const nbtEnd = skipOptionalNbt(body, 7);
  if (nbtEnd !== body.byteLength) throw new Error("Java 1.12 creative slot has trailing data");
  return concat(concat(concat(slot, Uint8Array.of(1)), encodeVarInt(itemId)),
    Uint8Array.of(damage >>> 8, damage & 0xff));
}

function map753ServerboundPacket(packetId) {
  return Number(protocolIds753.serverboundTo763[packetId] ?? packetId);
}

function map755ServerboundPacket(packetId) {
  return Number(protocolIds755.serverboundTo763[packetId] ?? packetId);
}

function map756ServerboundPacket(packetId) {
  return Number(protocolIds756.serverboundTo763[packetId] ?? packetId);
}

function map757ServerboundPacket(packetId) {
  return Number(protocolIds757.serverboundTo763[packetId] ?? packetId);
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
    hotbarDamage: Array.isArray(player.hotbarDamage) ? [...player.hotbarDamage].slice(0, 9) : Array(9).fill(0),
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
  const uuidHex = [...uuid].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const legacyLogin = protocolVersion <= 758;
  const loginUuid = legacyLogin
    ? encodeString(protocolVersion === 4 ? uuidHex
      : `${uuidHex.slice(0, 8)}-${uuidHex.slice(8, 12)}-${uuidHex.slice(12, 16)}-${uuidHex.slice(16, 20)}-${uuidHex.slice(20)}`)
    : uuid;
  const parts = [loginUuid, encodeString(username)];
  if (!legacyLogin) parts.push(Uint8Array.of(0));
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
        slot, itemId: itemId?.value ?? null, blockState: java1201BlockStateForItem(itemId?.value ?? 0,
          player.protocolVersion, player.hotbarDamage?.[slot - 36] ?? 0) });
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
  if (packetId === 0x1d) return handleBlockDig(player, body, events, options.traceProtocolPackets === true, player.protocolVersion);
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

function handleBlockDig(player, body, events, trace = false, protocolVersion = 763) {
  const status = readVarInt(body, 0);
  if (status === null) throw new Error("truncated block-dig status");
  const location = decodeJava1201Position(body, status.next);
  const sequence = readVarInt(body, location.next + 1);
  if (sequence === null || sequence.next !== body.byteLength) throw new Error("invalid block-dig sequence");
  if (trace) events.push({ type: "protocol-trace", packetId: 0x1d, username: player.username,
    action: status.value, x: location.x, y: location.y, z: location.z, sequence: sequence.value });
  const blockKey = `${location.x},${location.y},${location.z}`;
  const initialState = currentWorldBlockState(player, location.x, location.y, location.z);
    const legacyProtocol = protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340 || (protocolVersion >= 393 && protocolVersion <= 404) || (protocolVersion >= 477 && protocolVersion <= 498) || (protocolVersion >= 573 && protocolVersion <= 578) || (protocolVersion >= 735 && protocolVersion <= 758);
  const writes = legacyProtocol
    ? []
    : [encodePacket(0x06, encodeVarInt(sequence.value))];
  const breaksBlock = status.value === 2 || (status.value === 0 && player.gameMode === 1);
  const inBounds = location.y >= -64 && location.y <= 319;
  const reachable = inBounds && isBlockReachable(player, location.x, location.y, location.z);
  const shouldBreak = breaksBlock && reachable && initialState !== 0;
  if (shouldBreak) {
    player.worldBlocks[blockKey] = 0;
    events.push({ type: "block-change", x: location.x, y: location.y, z: location.z, stateId: 0 });
    writes.push(createJava1201BlockChangePacket(location.x, location.y, location.z, 0));
  }
  if (legacyProtocol && (protocolVersion === 498 || protocolVersion >= 573)) {
    writes.unshift(encodePacket(0x06, encodeJava1182DigAcknowledgement(location,
      shouldBreak ? 0 : initialState, status.value, reachable, protocolVersion)));
  }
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
  const itemDamage = player.hotbarDamage?.[player.selectedHotbar] ?? 0;
  const blockState = java1201BlockStateForItem(itemId, player.protocolVersion, itemDamage);
  const reachable = isBlockReachable(player, location.x, location.y, location.z);
  if (trace) events.push({ type: "protocol-trace", packetId: 0x31, username: player.username,
    action: "block-place", x: location.x, y: location.y, z: location.z, face: face.value,
    selectedHotbar: player.selectedHotbar, hotbar: [...player.hotbar], itemId, itemDamage, blockState, reachable });
  const writes = protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340 || (protocolVersion >= 393 && protocolVersion <= 404) || (protocolVersion >= 477 && protocolVersion <= 498) || (protocolVersion >= 573 && protocolVersion <= 578) || (protocolVersion >= 735 && protocolVersion <= 758)
    ? [] : [encodePacket(0x06, encodeVarInt(sequence.value))];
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

function currentWorldBlockState(player, x, y, z) {
  const key = `${x},${y},${z}`;
  if (Object.hasOwn(player.worldBlocks, key)) return Number(player.worldBlocks[key]) || 0;
  if (y >= 0 && y <= 60) return 1;
  if (y >= 61 && y <= 63) return 10;
  return y === 64 ? 9 : 0;
}

function encodeJava1182DigAcknowledgement(location, canonicalStateId, status, successful, protocolVersion) {
  const body = new Uint8Array(8 + encodeVarInt(java1201NativeBlockStateForCanonical(canonicalStateId, protocolVersion)).byteLength +
    encodeVarInt(status).byteLength + 1);
  new DataView(body.buffer).setBigInt64(0, encodeJava1201Position(location.x, location.y, location.z), false);
  let cursor = 8;
  const state = encodeVarInt(java1201NativeBlockStateForCanonical(canonicalStateId, protocolVersion));
  const action = encodeVarInt(status);
  body.set(state, cursor); cursor += state.byteLength;
  body.set(action, cursor); cursor += action.byteLength;
  body[cursor] = successful ? 1 : 0;
  return body;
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
  if (protocolVersion === 107 || protocolVersion === 108 || protocolVersion === 109 || protocolVersion === 110 || protocolVersion === 210 || protocolVersion === 315 || protocolVersion === 316 || protocolVersion === 335 || protocolVersion === 338 || protocolVersion === 340) {
    let cursor = 2;
    const present = body[cursor++];
    if (present > 1) throw new Error("invalid Java 1.12 creative item presence flag");
    if (present === 0) {
      if (cursor !== body.byteLength) throw new Error("Java 1.12 empty creative slot has trailing data");
      if (slot >= 36 && slot <= 44) {
        player.hotbar[slot - 36] = 0;
        player.hotbarDamage[slot - 36] = 0;
      }
      return [];
    }
    const itemId = readVarInt(body, cursor);
    if (itemId === null || itemId.value < 0 || itemId.next + 2 !== body.byteLength) {
      throw new Error("invalid Java 1.12 creative item ID or metadata");
    }
    const damage = new DataView(body.buffer, body.byteOffset + itemId.next, 2).getUint16(0, false);
    if (slot >= 36 && slot <= 44) {
      player.hotbar[slot - 36] = itemId.value;
      player.hotbarDamage[slot - 36] = damage;
    }
    return [];
  }
  if ((protocolVersion >= 477 && protocolVersion <= 498) || (protocolVersion >= 573 && protocolVersion <= 578)) {
    let cursor = 2;
    const present = body[cursor++];
    if (present > 1) throw new Error("invalid Java 1.15.x creative item presence flag");
    if (present === 0) {
      if (cursor !== body.byteLength) throw new Error("Java 1.15.x empty creative slot has trailing data");
      if (slot >= 36 && slot <= 44) player.hotbar[slot - 36] = 0;
      return [];
    }
    const itemId = readVarInt(body, cursor);
    if (itemId === null || itemId.value < 0) throw new Error("invalid Java 1.15.x creative item ID");
    cursor = itemId.next;
    if (cursor >= body.byteLength || body[cursor] === 0 || body[cursor] > 127) {
      throw new Error("invalid Java 1.15.x creative item count");
    }
    cursor++;
    cursor = skipOptionalNbt(body, cursor);
    if (cursor !== body.byteLength) throw new Error("Java 1.15.x creative slot has trailing data");
    if (slot >= 36 && slot <= 44) player.hotbar[slot - 36] = itemId.value;
    return [];
  }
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

function skipOptionalNbt(bytes, offset) {
  if (offset >= bytes.byteLength) throw new Error("truncated optional NBT tag");
  const type = bytes[offset++];
  if (type === 0) return offset;
  if (type !== 10) throw new Error("optional item NBT must be a compound or end tag");
  const rootNameLength = readNbtU16(bytes, offset);
  offset += 2 + rootNameLength;
  return skipNbtCompoundPayload(bytes, offset, 0);
}

function skipNbtCompoundPayload(bytes, offset, depth) {
  if (depth > 64) throw new Error("NBT nesting limit exceeded");
  let cursor = offset;
  while (true) {
    if (cursor >= bytes.byteLength) throw new Error("truncated NBT compound");
    const type = bytes[cursor++];
    if (type === 0) return cursor;
    const nameLength = readNbtU16(bytes, cursor);
    cursor += 2 + nameLength;
    cursor = skipNbtPayload(bytes, cursor, type, depth + 1);
  }
}

function skipNbtPayload(bytes, offset, type, depth) {
  if (depth > 64) throw new Error("NBT nesting limit exceeded");
  const fixedLengths = new Map([[1, 1], [2, 2], [3, 4], [4, 8], [5, 4], [6, 8]]);
  const fixedLength = fixedLengths.get(type);
  if (fixedLength !== undefined) return requireNbtBytes(bytes, offset, fixedLength);
  if (type === 7 || type === 11 || type === 12) {
    const count = readNbtI32(bytes, offset);
    if (count < 0) throw new Error("negative NBT array length");
    const elementSize = type === 7 ? 1 : type === 11 ? 4 : 8;
    return requireNbtBytes(bytes, offset + 4, count * elementSize);
  }
  if (type === 8) {
    const length = readNbtU16(bytes, offset);
    return requireNbtBytes(bytes, offset + 2, length);
  }
  if (type === 9) {
    if (offset + 5 > bytes.byteLength) throw new Error("truncated NBT list");
    const elementType = bytes[offset];
    const count = readNbtI32(bytes, offset + 1);
    if (count < 0 || (count > 0 && elementType === 0)) throw new Error("invalid NBT list header");
    let cursor = offset + 5;
    for (let index = 0; index < count; index++) {
      if (elementType === 10) cursor = skipNbtCompoundPayload(bytes, cursor, depth + 1);
      else cursor = skipNbtPayload(bytes, cursor, elementType, depth + 1);
    }
    return cursor;
  }
  if (type === 10) return skipNbtCompoundPayload(bytes, offset, depth + 1);
  throw new Error(`unsupported NBT tag type ${type}`);
}

function readNbtU16(bytes, offset) {
  requireNbtBytes(bytes, offset, 2);
  return new DataView(bytes.buffer, bytes.byteOffset + offset, 2).getUint16(0, false);
}

function readNbtI32(bytes, offset) {
  requireNbtBytes(bytes, offset, 4);
  return new DataView(bytes.buffer, bytes.byteOffset + offset, 4).getInt32(0, false);
}

function requireNbtBytes(bytes, offset, length) {
  if (!Number.isSafeInteger(length) || length < 0 || offset + length > bytes.byteLength) {
    throw new Error("truncated NBT payload");
  }
  return offset + length;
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
