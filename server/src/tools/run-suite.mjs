import { spawn } from "node:child_process";
import { once } from "node:events";
import { randomBytes } from "node:crypto";
import { createServer } from "node:net";
import { createSocket } from "node:dgram";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const serverRoot = path.resolve(fileURLToPath(new URL("../..", import.meta.url)));
const wranglerBin = path.join(serverRoot, "node_modules", "wrangler", "bin", "wrangler.js");
const baseConfigPath = path.join(serverRoot, "wrangler.test.jsonc");
const httpPort = await freeTcpPort();
const tcpPort = await freeTcpPort();
const udpPort = await freeUdpPort();
const adminToken = randomBytes(32).toString("base64url");
const tempRoot = await mkdtemp(path.join(os.tmpdir(), "mcsr-wrangler-test-"));
const configPath = path.join(serverRoot, `.wrangler.test.${process.pid}.jsonc`);
const statePath = path.join(tempRoot, "state");
let wrangler;

try {
  const config = JSON.parse(await readFile(baseConfigPath, "utf8"));
  config.name = `mcsr-test-${process.pid}`;
  config.connect = config.connect.map((entry) => ({
    ...entry,
    port: entry.protocol === "tcp" ? tcpPort : udpPort
  }));
  await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");

  const wranglerArgs = [
    wranglerBin,
    "dev",
    "--config", configPath,
    "--local",
    "--ip", "127.0.0.1",
    "--port", String(httpPort),
    "--persist-to", statePath,
    "--var", `MCSR_ADMIN_TOKEN:${adminToken}`
  ];
  wrangler = spawn(process.execPath, wranglerArgs, {
    cwd: serverRoot,
    env: {
      ...process.env,
      CLOUDFLARE_CF_FETCH_ENABLED: "false",
      MCSR_ADMIN_TOKEN: adminToken
    },
    detached: process.platform !== "win32",
    stdio: ["ignore", "pipe", "pipe"]
  });

  let ready = false;
  const startupLog = [];
  const startup = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Wrangler did not become ready within 60 seconds")), 60_000);
    const onOutput = (chunk) => {
      const text = chunk.toString();
      startupLog.push(text);
      if (startupLog.join("").length > 64_000) startupLog.shift();
      if (/Ready on http:\/\//.test(text) && !ready) {
        ready = true;
        clearTimeout(timeout);
        resolve();
      }
    };
    wrangler.stdout.on("data", onOutput);
    wrangler.stderr.on("data", onOutput);
    wrangler.once("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    wrangler.once("exit", (code, signal) => {
      if (ready) return;
      clearTimeout(timeout);
      reject(new Error(`Wrangler exited before ready (${code ?? signal})`));
    });
  });

  try {
    await startup;
  } catch (error) {
    process.stderr.write(startupLog.join(""));
    throw error;
  }

  process.stdout.write(`Wrangler test server ready on HTTP ${httpPort}, TCP ${tcpPort}, UDP ${udpPort}\n`);
  process.exitCode = await runNodeTests({ httpPort, tcpPort, udpPort, adminToken });
} finally {
  if (wrangler) await stopProcessTree(wrangler);
  await removeTreeWithRetry(configPath);
  await removeTreeWithRetry(tempRoot);
}

async function runNodeTests({ httpPort, tcpPort, udpPort, adminToken }) {
  const testArgs = ["--test", "--test-concurrency=1"];
  if (process.env.MCSR_TEST_NAME_PATTERN) testArgs.push("--test-name-pattern", process.env.MCSR_TEST_NAME_PATTERN);
  const child = spawn(process.execPath, testArgs, {
    cwd: serverRoot,
    env: {
      ...process.env,
      MCSR_HTTP_PORT: String(httpPort),
      MCSR_TCP_PORT: String(tcpPort),
      MCSR_UDP_PORT: String(udpPort),
      MCSR_ADMIN_URL: `http://127.0.0.1:${httpPort}`,
      MCSR_ADMIN_TOKEN: adminToken,
      MCSR_WS_URL: `ws://127.0.0.1:${httpPort}/ws/research`
    },
    stdio: ["ignore", "inherit", "inherit"]
  });
  const [code, signal] = await once(child, "close");
  return code ?? (signal ? 1 : 0);
}

async function freeTcpPort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  return port;
}

async function freeUdpPort() {
  const socket = createSocket("udp4");
  socket.bind(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  socket.close();
  return port;
}

async function stopProcessTree(child) {
  if (!child.pid || child.exitCode !== null || child.signalCode !== null) return;
  if (process.platform === "win32") {
    const killer = spawn("taskkill.exe", ["/PID", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    await once(killer, "close");
  } else {
    try { process.kill(-child.pid, "SIGTERM"); }
    catch { child.kill("SIGTERM"); }
  }
  if (await waitForExit(child, 15_000)) return;
  child.kill("SIGKILL");
  await waitForExit(child, 5_000);
}

function waitForExit(child, timeoutMs) {
  if (child.exitCode !== null || child.signalCode !== null) return Promise.resolve(true);
  return new Promise((resolve) => {
    const onExit = () => {
      clearTimeout(timer);
      resolve(true);
    };
    const timer = setTimeout(() => {
      child.off("exit", onExit);
      resolve(false);
    }, timeoutMs);
    child.once("exit", onExit);
  });
}

async function removeTreeWithRetry(targetPath) {
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      await rm(targetPath, { recursive: true, force: true });
      return;
    } catch (error) {
      if (!new Set(["EBUSY", "EPERM", "ENOTEMPTY"]).has(error?.code) || attempt === 29) throw error;
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
}
