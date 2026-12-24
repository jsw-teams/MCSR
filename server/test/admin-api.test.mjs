import test from "node:test";
import assert from "node:assert/strict";
import { McsrAdminStore, handleAdminRequest } from "../src/platform/cloudflare/admin-api.mjs";

const token = "mcsr-local-admin-test-token-0123456789";

test("admin API requires a configured bearer token and reports exact protocol adapters", async () => {
  const env = makeEnv();
  const unauthorized = await handleAdminRequest(new Request("https://mcsr.test/admin/v1/status"), env);
  assert.equal(unauthorized.status, 401);

  const response = await handleAdminRequest(adminRequest("/admin/v1/protocols"), env);
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.adapters.length, 18);
  assert.equal(result.adapters[0].gameVersion, "1.19.4");
  assert.equal(result.adapters[1].gameVersion, "1.20.1");
  assert.deepEqual(result.adapters[1].releaseVersions, ["1.20", "1.20.1"]);
  assert.equal(result.adapters[2].gameVersion, "1.20.2");
  assert.equal(result.adapters[3].gameVersion, "1.20.4");
  assert.equal(result.adapters[4].gameVersion, "1.20.6");
  assert.deepEqual(result.adapters[4].releaseVersions, ["1.20.5", "1.20.6"]);
  assert.equal(result.adapters[5].gameVersion, "1.21.1");
  assert.deepEqual(result.adapters[5].releaseVersions, ["1.21", "1.21.1"]);
  assert.equal(result.adapters[6].gameVersion, "1.21.3");
  assert.deepEqual(result.adapters[6].releaseVersions, ["1.21.2", "1.21.3"]);
  assert.equal(result.adapters[7].gameVersion, "1.21.4");
  assert.deepEqual(result.adapters[7].releaseVersions, ["1.21.4"]);
  assert.equal(result.adapters[8].gameVersion, "1.21.5");
  assert.deepEqual(result.adapters[8].releaseVersions, ["1.21.5"]);
  assert.equal(result.adapters[9].gameVersion, "1.21.6");
  assert.deepEqual(result.adapters[9].releaseVersions, ["1.21.6"]);
  assert.equal(result.adapters[10].gameVersion, "1.21.8");
  assert.deepEqual(result.adapters[10].releaseVersions, ["1.21.7", "1.21.8"]);
  assert.equal(result.adapters[11].gameVersion, "1.21.10");
  assert.deepEqual(result.adapters[11].releaseVersions, ["1.21.9", "1.21.10"]);
  assert.equal(result.adapters[12].gameVersion, "1.21.11");
  assert.deepEqual(result.adapters[12].releaseVersions, ["1.21.11"]);
});

test("admin commands persist maintenance/MOTD settings and an audit record", async () => {
  const env = makeEnv();
  const maintenanceResponse = await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "maintenance", enabled: true })
  }), env);
  assert.equal(maintenanceResponse.status, 200);

  const motdResponse = await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "motd", text: "MCSR test lobby" })
  }), env);
  assert.equal(motdResponse.status, 200);

  const status = await (await handleAdminRequest(adminRequest("/admin/v1/status"), env)).json();
  assert.equal(status.settings.maintenance, true);
  assert.equal(status.settings.motd, "MCSR test lobby");

  const audit = await (await handleAdminRequest(adminRequest("/admin/v1/audit?limit=10"), env)).json();
  assert.equal(audit.events.length, 2);
  assert.deepEqual(audit.events.map((event) => event.action), ["motd:update", "maintenance:on"]);
  assert.equal(audit.events[0].actor, "test-operator");
});

test("concurrent admin updates serialize read-modify-write and retain every audit entry", async () => {
  const env = makeEnv();
  const updates = await Promise.all([
    handleAdminRequest(adminRequest("/admin/v1/commands", {
      method: "POST", body: JSON.stringify({ type: "maintenance", enabled: true })
    }), env),
    handleAdminRequest(adminRequest("/admin/v1/commands", {
      method: "POST", body: JSON.stringify({ type: "motd", text: "Concurrent update" })
    }), env)
  ]);
  assert.deepEqual(updates.map((response) => response.status), [200, 200]);
  const status = await (await handleAdminRequest(adminRequest("/admin/v1/status"), env)).json();
  assert.equal(status.settings.maintenance, true);
  assert.equal(status.settings.motd, "Concurrent update");
  const audit = await (await handleAdminRequest(adminRequest("/admin/v1/audit?limit=10"), env)).json();
  assert.equal(audit.events.length, 2);
  assert.deepEqual(new Set(audit.events.map((event) => event.action)), new Set(["maintenance:on", "motd:update"]));
});

test("admin API rejects unsupported commands and unsafe MOTD input", async () => {
  const env = makeEnv();
  const unsupported = await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "stop" })
  }), env);
  assert.equal(unsupported.status, 400);

  const unsafeMotd = await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "motd", text: "line one\nline two" })
  }), env);
  assert.equal(unsafeMotd.status, 400);
});

test("admin API lists players, kicks online players, and explicitly saves the shared world", async () => {
  const env = makeEnv();
  const players = await (await handleAdminRequest(adminRequest("/admin/v1/players"), env)).json();
  assert.equal(players.players[0].username, "McsrTester");

  const kick = await (await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "kick", username: "McsrTester", reason: "operator test" })
  }), env)).json();
  assert.equal(kick.kicked, true);
  assert.deepEqual(env.room.kicks, [{ username: "McsrTester", reason: "operator test" }]);

  const save = await (await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "save" })
  }), env)).json();
  assert.equal(save.savedBlockOverrides, 2);
  const audit = await (await handleAdminRequest(adminRequest("/admin/v1/audit?limit=10"), env)).json();
  assert.deepEqual(audit.events.map((event) => event.action), ["world:save", "player:kick"]);
});

test("admin ban and unban commands persist case-insensitive names and audit targets", async () => {
  const env = makeEnv();
  await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "ban", username: "McsrTester" })
  }), env);
  const afterBan = await (await handleAdminRequest(adminRequest("/admin/v1/status"), env)).json();
  assert.deepEqual(afterBan.settings.bannedPlayers, ["mcsrtester"]);

  await handleAdminRequest(adminRequest("/admin/v1/commands", {
    method: "POST",
    body: JSON.stringify({ type: "unban", username: "McsrTester" })
  }), env);
  const afterUnban = await (await handleAdminRequest(adminRequest("/admin/v1/status"), env)).json();
  assert.deepEqual(afterUnban.settings.bannedPlayers, []);
  const audit = await (await handleAdminRequest(adminRequest("/admin/v1/audit?limit=10"), env)).json();
  assert.deepEqual(audit.events.map((event) => [event.action, event.username]), [
    ["player:unban", "McsrTester"], ["player:ban", "McsrTester"]
  ]);
});

function makeEnv() {
  const storage = new MemoryStorage();
  const control = new McsrAdminStore({ storage });
  const room = {
    kicks: [],
    async listPlayers() { return [{ username: "McsrTester", x: 0.5, y: 65, z: 0.5 }]; },
    async kickPlayer(username, reason) { this.kicks.push({ username, reason }); return true; },
    async saveWorld() { return { savedBlockOverrides: 2 }; },
    async getState() { return control.getState(); },
    async getStatusSnapshot() { return { settings: await control.getState(), onlinePlayers: 1 }; },
    async getAudit(limit) { return control.getAudit(limit); },
    async executeCommand(command, actor) { return control.executeCommand(command, actor); },
    async recordAction(action, actor, details) { return control.recordAction(action, actor, details); }
  };
  return {
    MCSR_ADMIN_TOKEN: token,
    MCSR_ROOM: { idFromName: () => "research", get: () => room },
    room
  };
}

function adminRequest(path, options = {}) {
  const headers = new Headers(options.headers ?? {});
  headers.set("authorization", `Bearer ${token}`);
  headers.set("x-mcsr-operator", "test-operator");
  if (options.body) headers.set("content-type", "application/json");
  return new Request(`https://mcsr.test${path}`, { ...options, headers });
}

class MemoryStorage {
  values = new Map();
  tail = Promise.resolve();
  async get(key) { return this.values.get(key); }
  async put(valueOrKey, value) {
    if (typeof valueOrKey === "string") this.values.set(valueOrKey, value);
    else for (const [key, item] of Object.entries(valueOrKey)) this.values.set(key, item);
  }
  transaction(callback) {
    const result = this.tail.then(async () => {
      const before = new Map(this.values);
      try { return await callback(this); }
      catch (error) { this.values = before; throw error; }
    });
    this.tail = result.catch(() => {});
    return result;
  }
}
