import { createJava1201WorldEntities } from "../../core/java-1_20_1-world.mjs";

const WORLD_BLOCK_PREFIX = "world:block:";
const WORLD_ENTITIES_KEY = "world:entities";

export class DurableWorldStore {
  constructor(storage) {
    this.storage = storage;
    this.blocks = null;
    this.loading = null;
    this.entities = null;
    this.entitiesLoading = null;
  }

  async load() {
    if (this.blocks !== null) return this.blocks;
    if (this.loading) return this.loading;
    this.loading = this.loadFromStorage();
    try { return await this.loading; }
    finally { this.loading = null; }
  }

  async persist(events) {
    return this.commitEvents(events, { blocks: true, entities: false });
  }

  async persistEvents(events) {
    return this.commitEvents(events, { blocks: true, entities: true });
  }

  async commitEvents(events, include) {
    const changes = new Map();
    let entitiesChanged = false;
    for (const event of events ?? []) {
      if (include.blocks && event.type === "block-change") {
        changes.set(`${event.x},${event.y},${event.z}`, event.stateId);
      }
      if (include.entities && (event.type === "entity-change" || event.type === "entity-breed")) {
        entitiesChanged = true;
      }
    }
    if (changes.size === 0 && !entitiesChanged) return;

    try {
      // One transaction gives a single authoritative commit point for every
      // state change caused by one accepted client packet.
      await this.storage.transaction(async (txn) => {
        for (const [key, stateId] of changes) {
          if (!isWorldBlock(key, stateId)) throw new TypeError("invalid world block change");
          await txn.put(`${WORLD_BLOCK_PREFIX}${key}`, stateId);
        }
        if (entitiesChanged) await txn.put(WORLD_ENTITIES_KEY, this.entities ?? []);
      });
    } catch (error) {
      // advanceSession has updated in-memory maps already; discard every map
      // touched by this transaction so later players only see committed state.
      if (changes.size > 0) this.blocks = null;
      if (entitiesChanged) this.entities = null;
      throw error;
    }
  }

  async save() {
    const blocks = await this.load();
    await this.storage.sync();
    return { savedBlockOverrides: Object.keys(blocks).length };
  }

  async loadEntities() {
    if (this.entities !== null) return this.entities;
    if (this.entitiesLoading) return this.entitiesLoading;
    this.entitiesLoading = (async () => {
      const stored = await this.storage.get(WORLD_ENTITIES_KEY);
      if (Array.isArray(stored)) {
        this.entities = stored.filter(isWorldEntity);
      } else {
        this.entities = createJava1201WorldEntities();
        await this.storage.put(WORLD_ENTITIES_KEY, this.entities);
      }
      return this.entities;
    })();
    try { return await this.entitiesLoading; }
    finally { this.entitiesLoading = null; }
  }

  async persistEntities(events) {
    return this.commitEvents(events, { blocks: false, entities: true });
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

function isWorldEntity(entity) {
  return entity && typeof entity === "object" && Number.isInteger(entity.entityId) &&
    typeof entity.uuid === "string" && entity.type === "sheep" &&
    [entity.x, entity.y, entity.z, entity.health].every(Number.isFinite) && entity.health >= 0;
}
