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
      transports: Object.freeze([...adapter.transports])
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

protocolRegistry.register({
  edition: "java",
  gameVersion: "1.7.5",
  protocolVersion: 4,
  releaseVersions: ["1.7.2", "1.7.3", "1.7.4", "1.7.5"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.7.10",
  protocolVersion: 5,
  releaseVersions: ["1.7.6", "1.7.7", "1.7.8", "1.7.9", "1.7.10"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.8.9",
  protocolVersion: 47,
  releaseVersions: ["1.8", "1.8.1", "1.8.2", "1.8.3", "1.8.4", "1.8.5", "1.8.6", "1.8.7", "1.8.8", "1.8.9"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.9",
  protocolVersion: 107,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.9.1",
  protocolVersion: 108,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.9.2",
  protocolVersion: 109,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.9.4",
  protocolVersion: 110,
  releaseVersions: ["1.9.3", "1.9.4"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.10.2",
  protocolVersion: 210,
  releaseVersions: ["1.10", "1.10.1", "1.10.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.11",
  protocolVersion: 315,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.11.2",
  protocolVersion: 316,
  releaseVersions: ["1.11.1", "1.11.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.12",
  protocolVersion: 335,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.12.1",
  protocolVersion: 338,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.12.2",
  protocolVersion: 340,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.13",
  protocolVersion: 393,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.13.1",
  protocolVersion: 401,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.13.2",
  protocolVersion: 404,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.14",
  protocolVersion: 477,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.14.1",
  protocolVersion: 480,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.14.2",
  protocolVersion: 485,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.14.3",
  protocolVersion: 490,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.14.4",
  protocolVersion: 498,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.15",
  protocolVersion: 573,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.15.1",
  protocolVersion: 575,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.15.2",
  protocolVersion: 578,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.16",
  protocolVersion: 735,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.16.1",
  protocolVersion: 736,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.16.2",
  protocolVersion: 751,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.16.3",
  protocolVersion: 753,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.16.5",
  protocolVersion: 754,
  releaseVersions: ["1.16.4", "1.16.5"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.17",
  protocolVersion: 755,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.17.1",
  protocolVersion: 756,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.18.1",
  protocolVersion: 757,
  releaseVersions: ["1.18", "1.18.1"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.18.2",
  protocolVersion: 758,
  releaseVersions: ["1.18.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.19",
  protocolVersion: 759,
  releaseVersions: ["1.19"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.19.2",
  protocolVersion: 760,
  releaseVersions: ["1.19.1", "1.19.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.19.3",
  protocolVersion: 761,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.19.4",
  protocolVersion: 762,
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.20.1",
  protocolVersion: 763,
  releaseVersions: ["1.20", "1.20.1"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.20.2",
  protocolVersion: 764,
  releaseVersions: ["1.20.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.20.4",
  protocolVersion: 765,
  releaseVersions: ["1.20.3", "1.20.4"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.20.6",
  protocolVersion: 766,
  releaseVersions: ["1.20.5", "1.20.6"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.1",
  protocolVersion: 767,
  releaseVersions: ["1.21", "1.21.1"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.3",
  protocolVersion: 768,
  releaseVersions: ["1.21.2", "1.21.3"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.4",
  protocolVersion: 769,
  releaseVersions: ["1.21.4"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.5",
  protocolVersion: 770,
  releaseVersions: ["1.21.5"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.6",
  protocolVersion: 771,
  releaseVersions: ["1.21.6"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.8",
  protocolVersion: 772,
  releaseVersions: ["1.21.7", "1.21.8"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.10",
  protocolVersion: 773,
  releaseVersions: ["1.21.9", "1.21.10"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "1.21.11",
  protocolVersion: 774,
  releaseVersions: ["1.21.11"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "26.1.2",
  protocolVersion: 775,
  releaseVersions: ["26.1", "26.1.1", "26.1.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "26.2",
  protocolVersion: 776,
  releaseVersions: ["26.2"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "26.3",
  protocolVersion: 777,
  releaseVersions: ["26.3"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "26.4",
  protocolVersion: 778,
  releaseVersions: ["26.4"],
  transports: ["tcp", "websocket"],
});
protocolRegistry.register({
  edition: "java",
  gameVersion: "26.4.1",
  protocolVersion: 779,
  releaseVersions: ["26.4.1"],
  transports: ["tcp", "websocket"],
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
}

function makeKey(edition, protocolVersion) {
  return `${edition}:${protocolVersion}`;
}
