import test from "node:test";
import assert from "node:assert/strict";
import { createSocket } from "node:dgram";
import { once } from "node:events";
import { createUdpServer } from "../src/local/udp-server.mjs";

test("local native UDP adapter answers RakNet unconnected ping", async () => {
  const server = createUdpServer({
    host: "127.0.0.1",
    port: 0,
    options: { motd: "MCSR UDP test", protocol: 763, versionName: "1.20.1" }
  });
  const client = createSocket("udp4");
  try {
    await once(server, "listening");
    const address = server.address();
    const responsePromise = once(client, "message");
    client.send(makePing(), address.port, "127.0.0.1");
    const [response] = await responsePromise;
    assert.equal(response[0], 0x1c);
    assert.match(new TextDecoder().decode(response.subarray(35)), /MCPE;MCSR UDP test;763;1\.20\.1;/);
  } finally {
    client.close();
    server.close();
  }
});

function makePing() {
  const magic = Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  );
  const packet = new Uint8Array(33);
  packet[0] = 0x01;
  packet.set(Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8), 1);
  packet.set(magic, 9);
  return packet;
}
