export const ADMIN_UI_HTML = String.raw`<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>MCSR 管理终端</title>
  <style>
    :root{color-scheme:dark;font:15px/1.45 ui-monospace,SFMono-Regular,Consolas,monospace;background:#0a0f14;color:#d5e4ec}
    *{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(circle at 80% 0,#152731 0,transparent 35%),#0a0f14}
    main{max-width:1120px;margin:auto;padding:24px}header{display:flex;justify-content:space-between;align-items:center;gap:16px;border-bottom:1px solid #24333d;padding:4px 0 20px}
    h1{font-size:20px;margin:0;color:#7be0b2}small,.muted{color:#7f95a2}.pill{border:1px solid #355365;border-radius:999px;padding:5px 10px;color:#9ce7d0}
    .connect,.grid{display:grid;gap:12px}.connect{grid-template-columns:minmax(220px,1fr) minmax(220px,1fr) auto;align-items:end;margin:20px 0}
    .grid{grid-template-columns:minmax(300px,1.4fr) minmax(280px,.8fr)}section{background:#101820;border:1px solid #23343e;border-radius:10px;padding:16px}
    label{display:block;color:#91a7b2;font-size:12px;margin:0 0 6px}input,button{font:inherit;color:inherit;background:#0b1218;border:1px solid #2b424f;border-radius:6px;padding:9px 11px}
    input{width:100%}button{cursor:pointer;background:#163126;border-color:#2d6a50;color:#a8f0c8}button:hover{background:#1b4232}button.secondary{background:#14212a;border-color:#344b59;color:#b4c5cf}
    .toolbar{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.terminal{height:390px;overflow:auto;background:#070b0f;border:1px solid #1c2a32;border-radius:6px;padding:12px;white-space:pre-wrap;word-break:break-word;color:#a9d8c3}
    .command{display:flex;gap:8px;margin-top:10px}.command input{flex:1}.players{display:grid;gap:8px}.player{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px;border-bottom:1px solid #21313a}.player span{word-break:break-all}
    .hint{font-size:12px;color:#8499a5;margin:10px 0 0}.danger{color:#ffc18f}@media(max-width:760px){main{padding:14px}.connect,.grid{grid-template-columns:1fr}header{align-items:flex-start;flex-direction:column}.terminal{height:300px}}
  </style>
</head>
<body>
  <main>
    <header><div><h1>MCSR / 管理终端</h1><small>单房间 Durable Object · HTTPS 管理 API</small></div><span id="connection" class="pill">未连接</span></header>
    <section class="connect">
      <div><label for="endpoint">API 地址</label><input id="endpoint" autocomplete="url"></div>
      <div><label for="token">管理员令牌</label><input id="token" type="password" autocomplete="current-password"></div>
      <button id="connect">连接</button>
    </section>
    <div class="grid">
      <section>
        <div class="toolbar">
          <button class="secondary" data-command="status">状态</button>
          <button class="secondary" data-command="players">玩家</button>
          <button class="secondary" data-command="audit">审计</button>
          <button class="secondary" data-command="save">保存世界</button>
          <button class="secondary" data-command="maintenance on">维护开启</button>
          <button class="secondary" data-command="maintenance off">维护关闭</button>
        </div>
        <div id="terminal" class="terminal" aria-live="polite">MCSR 管理终端就绪。
输入 help 查看命令。管理令牌只保存在当前标签页的 sessionStorage。</div>
        <form id="command-form" class="command"><input id="command" aria-label="管理命令" placeholder="mcsr> players" autocomplete="off"><button>执行</button></form>
        <p class="hint">命令：status, protocols, players, audit [limit], kick &lt;玩家&gt; [原因], ban &lt;玩家&gt;, unban &lt;玩家&gt;, maintenance on|off, motd &lt;文字&gt;, save</p>
      </section>
      <section><h2>在线玩家</h2><div id="players" class="players"><span class="muted">连接后读取</span></div><p class="hint danger">所有写操作由服务端校验并写入审计记录。</p></section>
    </div>
  </main>
  <script>
    const endpoint = document.querySelector('#endpoint');
    const token = document.querySelector('#token');
    const terminal = document.querySelector('#terminal');
    const commandInput = document.querySelector('#command');
    const playersView = document.querySelector('#players');
    const badge = document.querySelector('#connection');
    endpoint.value = location.origin;
    endpoint.readOnly = true;
    token.value = sessionStorage.getItem('mcsr-admin-token') || '';

    function write(value, prefix='') {
      terminal.textContent += '\n' + prefix + (typeof value === 'string' ? value : JSON.stringify(value, null, 2));
      terminal.scrollTop = terminal.scrollHeight;
    }
    function setConnected(value) {
      badge.textContent = value ? '已连接' : '未连接';
      badge.style.color = value ? '#9ce7d0' : '#f1b59f';
    }
    async function api(path, options={}) {
      const target = new URL(endpoint.value.trim(), location.origin);
      if (target.origin !== location.origin || target.pathname !== '/' || target.search || target.hash) {
        throw new Error('管理终端只向当前 WebUI 来源提交令牌。');
      }
      const response = await fetch(location.origin + path, {
        ...options,
        headers: { authorization: 'Bearer ' + token.value.trim(), 'content-type': 'application/json', ...(options.headers || {}) },
        cache: 'no-store'
      });
      const result = await response.json().catch(() => ({ error: '无法读取 API 响应' }));
      if (!response.ok) throw new Error((result && result.error) || ('HTTP ' + response.status));
      return result;
    }
    async function refreshPlayers() {
      const result = await api('/admin/v1/players');
      playersView.replaceChildren();
      if (!result.players.length) { playersView.textContent = '当前没有玩家在线。'; return result; }
      for (const player of result.players) {
        const row = document.createElement('div'); row.className = 'player';
        const label = document.createElement('span'); label.textContent = player.username + '  (' + player.x.toFixed(1) + ', ' + player.y.toFixed(1) + ', ' + player.z.toFixed(1) + ')';
        const kick = document.createElement('button'); kick.className = 'secondary'; kick.textContent = '踢出';
        kick.addEventListener('click', () => runCommand('kick ' + player.username + ' 从管理面板移出'));
        row.append(label, kick); playersView.append(row);
      }
      return result;
    }
    async function runCommand(line) {
      const raw = line.trim(); if (!raw) return;
      write('mcsr> ' + raw);
      const lower = raw.toLowerCase();
      try {
        if (lower === 'help') { write('status | protocols | players | audit [limit] | kick <player> [reason] | ban <player> | unban <player> | maintenance on|off | motd <text> | save'); return; }
        let result;
        if (['status','protocols','players'].includes(lower)) result = await api('/admin/v1/' + lower);
        else if (lower === 'audit' || lower.startsWith('audit ')) result = await api('/admin/v1/audit?limit=' + encodeURIComponent(raw.split(/\s+/)[1] || '100'));
        else {
          let body; const parts = raw.split(/\s+/); const action = parts[0].toLowerCase();
          if (action === 'save' && parts.length === 1) body = {type:'save'};
          else if (action === 'kick' && parts.length >= 2) body = {type:'kick', username:parts[1], reason:parts.slice(2).join(' ') || undefined};
          else if ((action === 'ban' || action === 'unban') && parts.length === 2) body = {type:action, username:parts[1]};
          else if (action === 'maintenance' && ['on','off'].includes(parts[1])) body = {type:'maintenance', enabled:parts[1] === 'on'};
          else if (action === 'motd' && raw.length > 5) body = {type:'motd', text:raw.slice(5).trim()};
          else throw new Error('命令格式无效；输入 help 查看用法。');
          result = await api('/admin/v1/commands', {method:'POST', body:JSON.stringify(body)});
        }
        setConnected(true); write(result);
        if (lower === 'players' || lower.startsWith('kick ') || lower.startsWith('ban ')) await refreshPlayers();
      } catch (error) { setConnected(false); write(error.message, 'ERROR: '); }
    }
    document.querySelector('#connect').addEventListener('click', async () => {
      sessionStorage.setItem('mcsr-admin-token', token.value.trim());
      await runCommand('status');
      await refreshPlayers().catch(error => write(error.message, 'ERROR: '));
    });
    document.querySelectorAll('[data-command]').forEach(button => button.addEventListener('click', () => runCommand(button.dataset.command)));
    document.querySelector('#command-form').addEventListener('submit', event => { event.preventDefault(); const line = commandInput.value; commandInput.value = ''; runCommand(line); });
    if (token.value) setConnected(false);
  </script>
</body>
</html>`;
