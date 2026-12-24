import { createServer } from "node:net";
import { advanceSession, createSession, issueKeepAlive } from "../core/minecraft-status.mjs";
import {
  createJava1201EntityDestroyPacket,
  createJava1201EntityTeleportPacket,
  createJava1201PlayerInfoAddPacket,
  createJava1201PlayerRemovePacket,
  createJava1201NamedPlayerSpawnPacket,
  createJava1201BlockChangePacket
} from "../core/java-1_20_1-world.mjs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const defaultStatus = {
  protocol: 763,
  versionName: "1.20.1",
  description: "MCSR serverless research runtime",
  maxPlayers: 20,
  onlinePlayers: 0
};

export function createTcpServer({ host = "127.0.0.1", port = 25565, options = defaultStatus, keepAliveIntervalMs = 15_000 } = {}) {
  const peers = new Set();
  const worldBlocks = {};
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
        const removePackets = [
          createJava1201PlayerRemovePacket(peer.session.player.uuid),
          createJava1201EntityDestroyPacket(peer.session.player.entityId)
        ];
        for (const recipient of onlinePeers()) for (const packet of removePackets) recipient.socket.write(packet);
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
        peer.socket.write(issued.packet);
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
        source.socket.write(createJava1201PlayerInfoAddPacket(player));
        source.socket.write(createJava1201NamedPlayerSpawnPacket(player));
      }
      for (const recipient of peers) {
        if (recipient === source || recipient.session.phase !== "play") continue;
        recipient.socket.write(createJava1201PlayerInfoAddPacket(event.player));
        recipient.socket.write(createJava1201NamedPlayerSpawnPacket(event.player));
      }
      return;
    }
    if (event.type === "player-move") {
      const packet = createJava1201EntityTeleportPacket(event.player);
      for (const recipient of onlinePeers()) if (recipient !== source) recipient.socket.write(packet);
      return;
    }
    if (event.type === "block-change") {
      const packet = createJava1201BlockChangePacket(event.x, event.y, event.z, event.stateId);
      for (const recipient of onlinePeers()) if (recipient !== source) recipient.socket.write(packet);
    }
  }

  server.worldBlocks = worldBlocks;
  return server.listen(port, host);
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
