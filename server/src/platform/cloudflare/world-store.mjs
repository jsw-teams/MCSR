const WORLD_BLOCK_PREFIX = "world:block:";

export class DurableWorldStore {
  constructor(storage) {
    this.storage = storage;
    this.blocks = null;
    this.loading = null;
  }

  async load() {
    if (this.blocks !== null) return this.blocks;
    if (this.loading) return this.loading;
    this.loading = this.loadFromStorage();
    try { return await this.loading; }
    finally { this.loading = null; }
  }

  async persist(events) {
    const changes = new Map();
    for (const event of events ?? []) {
      if (event.type === "block-change") changes.set(`${event.x},${event.y},${event.z}`, event.stateId);
    }
    if (changes.size === 0) return;
    try {
      await this.storage.transaction(async (txn) => {
        for (const [key, stateId] of changes) {
          if (!isWorldBlock(key, stateId)) throw new TypeError("invalid world block change");
          await txn.put(`${WORLD_BLOCK_PREFIX}${key}`, stateId);
        }
      });
    } catch (error) {
      // advanceSession has updated its in-memory map already; discard that map on
      // failed commit so no later player can observe an edit that was not saved.
      this.blocks = null;
      throw error;
    }
  }

  async save() {
    const blocks = await this.load();
    await this.storage.sync();
    return { savedBlockOverrides: Object.keys(blocks).length };
  }

  async loadFromStorage() {
    const legacy = await this.storage.get("worldBlocks");
    if (legacy && typeof legacy === "object") {
      const entries = Object.entries(legacy).filter(([key, state]) => isWorldBlock(key, state));
      await this.storage.transaction(async (txn) => {
        for (const [key, state] of entries) await txn.put(`${WORLD_BLOCK_PREFIX}${key}`, state);
        await txn.delete("worldBlocks");
      });
      this.blocks = Object.fromEntries(entries);
      return this.blocks;
    }
    const stored = await this.storage.list({ prefix: WORLD_BLOCK_PREFIX });
    this.blocks = Object.fromEntries([...stored].map(([key, state]) => [key.slice(WORLD_BLOCK_PREFIX.length), state]));
    return this.blocks;
  }
}

function isWorldBlock(key, state) {
  return /^-?\d+,-?\d+,-?\d+$/.test(key) && Number.isInteger(state) && state >= 0;
}
