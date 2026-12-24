import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { randomBytes } from "node:crypto";
import { createServer, createConnection } from "node:net";
import { createSocket } from "node:dgram";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createJava1201ChunkPacket, encodeJava1201Position } from "../src/core/java-1_20_1-world.mjs";

const serverRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));

test("block edits and animal breeding survive a process replacement", async () => {
  const httpPort = await freeTcpPort();
  const tcpPort = await freeTcpPort();
  const udpPort = await freeUdpPort();
  const token = randomBytes(32).toString("base64url");
  const tempRoot = await mkdtemp(path.join(os.tmpdir(), "mcsr-restart-test-"));
  const configPath = path.join(serverRoot, `.wrangler.restart.${process.pid}.jsonc`);
  const statePath = path.join(tempRoot, "persisted-state");
  let wrangler;

  try {
    const config = JSON.parse(await readFile(path.join(serverRoot, "wrangler.test.jsonc"), "utf8"));
    config.name = `mcsr-restart-test-${process.pid}`;
    config.connect = config.connect.map((entry) => ({
      ...entry, port: entry.protocol === "tcp" ? tcpPort : udpPort
    }));
    await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
    const args = [path.join(serverRoot, "node_modules", "wrangler", "bin", "wrangler.js"),
      "dev", "--config", configPath, "--local", "--ip", "127.0.0.1", "--port", String(httpPort),
      "--persist-to", statePath, "--var", `MCSR_ADMIN_TOKEN:${token}`];
    const env = { ...process.env, CLOUDFLARE_CF_FETCH_ENABLED: "false", MCSR_ADMIN_TOKEN: token };

    wrangler = await startWrangler(args, env);
    const before = await saveWorld(httpPort, token);
    assert.equal(before.savedBlockOverrides, 0);
    const player = await connectAndPlace(tcpPort);
    try {
      const after = await saveWorld(httpPort, token);
      assert.equal(after.savedBlockOverrides, 1);
      assert.deepEqual(player.entityPackets, [0x1c, 0x01, 0x52], "breeding is broadcast as heart, spawn, and baby metadata packets");
    } finally {
      const closed = once(player.client, "close").catch(() => {});
      player.client.destroy();
      await closed;
    }

    await stopProcessTree(wrangler);
    wrangler = await startWrangler(args, env);
    const restored = await connectLoggedIn(tcpPort, "AfterRestart");
    try {
      const centerChunk = restored.initialFrames.filter((frame) => readPacketId(frame) === 0x24)[4];
      const expected = createJava1201ChunkPacket(0, 0, { "2,64,0": 1 });
      assert.deepEqual(Buffer.from(centerChunk), Buffer.from(expected.subarray(readVarInt(expected, 0).next)),
        "new play sessions see the committed block after the Durable Object is reconstructed");
      const restoredEntityIds = restored.initialFrames.filter((frame) => readPacketId(frame) === 0x01)
        .map((frame) => readVarInt(frame, 1).value);
      assert.deepEqual(restoredEntityIds, [0x7fff0001, 0x7fff0002, 0x7fff0003],
        "the bred lamb is restored in the next player's initial world state");
    } finally {
      restored.client.destroy();
    }
  } finally {
    if (wrangler) await stopProcessTree(wrangler);
    await removeTreeWithRetry(configPath);
    await removeTreeWithRetry(tempRoot);
  }
});

async function startWrangler(args, env) {
  const child = spawn(process.execPath, args, {
    cwd: serverRoot, env, detached: process.platform !== "win32", stdio: ["ignore", "pipe", "pipe"]
  });
  const output = [];
  try {
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error("Wrangler restart test startup timed out")), 60_000);
      const read = (chunk) => {
        const text = chunk.toString();
        output.push(text);
        if (output.join("").length > 64_000) output.shift();
        if (/Ready on http:\/\//.test(text)) { clearTimeout(timeout); resolve(); }
      };
      child.stdout.on("data", read);
      child.stderr.on("data", read);
      child.once("error", (error) => { clearTimeout(timeout); reject(error); });
      child.once("exit", (code, signal) => {
        clearTimeout(timeout);
        reject(new Error(`Wrangler restart test exited before ready (${code ?? signal})`));
      });
    });
    return child;
  } catch (error) {
    process.stderr.write(output.join(""));
    await stopProcessTree(child);
    throw error;
  }
}

async function stopProcessTree(child) {
  if (!child?.pid || child.exitCode !== null || child.signalCode !== null) return;
  if (process.platform === "win32") {
    const killer = spawn("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    await once(killer, "close");
  } else {
    try { process.kill(-child.pid, "SIGTERM"); }
    catch { child.kill("SIGTERM"); }
  }
  if (child.exitCode !== null || child.signalCode !== null) return;
  await Promise.race([once(child, "exit"), new Promise((resolve) => setTimeout(resolve, 5000))]);
  if (child.exitCode === null && child.signalCode === null) child.kill("SIGKILL");
}

async function saveWorld(httpPort, token) {
  const response = await fetch(`http://127.0.0.1:${httpPort}/admin/v1/commands`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ type: "save" })
  });
  assert.equal(response.status, 200);
  return response.json();
}

async function connectAndPlace(port) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(), makeLoginStart("BeforeRestart")));
  for (let index = 0; index < 22; index++) await reader.next();
  client.write(makeCreativeSlotPacket(36, 1));
  client.write(makeBlockPlacePacket(1, 64, 0, 5, 1));
  assert.equal(readPacketId(await reader.next()), 0x06, "block sequence is acknowledged after the storage transaction");
  assert.equal(readPacketId(await reader.next()), 0x0a, "placed state is sent to the player");
  client.write(makeCreativeSlotPacket(36, 814));
  client.write(makeUseEntityPacket(0x7fff0001));
  client.write(makeCreativeSlotPacket(36, 814));
  client.write(makeUseEntityPacket(0x7fff0002));
  const entityPackets = [];
  for (let index = 0; index < 3; index++) entityPackets.push(readPacketId(await reader.next()));
  return { client, reader, entityPackets };
}

async function connectLoggedIn(port, username) {
  const client = createConnection({ host: "127.0.0.1", port });
  const reader = createFrameReader(client);
  await once(client, "connect");
  client.write(concat(makeHandshake(), makeLoginStart(username)));
  const initialFrames = [];
  for (let index = 0; index < 64; index++) {
    const frame = await reader.next();
    initialFrames.push(frame);
    if (readPacketId(frame) === 0x3c) break;
  }
  assert.equal(readPacketId(initialFrames.at(-1)), 0x3c, "login stream reaches initial player position");
  return { client, initialFrames };
}

function createFrameReader(socket) {
  let buffered = Buffer.alloc(0);
  const frames = [];
  const waiters = [];
  socket.on("data", (chunk) => {
    buffered = Buffer.concat([buffered, chunk]);
    while (true) {
      const length = readVarInt(buffered, 0);
      if (!length || buffered.length < length.next + length.value) break;
      const frame = buffered.subarray(length.next, length.next + length.value);
      buffered = buffered.subarray(length.next + length.value);
      const waiter = waiters.shift();
      if (waiter) waiter(frame);
      else frames.push(frame);
    }
  });
  return { next: () => frames.length ? Promise.resolve(frames.shift()) : new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Minecraft response timed out")), 5000);
    waiters.push((frame) => { clearTimeout(timer); resolve(frame); });
  }) };
}

function makeHandshake() {
  return encodeFrame(concat(encodeVarInt(0), encodeVarInt(763), encodeString("mcsr.local"),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(2)));
}
function makeLoginStart(username) { return encodeFrame(concat(encodeVarInt(0), encodeString(username))); }
function makeCreativeSlotPacket(slot, itemId) {
  return encodeFrame(concat(encodeVarInt(0x2b), Uint8Array.of(0, slot, 1), encodeVarInt(itemId)));
}
function makeUseEntityPacket(entityId) {
  return encodeFrame(concat(encodeVarInt(0x10), encodeVarInt(entityId), encodeVarInt(0), encodeVarInt(0), Uint8Array.of(0)));
}
function makeBlockPlacePacket(x, y, z, face, sequence) {
  const position = new Uint8Array(8);
  new DataView(position.buffer).setBigInt64(0, encodeJava1201Position(x, y, z), false);
  return encodeFrame(concat(encodeVarInt(0x31), encodeVarInt(0), position, encodeVarInt(face),
    new Uint8Array(12), Uint8Array.of(0), encodeVarInt(sequence)));
}
function encodeFrame(payload) { return concat(encodeVarInt(payload.length), payload); }
function encodeString(value) {
  const bytes = new TextEncoder().encode(value);
  return concat(encodeVarInt(bytes.length), bytes);
}
function encodeVarInt(value) {
  const bytes = [];
  let remaining = value | 0;
  while ((remaining & ~0x7f) !== 0) { bytes.push((remaining & 0x7f) | 0x80); remaining >>>= 7; }
  bytes.push(remaining);
  return Uint8Array.from(bytes);
}
function readVarInt(bytes, offset) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    if (offset + index >= bytes.length) return null;
    const byte = bytes[offset + index];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: offset + index + 1 };
  }
  throw new Error("VarInt too long");
}
function readPacketId(frame) { return readVarInt(frame, 0).value; }
function concat(...parts) {
  const output = new Uint8Array(parts.reduce((size, part) => size + part.length, 0));
  let offset = 0;
  for (const part of parts) { output.set(part, offset); offset += part.length; }
  return output;
}
async function freeTcpPort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}
async function freeUdpPort() {
  const socket = createSocket("udp4");
  socket.bind(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  socket.close();
  return port;
}

async function removeTreeWithRetry(targetPath) {
  for (let attempt = 0; attempt < 30; attempt++) {
    try { await rm(targetPath, { recursive: true, force: true }); return; }
    catch (error) {
      if (!new Set(["EBUSY", "EPERM", "ENOTEMPTY"]).has(error?.code) || attempt === 29) throw error;
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
}
