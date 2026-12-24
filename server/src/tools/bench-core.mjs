import { advanceSession, createSession } from "../core/minecraft-status.mjs";

const iterations = Number.parseInt(process.env.MCSR_BENCH_ITERATIONS ?? "20000", 10);
const warmup = Math.min(5000, Math.max(1000, Math.floor(iterations / 4)));
const statusPacket = Uint8Array.of(1, 0);
const statusOptions = {
  protocol: 763,
  versionName: "1.20.1",
  description: "MCSR benchmark",
  maxPlayers: 20,
  onlinePlayers: 0
};
let session = advanceSession(createSession(), makeHandshake()).session;

for (let index = 0; index < warmup; index++) advanceSession(session, statusPacket, statusOptions);

const samples = new Float64Array(iterations);
for (let index = 0; index < iterations; index++) {
  const started = performance.now();
  const result = advanceSession(session, statusPacket, statusOptions);
  samples[index] = performance.now() - started;
}
samples.sort();

const p50 = percentile(samples, 0.50);
const p95 = percentile(samples, 0.95);
const max = samples[samples.length - 1];
const maxAllowed = Number.parseFloat(process.env.MCSR_P95_LIMIT_MS ?? "5");
console.log(JSON.stringify({
  metric: "mcsr.core.status_transition",
  runtime: process.version,
  iterations,
  p50Ms: p50,
  p95Ms: p95,
  maxMs: max,
  p95LimitMs: maxAllowed,
  syntheticTrace: {
    sourceReads: 1000,
    wsMessagesWithoutBatching: 1000,
    wsMessagesAtTenReadsPerTwoMsBurst: 100,
    model: "100 bursts x 10 reads at 0.1 ms spacing, 10 ms between bursts",
    estimatedMessageReductionPercent: 90
  }
}));
if (p95 > maxAllowed) process.exitCode = 1;

function percentile(values, fraction) {
  return values[Math.min(values.length - 1, Math.ceil(values.length * fraction) - 1)];
}

function makeHandshake() {
  return Uint8Array.of(
    0x11, 0, 0xfb, 0x05, 0x0a,
    0x6d, 0x63, 0x73, 0x72, 0x2e, 0x6c, 0x6f, 0x63, 0x61, 0x6c,
    0x63, 0xdd, 1
  );
}
