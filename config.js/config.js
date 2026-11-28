 /* Shared site config: API endpoints + helpers used by home and admin pages.
    The Worker is routed on the SAME domain (mengmeng.cc.cd/api/*), so the
    frontend calls same-origin /api/*. This keeps CORS simple and works from
    the live domain or any static mirror. For local dev on a different origin,
    set apiBase to the absolute Worker URL. */
 window.SiteConfig = {
   apiBase: '', // empty = same-origin "/api/..."
   // Fallback config used before the first admin save (so the site never breaks).
   fallback: {
     site: {
       name: 'MengMeng Games',
       tagline: '一个属于我们的迷你游戏乐园 · 随时点开，即点即玩',
       domain: 'mengmeng.cc.cd',
     },
     games: [
       { id: 'gomoku', kind: 'builtin', emoji: '🎯', name: '五子棋', desc: '经典黑白对弈，人机 / 双人，先连五子者胜。', builtin: true },
       { id: 'slither', kind: 'url', emoji: '🐍', name: '贪吃蛇', desc: '经典街机，操控贪吃蛇越吃越长，小心撞墙撞自己。', url: 'https://slither.io/' },
       { id: '2048', kind: 'url', emoji: '🔢', name: '2048', desc: '数字合并益智，滑动方向把方块合到 2048。', url: 'https://play2048.co/' },
       { id: 'flappy', kind: 'url', emoji: '🐤', name: 'Flappy 小鸟', desc: '一点即飞，穿过管道，手速与运气缺一不可。', url: 'https://flappybird.io/' },
       { id: 'kittens', kind: 'url', emoji: '🎃', name: '南瓜猫跑酷', desc: '横版闯关跑酷，收集金币躲避障碍。', url: 'https://games.turbo-squid.com/' },
     ],
     contacts: [
       { id: 'wechat', type: 'wechat-group', name: '萌萌游戏群', sub: '扫码加入微信群', qr: '' },
       { id: 'gzh', type: 'wechat-mp', name: '萌萌公众号', sub: '扫码关注公众号', qr: '' },
     ],
   },
 };

 // Load public site config from the Worker; fall back to built-in config on error.
 window.loadSiteConfig = async function () {
   try {
     const res = await fetch(SiteConfig.apiBase + '/api/config');
     if (!res.ok) throw new Error('bad status ' + res.status);
     const data = await res.json();
     if (data && data.site) return data;
     throw new Error('missing site');
   } catch (e) {
     // Mirror the fallback so admin edits always have a sane baseline.
     const clone = JSON.parse(JSON.stringify(SiteConfig.fallback));
     console.warn('Using fallback config:', e.message || e);
     return clone;
   }
 };

 // Simple toast helper.
 window.toast = function (msg) {
   let el = document.querySelector('.toast');
   if (!el) {
     el = document.createElement('div');
     el.className = 'toast';
     el.setAttribute('role', 'status');
     el.style.cssText = 'position:fixed;left:50%;bottom:30px;transform:translateX(-50%);' +
       'background:#141d33;color:#eef2ff;border:1px solid rgba(34,211,238,0.4);padding:12px 18px;' +
       'border-radius:10px;font-size:0.9rem;z-index:200;opacity:0;transition:opacity .25s ease, transform .25s ease;';
     document.body.appendChild(el);
   }
   el.textContent = msg;
   el.style.opacity = '1';
   el.style.transform = 'translateX(-50%) translateY(0)';
   clearTimeout(el._t);
   el._t = setTimeout(function () {
     el.style.opacity = '0';
     el.style.transform = 'translateX(-50%) translateY(8px)';
   }, 2200);
 };
