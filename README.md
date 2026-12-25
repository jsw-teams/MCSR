# MCSR

[![Server tests](https://github.com/jsw-teams/MCSR/actions/workflows/server-tests.yml/badge.svg)](https://github.com/jsw-teams/MCSR/actions/workflows/server-tests.yml)
[![Deploy Worker](https://github.com/jsw-teams/MCSR/actions/workflows/deploy-cloudflare.yml/badge.svg)](https://github.com/jsw-teams/MCSR/actions/workflows/deploy-cloudflare.yml)

MCSR is an independently implemented Minecraft server runtime research project for event driven function platforms. Its exact Java play adapters cover protocols 4 (1.7.2–1.7.5), 5 (1.7.6–1.7.10), 47 (1.8–1.8.9), 107 (1.9), 108 (1.9.1), 109 (1.9.2), 110 (1.9.3/1.9.4), 210 (1.10–1.10.2), 315 (1.11), 316 (1.11.1/1.11.2), 335 (1.12), 338 (1.12.1), 340 (1.12.2), 393 (1.13), 401 (1.13.1), 404 (1.13.2), 477 (1.14), 480 (1.14.1), 485 (1.14.2), 490 (1.14.3), 498 (1.14.4), 573 (1.15), 575 (1.15.1), 578 (1.15.2), 735 (1.16), 736 (1.16.1), 751 (1.16.2), 753 (1.16.3), 754 (1.16.4/1.16.5), 755 (1.17), 756 (1.17.1), 757 (1.18/1.18.1), 758 (1.18.2), 759 (1.19), 760 (1.19.1/1.19.2), 761 (1.19.3), 762 (1.19.4), 763 (1.20/1.20.1), 764 (1.20.2), 765 (1.20.3/1.20.4), 766 (1.20.5/1.20.6), 767 (1.21/1.21.1), 768 (1.21.2/1.21.3), 769 (1.21.4), 770 (1.21.5), 771 (1.21.6), 772 (1.21.7/1.21.8), 773 (1.21.9/1.21.10), 774 (1.21.11), and 775–779 (26.1–26.4.1). The server core is MCSR owned and does not start or wrap an existing Minecraft server. The 1.20.1 client mod bridges Java TCP bytes to WebSocket for transport research and opens an in game operator dialog.

## Repository layout

- `server/src/core/` — shared Java world state machine, protocols 4, 5, 47, 107, 108, 109, 110, 210, 315, 316, 335, 338, 340, 393, 401, 404, 477, 480, 485, 490, 498, 573, 575, 578, 735, 736, 751, and 753–779 wire adapters including protocols 107–109 for Java 1.9–1.9.2, versioned content/state translators, world packet codec, and exact edition/protocol registry.
- `server/src/core/data/canonical-block-states.json` — stable persisted block-state IDs built from official Java server reports through 26.4.1, preserving original 1.20.1 IDs.
- `server/src/platform/cloudflare/` — public Worker HTTP, WebSocket, Spectrum TCP/UDP entrypoints, WebUI, and admin API.
- `server/src/local/` — native TCP and UDP adapters for repeatable protocol tests.
- `client-mod/` — Fabric 1.20.1 transport bridge and in game admin dialog.
- `docs/` — research design, compatibility evidence, and dated measurements.

## Current behavior and evidence

The Java play adapters listed above handle offline-mode login, release-specific login and chunk formats, movement, entity interaction, and creative block edits. The shared server core persists canonical world and entity state and serializes player and administrator mutations in one Durable Object room. Protocol 315 has its own pinned Java 1.11 packet and content tables, with native TCP and mixed-version Durable Object coverage. The [compatibility matrix](docs/compatibility.md) records the evidence for each registered play adapter.

Every accepted block edit is written as a coordinate record in a Durable Object storage transaction before the client receives its block acknowledgement or other players receive the broadcast. Block and entity state changes from one client packet share one storage transaction. The explicit `save` operation synchronizes committed storage and reports the number of block overrides. Settings and their audit entries are committed together in a transaction. The Durable Object serializes game transitions and administrative mutations, then queues each connection's replies and broadcasts in that same order. This makes room state consistent across Worker ingress locations while the named room object remains the shared coordination point.

The intended management entrypoints are the HTTPS WebUI at `/admin` and the authenticated HTTPS API used by it. In a Fabric 1.20.1 client, press F8 while in a world to open the operator dialog. Both interfaces expose the same command set: status, protocols, players, audit, kick, ban/unban, maintenance, MOTD, and save. Management mutations are audited. There is no separate CLI or admin Durable Object.

The release catalog contains 105 Java release entries and 60 Bedrock milestones. Java status and ping tests cover the release catalog; login and gameplay support is listed separately in the [compatibility matrix](docs/compatibility.md). Bedrock currently has a RakNet discovery response, but no Bedrock login or gameplay adapter.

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
