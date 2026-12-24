import { createConnection } from "node:net";
import { once } from "node:events";
import { performance } from "node:perf_hooks";
import { createTcpServer } from "../local/tcp-server.mjs";

class FrameReader {
  constructor(socket) {
    this.socket = socket;
    this.buffer = Buffer.alloc(0);
    this.waiters = [];
    socket.on("data", (chunk) => {
      this.buffer = Buffer.concat([this.buffer, chunk]);
      this.drain();
    });
    socket.on("error", (error) => {
      for (const waiter of this.waiters.splice(0)) waiter.reject(error);
    });
  }

  next() {
    const frame = this.takeFrame();
    if (frame) return Promise.resolve(frame);
    return new Promise((resolve, reject) => this.waiters.push({ resolve, reject }));
  }

  drain() {
    while (this.waiters.length > 0) {
      const frame = this.takeFrame();
      if (!frame) return;
      this.waiters.shift().resolve(frame);
    }
  }

  takeFrame() {
    const length = readVarIntMaybe(this.buffer, 0);
    if (!length || this.buffer.length < length.next + length.value) return null;
    const frame = this.buffer.subarray(length.next, length.next + length.value);
    this.buffer = this.buffer.subarray(length.next + length.value);
    return frame;
  }
}

const iterations = Number.parseInt(process.env.MCSR_BENCH_ITERATIONS ?? "2000", 10);
const server = createTcpServer({ host: "127.0.0.1", port: 0 });
await once(server, "listening");
const socket = createConnection({ host: "127.0.0.1", port: server.address().port });
const frames = new FrameReader(socket);

try {
  await once(socket, "connect");
  socket.write(makeHandshake());
  socket.write(Uint8Array.of(1, 0));
  const status = await frames.next();
  if (status[0] !== 0) throw new Error("status exchange failed before TCP benchmark");

  const samples = new Float64Array(iterations);
  for (let index = 0; index < iterations; index++) {
    const payload = BigInt(index);
    const ping = new Uint8Array(9);
    ping[0] = 1;
    new DataView(ping.buffer).setBigUint64(1, payload, false);
    const frame = encodeFrame(ping);
    const started = performance.now();
    socket.write(frame);
    const pong = await frames.next();
    samples[index] = performance.now() - started;
    if (pong[0] !== 1 || !equal(pong.subarray(1), ping.subarray(1))) {
      throw new Error(`invalid pong at iteration ${index}`);
    }
  }
  samples.sort();
  const p95 = percentile(samples, 0.95);
  const maxAllowed = Number.parseFloat(process.env.MCSR_P95_LIMIT_MS ?? "5");
  console.log(JSON.stringify({
    metric: "mcsr.local_tcp.status_ping_rtt",
    runtime: process.version,
    iterations,
    p50Ms: percentile(samples, 0.5),
    p95Ms: p95,
    p99Ms: percentile(samples, 0.99),
    maxMs: samples[samples.length - 1],
    p95LimitMs: maxAllowed,
    scope: "Windows loopback only; excludes Internet RTT and Spectrum"
  }));
  if (p95 > maxAllowed) process.exitCode = 1;
} finally {
  socket.destroy();
  server.close();
  await once(server, "close");
}

function makeHandshake() {
  const hostname = new TextEncoder().encode("mcsr.local");
  const body = join(
    encodeVarInt(0), encodeVarInt(763), encodeString(hostname),
    Uint8Array.of(0x63, 0xdd), encodeVarInt(1)
  );
  return encodeFrame(body);
}

function encodeFrame(payload) {
  return join(encodeVarInt(payload.length), payload);
}

function encodeString(bytes) {
  return join(encodeVarInt(bytes.length), bytes);
}

function encodeVarInt(value) {
  const output = [];
  let remaining = value | 0;
  while ((remaining & ~0x7f) !== 0) {
    output.push((remaining & 0x7f) | 0x80);
    remaining >>>= 7;
  }
  output.push(remaining);
  return Uint8Array.from(output);
}

function readVarIntMaybe(bytes, start) {
  let value = 0;
  for (let index = 0; index < 5; index++) {
    if (start + index >= bytes.length) return null;
    const byte = bytes[start + index];
    value |= (byte & 0x7f) << (index * 7);
    if ((byte & 0x80) === 0) return { value, next: start + index + 1 };
  }
  throw new Error("VarInt too long");
}

function join(...chunks) {
  const output = new Uint8Array(chunks.reduce((sum, chunk) => sum + chunk.length, 0));
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}

function equal(left, right) {
  if (left.length !== right.length) return false;
  for (let index = 0; index < left.length; index++) if (left[index] !== right[index]) return false;
  return true;
}

function percentile(values, fraction) {
  return values[Math.min(values.length - 1, Math.ceil(values.length * fraction) - 1)];
}
