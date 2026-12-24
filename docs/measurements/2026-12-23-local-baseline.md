# Local transport and core baseline — 2026-12-23

## Environment

- OS: Windows 11 Pro
- Runtime: Node.js 22.23.1
- Project target: Java Edition 1.20.1, protocol 763
- Test data: synthetic local protocol packets; no external player traffic

## Results

- Node test suite: 23 passed, 0 failed, 3 skipped (the three opt-in Cloudflare integration cases). The suite covers local TCP and UDP, shared core packet transitions, protocol selection, admin command/audit behavior, and synthetic two-player state synchronization.
- Wrangler local multiplayer integration: 1 passed. One native TCP client and one WebSocket client entered the same Durable Object room; join visibility, movement, block acknowledgement/broadcast, later-player chunk state, admin player listing, kick, ban/unban admission, and explicit save passed. This ran against local Wrangler Durable Objects, not a deployed Cloudflare account.
- Join benchmark: 2,000 Java 1.20.1 handshake/login/chunk initializations; p50 0.4721 ms, p95 1.0260 ms, p99 1.8251 ms, observed max 2.7812 ms, 359,862 outbound bytes per login. This measures local serialization and transition time, not client-render time or provider egress latency.
- Shared core benchmark: 20,000 warm status transitions; p50 0.0023 ms, p95 0.0033 ms, observed max 0.6514 ms. The max includes host scheduling/GC effects; this is process time on this host, not network RTT or a deployed provider result.
- Native local TCP benchmark: 2,000 sequential status ping/pong round trips; p50 0.0369 ms, p95 0.0910 ms, p99 0.2608 ms, observed max 0.7179 ms. This is Windows loopback only and excludes public Internet, Spectrum, and remote client network latency.
- Cloudflare Worker bundle: Wrangler dry-run succeeded at 80.64 KiB upload size (21.76 KiB gzip).
- Fabric client build: the host build had previously passed. After restarting host HNS and `vmcompute`, a clean CLI-managed Windows Sandbox received an address, reached public IPv4, resolved Maven/Mojang names through guest DoH, and completed the Gradle/Loom compile tasks. The vanilla client still did not launch: Loom's `downloadAssets` failed because an actual asset-object request to `resources.download.minecraft.net` timed out from the guest; the same object returned HTTP 200 from the host. No vanilla-client play result is claimed. The remaining test assistance is to allow that guest-to-CDN TCP 443 path or provide a proxy reachable from the Sandbox.

## 2026-12-24 implementation and local checks

- Management entrypoints are now one HTTPS WebUI (`/admin`) plus the shared authenticated `/admin/v1/*` API, with a Java 1.20.1 Fabric in-game dialog on F8. The prior standalone CLI was removed. Production Wrangler configuration has one `MCSR_ROOM` binding. The legacy migration history still records the former `McsrControl` class and retires it in migration `v2`; applying that migration to an environment that already stored operator settings/audit events in the old class will delete that namespace. No migration export or restore was run, and no remote deployment was attempted.
- `npm test`: 25 pass, 0 fail, 4 external-configuration integration tests skipped. Local Wrangler checks separately passed admin API persistence/audit, public WebSocket status, Java protocol traffic across native TCP and WebSocket in one room, and the Bedrock server-list RakNet ping response. The Bedrock check exercises query only; it does not test Bedrock login.
- `npx wrangler deploy --dry-run`: passed; emitted only `env.MCSR_ROOM (McsrRoom)` as a Durable Object binding, upload 99.98 KiB / 25.65 KiB gzip.
- Fabric Gradle `build --offline`: passed with the in-game screen and API client compiled and remapped.
- Warm local Node 22 measurements: core status transition p50 0.0022 ms / p95 0.0046 ms; Java 1.20.1 login plus nine-chunk initialization p50 0.4853 ms / p95 1.0683 ms / p99 1.7835 ms, 359,862 output bytes per login; loopback TCP status/ping p50 0.0362 ms / p95 0.0878 ms / p99 0.2290 ms. These exclude public Internet RTT, Cloudflare region routing, Spectrum, sustained multi-client load, and cold starts.

The all-release Java and Bedrock gameplay scope is not met: only Java protocol 763 has a login/play path; Bedrock currently answers a query and does not log in. Vanilla-client gameplay and the admin dialog have not been verified in a launched game client.

## Metering trace interpretation

The bridge holds outbound bytes for at most 2 ms and flushes at 16 KiB. A modeled trace with 100 bursts of 10 reads, 0.1 ms spacing inside each burst, and a 10 ms inter-burst gap produces 1,000 raw TCP reads and 100 coalesced WebSocket messages (90% fewer message events). This is a deterministic model of the batching rule, not an observed player trace or a billing claim. Provider billing must be measured with a recorded gameplay trace.

## Scope of this result

This baseline verifies a bounded Java 1.20.1 synthetic multiplayer slice and local Worker room behavior. It does not establish vanilla-client play, all-version compatibility, Bedrock game login, deployed Spectrum behavior, measured provider latency/cost, reconnect recovery, or sustained multi-client capacity. A release remains unaccepted until those gates pass with real clients and provider measurements.
