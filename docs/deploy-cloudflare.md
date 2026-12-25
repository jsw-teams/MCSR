# Deploy MCSR to Cloudflare

This repository includes a manual GitHub Actions deploy button for the Worker and its Durable Object. Configure GitHub secrets once; each run tests the server before publishing.

## 1. Add the GitHub Actions secrets

In the repository, open **Settings → Secrets and variables → Actions** and add:

| Secret | Value |
| --- | --- |
| `CLOUDFLARE_API_TOKEN` | An account-scoped Cloudflare API token with Workers Editor / Workers Scripts Write permission for the target account. |
| `CLOUDFLARE_ACCOUNT_ID` | The Cloudflare account ID that owns the Worker. |
| `MCSR_ADMIN_TOKEN` | A new random secret of at least 32 characters. This protects `/admin/v1/*`. |

Generate an admin token locally in PowerShell:

```powershell
[Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

Copy the output directly into the GitHub secret field. Do not put credentials in a commit, issue, workflow input, or game-server address.

The API token should be limited to the account that hosts MCSR. The current workflow deploys the Worker and its Durable Object migration; it does not create zone routes. If you later add custom Worker routes or custom domains to Wrangler, the token also needs Workers Routes Write on the affected zone. Cloudflare documents the current token and role model in [Workers authorization](https://developers.cloudflare.com/workers/authorization/) and [GitHub Actions deployment](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/).

## 2. Click Run workflow

1. Open the repository's **Actions** tab.
2. Select **Deploy MCSR Worker**.
3. Select **Run workflow** on the `main` branch.
4. Wait for the server tests and deployment job to finish.

The workflow is [`.github/workflows/deploy-cloudflare.yml`](../.github/workflows/deploy-cloudflare.yml). It runs `npm ci` and `npm test` in `server/`, then runs Wrangler 4.177.0 against `server/wrangler.jsonc`, publishes `MCSR_ADMIN_TOKEN` as a Worker secret, and applies the declared Durable Object migration. The run summary prints the deployed Worker URL when Wrangler returns one.

Open `https://<worker-host>/admin` for the management terminal. Use the same `https://<worker-host>` as the F8 dialog's admin API origin and paste the admin token there. The token is only held in the client screen for that session.

## 3. Connect a Java 1.20.1 client through WebSocket

Build and install the Fabric 1.20.1 client mod as described in [`client-mod/README.md`](../client-mod/README.md). In the mod-created `config/mcsr-client.json`, set the deployed Worker URL:

```json
{
  "hostAlias": "mcsr.local",
  "webSocketUrl": "wss://<worker-host>/ws/research",
  "adminApiUrl": "https://<worker-host>"
}
```

Add `mcsr.local` to the Minecraft multiplayer list. The WebSocket bridge runs inside the Java 1.20.1 client and forwards its protocol 763 byte stream without translating it. Public native TCP ingress uses the server adapters registered for Java protocols 316, 335, 338, 340, 393, 401, 404, 477, 480, 485, 490, 498, 573, 575, 578, 735, 736, 751, and 753–779. The current login accepts offline-mode usernames.

## 4. Configure public native TCP and UDP ingress

The Worker deploy makes the HTTPS and WebSocket routes available. It does not create Spectrum applications. The current config declares TCP port `25565` and UDP port `19132`; a public native endpoint requires a Worker-origin Spectrum application for each transport, a Cloudflare zone and hostname, and a plan that permits those applications.

In Cloudflare, open **Spectrum → Create an Application** twice:

1. Choose **Workers** as the application type and **TCP** as the transport. Use the public hostname players will enter, edge port `25565`, and the deployed MCSR Worker as the origin.
2. Repeat with **UDP** and edge port `19132` for the query handler.
3. Leave TCP TLS termination disabled so the Minecraft TCP stream reaches the Worker's `connect()` handler unchanged.
4. Verify each hostname and port with the corresponding TCP status exchange or Bedrock server-list query.

Spectrum Worker-origin support is in public beta and has separate zone and subscription requirements. Cloudflare currently documents one Worker-origin TCP and one UDP application per eligible Pro/Business zone without Spectrum Enterprise; Enterprise zones require the Spectrum Enterprise add-on. Workers usage is billed separately. Check the current [Worker-origin Spectrum setup](https://developers.cloudflare.com/spectrum/how-to/route-traffic-to-a-worker/) and [plan matrix](https://developers.cloudflare.com/spectrum/protocols-per-plan/) before enabling public ingress.

## What this deploy does not establish

A successful Worker deployment verifies publication, not production capacity. The Java native TCP adapters currently cover protocols 316, 335, 338, 340, 393, 401, 404, 477, 480, 485, 490, 498, 573, 575, 578, 735, 736, 751, and 753–779, with native TCP tests for all listed protocols and Wrangler mixed-version tests for the releases identified in the compatibility matrix. Protocols 316, 335, 338, 340, 477, 480, 485, 490, 498, 573, 575, 578, 735, 736, and 751 all pass their Durable Object cases in the current full suite. The recorded Mojang desktop-client runs cover selected releases as listed in the compatibility matrix. The UDP path answers a legacy RakNet server-list query and does not log Bedrock players in. The Java login currently accepts offline usernames. Public online-mode identity, Bedrock gameplay/NetherNet, cloud latency, abuse handling, backups, and a free-tier cost envelope require implementation and measurement. The compatibility matrix records the tested protocol scope and evidence type.

## Manual deployment from a terminal

For a local machine with Wrangler authentication:

```powershell
cd server
npm ci
npm test
npx wrangler secret put MCSR_ADMIN_TOKEN
npm run deploy
```

Wrangler asks for the secret without adding it to the repository. The same secret must be at least 32 characters.
