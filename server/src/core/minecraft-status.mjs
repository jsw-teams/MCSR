import { protocolRegistry } from "./protocol-registry.mjs";
import {
  createJava1201BlockChangePacket,
  createJava1201ChunkWindow,
  createJava1201LoginPackets,
  decodeJava1201Position,
  encodeJava1201Position,
  java1201BlockStateForItem
} from "./java-1_20_1-world.mjs";

const MAX_FRAME_BYTES = 8 * 1024;
const MAX_PENDING_BYTES = 8 * 1024;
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
  return { session, packet: encodePacket(0x23, payload) };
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
      const body = frame.payload.subarray(packet.next);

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
          if (!adapter.capabilities.login) {
            return closeResult(next, `login is not implemented for Java ${adapter.gameVersion}`);
          }
          next.phase = "login";
        } else {
          throw new Error("unsupported handshake intent");
        }
        continue;
      }

      if (next.phase === "status") {
        if (packet.value === 0) {
          if (body.byteLength !== 0) throw new Error("status request must be empty");
          const status = makeStatus(options);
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
        const login = readLoginStart(body);
        if (Array.isArray(options.onlineNames) && options.onlineNames.some((name) =>
          typeof name === "string" && name.toLowerCase() === login.username.toLowerCase())) {
          return closeResult(next, "username is already online");
        }
        if (Array.isArray(options.bannedPlayers) && options.bannedPlayers.includes(login.username.toLowerCase())) {
          return closeResult(next, "this player is banned from the server");
        }
        const joined = createJava1201LoginPackets(login.username, {
          entityId: next.entityId,
          worldBlocks: options.worldBlocks
        });
        next.player = joined.player;
        next.phase = "play";
        output.push(encodePacket(2, encodeLoginSuccess(joined.uuid, login.username)));
        output.push(...joined.packets);
        events.push({ type: "player-join", player: { ...joined.player, loadedChunks: undefined, worldBlocks: undefined, hotbar: undefined } });
        continue;
      }

      if (next.phase === "play") {
        output.push(...advancePlayPacket(next, packet.value, body, events, options));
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

function normalizeSession(session) {
  if (!session || typeof session !== "object") return createSession();
  const phase = ["handshake", "status", "login", "play"].includes(session.phase) ? session.phase : "handshake";
  const pendingB64 = typeof session.pendingB64 === "string" ? session.pendingB64 : "";
  const protocolVersion = Number.isInteger(session.protocolVersion) ? session.protocolVersion : null;
  const config = session.config && typeof session.config === "object" ? session.config : {};
  return {
    phase,
    pendingB64,
    protocolVersion,
    pendingKeepAliveId: typeof session.pendingKeepAliveId === "string" ? session.pendingKeepAliveId : null,
    entityId: Number.isInteger(session.entityId) ? Math.max(1, session.entityId & 0x7fffffff) : 1,
    config: { maintenance: config.maintenance === true, motd: normalizeMotd(config.motd) },
    player: normalizePlayer(session.player)
  };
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

function readLoginStart(bytes) {
  const username = readString(bytes, 0, 16);
  if (!/^[A-Za-z0-9_]{1,16}$/.test(username.value)) throw new Error("invalid offline username");
  const remaining = bytes.byteLength - username.next;
  if (remaining !== 0 && !(remaining === 1 && bytes[username.next] === 0) &&
      !(remaining === 17 && bytes[username.next] === 1)) {
    throw new Error("invalid login start UUID field");
  }
  return { username: username.value };
}

function encodeLoginSuccess(uuid, username) {
  const parts = [uuid, encodeString(username), Uint8Array.of(0)];
  return parts.reduce((left, right) => concat(left, right), new Uint8Array(0));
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
  if (packetId === 0x2b) return acceptCreativeSlot(player, body);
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
  if (packetId === 0x17) {
    if (body.byteLength !== 1) throw new Error("invalid player ground-state packet");
    return [];
  }
  if (packetId === 0x1d) return handleBlockDig(player, body, events, options.traceProtocolPackets === true);
  if (packetId === 0x31) return handleBlockPlace(player, body, events);
  if (packetId === 0x05) return []; // signed chat is not enabled in this research runtime
  return [];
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
  const window = createJava1201ChunkWindow(centerX, centerZ, retained, player.worldBlocks);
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

function handleBlockPlace(player, body, events) {
  const hand = readVarInt(body, 0);
  if (hand === null || hand.value !== 0) throw new Error("invalid block-place hand");
  const location = decodeJava1201Position(body, hand.next);
  if (location.next + 14 > body.byteLength) throw new Error("truncated block-place packet");
  const view = new DataView(body.buffer, body.byteOffset, body.byteLength);
  const face = readVarInt(body, location.next);
  if (face === null) throw new Error("truncated block-place face");
  const cursor = face.next + 12;
  if (cursor + 1 > body.byteLength) throw new Error("truncated block-place cursor");
  const sequence = readVarInt(body, cursor + 1);
  if (sequence === null || sequence.next !== body.byteLength) throw new Error("invalid block-place sequence");
  const directions = [[0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0]];
  const direction = directions[face.value];
  const blockState = java1201BlockStateForItem(player.hotbar[player.selectedHotbar] ?? 0);
  const writes = [encodePacket(0x06, encodeVarInt(sequence.value))];
  if (!direction || blockState === 0) return writes;
  if (!isBlockReachable(player, location.x, location.y, location.z)) return writes;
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

function acceptCreativeSlot(player, body) {
  if (body.byteLength < 3) throw new Error("truncated creative slot packet");
  const slot = new DataView(body.buffer, body.byteOffset, body.byteLength).getInt16(0, false);
  let cursor = 2;
  const present = body[cursor++];
  if (present === 0) {
    if (cursor !== body.byteLength) throw new Error("creative slot trailing data");
    if (slot >= 36 && slot <= 44) player.hotbar[slot - 36] = 0;
    return [];
  }
  if (present !== 1) throw new Error("invalid creative slot marker");
  const itemId = readVarInt(body, cursor);
  if (itemId === null) throw new Error("truncated creative item id");
  if (slot >= 36 && slot <= 44) player.hotbar[slot - 36] = itemId.value;
  return [];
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
