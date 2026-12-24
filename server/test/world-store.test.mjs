import test from "node:test";
import assert from "node:assert/strict";
import { DurableWorldStore } from "../src/platform/cloudflare/world-store.mjs";

test("block edits are committed before a fresh Durable Object instance loads the world", async () => {
  const storage = new MemoryStorage();
  const firstInstance = new DurableWorldStore(storage);
  const blocks = await firstInstance.load();
  blocks["2,64,0"] = 1;
  blocks["0,64,0"] = 0;
  await firstInstance.persist([
    { type: "block-change", x: 2, y: 64, z: 0, stateId: 1 },
    { type: "block-change", x: 0, y: 64, z: 0, stateId: 0 }
  ]);

  const result = await firstInstance.save();
  assert.equal(result.savedBlockOverrides, 2);
  const restartedInstance = new DurableWorldStore(storage);
  assert.deepEqual(await restartedInstance.load(), { "2,64,0": 1, "0,64,0": 0 });
});

test("the previous world snapshot format migrates transactionally to coordinate records", async () => {
  const storage = new MemoryStorage();
  storage.values.set("worldBlocks", { "0,64,0": 0, "2,64,0": 1, malformed: -1 });
  const blocks = await new DurableWorldStore(storage).load();
  assert.deepEqual(blocks, { "0,64,0": 0, "2,64,0": 1 });
  assert.equal(storage.values.has("worldBlocks"), false);
  assert.equal(storage.values.get("world:block:0,64,0"), 0);
  assert.equal(storage.values.get("world:block:2,64,0"), 1);
});

test("a failed world transaction invalidates the uncommitted in-memory edit", async () => {
  const storage = new MemoryStorage();
  const store = new DurableWorldStore(storage);
  const blocks = await store.load();
  blocks["2,64,0"] = 1;
  storage.failNextTransaction = true;
  await assert.rejects(store.persist([{ type: "block-change", x: 2, y: 64, z: 0, stateId: 1 }]), /injected storage failure/);
  assert.deepEqual(await store.load(), {});
});

class MemoryStorage {
  values = new Map();
  failNextTransaction = false;

  async get(key) { return this.values.get(key); }

  async list({ prefix }) {
    return new Map([...this.values].filter(([key]) => key.startsWith(prefix)));
  }

  async sync() {}

  async transaction(callback) {
    const next = new Map(this.values);
    const txn = {
      get: async (key) => next.get(key),
      put: async (key, value) => next.set(key, value),
      delete: async (key) => next.delete(key)
    };
    const result = await callback(txn);
    if (this.failNextTransaction) {
      this.failNextTransaction = false;
      throw new Error("injected storage failure");
    }
    this.values = next;
    return result;
  }
}
