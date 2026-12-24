import { performance } from "node:perf_hooks";
import { advanceSession, createSession } from "../core/minecraft-status.mjs";

const iterations = Number.parseInt(process.env.MCSR_BENCH_ITERATIONS ?? "2000", 10);
const handshake = frame(concat(encodeVarInt(0), concat(
  encodeVarInt(763), concat(encodeString("bench.local"), Uint8Array.of(0x63, 0xdd, 2))
)));
const loginStart = frame(concat(encodeVarInt(0), encodeString("McsrBench")));
const warmup = Math.min(100, iterations);

for (let index = 0; index < warmup; index++) runOnce();
const samples = new Float64Array(iterations);
for (let index = 0; index < iterations; index++) {
  const started = performance.now();
  runOnce();
  samples[index] = performance.now() - started;
}
samples.sort();
const percentile = (p) => samples[Math.min(samples.length - 1, Math.ceil(samples.length * p) - 1)];
const totalBytes = new DataView(encodeOnce().buffer).getUint32(0, false);
console.log(JSON.stringify({
  workload: "handshake + Java 1.20.1 Login Start + 9 chunk world initialization",
  iterations,
  p50Ms: percentile(0.5),
  p95Ms: percentile(0.95),
  p99Ms: percentile(0.99),
  maxMs: samples[samples.length - 1],
  outboundBytesPerLogin: totalBytes
}, null, 2));

function runOnce() {
  const accepted = advanceSession(createSession(), handshake);
  if (accepted.close) throw new Error(accepted.reason);
  const joined = advanceSession(accepted.session, loginStart);
  if (joined.close || joined.session.phase !== "play") throw new Error(joined.reason ?? "join did not reach play");
}

function encodeOnce() {
  const accepted = advanceSession(createSession(), handshake);
  const joined = advanceSession(accepted.session, loginStart);
  const length = joined.writes.reduce((sum, bytes) => sum + bytes.byteLength, 0);
  const result = new Uint8Array(4);
  new DataView(result.buffer).setUint32(0, length, false);
  return result;
}

function frame(payload) { return concat(encodeVarInt(payload.byteLength), payload); }
function encodeString(value) { const bytes = new TextEncoder().encode(value); return concat(encodeVarInt(bytes.byteLength), bytes); }
function encodeVarInt(value) {
  const bytes = [];
  let current = value | 0;
  do {
    let part = current & 0x7f;
    current >>>= 7;
    if (current !== 0) part |= 0x80;
    bytes.push(part);
  } while (current !== 0);
  return Uint8Array.from(bytes);
}
function concat(left, right) { const result = new Uint8Array(left.length + right.length); result.set(left); result.set(right, left.length); return result; }
