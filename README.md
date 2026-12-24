# MCSR

[![Server tests](https://github.com/jsw-teams/MCSR/actions/workflows/server-tests.yml/badge.svg)](https://github.com/jsw-teams/MCSR/actions/workflows/server-tests.yml)
[![Deploy Worker](https://github.com/jsw-teams/MCSR/actions/workflows/deploy-cloudflare.yml/badge.svg)](https://github.com/jsw-teams/MCSR/actions/workflows/deploy-cloudflare.yml)

MCSR is an independently implemented Minecraft server runtime research project for event driven function platforms. Its current exact Java play adapters cover protocol 763 (1.20/1.20.1), 764 (1.20.2), and 765 (1.20.3/1.20.4). The server core is MCSR owned and does not start or wrap an existing Minecraft server. The 1.20.1 client mod bridges Java TCP bytes to WebSocket for transport research and opens an in game operator dialog.

## Repository layout

- `server/src/core/` — shared Java 1.20.1 world state machine, protocol 763/764/765 wire adapters, world packet codec, and exact edition/protocol registry.
- `server/src/platform/cloudflare/` — public Worker HTTP, WebSocket, Spectrum TCP/UDP entrypoints, WebUI, and admin API.
- `server/src/local/` — native TCP and UDP adapters for repeatable protocol tests.
- `client-mod/` — Fabric 1.20.1 transport bridge and in game admin dialog.
- `docs/` — research design, compatibility evidence, and dated measurements.

## Current behavior and evidence

The Java play path handles offline login for protocols 763, 764, and 765, a generated flat overworld, chunk/light packets, player movement, entity interaction, and creative block updates. Multiple clients share a room: joins, movement, entity state, and block edits are broadcast. Native Spectrum TCP, `/ws/research`, UDP status queries, and HTTPS administration route to the same deterministically named `research` Durable Object. Worker isolates may serve different requests in different locations; they do not hold authoritative room or world state. The Durable Object is the room authority and reloads persisted data when its in-memory instance is reconstructed.

Every accepted block edit is written as a coordinate record in a Durable Object storage transaction before the client receives its block acknowledgement or other players receive the broadcast. Block and entity state changes from one client packet share one storage transaction. The explicit `save` operation synchronizes committed storage and reports the number of block overrides. Settings and their audit entries are committed together in a transaction. The Durable Object serializes game transitions and administrative mutations, then queues each connection's replies and broadcasts in that same order. This makes room state consistent across Worker ingress locations while the named room object remains the shared coordination point.

The intended management entrypoints are the HTTPS WebUI at `/admin` and the authenticated HTTPS API used by it. In a Fabric 1.20.1 client, press F8 while in a world to open the operator dialog. Both interfaces expose the same command set: status, protocols, players, audit, kick, ban/unban, maintenance, MOTD, and save. Management mutations are audited. There is no separate CLI or admin Durable Object.

The protocol catalog contains 105 Java release entries and 60 Bedrock milestones. Local status/ping exchanges cover the Java catalog; exact play adapters currently cover protocols 763, 764, and 765. A Fabric 1.20.1 Quick Play client connected over local TCP in Windows Sandbox. Through the Minecraft interaction manager it placed a stone block, read the stone state back, broke it, and read air back. The same live client opened the F8 operator dialog and exercised status, players, audit, save, maintenance, MOTD, kick, ban, and unban against a local Wrangler Worker. Two additional 1.20.1 protocol clients joined the same room; the panel kicked and banned them, both connections closed, and a follow-up audit/status/player query confirmed all seven mutations and a clean room state. A separate local Wrangler test edits a block over native TCP, restarts the Worker process with the same Durable Object store, and verifies that a new player receives the edited block in its initial chunk. Protocol 765 native TCP and Wrangler Durable Object integration tests exercise configuration, world entry, cross-protocol movement, creative block placement, and sheep interaction in a room shared with protocol 763. An unmodified Mojang 1.20.2 client entered the generated world, rendered sheep, and sent movement over local TCP. The login uses unauthenticated offline usernames and does not implement Mojang online-mode identity. No public cloud deployment has been tested. Release-wide and production acceptance require per-release client play, security, persistence, and provider tests. See the [compatibility matrix](docs/compatibility.md) and [research record](docs/research.md) for version-by-version evidence.

## Run locally

Requirements: Node.js 20 or newer.

```powershell
cd server
npm ci
npm run local
```

The local Java TCP adapter listens on `127.0.0.1:25565` by default. The query-only UDP adapter runs separately:

```powershell
cd server
npm run local:udp
```

Start the Cloudflare Worker locally in another terminal to exercise WebSocket and the WebUI:

```powershell
cd server
npm run dev
```

Open `http://127.0.0.1:8787/admin` for the local terminal UI. Set a long `MCSR_ADMIN_TOKEN` secret before deployment. For remote use, publish the Worker behind HTTPS and use the same origin URL. Never put an admin token in a public issue or log.

The Java client bridge coalesces adjacent TCP reads for at most 2 ms or up to 16 KiB to reduce WebSocket message events while staying within the 5 ms design target under normal scheduling. Spectrum TCP forwards each client through one internal TCP stream to the shared room. UDP status snapshots are cached for at most one second inside each UDP flow, not in Worker-global state; this reduces Durable Object calls while bounding status staleness. A changed block uses one transactional coordinate write and does not wait for a timer. This favors crash consistency over fewer storage writes per edit; per-provider billing must be measured before choosing a different policy. See the [dated baseline](docs/measurements/2026-12-23-local-baseline.md).

## Test locally

```powershell
cd server
npm ci
npm test
```

`npm test` starts an isolated local Wrangler Worker with temporary Durable Object storage and dynamically assigned TCP, UDP, and HTTP ports. The suite includes a separate local process-restart test: it edits a block through TCP, restarts Wrangler against the same storage directory, and verifies the new player receives the saved block. The harness then runs the complete suite serially and removes its temporary state. No Cloudflare credentials or deployment are required.

## Deploy the function adapter

The GitHub Actions workflow provides a manual deploy button. Configure the three repository secrets once, then open **Actions → Deploy MCSR Worker → Run workflow**. The workflow runs the server suite before deploying the Worker and Durable Object binding.

See [one-click Cloudflare deployment](docs/deploy-cloudflare.md) for the setup steps and the separate Spectrum ingress configuration.

For a local Wrangler deployment instead:

```powershell
cd server
npm ci
npx wrangler secret put MCSR_ADMIN_TOKEN
npm run deploy
```

`wrangler.jsonc` declares one room binding. Deploying the Worker does not create public Spectrum TCP/UDP applications. The worker.dev HTTPS endpoint and WebSocket path are available after Worker deployment; public native Java TCP and UDP query ingress requires separate Worker-origin Spectrum applications. Spectrum eligibility and billing are separate from Workers. Public reachability, free-tier fit, provider latency, and abuse controls must be measured before a production claim.

## License

MCSR is distributed under the Apache License 2.0. See [LICENSE](LICENSE).

## Engineering rules

- Keep game protocol and world logic in MCSR core code; platform adapters own only provider lifecycle and persistence integration.
- Route by exact edition and wire protocol. An unknown protocol must fail closed, never silently parse as Java 1.20.1.
- Persist explicit session/world state; do not depend on a warm Worker retaining globals.
- Treat WebSocket messages as arbitrary stream chunks, not Minecraft packet boundaries.
- Claim a release only after its client login, play, reconnect, world persistence, admin, and multi-client traces pass.
