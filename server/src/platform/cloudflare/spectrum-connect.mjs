import { advanceSession, advanceUdpDatagram, createSession } from "../../core/minecraft-status.mjs";

const LATENCY_BUCKETS_MS = [0.01, 0.05, 0.1, 0.5, 1, 5, Number.POSITIVE_INFINITY];

export async function handleSpectrumConnection(socket, statusOptions, onMetric = null) {
  const writer = socket.writable.getWriter();
  const meter = onMetric ? createMeter() : null;
  try {
    if (socket.protocol === "udp") {
      for await (const datagram of socket.readable) {
        const started = meter ? performance.now() : 0;
        const options = typeof statusOptions === "function" ? await statusOptions() : statusOptions;
        const result = advanceUdpDatagram(datagram, options);
        if (meter) meter.record(performance.now() - started);
        for (const bytes of result.writes) await writer.write(bytes);
      }
    } else {
      const options = typeof statusOptions === "function" ? await statusOptions() : statusOptions;
      let session = createSession();
      for await (const chunk of socket.readable) {
        const started = meter ? performance.now() : 0;
        const result = advanceSession(session, chunk, options);
        session = result.session;
        if (meter) meter.record(performance.now() - started);
        for (const bytes of result.writes) await writer.write(bytes);
        if (result.close) break;
      }
    }
  } finally {
    writer.releaseLock();
    if (meter) onMetric({ transport: socket.protocol ?? "tcp", ...meter.summary() });
  }
}

function createMeter() {
  const buckets = new Uint32Array(LATENCY_BUCKETS_MS.length);
  let count = 0;
  let totalMs = 0;
  let maxMs = 0;
  return {
    record(elapsed) {
      count++;
      totalMs += elapsed;
      maxMs = Math.max(maxMs, elapsed);
      const bucket = LATENCY_BUCKETS_MS.findIndex((limit) => elapsed <= limit);
      buckets[bucket < 0 ? buckets.length - 1 : bucket]++;
    },
    summary() {
      if (count === 0) {
        return { count: 0, meanMs: 0, maxMs: 0, p95BucketMs: null, p95Within5ms: null };
      }
      const target = Math.ceil(count * 0.95);
      let cumulative = 0;
      let p95BucketMs = null;
      for (let index = 0; index < buckets.length; index++) {
        cumulative += buckets[index];
        if (cumulative >= target) {
          p95BucketMs = Number.isFinite(LATENCY_BUCKETS_MS[index]) ? LATENCY_BUCKETS_MS[index] : ">5";
          break;
        }
      }
      return {
        count,
        meanMs: count ? totalMs / count : 0,
        maxMs,
        p95BucketMs,
        p95Within5ms: p95BucketMs !== ">5"
      };
    }
  };
}
