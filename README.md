# MCSR

[![Server tests](https://github.com/jsw-teams/MCSR/actions/workflows/server-tests.yml/badge.svg)](https://github.com/jsw-teams/MCSR/actions/workflows/server-tests.yml)
[![Deploy Worker](https://github.com/jsw-teams/MCSR/actions/workflows/deploy-cloudflare.yml/badge.svg)](https://github.com/jsw-teams/MCSR/actions/workflows/deploy-cloudflare.yml)

MCSR is an independently implemented Minecraft server runtime research project for event driven function platforms. The current gameplay implementation targets Java Edition 1.20.1 (protocol 763). The server core is MCSR owned and does not start or wrap an existing Minecraft server. The 1.20.1 client mod bridges Java TCP bytes to WebSocket for transport research and opens an in game operator dialog.

## Repository layout

- `server/src/core/` — Java 1.20.1 protocol state machine, world packet codec, and exact edition/protocol registry.
- `server/src/platform/cloudflare/` — public Worker HTTP, WebSocket, Spectrum TCP/UDP entrypoints, WebUI, and admin API.
- `server/src/local/` — native TCP and UDP adapters for repeatable protocol tests.
- `client-mod/` — Fabric 1.20.1 transport bridge and in game admin dialog.
- `docs/` — research design, compatibility evidence, and dated measurements.

## Current behavior and evidence

The implemented Java protocol slice handles offline Java 1.20/1.20.1 login (protocol 763), a generated flat overworld, chunk/light packets, player movement, and basic creative block changes. Multiple clients share a room: joins, movement, and block edits are broadcast; edits persist in the Cloudflare room Durable Object. Native Spectrum TCP and `/ws/research` enter that same room. A single `McsrRoom` class and one `MCSR_ROOM` binding hold the room, world state, operator settings, and audit log.

The intended management entrypoints are the HTTPS WebUI at `/admin` and the authenticated HTTPS API used by it. In a Fabric 1.20.1 client, press F8 while in a world to open the operator dialog. Both interfaces expose the same command set: status, protocols, players, audit, kick, ban/unban, maintenance, MOTD, and save. Management mutations are audited. There is no separate CLI or admin Durable Object.

Java protocol 763 is the only implemented game protocol. Local native TCP tests cover status and ping exchanges for all 105 Java release entries, while login tests cover the two releases sharing protocol 763; other protocols fail closed. The UDP entrypoint only answers legacy RakNet unconnected ping/query packets, with local tests for 60 catalogued Bedrock protocol milestones; it does not admit Bedrock players. A Fabric 1.20.1 Quick Play client connected over local TCP in Windows Sandbox. Through the Minecraft interaction manager it placed a stone block, read the stone state back, broke it, and read air back. The same live client opened the F8 operator dialog and exercised status, players, audit, save, maintenance, MOTD, kick, ban, and unban against a local Wrangler Worker. Two additional 1.20.1 protocol clients joined the same room; the panel kicked and banned them, both connections closed, and a follow-up audit/status/player query confirmed all seven mutations and a clean room state. A separate longer session recorded 159 position updates and 11 completed keep-alive cycles. The sandbox desktop still prevents visible rendering and unmodified manual vanilla-client input checks. The Java login uses unauthenticated offline usernames and does not include survival simulation, inventory, entities, chat, or gameplay commands. The server suite passed 44/44 tests in local Wrangler; the client GUI flow was separately compiled and run in the same sandbox. All evidence is local, with no cloud deployment. See the [compatibility matrix](docs/compatibility.md) and [research record](docs/research.md) for measured evidence and remaining acceptance work.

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

The Java client bridge coalesces adjacent TCP reads for at most 2 ms or up to 16 KiB to reduce WebSocket message events while staying within the 5 ms design target under normal scheduling. Spectrum TCP forwards each client through one internal TCP stream to the shared room. UDP query uses a one second, single flight room status cache. World block writes are batched behind a 250 ms Durable Object alarm. These are cost and latency mechanisms, not provider acceptance evidence. See the [dated baseline](docs/measurements/2026-12-23-local-baseline.md).

## Test locally

```powershell
cd server
npm ci
npm test
```

`npm test` starts an isolated local Wrangler Worker with temporary Durable Object storage and dynamically assigned TCP, UDP, and HTTP ports. It runs the complete suite serially, then stops Wrangler and removes the temporary state. No Cloudflare credentials or deployment are required.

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
