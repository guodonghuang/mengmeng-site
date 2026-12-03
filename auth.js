/* 素履 SUULY · 本地管理员鉴权（演示方案）
   - 账号密码散列（SHA-256, Web Crypto）存于 localStorage
   - 首次使用：默认 admin / admin123，登录即可（自动散列入库）
   - 登录态存 sessionStorage；修改密码需校验当前密码
   生产环境建议替换为服务端鉴权（JWT/Session），接口形保持不变。 */
(function () {
  var CRED_KEY = 'suuly_admin_cred_v1';
  var SESSION_KEY = 'suuly_admin_session';
  var DEFAULT_USER = 'admin';
  var DEFAULT_PASS = 'admin123';

  function sha256(text) {
    var enc = new TextEncoder();
    return crypto.subtle.digest('SHA-256', enc.encode(text)).then(function (buf) {
      var bytes = new Uint8Array(buf);
      var hex = '';
      bytes.forEach(function (b) { hex += b.toString(16).padStart(2, '0'); });
      return hex;
    });
  }

  function getCred() {
    try { return JSON.parse(localStorage.getItem(CRED_KEY) || 'null'); } catch (e) { return null; }
  }
  function setCred(c) { localStorage.setItem(CRED_KEY, JSON.stringify(c)); }

  // 说明：login / changePassword 返回 Promise（true / {ok,reason}），调用方需 await。
  window.SuulyAuth = {
    isLoggedIn: function () {
      return !!sessionStorage.getItem(SESSION_KEY);
    },
    login: function (user, pass) {
      var cred = getCred();
      if (!cred) {
        // 首次使用：校验默认账号，通过后把散列凭据入库
        if (user !== DEFAULT_USER || pass !== DEFAULT_PASS) return Promise.resolve(false);
        return sha256(DEFAULT_USER + ':' + DEFAULT_PASS).then(function (h) {
          setCred({ user: DEFAULT_USER, hash: h });
          sessionStorage.setItem(SESSION_KEY, '1');
          return true;
        });
      }
      // 已散列：比对散列
      return sha256(user + ':' + pass).then(function (h) {
        var ok = h === cred.hash;
        if (ok) sessionStorage.setItem(SESSION_KEY, '1');
        return ok;
      });
    },
    logout: function () {
      sessionStorage.removeItem(SESSION_KEY);
    },
    changePassword: function (current, next) {
      var cred = getCred();
      if (!cred) return Promise.resolve({ ok: false, reason: '尚未初始化账号' });
      return sha256(cred.user + ':' + current).then(function (h) {
        if (h !== cred.hash) return { ok: false, reason: '当前密码不正确' };
        return sha256(cred.user + ':' + next).then(function (h2) {
          setCred({ user: cred.user, hash: h2 });
          return { ok: true };
        });
      });
    },
    // 重置为默认账号 admin / admin123（仅演示方案；生产环境应由服务端强制重置）
    resetToDefault: function () {
      return sha256(DEFAULT_USER + ':' + DEFAULT_PASS).then(function (h) {
        setCred({ user: DEFAULT_USER, hash: h });
        try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
        return { ok: true, user: DEFAULT_USER, password: DEFAULT_PASS };
      });
    }
  };
})();
