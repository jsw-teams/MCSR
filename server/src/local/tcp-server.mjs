import { createServer } from "node:net";
import { advanceSession, createSession, issueKeepAlive } from "../core/minecraft-status.mjs";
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
  createJava1201EntityDestroyPacket,
  createJava1201EntityStatusPacket,
  createJava1201EntityTeleportPacket,
  createJava1201SheepMetadataPacket,
  createJava1201SheepSpawnPackets,
  createJava1201WorldEntities,
  createJava1201PlayerInfoAddPacket,
  createJava1201PlayerRemovePacket,
  createJava17PlayerInfoPacket,
  createJava17NamedPlayerSpawnPacket,
  createJava1201NamedPlayerSpawnPacket,
  createJava1201BlockChangePacket,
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
} from "../core/java-1_20_1-world.mjs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const testNumber = (name, fallback = 0) => {
  const value = Number(process.env[name]);
  return Number.isFinite(value) ? value : fallback;
};

const defaultStatus = {
  protocol: 763,
  versionName: "1.20.1",
  description: "MCSR serverless research runtime",
  maxPlayers: 20,
  onlinePlayers: 0,
  spawnYaw: testNumber("MCSR_TEST_SPAWN_YAW"),
  spawnPitch: testNumber("MCSR_TEST_SPAWN_PITCH")
};

export function createTcpServer({ host = "127.0.0.1", port = 25565, options = defaultStatus, keepAliveIntervalMs = 15_000 } = {}) {
  const peers = new Set();
  const worldBlocks = {};
  const worldEntities = createJava1201WorldEntities();
  let nextEntityId = 1;
  let nextKeepAliveId = BigInt(Date.now()) * 1000n;
  const server = createServer({ allowHalfOpen: false }, (socket) => {
    const peer = { socket, session: createSession({ entityId: nextEntityId++ }), joined: false, closeReason: "socket-close" };
    peers.add(peer);
    socket.setNoDelay(true);
    socket.setTimeout(45_000, () => {
      peer.closeReason = "idle-timeout";
      socket.destroy();
    });
    socket.on("data", (chunk) => {
      const previousPhase = peer.session.phase;
      const online = onlinePeers();
      const result = advanceSession(peer.session, chunk, {
        ...options,
        traceProtocolPackets: process.env.MCSR_TEST_TRACE === "1",
        worldBlocks,
        entities: worldEntities,
        onlinePlayers: online.length,
        onlineNames: online.map((item) => item.session.player.username)
      });
      peer.session = result.session;
      if (process.env.MCSR_TEST_TRACE === "1") {
        console.log(JSON.stringify({ metric: "mcsr.test.client-data", bytes: chunk.byteLength,
          previousPhase, phase: result.session.phase, close: result.close, reason: result.reason ?? null }));
        if (result.writes.length > 0) {
          console.log(JSON.stringify({ metric: "mcsr.test.server-data", packets: result.writes.map((bytes) => ({
            id: readPacketId(bytes), bytes: bytes.byteLength
          })) }));
        }
      }
      for (const bytes of result.writes) socket.write(bytes);
      for (const event of result.events ?? []) {
        if (event.type === "protocol-trace") {
          if (process.env.MCSR_TEST_TRACE === "1") console.log(JSON.stringify({ metric: "mcsr.test.protocol-packet", ...event }));
          continue;
        }
        if (process.env.MCSR_TEST_TRACE === "1") {
          const fields = event.type === "player-move"
            ? { username: event.player.username, x: event.player.x, y: event.player.y, z: event.player.z }
            : event.type === "block-change"
              ? { x: event.x, y: event.y, z: event.z, stateId: event.stateId }
              : event.type.startsWith("entity-")
                ? { entityId: event.entityId ?? event.entity?.entityId, username: event.username ?? null }
              : { username: event.player.username };
          console.log(JSON.stringify({ metric: `mcsr.test.${event.type}`, ...fields }));
        }
        publish(peer, event);
      }
      if (result.close) {
        peer.closeReason = `protocol-close:${result.reason}`;
        if (process.env.MCSR_TEST_TRACE === "1") {
          console.log(JSON.stringify({ metric: "mcsr.test.connection-close", reason: result.reason,
            username: peer.session.player?.username ?? null }));
        }
        socket.end();
      }
    });
    socket.on("error", (error) => {
      peer.closeReason = `socket-error:${error.code ?? "unknown"}`;
      socket.destroy();
    });
    socket.on("close", () => {
      peers.delete(peer);
      if (peer.joined) {
        if (process.env.MCSR_TEST_TRACE === "1") {
          console.log(JSON.stringify({ metric: "mcsr.test.player-leave", username: peer.session.player.username, reason: peer.closeReason }));
        }
        for (const recipient of onlinePeers()) {
          const removePackets = [
            recipient.session.protocolVersion === 4 || recipient.session.protocolVersion === 5
              ? createJava17PlayerInfoPacket(peer.session.player, false)
              : translateForPeer(createJava1201PlayerRemovePacket(peer.session.player.uuid), recipient),
            translateForPeer(createJava1201EntityDestroyPacket(peer.session.player.entityId), recipient)
          ];
          for (const packet of removePackets) recipient.socket.write(packet);
        }
      }
    });
  });

  const keepAliveTimer = setInterval(() => {
    if (onlinePeers().length === 0) return;
    nextKeepAliveId += 1n;
    for (const peer of onlinePeers()) {
      if (peer.session.pendingKeepAliveId !== null) continue;
      const issued = issueKeepAlive(peer.session, nextKeepAliveId);
      peer.session = issued.session;
      if (issued.packet) {
        if (process.env.MCSR_TEST_TRACE === "1") {
          console.log(JSON.stringify({ metric: "mcsr.test.server-data", username: peer.session.player.username,
            packets: [{ id: readPacketId(issued.packet), bytes: issued.packet.byteLength }] }));
        }
        peer.socket.write(translateForPeer(issued.packet, peer));
      }
    }
  }, keepAliveIntervalMs);
  keepAliveTimer.unref?.();
  server.once("close", () => clearInterval(keepAliveTimer));

  function onlinePeers() {
    return [...peers].filter((peer) => peer.session.phase === "play" && peer.session.player);
  }

  function publish(source, event) {
    if (event.type === "player-join") {
      source.joined = true;
      const players = onlinePeers().filter((peer) => peer !== source).map((peer) => peer.session.player);
      for (const player of players) {
        source.socket.write(playerInfoPacket(player, source.session.protocolVersion));
        source.socket.write(playerSpawnPacket(player, source.session.protocolVersion));
      }
      for (const recipient of peers) {
        if (recipient === source || recipient.session.phase !== "play") continue;
        recipient.socket.write(playerInfoPacket(event.player, recipient.session.protocolVersion));
        recipient.socket.write(playerSpawnPacket(event.player, recipient.session.protocolVersion));
      }
      return;
    }
    if (event.type === "player-move") {
      for (const recipient of onlinePeers()) if (recipient !== source) {
        recipient.socket.write(translateForPeer(createJava1201EntityTeleportPacket(event.player), recipient));
      }
      return;
    }
    if (event.type === "block-change") {
      for (const recipient of onlinePeers()) if (recipient !== source) {
        recipient.socket.write(translateForPeer(createJava1201BlockChangePacket(event.x, event.y, event.z, event.stateId), recipient));
      }
      return;
    }
    if (event.type === "entity-hurt" || event.type === "entity-shear") {
      const entity = worldEntities.find((item) => item.entityId === event.entityId);
      const metadata = entity && createJava1201SheepMetadataPacket(entity);
      if (metadata) for (const recipient of onlinePeers()) recipient.socket.write(translateForPeer(metadata, recipient));
      if (event.type === "entity-hurt") {
        const status = createJava1201EntityStatusPacket(event.entityId, 2);
        for (const recipient of onlinePeers()) recipient.socket.write(translateForPeer(status, recipient));
      }
      return;
    }
    if (event.type === "entity-death") {
      const packet = createJava1201EntityDestroyPacket(event.entityId);
      for (const recipient of onlinePeers()) recipient.socket.write(translateForPeer(packet, recipient));
      return;
    }
    if (event.type === "entity-breed") {
      const hearts = createJava1201EntityStatusPacket(event.entity.entityId, 18);
      const spawn = createJava1201SheepSpawnPackets(event.entity);
      for (const recipient of onlinePeers()) {
        recipient.socket.write(translateForPeer(hearts, recipient));
        for (const packet of spawn) recipient.socket.write(translateForPeer(packet, recipient));
      }
    }
  }

  server.worldBlocks = worldBlocks;
  server.worldEntities = worldEntities;
  return server.listen(port, host);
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
  return packet;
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

function readPacketId(frame) {
  let offset = 0;
  const frameLength = readVarInt(frame, offset);
  if (!frameLength) return null;
  offset = frameLength.next;
  return readVarInt(frame, offset)?.value ?? null;
}

function readVarInt(bytes, start) {
  let value = 0;
  for (let index = 0; index < 5 && start + index < bytes.byteLength; index++) {
    const byte = bytes[start + index];
    value |= (byte & 0x7f) << (7 * index);
    if ((byte & 0x80) === 0) return { value, next: start + index + 1 };
  }
  return null;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const host = process.env.MCSR_HOST ?? "127.0.0.1";
  const port = Number.parseInt(process.env.MCSR_PORT ?? "25565", 10);
  const server = createTcpServer({ host, port });
  server.on("error", (error) => {
    console.error("MCSR local adapter failed:", error.message);
    process.exitCode = 1;
  });
  server.on("listening", () => console.log(`MCSR local adapter listening on ${host}:${port}`));
}
