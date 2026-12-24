import { DurableObject } from "cloudflare:workers";
import { advanceSession, createSession, issueKeepAlive } from "../../core/minecraft-status.mjs";
import {
  createJava1201BlockChangePacket,
  createJava1201DisconnectPacket,
  createJava1201EntityDestroyPacket,
  createJava1201EntityTeleportPacket,
  createJava1201NamedPlayerSpawnPacket,
  createJava1201PlayerInfoAddPacket,
  createJava1201PlayerRemovePacket
} from "../../core/java-1_20_1-world.mjs";
import { handleSpectrumConnection } from "./spectrum-connect.mjs";
import { McsrAdminStore, handleAdminRequest } from "./admin-api.mjs";
import { ADMIN_UI_HTML } from "./admin-ui.mjs";

const MAX_ROOM_NAME_BYTES = 64;
const KEEP_ALIVE_INTERVAL_MS = 15_000;
const CONTROL_CACHE_TTL_MS = 500;
const ONLINE_CACHE_TTL_MS = 1000;
let statusCache = { value: null, expiresAt: 0 };
let statusPending = null;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/admin" || url.pathname === "/admin/") {
      return new Response(ADMIN_UI_HTML, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "no-store",
          "content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
        }
      });
    }
    if (url.pathname.startsWith("/admin/v1/")) {
      return handleAdminRequest(request, env);
    }
    const match = /^\/ws\/([A-Za-z0-9_-]{1,64})$/.exec(url.pathname);
    if (!match) return new Response("MCSR WebSocket endpoint", { status: 404 });
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("WebSocket upgrade required", { status: 426 });
    }
    const roomName = match[1];
    if (new TextEncoder().encode(roomName).byteLength > MAX_ROOM_NAME_BYTES) {
      return new Response("Room name too long", { status: 400 });
    }
    if (roomName !== "research") return new Response("Only the research room is available", { status: 404 });
    const id = env.MCSR_ROOM.idFromName("research");
    return env.MCSR_ROOM.get(id).fetch(request);
  },

  async connect(socket, env) {
    if (socket.protocol !== "udp") {
      const roomId = env.MCSR_ROOM.idFromName("research");
      const roomSocket = env.MCSR_ROOM.get(roomId).connect("mcsr-room:25565", { allowHalfOpen: true });
      try {
        await roomSocket.opened;
        await Promise.all([
          socket.readable.pipeTo(roomSocket.writable),
          roomSocket.readable.pipeTo(socket.writable)
        ]);
      } catch {
        // A client disconnect closes one side of the bridged TCP stream.
      } finally {
        await Promise.allSettled([socket.close(), roomSocket.close()]);
      }
      return;
    }
    const onMetric = env.MCSR_LATENCY_METRICS === "1"
      ? (metric) => console.log(JSON.stringify({ metric: "mcsr.core.transition", ...metric }))
      : null;
    const udpOptions = async () => getBedrockQueryOptions(await readRoomStatus(env));
    try { await handleSpectrumConnection(socket, udpOptions, onMetric); }
    catch { /* A closed peer or rejected stream ends this connection without logging payloads. */ }
  }
};

function getStatusOptions(env, status = {}) {
  const settings = status.settings ?? status;
  return {
    protocol: 763,
    versionName: "1.20.1",
    description: settings.motd ?? "MCSR serverless research runtime",
    motd: settings.motd ?? "MCSR serverless research runtime",
    maintenance: settings.maintenance === true,
    maxPlayers: 20,
    onlinePlayers: status.onlinePlayers ?? 0,
    serverGuid: parseGuid(env.MCSR_SERVER_GUID)
  };
}

function getBedrockQueryOptions(status = {}) {
  const settings = status.settings ?? status;
  return {
    protocol: 2259,
    versionName: "1.26.71",
    motd: settings.motd ?? "MCSR serverless research runtime",
    onlinePlayers: status.onlinePlayers ?? 0,
    maxPlayers: 20,
    serverGuid: 0x4d435352n
  };
}

function parseGuid(value) {
  if (typeof value !== "string" || !/^[0-9]{1,20}$/.test(value)) return 0x4d435352n;
  try { return BigInt(value); } catch { return 0x4d435352n; }
}

async function readRoomStatus(env) {
  const now = Date.now();
  if (statusCache.value && now < statusCache.expiresAt) return statusCache.value;
  if (statusPending) return statusPending;
  statusPending = (async () => {
    try {
      const id = env.MCSR_ROOM.idFromName("research");
      const value = await env.MCSR_ROOM.get(id).getStatusSnapshot();
      statusCache = { value, expiresAt: Date.now() + ONLINE_CACHE_TTL_MS };
      return value;
    } catch {
      const value = { settings: { maintenance: false, motd: "MCSR serverless research runtime", updatedAt: null }, onlinePlayers: 0 };
      statusCache = { value, expiresAt: Date.now() + ONLINE_CACHE_TTL_MS };
      return value;
    }
  })();
  try { return await statusPending; }
  finally { statusPending = null; }
}


export class McsrRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.worldBlocks = null;
    this.worldDirty = false;
    this.worldSaveScheduled = false;
    this.tcpPeers = new Map();
    this.keepAliveAlarmScheduled = false;
    this.keepAliveSequence = BigInt(Date.now()) * 1000n;
    this.adminStore = new McsrAdminStore(ctx);
    this.settingsCache = null;
    this.settingsCacheExpiresAt = 0;
  }

  async fetch(request) {
    if (request.headers.get("Upgrade")?.toLowerCase() !== "websocket") {
      return new Response("WebSocket upgrade required", { status: 426 });
    }
    const pair = new WebSocketPair();
    const client = pair[0];
    const server = pair[1];
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment(createSession({ ...await this.getState(), entityId: this.allocateEntityId() }));
    return new Response(null, { status: 101, webSocket: client });
  }

  allocateEntityId() {
    const active = new Set(this.getPeers().map(({ session }) => session.entityId));
    let candidate = 1 + Math.floor(Math.random() * 0x7ffffffe);
    while (active.has(candidate)) candidate = candidate === 0x7fffffff ? 1 : candidate + 1;
    return candidate;
  }

  getPeers() {
    const peers = [...this.tcpPeers.values()];
    for (const socket of this.ctx.getWebSockets()) {
      if (peers.some((peer) => peer.socket === socket)) continue;
      try {
        const session = socket.deserializeAttachment() ?? createSession();
        peers.push({
          socket,
          session,
          send: (bytes) => socket.send(bytes),
          close: (code, reason) => socket.close(code, reason)
        });
      } catch { /* A closing socket is ignored until the close callback removes it. */ }
    }
    return peers;
  }

  async connect(socket) {
    const writer = socket.writable.getWriter();
    const peer = {
      socket,
      session: createSession({ entityId: this.allocateEntityId() }),
      send: (bytes) => writer.write(bytes),
      close: () => socket.close()
    };
    this.tcpPeers.set(socket, peer);
    try {
      for await (const chunk of socket.readable) {
        if (!await this.processPeer(peer, chunk)) break;
      }
    } catch {
      // The TCP peer may reset while the DO is reading or writing its stream.
    } finally {
      this.tcpPeers.delete(socket);
      await this.leavePlayer(peer);
      writer.releaseLock();
      try { await socket.close(); } catch { /* already closed */ }
    }
  }

  async getWorldBlocks() {
    if (this.worldBlocks === null) {
      const stored = await this.ctx.storage.get("worldBlocks");
      this.worldBlocks = stored && typeof stored === "object" ? stored : {};
    }
    return this.worldBlocks;
  }

  async webSocketMessage(socket, message) {
    if (typeof message === "string") {
      socket.close(1003, "binary Minecraft stream required");
      return;
    }
    try {
      const peer = {
        socket,
        session: socket.deserializeAttachment() ?? createSession(),
        send: (bytes) => socket.send(bytes),
        close: (code, reason) => socket.close(code, reason)
      };
      await this.processPeer(peer, message);
      socket.serializeAttachment(peer.session);
    } catch (error) {
      console.error("MCSR WebSocket session failed:", error instanceof Error ? error.message : "unknown error");
      socket.close(1011, "MCSR session failed");
    }
  }

  async processPeer(peer, message) {
    const worldBlocks = await this.getWorldBlocks();
    const settings = await this.getState();
    const players = this.getPeers().filter((item) => item.session.phase === "play" && item.session.player);
    const result = advanceSession(peer.session, message, {
      ...getStatusOptions(this.env, settings),
      worldBlocks,
      onlinePlayers: players.length,
      onlineNames: players.map((item) => item.session.player.username),
      bannedPlayers: Array.isArray(settings.bannedPlayers) ? settings.bannedPlayers : []
    });
    peer.session = result.session;
    if (peer.socket?.serializeAttachment) peer.socket.serializeAttachment(result.session);
    for (const bytes of result.writes) await peer.send(bytes);
    for (const event of result.events ?? []) await this.publish(peer, event);
    if (result.close) {
      await peer.close(1002, result.reason.slice(0, 120));
      return false;
    }
    return true;
  }

  async publish(source, event) {
    const peers = this.getPeers().filter((peer) => peer.session.phase === "play" && peer.session.player);
    if (event.type === "player-join") {
      await this.scheduleKeepAliveAlarm();
      for (const other of peers) {
        if (other.socket === source.socket) continue;
        await source.send(createJava1201PlayerInfoAddPacket(other.session.player));
        await source.send(createJava1201NamedPlayerSpawnPacket(other.session.player));
      }
      for (const peer of peers) {
        if (peer.socket === source.socket) continue;
        await peer.send(createJava1201PlayerInfoAddPacket(event.player));
        await peer.send(createJava1201NamedPlayerSpawnPacket(event.player));
      }
      return;
    }
    if (event.type === "player-move") {
      const packet = createJava1201EntityTeleportPacket(event.player);
      for (const peer of peers) if (peer.socket !== source.socket) await peer.send(packet);
      return;
    }
    if (event.type === "block-change") {
      const packet = createJava1201BlockChangePacket(event.x, event.y, event.z, event.stateId);
      for (const peer of peers) if (peer.socket !== source.socket) await peer.send(packet);
      this.worldDirty = true;
      if (!this.worldSaveScheduled) {
        this.worldSaveScheduled = true;
        await this.ctx.storage.setAlarm(Date.now() + 250);
      }
    }
  }

  async leavePlayer(source) {
    if (source.session.phase !== "play" || !source.session.player) return;
    const remove = [
      createJava1201PlayerRemovePacket(source.session.player.uuid),
      createJava1201EntityDestroyPacket(source.session.player.entityId)
    ];
    for (const peer of this.getPeers()) {
      if (peer.socket === source.socket || peer.session.phase !== "play") continue;
      for (const packet of remove) {
        try { await peer.send(packet); } catch { /* A peer can close during a broadcast. */ }
      }
    }
  }

  listPlayers() {
    return this.getPeers()
      .filter((peer) => peer.session.phase === "play" && peer.session.player)
      .map(({ session }) => {
        const { username, uuid, entityId, x, y, z, yaw, pitch } = session.player;
        return { username, uuid, entityId, x, y, z, yaw, pitch };
      });
  }

  getPlayerCount() {
    return this.listPlayers().length;
  }

  async getState() {
    if (this.settingsCache && Date.now() < this.settingsCacheExpiresAt) return this.settingsCache;
    this.settingsCache = await this.adminStore.getState();
    this.settingsCacheExpiresAt = Date.now() + CONTROL_CACHE_TTL_MS;
    return this.settingsCache;
  }

  async getStatusSnapshot() {
    return { settings: await this.getState(), onlinePlayers: this.getPlayerCount() };
  }

  getAudit(limit) {
    return this.adminStore.getAudit(limit);
  }

  async executeCommand(command, actor) {
    const result = await this.adminStore.executeCommand(command, actor);
    this.settingsCache = result.settings;
    this.settingsCacheExpiresAt = Date.now() + CONTROL_CACHE_TTL_MS;
    return result;
  }

  recordAction(action, actor, details) {
    return this.adminStore.recordAction(action, actor, details);
  }

  async kickPlayer(username, reason = "Kicked by an operator") {
    const target = this.getPeers().find((peer) => peer.session.phase === "play" &&
      peer.session.player?.username.toLowerCase() === username.toLowerCase());
    if (!target) return false;
    await target.send(createJava1201DisconnectPacket(reason));
    await target.close(1000, "operator kick");
    return true;
  }

  async saveWorld() {
    const worldBlocks = await this.getWorldBlocks();
    await this.ctx.storage.put("worldBlocks", worldBlocks);
    this.worldDirty = false;
    this.worldSaveScheduled = false;
    return { savedBlockOverrides: Object.keys(worldBlocks).length };
  }

  async scheduleKeepAliveAlarm() {
    if (this.keepAliveAlarmScheduled) return;
    this.keepAliveAlarmScheduled = true;
    await this.ctx.storage.setAlarm(Date.now() + KEEP_ALIVE_INTERVAL_MS);
  }

  async alarm() {
    this.keepAliveAlarmScheduled = false;
    if (this.worldDirty) await this.ctx.storage.put("worldBlocks", this.worldBlocks ?? {});
    this.worldDirty = false;
    this.worldSaveScheduled = false;
    const peers = this.getPeers().filter((peer) => peer.session.phase === "play" && peer.session.player);
    for (const peer of peers) {
      if (peer.session.pendingKeepAliveId !== null) continue;
      this.keepAliveSequence += 1n;
      const issued = issueKeepAlive(peer.session, this.keepAliveSequence);
      peer.session = issued.session;
      if (peer.socket?.serializeAttachment) peer.socket.serializeAttachment(issued.session);
      try { await peer.send(issued.packet); } catch { /* A peer can close during an alarm. */ }
    }
    if (peers.length > 0) await this.scheduleKeepAliveAlarm();
  }

  async webSocketClose(socket, code, reason) {
    try {
      const session = socket.deserializeAttachment();
      if (session?.phase === "play" && session.player) {
        await this.leavePlayer({ socket, session });
      }
    } catch {
      // The peer may have closed before its attachment could be read.
    }
  }

  async webSocketError(socket) {
    await this.webSocketClose(socket, 1011, "MCSR transport error");
    try { socket.close(1011, "MCSR transport error"); } catch { /* already closed */ }
  }
}
