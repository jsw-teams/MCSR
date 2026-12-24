# MCSR client bridge and admin dialog (Fabric 1.20.1)

The mod routes Minecraft Java 1.20.1 server address resolution through a loopback TCP listener. Each accepted TCP stream is forwarded byte-for-byte as binary WebSocket messages to MCSR. It also provides an operator dialog that calls MCSR's HTTPS admin API. The bridge does not translate Minecraft packets.

## Build

Install JDK 17 and Gradle 8.8 or newer, then run from this directory:

```powershell
gradle build
```

The mod jar is written to `build/libs/`. Install it in the `mods` folder of a Fabric 1.20.1 client. Fabric API is not required.

## Configure

Start the server adapter (locally with `npm run dev`, or deploy it), then launch Minecraft once. The mod creates `config/mcsr-client.json`:

```json
{
  "hostAlias": "mcsr.local",
  "webSocketUrl": "ws://127.0.0.1:8787/ws/research",
  "adminApiUrl": "http://127.0.0.1:8787"
}
```

For a deployed Worker, set `webSocketUrl` to `wss://<worker-host>/ws/<room-name>`. Add `mcsr.local` to the Minecraft multiplayer list. The mod starts an ephemeral loopback TCP port and redirects both status pings and join attempts through the configured WebSocket.

The bridge forwards the complete TCP byte stream, including game packets. The server core currently implements Java 1.20.1 only and supports a bounded creative flat-world path. It does not implement authenticated accounts, survival simulation, or chat/commands. Adjacent client TCP reads are coalesced into WebSocket messages with a 2 ms maximum hold window or 16 KiB batch limit. This preserves stream bytes and boundaries while reducing message-triggered Durable Object work; it does not change server protocol framing.

## Security and operations

Use `wss://` for any non-local endpoint. The loopback listener binds only to `127.0.0.1`, allocates an ephemeral port, and accepts the alias configured by the user. Changing the endpoint requires a Minecraft restart. The mod logs transport errors without logging packet bodies.

## In game operator dialog

Press F8 while in a world. Enter the HTTPS origin of the MCSR `/admin/v1` API and the `MCSR_ADMIN_TOKEN`, then use the command line or buttons for status, players, audit, kick, ban/unban, maintenance, MOTD, and world save. The token is held in the screen for the current client session and is not written to the mod config. Remote endpoints must use HTTPS; plain HTTP is accepted only for localhost testing. The screen is available in Java 1.20.1 Fabric clients only.

## Local native-client interaction probe

For a loopback test only, set `MCSR_CLIENT_AUTOPLAY_TEST=1` in the environment that launches the Fabric client. After a world loads, the client test mixin selects stone, asks the game interaction manager to place one block next to the player, checks the returned world state, breaks it, and checks for air. It logs each checkpoint with the `[MCSR_TEST]` prefix. The probe is off by default and is not part of normal client play. Run it only against a disposable test world.
