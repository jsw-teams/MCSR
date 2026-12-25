import { DurableObject } from "cloudflare:workers";
import { advanceSession, createSession, issueKeepAlive } from "../../core/minecraft-status.mjs";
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
  translateJava1201PacketTo338,
  translateJava1201PacketTo335,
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
  createJava1201DisconnectPacket,
  createJava1201EntityDestroyPacket,
  createJava1201EntityStatusPacket,
  createJava1201EntityTeleportPacket,
  createJava1201NamedPlayerSpawnPacket,
  createJava1201PlayerInfoAddPacket,
  createJava1201PlayerRemovePacket,
  createJava17PlayerInfoPacket,
  createJava17NamedPlayerSpawnPacket,
  createJava1201SheepMetadataPacket,
  createJava1201SheepSpawnPackets,
  createJava1202NamedPlayerSpawnPacket,
  createJava1202PlayerInfoAddPacket,
  translateJava1201PacketTo755,
  translateJava1201PacketTo756,
  translateJava1201PacketTo757,
  translateJava1201PacketTo758,
  translateJava1201PacketTo759,
  translateJava1201PacketTo761,
  translateJava1201PacketTo760,
  translateJava1201PacketTo762,
  translateJava1201PacketTo763,
  translateJava1201PacketTo764,
  translateJava1201PacketTo765,
  translateJava764PacketTo765,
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
} from "../../core/java-1_20_1-world.mjs";
import { handleSpectrumConnection } from "./spectrum-connect.mjs";
import { McsrAdminStore, handleAdminRequest } from "./admin-api.mjs";
import { ADMIN_UI_HTML } from "./admin-ui.mjs";
import { DurableWorldStore } from "./world-store.mjs";

const MAX_ROOM_NAME_BYTES = 64;
const KEEP_ALIVE_INTERVAL_MS = 15_000;
const CONTROL_CACHE_TTL_MS = 500;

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
    let udpOptionsPromise = null;
    let udpOptionsExpiresAt = 0;
    const udpOptions = () => {
      if (udpOptionsPromise && Date.now() < udpOptionsExpiresAt) return udpOptionsPromise;
      const id = env.MCSR_ROOM.idFromName("research");
      const pending = env.MCSR_ROOM.get(id).getStatusSnapshot().then(getBedrockQueryOptions);
      udpOptionsPromise = pending;
      udpOptionsExpiresAt = Date.now() + 1000;
      pending.catch(() => {
        if (udpOptionsPromise === pending) {
          udpOptionsPromise = null;
          udpOptionsExpiresAt = 0;
        }
      });
      return pending;
    };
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

export class McsrRoom extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.worldStore = new DurableWorldStore(ctx.storage);
    this.tcpPeers = new Map();
    this.outboundTails = new WeakMap();
    this.operationTail = Promise.resolve();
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
    // Reserve the upper ID range for persistent world entities.
    const maximumPlayerId = 0x7ffeffff;
    let candidate = 1 + Math.floor(Math.random() * maximumPlayerId);
    while (active.has(candidate)) candidate = candidate === maximumPlayerId ? 1 : candidate + 1;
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
    return this.worldStore.load();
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
    } catch (error) {
      console.error("MCSR WebSocket session failed:", error instanceof Error ? error.message : "unknown error");
      socket.close(1011, "MCSR session failed");
    }
  }

  async processPeer(peer, message) {
    return this.runSerialized(async () => {
      // Two WebSocket message callbacks may be scheduled before either one
      // commits. Read the attachment only after this transition reaches the
      // room queue, so an earlier queued packet cannot be overwritten by a
      // stale session snapshot.
      if (peer.socket?.deserializeAttachment) {
        peer.session = peer.socket.deserializeAttachment() ?? peer.session;
      }
      const worldBlocks = await this.getWorldBlocks();
      const entities = await this.worldStore.loadEntities();
      const settings = await this.getState();
      const players = this.getPeers().filter((item) => item.session.phase === "play" && item.session.player);
      const next = advanceSession(peer.session, message, {
        ...getStatusOptions(this.env, settings),
        worldBlocks,
        entities,
        onlinePlayers: players.length,
        onlineNames: players.map((item) => item.session.player.username),
        bannedPlayers: Array.isArray(settings.bannedPlayers) ? settings.bannedPlayers : []
      });
      await this.worldStore.persistEvents(next.events);
      peer.session = next.session;
      if (peer.socket?.serializeAttachment) peer.socket.serializeAttachment(next.session);
      for (const bytes of next.writes) this.enqueuePeerSend(peer, bytes);
      for (const event of next.events ?? []) await this.publish(peer, event);
      if (next.close) {
        this.enqueuePeerClose(peer, 1002, next.reason.slice(0, 120));
        return false;
      }
      return true;
    });
  }

  enqueuePeerSend(peer, bytes) {
    const previous = this.outboundTails.get(peer.socket) ?? Promise.resolve();
    const next = previous.then(() => peer.send(bytes));
    const settled = next.catch(() => {
      try { peer.close(1011, "MCSR outbound stream failed"); } catch { /* already closed */ }
    });
    this.outboundTails.set(peer.socket, settled);
  }

  enqueuePeerClose(peer, code, reason) {
    const previous = this.outboundTails.get(peer.socket) ?? Promise.resolve();
    const settled = previous.then(() => peer.close(code, reason)).catch(() => {});
    this.outboundTails.set(peer.socket, settled);
  }

  async publish(source, event) {
    const peers = this.getPeers().filter((peer) => peer.session.phase === "play" && peer.session.player);
    if (event.type === "player-join") {
      await this.scheduleKeepAliveAlarm();
      for (const other of peers) {
        if (other.socket === source.socket) continue;
        this.enqueuePeerSend(source, playerInfoPacket(other.session.player, source.session.protocolVersion));
        this.enqueuePeerSend(source, playerSpawnPacket(other.session.player, source.session.protocolVersion));
      }
      for (const peer of peers) {
        if (peer.socket === source.socket) continue;
        this.enqueuePeerSend(peer, playerInfoPacket(event.player, peer.session.protocolVersion));
        this.enqueuePeerSend(peer, playerSpawnPacket(event.player, peer.session.protocolVersion));
      }
      return;
    }
    if (event.type === "player-move") {
      for (const peer of peers) if (peer.socket !== source.socket)
        this.enqueuePeerSend(peer, translateForPeer(createJava1201EntityTeleportPacket(event.player), peer));
      return;
    }
    if (event.type === "block-change") {
      for (const peer of peers) if (peer.socket !== source.socket)
        this.enqueuePeerSend(peer, translateForPeer(createJava1201BlockChangePacket(event.x, event.y, event.z, event.stateId), peer));
      return;
    }
    if (event.type === "entity-hurt" || event.type === "entity-shear") {
      const entity = this.worldStore.entities?.find((item) => item.entityId === event.entityId);
      const metadata = entity && createJava1201SheepMetadataPacket(entity);
      if (metadata) for (const peer of peers) this.enqueuePeerSend(peer, translateForPeer(metadata, peer));
      if (event.type === "entity-hurt") {
        const status = createJava1201EntityStatusPacket(event.entityId, 2);
        for (const peer of peers) this.enqueuePeerSend(peer, translateForPeer(status, peer));
      }
      return;
    }
    if (event.type === "entity-death") {
      const packet = createJava1201EntityDestroyPacket(event.entityId);
      for (const peer of peers) this.enqueuePeerSend(peer, translateForPeer(packet, peer));
      return;
    }
    if (event.type === "entity-breed") {
      const hearts = createJava1201EntityStatusPacket(event.entity.entityId, 18);
      const spawn = createJava1201SheepSpawnPackets(event.entity);
      for (const peer of peers) {
        this.enqueuePeerSend(peer, translateForPeer(hearts, peer));
        for (const packet of spawn) this.enqueuePeerSend(peer, translateForPeer(packet, peer));
      }
    }
  }

  async leavePlayer(source) {
    return this.runSerialized(() => {
      if (source.socket?.deserializeAttachment) {
        source.session = source.socket.deserializeAttachment() ?? source.session;
      }
      if (source.session.phase !== "play" || !source.session.player) return;
      for (const peer of this.getPeers()) {
        if (peer.socket === source.socket || peer.session.phase !== "play") continue;
        const remove = [
          peer.session.protocolVersion === 4 || peer.session.protocolVersion === 5
            ? createJava17PlayerInfoPacket(source.session.player, false)
            : translateForPeer(createJava1201PlayerRemovePacket(source.session.player.uuid), peer),
          translateForPeer(createJava1201EntityDestroyPacket(source.session.player.entityId), peer)
        ];
        for (const packet of remove) this.enqueuePeerSend(peer, packet);
      }
    });
  }

  async listPlayers() {
    return this.runSerialized(() => this.listPlayersNow());
  }

  listPlayersNow() {
    return this.getPeers()
      .filter((peer) => peer.session.phase === "play" && peer.session.player)
      .map(({ session }) => {
        const { username, uuid, entityId, x, y, z, yaw, pitch } = session.player;
        return { username, uuid, entityId, x, y, z, yaw, pitch };
      });
  }

  async getPlayerCount() {
    return this.runSerialized(() => this.listPlayersNow().length);
  }

  async getState() {
    if (this.settingsCache && Date.now() < this.settingsCacheExpiresAt) return this.settingsCache;
    this.settingsCache = await this.adminStore.getState();
    this.settingsCacheExpiresAt = Date.now() + CONTROL_CACHE_TTL_MS;
    return this.settingsCache;
  }

  async getStatusSnapshot() {
    return this.runSerialized(async () => ({ settings: await this.getState(), onlinePlayers: this.listPlayersNow().length }));
  }

  getAudit(limit) {
    return this.runSerialized(() => this.adminStore.getAudit(limit));
  }

  async executeCommand(command, actor) {
    return this.runSerialized(async () => {
      const result = await this.adminStore.executeCommand(command, actor);
      this.settingsCache = result.settings;
      this.settingsCacheExpiresAt = Date.now() + CONTROL_CACHE_TTL_MS;
      return result;
    });
  }

  recordAction(action, actor, details) {
    return this.runSerialized(() => this.adminStore.recordAction(action, actor, details));
  }

  async kickPlayer(username, reason = "Kicked by an operator") {
    return this.runSerialized(async () => {
      const target = this.getPeers().find((peer) => peer.session.phase === "play" &&
        peer.session.player?.username.toLowerCase() === username.toLowerCase());
      if (!target) return false;
      this.enqueuePeerSend(target, translateForPeer(createJava1201DisconnectPacket(reason), target));
      this.enqueuePeerClose(target, 1000, "operator kick");
      return true;
    });
  }

  async saveWorld() {
    return this.runSerialized(() => this.worldStore.save());
  }

  runSerialized(operation) {
    const result = this.operationTail.then(operation);
    this.operationTail = result.catch(() => {});
    return result;
  }

  async scheduleKeepAliveAlarm() {
    if (this.keepAliveAlarmScheduled) return;
    this.keepAliveAlarmScheduled = true;
    await this.ctx.storage.setAlarm(Date.now() + KEEP_ALIVE_INTERVAL_MS);
  }

  async alarm() {
    return this.runSerialized(async () => {
    this.keepAliveAlarmScheduled = false;
    const peers = this.getPeers().filter((peer) => peer.session.phase === "play" && peer.session.player);
    for (const peer of peers) {
      if (peer.session.pendingKeepAliveId !== null) continue;
      this.keepAliveSequence += 1n;
      const issued = issueKeepAlive(peer.session, this.keepAliveSequence);
      peer.session = issued.session;
      if (peer.socket?.serializeAttachment) peer.socket.serializeAttachment(issued.session);
      this.enqueuePeerSend(peer, translateForPeer(issued.packet, peer));
    }
    if (peers.length > 0) await this.scheduleKeepAliveAlarm();
    });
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

function translateForPeer(packet, peer) {
  if (peer.session.protocolVersion === 4) return translateJava1201PacketTo4(packet);
  if (peer.session.protocolVersion === 5) return translateJava1201PacketTo5(packet);
  if (peer.session.protocolVersion === 47) return translateJava1201PacketTo47(packet);
  if (peer.session.protocolVersion === 107) return translateJava1201PacketTo107(packet);
  if (peer.session.protocolVersion === 108) return translateJava1201PacketTo108(packet);
  if (peer.session.protocolVersion === 109) return translateJava1201PacketTo109(packet);
  if (peer.session.protocolVersion === 110) return translateJava1201PacketTo110(packet);
  if (peer.session.protocolVersion === 210) return translateJava1201PacketTo210(packet);
  if (peer.session.protocolVersion === 315) return translateJava1201PacketTo315(packet);
  if (peer.session.protocolVersion === 316) return translateJava1201PacketTo316(packet);
  if (peer.session.protocolVersion === 335) return translateJava1201PacketTo335(packet);
  if (peer.session.protocolVersion === 338) return translateJava1201PacketTo338(packet);
  if (peer.session.protocolVersion === 340) return translateJava1201PacketTo340(packet);
  if (peer.session.protocolVersion === 404) return translateJava1201PacketTo404(packet);
  if (peer.session.protocolVersion === 401) return translateJava1201PacketTo401(packet);
  if (peer.session.protocolVersion === 393) return translateJava1201PacketTo393(packet);
  if (peer.session.protocolVersion === 477) return translateJava1201PacketTo477(packet);
  if (peer.session.protocolVersion === 480) return translateJava1201PacketTo480(packet);
  if (peer.session.protocolVersion === 485) return translateJava1201PacketTo485(packet);
  if (peer.session.protocolVersion === 490) return translateJava1201PacketTo490(packet);
  if (peer.session.protocolVersion === 498) return translateJava1201PacketTo498(packet);
  if (peer.session.protocolVersion === 573) return translateJava1201PacketTo573(packet);
  if (peer.session.protocolVersion === 575) return translateJava1201PacketTo575(packet);
  if (peer.session.protocolVersion === 578) return translateJava1201PacketTo578(packet);
  if (peer.session.protocolVersion === 735) return translateJava1201PacketTo735(packet);
  if (peer.session.protocolVersion === 736) return translateJava1201PacketTo736(packet);
  if (peer.session.protocolVersion === 751) return translateJava1201PacketTo751(packet);
  if (peer.session.protocolVersion === 753) return translateJava1201PacketTo753(packet);
  if (peer.session.protocolVersion === 754) return translateJava1201PacketTo754(packet);
  if (peer.session.protocolVersion === 755) return translateJava1201PacketTo755(packet);
  if (peer.session.protocolVersion === 756) return translateJava1201PacketTo756(packet);
  if (peer.session.protocolVersion === 757) return translateJava1201PacketTo757(packet);
  if (peer.session.protocolVersion === 758) return translateJava1201PacketTo758(packet);
  if (peer.session.protocolVersion === 759) return translateJava1201PacketTo759(packet);
  if (peer.session.protocolVersion === 760) return translateJava1201PacketTo760(packet);
  if (peer.session.protocolVersion === 761) return translateJava1201PacketTo761(packet);
  if (peer.session.protocolVersion === 762) return translateJava1201PacketTo762(packet);
  if (peer.session.protocolVersion === 779) return translateJava1201PacketTo779(packet);
  if (peer.session.protocolVersion === 778) return translateJava1201PacketTo778(packet);
  if (peer.session.protocolVersion === 777) return translateJava1201PacketTo777(packet);
  if (peer.session.protocolVersion === 776) return translateJava1201PacketTo776(packet);
  if (peer.session.protocolVersion === 775) return translateJava1201PacketTo775(packet);
  if (peer.session.protocolVersion === 774) return translateJava1201PacketTo774(packet);
  if (peer.session.protocolVersion === 773) return translateJava1201PacketTo773(packet);
  if (peer.session.protocolVersion === 772) return translateJava1201PacketTo772(packet);
  if (peer.session.protocolVersion === 771) return translateJava1201PacketTo771(packet);
  if (peer.session.protocolVersion === 770) return translateJava1201PacketTo770(packet);
  if (peer.session.protocolVersion === 769) return translateJava1201PacketTo769(packet);
  if (peer.session.protocolVersion === 768) return translateJava1201PacketTo768(packet);
  if (peer.session.protocolVersion === 767) return translateJava1201PacketTo767(packet);
  if (peer.session.protocolVersion === 766) return translateJava1201PacketTo766(packet);
  if (peer.session.protocolVersion === 765) return translateJava1201PacketTo765(packet);
  if (peer.session.protocolVersion === 764) return translateJava1201PacketTo764(packet);
  return translateJava1201PacketTo763(packet);
}

function playerInfoPacket(player, protocolVersion) {
  if (protocolVersion === 4 || protocolVersion === 5) return createJava17PlayerInfoPacket(player, true);
  const packet = protocolVersion >= 764 ? createJava1202PlayerInfoAddPacket(player) : createJava1201PlayerInfoAddPacket(player);
  if (protocolVersion === 47) return translateJava1201PacketTo47(packet);
  if (protocolVersion === 107) return translateJava1201PacketTo107(packet);
  if (protocolVersion === 108) return translateJava1201PacketTo108(packet);
  if (protocolVersion === 109) return translateJava1201PacketTo109(packet);
  if (protocolVersion === 110) return translateJava1201PacketTo110(packet);
  if (protocolVersion === 210) return translateJava1201PacketTo210(packet);
  if (protocolVersion === 315) return translateJava1201PacketTo315(packet);
  if (protocolVersion === 316) return translateJava1201PacketTo316(packet);
  if (protocolVersion === 335) return translateJava1201PacketTo335(packet);
  if (protocolVersion === 338) return translateJava1201PacketTo338(packet);
  if (protocolVersion === 340) return translateJava1201PacketTo340(packet);
  if (protocolVersion === 404) return translateJava1201PacketTo404(packet);
  if (protocolVersion === 401) return translateJava1201PacketTo401(packet);
  if (protocolVersion === 393) return translateJava1201PacketTo393(packet);
  if (protocolVersion === 477) return translateJava1201PacketTo477(packet);
  if (protocolVersion === 480) return translateJava1201PacketTo480(packet);
  if (protocolVersion === 485) return translateJava1201PacketTo485(packet);
  if (protocolVersion === 490) return translateJava1201PacketTo490(packet);
  if (protocolVersion === 498) return translateJava1201PacketTo498(packet);
  if (protocolVersion === 573) return translateJava1201PacketTo573(packet);
  if (protocolVersion === 575) return translateJava1201PacketTo575(packet);
  if (protocolVersion === 578) return translateJava1201PacketTo578(packet);
  if (protocolVersion === 735) return translateJava1201PacketTo735(packet);
  if (protocolVersion === 736) return translateJava1201PacketTo736(packet);
  if (protocolVersion === 751) return translateJava1201PacketTo751(packet);
  if (protocolVersion === 753) return translateJava1201PacketTo753(packet);
  if (protocolVersion === 754) return translateJava1201PacketTo754(packet);
  if (protocolVersion === 755) return translateJava1201PacketTo755(packet);
  if (protocolVersion === 756) return translateJava1201PacketTo756(packet);
  if (protocolVersion === 757) return translateJava1201PacketTo757(packet);
  if (protocolVersion === 758) return translateJava1201PacketTo758(packet);
  if (protocolVersion === 759) return translateJava1201PacketTo759(packet);
  if (protocolVersion === 760) return translateJava1201PacketTo760(packet);
  if (protocolVersion === 761) return translateJava1201PacketTo761(packet);
  if (protocolVersion === 779) return translateJava765PacketTo779(translateJava764PacketTo765(packet));
  if (protocolVersion === 778) return translateJava765PacketTo778(translateJava764PacketTo765(packet));
  if (protocolVersion === 777) return translateJava765PacketTo777(translateJava764PacketTo765(packet));
  if (protocolVersion === 776) return translateJava765PacketTo776(translateJava764PacketTo765(packet));
  if (protocolVersion === 775) return translateJava765PacketTo775(translateJava764PacketTo765(packet));
  if (protocolVersion === 774) return translateJava765PacketTo774(translateJava764PacketTo765(packet));
  if (protocolVersion === 773) return translateJava765PacketTo773(translateJava764PacketTo765(packet));
  if (protocolVersion === 772) return translateJava765PacketTo772(translateJava764PacketTo765(packet));
  if (protocolVersion === 771) return translateJava765PacketTo771(translateJava764PacketTo765(packet));
  if (protocolVersion === 770) return translateJava765PacketTo770(translateJava764PacketTo765(packet));
  if (protocolVersion === 769) return translateJava765PacketTo769(translateJava764PacketTo765(packet));
  if (protocolVersion === 768) return translateJava765PacketTo768(translateJava764PacketTo765(packet));
  if (protocolVersion === 767) return translateJava765PacketTo767(translateJava764PacketTo765(packet));
  if (protocolVersion === 766) return translateJava765PacketTo766(translateJava764PacketTo765(packet));
  return protocolVersion === 765 ? translateJava764PacketTo765(packet) : packet;
}

function playerSpawnPacket(player, protocolVersion) {
  if (protocolVersion === 4 || protocolVersion === 5) return createJava17NamedPlayerSpawnPacket(player, protocolVersion);
  const packet = protocolVersion >= 764 ? createJava1202NamedPlayerSpawnPacket(player) : createJava1201NamedPlayerSpawnPacket(player);
  if (protocolVersion === 47) return translateJava1201PacketTo47(packet);
  if (protocolVersion === 107) return translateJava1201PacketTo107(packet);
  if (protocolVersion === 108) return translateJava1201PacketTo108(packet);
  if (protocolVersion === 109) return translateJava1201PacketTo109(packet);
  if (protocolVersion === 110) return translateJava1201PacketTo110(packet);
  if (protocolVersion === 210) return translateJava1201PacketTo210(packet);
  if (protocolVersion === 315) return translateJava1201PacketTo315(packet);
  if (protocolVersion === 316) return translateJava1201PacketTo316(packet);
  if (protocolVersion === 335) return translateJava1201PacketTo335(packet);
  if (protocolVersion === 338) return translateJava1201PacketTo338(packet);
  if (protocolVersion === 340) return translateJava1201PacketTo340(packet);
  if (protocolVersion === 404) return translateJava1201PacketTo404(packet);
  if (protocolVersion === 401) return translateJava1201PacketTo401(packet);
  if (protocolVersion === 393) return translateJava1201PacketTo393(packet);
  if (protocolVersion === 477) return translateJava1201PacketTo477(packet);
  if (protocolVersion === 480) return translateJava1201PacketTo480(packet);
  if (protocolVersion === 485) return translateJava1201PacketTo485(packet);
  if (protocolVersion === 490) return translateJava1201PacketTo490(packet);
  if (protocolVersion === 498) return translateJava1201PacketTo498(packet);
  if (protocolVersion === 573) return translateJava1201PacketTo573(packet);
  if (protocolVersion === 575) return translateJava1201PacketTo575(packet);
  if (protocolVersion === 578) return translateJava1201PacketTo578(packet);
  if (protocolVersion === 735) return translateJava1201PacketTo735(packet);
  if (protocolVersion === 736) return translateJava1201PacketTo736(packet);
  if (protocolVersion === 751) return translateJava1201PacketTo751(packet);
  if (protocolVersion === 753) return translateJava1201PacketTo753(packet);
  if (protocolVersion === 754) return translateJava1201PacketTo754(packet);
  if (protocolVersion === 755) return translateJava1201PacketTo755(packet);
  if (protocolVersion === 756) return translateJava1201PacketTo756(packet);
  if (protocolVersion === 757) return translateJava1201PacketTo757(packet);
  if (protocolVersion === 758) return translateJava1201PacketTo758(packet);
  if (protocolVersion === 759) return translateJava1201PacketTo759(packet);
  if (protocolVersion === 760) return translateJava1201PacketTo760(packet);
  if (protocolVersion === 761) return translateJava1201PacketTo761(packet);
  if (protocolVersion === 779) return translateJava765PacketTo779(translateJava764PacketTo765(packet));
  if (protocolVersion === 778) return translateJava765PacketTo778(translateJava764PacketTo765(packet));
  if (protocolVersion === 777) return translateJava765PacketTo777(translateJava764PacketTo765(packet));
  if (protocolVersion === 776) return translateJava765PacketTo776(translateJava764PacketTo765(packet));
  if (protocolVersion === 775) return translateJava765PacketTo775(translateJava764PacketTo765(packet));
  if (protocolVersion === 774) return translateJava765PacketTo774(translateJava764PacketTo765(packet));
  if (protocolVersion === 773) return translateJava765PacketTo773(translateJava764PacketTo765(packet));
  if (protocolVersion === 772) return translateJava765PacketTo772(translateJava764PacketTo765(packet));
  if (protocolVersion === 771) return translateJava765PacketTo771(translateJava764PacketTo765(packet));
  if (protocolVersion === 770) return translateJava765PacketTo770(translateJava764PacketTo765(packet));
  if (protocolVersion === 769) return translateJava765PacketTo769(translateJava764PacketTo765(packet));
  if (protocolVersion === 768) return translateJava765PacketTo768(translateJava764PacketTo765(packet));
  if (protocolVersion === 767) return translateJava765PacketTo767(translateJava764PacketTo765(packet));
  if (protocolVersion === 766) return translateJava765PacketTo766(translateJava764PacketTo765(packet));
  return protocolVersion === 765 ? translateJava764PacketTo765(packet) : packet;
}
