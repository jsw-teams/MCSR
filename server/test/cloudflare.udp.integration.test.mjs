import test from "node:test";
import assert from "node:assert/strict";
import { createSocket } from "node:dgram";
import { once } from "node:events";

const port = Number.parseInt(process.env.MCSR_UDP_PORT ?? "", 10);

test("Spectrum UDP path answers Bedrock server-list ping without claiming Bedrock login", {
  skip: !Number.isInteger(port)
}, async () => {
  const client = createSocket("udp4");
  try {
    const responsePromise = once(client, "message");
    client.send(makePing(), port, "127.0.0.1");
    const [response] = await responsePromise;
    assert.equal(response[0], 0x1c);
    assert.match(new TextDecoder().decode(response.subarray(35)), /MCPE;MCSR serverless research runtime;2259;1\.26\.71;/);
  } finally {
    client.close();
  }
});

function makePing() {
  const packet = new Uint8Array(33);
  packet[0] = 0x01;
  packet.set(Uint8Array.of(1, 2, 3, 4, 5, 6, 7, 8), 1);
  packet.set(Uint8Array.of(
    0x00, 0xff, 0xff, 0x00, 0xfe, 0xfe, 0xfe, 0xfe,
    0xfd, 0xfd, 0xfd, 0xfd, 0x12, 0x34, 0x56, 0x78
  ), 9);
  return packet;
}
