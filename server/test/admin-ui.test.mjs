import test from "node:test";
import assert from "node:assert/strict";
import { ADMIN_UI_HTML } from "../src/platform/cloudflare/admin-ui.mjs";

test("admin WebUI provides an authenticated terminal and common player/world controls", () => {
  assert.match(ADMIN_UI_HTML, /type="password"/);
  assert.match(ADMIN_UI_HTML, /sessionStorage\.setItem\('mcsr-admin-token'/);
  assert.match(ADMIN_UI_HTML, /endpoint\.readOnly = true/);
  assert.match(ADMIN_UI_HTML, /target\.origin !== location\.origin/);
  assert.doesNotMatch(ADMIN_UI_HTML, /localStorage/);
  for (const command of ["status", "players", "audit", "kick", "ban", "unban", "maintenance", "motd", "save"]) {
    assert.ok(ADMIN_UI_HTML.includes(command), `UI should expose ${command}`);
  }
});
