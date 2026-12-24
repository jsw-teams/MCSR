import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("production config declares one durable room binding and one DO class", async () => {
  const source = await readFile(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  const config = JSON.parse(source);
  assert.deepEqual(config.durable_objects.bindings, [{ name: "MCSR_ROOM", class_name: "McsrRoom" }]);
  assert.deepEqual(config.migrations, [
    { tag: "v1", new_sqlite_classes: ["McsrRoom", "McsrControl"] },
    { tag: "v2", deleted_classes: ["McsrControl"] }
  ]);
  assert.equal(config.durable_objects.bindings.some(({ name }) => name === "MCSR_CONTROL" || name === "MCSR_ROOMS"), false);
});
