import { createSocket } from "node:dgram";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { advanceUdpDatagram } from "../core/minecraft-status.mjs";

export function createUdpServer({ host = "127.0.0.1", port = 19132, options = defaultOptions } = {}) {
  const server = createSocket("udp4");
  server.on("message", (datagram, remote) => {
    const result = advanceUdpDatagram(datagram, options);
    for (const bytes of result.writes) server.send(bytes, remote.port, remote.address);
  });
  server.bind(port, host);
  return server;
}

const host = process.env.MCSR_UDP_HOST ?? "127.0.0.1";
const port = Number.parseInt(process.env.MCSR_UDP_PORT ?? "19132", 10);
const defaultOptions = {
  motd: "MCSR serverless research runtime",
  protocol: 0,
  versionName: "MCSR",
  maxPlayers: 20,
  onlinePlayers: 0
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const server = createUdpServer({ host, port, options: defaultOptions });
  server.on("listening", () => console.log(`MCSR legacy RakNet query adapter listening on ${host}:${port}/udp`));
  server.on("error", (error) => {
    console.error("MCSR local UDP adapter failed:", error.message);
    process.exitCode = 1;
    server.close();
  });
}
