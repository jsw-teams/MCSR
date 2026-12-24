import { protocolRegistry } from "../../core/protocol-registry.mjs";

export async function handleAdminRequest(request, env) {
  const configuredToken = env.MCSR_ADMIN_TOKEN;
  if (typeof configuredToken !== "string" || configuredToken.length < 32) {
    return json({ error: "admin API is not configured" }, 503);
  }
  if (!constantTimeEqual(request.headers.get("Authorization") ?? "", `Bearer ${configuredToken}`)) {
    return json({ error: "unauthorized" }, 401);
  }

  const url = new URL(request.url);
  if (url.pathname === "/admin/v1/protocols" && request.method === "GET") {
    return json({ adapters: protocolRegistry.list() });
  }

  const room = getRoom(env);
  if (url.pathname === "/admin/v1/status" && request.method === "GET") {
    const status = await room.getStatusSnapshot();
    return json({ runtime: "mcsr", protocols: protocolRegistry.list(), settings: status.settings, onlinePlayers: status.onlinePlayers });
  }
  if (url.pathname === "/admin/v1/audit" && request.method === "GET") {
    const limit = clampInteger(Number.parseInt(url.searchParams.get("limit") ?? "100", 10), 1, 500, 100);
    return json({ events: await room.getAudit(limit) });
  }
  if (url.pathname === "/admin/v1/commands" && request.method === "POST") {
    let body;
    try { body = await request.json(); } catch { return json({ error: "JSON body required" }, 400); }
    const actor = sanitizeActor(request.headers.get("x-mcsr-operator"));
    try {
      if (body.type === "kick") {
        const username = normalizePlayerName(body.username);
        const kicked = await room.kickPlayer(username, sanitizeReason(body.reason));
        const event = await room.recordAction("player:kick", actor, { username, kicked });
        return json({ ok: true, kicked, event });
      }
      if (body.type === "save") {
        const result = await room.saveWorld();
        const event = await room.recordAction("world:save", actor, result);
        return json({ ok: true, ...result, event });
      }
      if (body.type === "ban" || body.type === "unban") {
        body.username = normalizePlayerName(body.username);
      }
      const result = await room.executeCommand(body, actor);
      if (body.type === "ban") {
        result.kicked = await room.kickPlayer(body.username, "Banned by an operator");
      }
      return json(result);
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : "invalid command" }, 400);
    }
  }
  if (url.pathname === "/admin/v1/players" && request.method === "GET") {
    try { return json({ players: await getRoom(env).listPlayers() }); }
    catch { return json({ error: "player room is unavailable" }, 503); }
  }
  return json({ error: "not found" }, 404);
}

function getRoom(env) {
  const id = env.MCSR_ROOM.idFromName("research");
  return env.MCSR_ROOM.get(id);
}

export class McsrAdminStore {
  constructor(ctx) {
    this.ctx = ctx;
  }

  async getState() {
    const stored = await this.ctx.storage.get("settings") ?? {};
    return { ...defaultSettings(), ...stored, bannedPlayers: Array.isArray(stored.bannedPlayers) ? stored.bannedPlayers : [] };
  }

  async getAudit(limit = 100) {
    const events = await this.ctx.storage.get("audit") ?? [];
    return events.slice(-limit).reverse();
  }

  async executeCommand(command, actor = "admin-api") {
    if (!command || typeof command !== "object" || Array.isArray(command)) {
      throw new TypeError("command must be an object");
    }
    return this.ctx.storage.transaction(async (txn) => {
      const stored = await txn.get("settings") ?? {};
      const current = { ...defaultSettings(), ...stored,
        bannedPlayers: Array.isArray(stored.bannedPlayers) ? stored.bannedPlayers : [] };
      let settings;
      let action;
      if (command.type === "maintenance" && typeof command.enabled === "boolean") {
        settings = { ...current, maintenance: command.enabled };
        action = `maintenance:${command.enabled ? "on" : "off"}`;
      } else if (command.type === "motd" && typeof command.text === "string") {
        const text = command.text.trim();
        if (text.length < 1 || text.length > 96 || /[\r\n\u0000-\u001f]/.test(text)) {
          throw new TypeError("motd must be 1–96 printable characters");
        }
        settings = { ...current, motd: text };
        action = "motd:update";
      } else if ((command.type === "ban" || command.type === "unban") && typeof command.username === "string") {
        const username = normalizePlayerName(command.username).toLowerCase();
        const bannedPlayers = new Set(current.bannedPlayers);
        if (command.type === "ban") bannedPlayers.add(username);
        else bannedPlayers.delete(username);
        settings = { ...current, bannedPlayers: [...bannedPlayers].sort() };
        action = `player:${command.type}`;
      } else {
        throw new TypeError("supported commands: maintenance, motd, ban, unban");
      }

      settings.updatedAt = new Date().toISOString();
      const details = command.type === "ban" || command.type === "unban"
        ? { username: normalizePlayerName(command.username) }
        : {};
      const event = { at: settings.updatedAt, actor, action, ...details };
      const audit = await txn.get("audit") ?? [];
      audit.push(event);
      await txn.put({ settings, audit: audit.slice(-500) });
      return { ok: true, settings, event };
    });
  }

  async recordAction(action, actor = "admin-api", details = {}) {
    return this.ctx.storage.transaction(async (txn) => {
      const event = { at: new Date().toISOString(), actor, action, ...details };
      const audit = await txn.get("audit") ?? [];
      audit.push(event);
      await txn.put("audit", audit.slice(-500));
      return event;
    });
  }
}

function defaultSettings() {
  return {
    maintenance: false,
    motd: "MCSR serverless research runtime",
    bannedPlayers: [],
    updatedAt: null
  };
}

function normalizePlayerName(value) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_]{1,16}$/.test(value)) {
    throw new TypeError("username must be 1–16 letters, numbers, or underscores");
  }
  return value;
}

function sanitizeReason(value) {
  if (value === undefined) return "Kicked by an operator";
  if (typeof value !== "string" || value.length < 1 || value.length > 120 || /[\r\n\u0000-\u001f]/.test(value)) {
    throw new TypeError("reason must be 1–120 printable characters");
  }
  return value;
}

function constantTimeEqual(left, right) {
  const encoder = new TextEncoder();
  const a = encoder.encode(left);
  const b = encoder.encode(right);
  let difference = a.length ^ b.length;
  const count = Math.max(a.length, b.length);
  for (let index = 0; index < count; index++) difference |= (a[index % (a.length || 1)] ?? 0) ^ (b[index % (b.length || 1)] ?? 0);
  return difference === 0;
}

function sanitizeActor(value) {
  if (typeof value !== "string") return "admin-api";
  return value.replace(/[^A-Za-z0-9_.@-]/g, "_").slice(0, 64) || "admin-api";
}

function clampInteger(value, minimum, maximum, fallback) {
  return Number.isInteger(value) ? Math.min(maximum, Math.max(minimum, value)) : fallback;
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });
}
