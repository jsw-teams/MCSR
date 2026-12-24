const EDITIONS = new Set(["java", "bedrock"]);

export class ProtocolRegistry {
  #adapters = new Map();

  register(adapter) {
    validateAdapter(adapter);
    const key = makeKey(adapter.edition, adapter.protocolVersion);
    if (this.#adapters.has(key)) throw new Error(`protocol adapter already registered: ${key}`);
    const normalized = Object.freeze({
      edition: adapter.edition,
      gameVersion: adapter.gameVersion,
      protocolVersion: adapter.protocolVersion,
      releaseVersions: Object.freeze([...(adapter.releaseVersions ?? [adapter.gameVersion])]),
      transports: Object.freeze([...adapter.transports]),
      capabilities: Object.freeze({ ...adapter.capabilities })
    });
    this.#adapters.set(key, normalized);
    return normalized;
  }

  resolve(edition, protocolVersion) {
    if (!EDITIONS.has(edition) || !Number.isInteger(protocolVersion)) return null;
    return this.#adapters.get(makeKey(edition, protocolVersion)) ?? null;
  }

  list() {
    return [...this.#adapters.values()].sort((left, right) =>
      left.edition.localeCompare(right.edition) || left.protocolVersion - right.protocolVersion
    );
  }
}

export const protocolRegistry = new ProtocolRegistry();

// Java 1.20.1 currently has a native login, flat-world, movement and block-edit path.
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.20.1",
  protocolVersion: 763,
  releaseVersions: ["1.20", "1.20.1"],
  transports: ["tcp", "websocket"],
  capabilities: { status: true, login: true, play: true }
});

function validateAdapter(adapter) {
  if (!adapter || typeof adapter !== "object") throw new TypeError("adapter must be an object");
  if (!EDITIONS.has(adapter.edition)) throw new TypeError("edition must be java or bedrock");
  if (typeof adapter.gameVersion !== "string" || adapter.gameVersion.length === 0) {
    throw new TypeError("gameVersion is required");
  }
  if (adapter.releaseVersions !== undefined && (!Array.isArray(adapter.releaseVersions) ||
      adapter.releaseVersions.length === 0 ||
      adapter.releaseVersions.some((version) => typeof version !== "string" || version.length === 0))) {
    throw new TypeError("releaseVersions must be a non-empty array of version strings");
  }
  if (!Number.isInteger(adapter.protocolVersion) || adapter.protocolVersion < 0) {
    throw new TypeError("protocolVersion must be a non-negative integer");
  }
  if (!Array.isArray(adapter.transports) || adapter.transports.length === 0 ||
      adapter.transports.some((transport) => typeof transport !== "string" || transport.length === 0)) {
    throw new TypeError("at least one transport is required");
  }
  if (!adapter.capabilities || typeof adapter.capabilities !== "object" || Array.isArray(adapter.capabilities)) {
    throw new TypeError("capabilities must be an object");
  }
}

function makeKey(edition, protocolVersion) {
  return `${edition}:${protocolVersion}`;
}
