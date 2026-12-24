import test from "node:test";
import assert from "node:assert/strict";
import canonicalBlockStates from "../src/core/data/canonical-block-states.json" with { type: "json" };
import { DurableWorldStore } from "../src/platform/cloudflare/world-store.mjs";

test("block edits are committed before a fresh Durable Object instance loads the world", async () => {
  const storage = new MemoryStorage();
  const paleOakPlanksState = canonicalBlockStates.states.find((state) => state.name === "minecraft:pale_oak_planks")?.id;
  assert.ok(paleOakPlanksState >= canonicalBlockStates.originalCanonicalStateCount);
  const firstInstance = new DurableWorldStore(storage);
  const blocks = await firstInstance.load();
  blocks["2,64,0"] = 1;
  blocks["0,64,0"] = 0;
  blocks["1,64,0"] = paleOakPlanksState;
  await firstInstance.persist([
    { type: "block-change", x: 2, y: 64, z: 0, stateId: 1 },
    { type: "block-change", x: 0, y: 64, z: 0, stateId: 0 },
    { type: "block-change", x: 1, y: 64, z: 0, stateId: paleOakPlanksState }
  ]);

  const result = await firstInstance.save();
  assert.equal(result.savedBlockOverrides, 3);
  const restartedInstance = new DurableWorldStore(storage);
  assert.deepEqual(await restartedInstance.load(), { "2,64,0": 1, "0,64,0": 0, "1,64,0": paleOakPlanksState });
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

test("entity interactions persist and reconstruct sheep state across Durable Object instances", async () => {
  const storage = new MemoryStorage();
  const firstInstance = new DurableWorldStore(storage);
  const entities = await firstInstance.loadEntities();
  entities[0].fed = true;
  entities[1].fed = true;
  entities.push({
    entityId: 0x7fff0003, uuid: "8bf75f5f-1b02-4ab0-aaf9-1020d7100003", type: "sheep",
    x: 3.5, y: 65, z: 0.5, health: 8, baby: true, sheared: false, fed: false, alive: true
  });
  await firstInstance.persistEntities([{ type: "entity-breed", entity: entities[2] }]);

  const restartedInstance = new DurableWorldStore(storage);
  assert.deepEqual(await restartedInstance.loadEntities(), entities);
});

test("failed entity persistence discards mutated cache and reloads the committed state", async () => {
  const storage = new MemoryStorage();
  const store = new DurableWorldStore(storage);
  const entities = await store.loadEntities();
  const committed = structuredClone(entities);
  entities[0].sheared = true;
  storage.failNextTransaction = true;
  await assert.rejects(store.persistEntities([{ type: "entity-change", entityId: entities[0].entityId }]),
    /injected storage failure/);
  assert.deepEqual(await store.loadEntities(), committed);
});

test("one client transition commits block and entity changes in one transaction", async () => {
  const storage = new MemoryStorage();
  const store = new DurableWorldStore(storage);
  const blocks = await store.load();
  const entities = await store.loadEntities();
  storage.transactionCount = 0;
  blocks["3,65,0"] = 1;
  entities[0].sheared = true;

  await store.persistEvents([
    { type: "block-change", x: 3, y: 65, z: 0, stateId: 1 },
    { type: "entity-change", entityId: entities[0].entityId }
  ]);

  assert.equal(storage.transactionCount, 1);
  const restarted = new DurableWorldStore(storage);
  assert.equal((await restarted.load())["3,65,0"], 1);
  assert.equal((await restarted.loadEntities())[0].sheared, true);
});

class MemoryStorage {
  values = new Map();
  failNextTransaction = false;
  transactionCount = 0;

  async get(key) { return structuredClone(this.values.get(key)); }
  async put(key, value) { this.values.set(key, structuredClone(value)); }

  async list({ prefix }) {
    return new Map([...this.values].filter(([key]) => key.startsWith(prefix)));
  }

  async sync() {}

  async transaction(callback) {
    this.transactionCount++;
    const next = new Map(this.values);
    const txn = {
      get: async (key) => structuredClone(next.get(key)),
      put: async (key, value) => next.set(key, structuredClone(value)),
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
