/* 素履 SUULY · 本地配置存储
   前台与后台共用：数据保存在浏览器 localStorage，默认值来自 data.js。
   生产环境可将此层替换为 API（如 Cloudflare Worker + D1），接口保持不变。 */
(function () {
  var KEY = 'suuly_site_config_v1';

  function deepClone(o) { return JSON.parse(JSON.stringify(o)); }

  function defaults() {
    return deepClone(window.SuulyDefaults || {
      site: {}, hero: {}, story: {}, slides: [], products: [], services: [], contacts: []
    });
  }

  function merge(base, override) {
    var out = deepClone(base);
    Object.keys(out).forEach(function (k) {
      if (override && override[k] !== undefined) out[k] = override[k];
    });
    return out;
  }

  window.SuulyStore = {
    load: function () {
      var raw = null;
      try { raw = localStorage.getItem(KEY); } catch (e) {}
      if (!raw) return defaults();
      try {
        var override = JSON.parse(raw);
        return merge(defaults(), override);
      } catch (e) {
        return defaults();
      }
    },
    save: function (cfg) {
      localStorage.setItem(KEY, JSON.stringify(cfg));
      return cfg;
    },
    reset: function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      return defaults();
    },
    get KEY() { return KEY; }
  };
})();
