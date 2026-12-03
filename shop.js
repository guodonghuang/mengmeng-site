/* 素履 SUULY · 前台商城渲染：读取 SuulyStore 配置，渲染首页图文/商品/服务/联系方式 */
(function () {
  var store = window.SuulyStore;
  var cfg = store.load();
  var activeCat = 'all';

  // 品牌名（header/footer）
  document.querySelectorAll('[data-brand]').forEach(function (el) {
    el.textContent = '';
    var parts = (cfg.site.name || '素履 SUULY').split(' ');
    el.textContent = parts[0] || '素履';
    var em = document.createElement('em');
    em.textContent = parts.slice(1).join(' ') || 'SUULY';
    el.appendChild(em);
  });

  // hero 文案
  var hero = cfg.hero || {};
  if (hero.image) document.getElementById('heroImg').src = hero.image;
  if (hero.eyebrow) document.querySelector('[data-hero-eyebrow]').textContent = hero.eyebrow;
  if (hero.title) document.querySelector('[data-hero-title]').textContent = hero.title;
  if (hero.tagline) document.querySelector('[data-hero-tagline]').textContent = hero.tagline;

  // 品牌故事
  var storyImg = document.getElementById('storyImg');
  if (cfg.story && cfg.story.image) storyImg.src = cfg.story.image;
  if (cfg.site.storyTitle) document.querySelector('[data-story-title]').textContent = cfg.site.storyTitle;
  if (cfg.site.storyText) document.querySelector('[data-story-text]').textContent = cfg.site.storyText;

  // 页脚版权
  if (cfg.site.copyright) document.querySelector('[data-copyright]').textContent = cfg.site.copyright;

  // 轮播
  function renderCarousel() {
    var box = document.getElementById('carousel');
    box.innerHTML = '';
    (cfg.slides || []).forEach(function (s, i) {
      var item = document.createElement('div');
      item.className = 'slide' + (i === 0 ? ' active' : '');
      item.innerHTML = '<img src="' + esc(s.img) + '" alt="' + esc(s.caption || '轮播图') + '" loading="lazy" />';
      if (s.caption) {
        var cap = document.createElement('figcaption');
        cap.textContent = s.caption;
        item.appendChild(cap);
      }
      box.appendChild(item);
    });
    if (!(cfg.slides || []).length) box.innerHTML = '';

    // 简单自动轮播（3s）
    var slides = Array.prototype.slice.call(box.querySelectorAll('.slide'));
    if (slides.length > 1) {
      var idx = 0;
      // 轮播指示点
      var dotsBox = document.getElementById('carouselDots');
      if (dotsBox) {
        dotsBox.innerHTML = '';
        slides.forEach(function (_, di) {
          var d = document.createElement('button');
          d.className = 'dot' + (di === 0 ? ' active' : '');
          d.setAttribute('aria-label', '第 ' + (di + 1) + ' 张轮播图');
          dotsBox.appendChild(d);
        });
        dotsBox.querySelectorAll('.dot').forEach(function (d, di) {
          d.onclick = function () { goTo(di); };
        });
      }
      setInterval(function () {
        goTo((idx + 1) % slides.length);
      }, 3000);
      function goTo(n) {
        slides[idx].classList.remove('active');
        idx = n;
        slides[idx].classList.add('active');
        if (dotsBox) {
          dotsBox.querySelectorAll('.dot').forEach(function (d, di) {
            d.classList.toggle('active', di === idx);
          });
        }
      }
    }
  }

  // 分类 tabs
  function renderTabs() {
    var box = document.getElementById('filterTabs');
    var cats = [
      { key: 'all', label: '全部' },
      { key: 'socks', label: '袜子' },
      { key: 'underwear', label: '内衣' },
      { key: 'both', label: '袜子·内衣' }
    ];
    box.innerHTML = '';
    cats.forEach(function (c) {
      var b = document.createElement('button');
      b.className = 'tab' + (c.key === activeCat ? ' active' : '');
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', c.key === activeCat ? 'true' : 'false');
      b.textContent = c.label;
      b.dataset.key = c.key;
      b.onclick = function () {
        activeCat = c.key;
        box.querySelectorAll('.tab').forEach(function (t) {
          var on = t.dataset.key === activeCat;
          t.classList.toggle('active', on);
          t.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        renderProducts();
      };
      box.appendChild(b);
    });
  }

  // 商品网格
  function renderProducts() {
    var grid = document.getElementById('productGrid');
    grid.innerHTML = '';
    var list = (cfg.products || []).filter(function (p) {
      return activeCat === 'all' ? true : p.cat === activeCat;
    });
    if (!list.length) {
      grid.innerHTML = '<p class="muted">该分类暂无商品，欢迎去后台添加。</p>';
      return;
    }
    list.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML =
        '<div class="p-img"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy" />' +
          (p.tag ? '<span class="p-tag">' + esc(p.tag) + '</span>' : '') +
        '</div>' +
        '<div class="p-body">' +
          '<div class="p-name"></div>' +
          '<div class="p-desc"></div>' +
          '<div class="p-foot"><span class="p-price">¥' + esc(p.price) + '</span>' +
          '<button class="btn btn-primary btn-sm">加入购物袋</button></div>' +
        '</div>';
      card.querySelector('.p-name').textContent = p.name || '';
      card.querySelector('.p-desc').textContent = p.desc || '';
      var catLabel = { socks: '袜子', underwear: '内衣', both: '袜子·内衣' }[p.cat] || p.cat || '';
      card.classList.add('cat-' + (p.cat || 'socks'));
      card.setAttribute('data-cat', catLabel);
      grid.appendChild(card);
    });
  }

  // 服务
  function renderServices() {
    var grid = document.getElementById('serviceGrid');
    grid.innerHTML = '';
    (cfg.services || []).forEach(function (s) {
      var el = document.createElement('div');
      el.className = 'service-item';
      el.innerHTML = '<div class="s-icon" aria-hidden="true"></div><div class="s-title"></div><div class="s-desc"></div>';
      el.querySelector('.s-icon').textContent = s.icon || '✓';
      el.querySelector('.s-title').textContent = s.title || '';
      el.querySelector('.s-desc').textContent = s.desc || '';
      grid.appendChild(el);
    });
  }

  // 联系方式二维码
  function renderContacts() {
    var box = document.getElementById('qrcodes');
    box.innerHTML = '';
    (cfg.contacts || []).forEach(function (c) {
      var item = document.createElement('div');
      item.className = 'qrcode-item';
      var qrInner = c.qr
        ? '<img src="' + esc(c.qr) + '" alt="' + esc(c.name || '二维码') + '" loading="lazy" referrerpolicy="no-referrer" />'
        : '<div class="qr-placeholder">二维码<br>待配置</div>';
      item.innerHTML = '<div class="qr">' + qrInner + '</div><div class="name"></div><div class="sub"></div>';
      item.querySelector('.name').textContent = c.name || '';
      item.querySelector('.sub').textContent = c.sub || '';
      box.appendChild(item);
    });
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  renderCarousel();
  renderTabs();
  renderProducts();
  renderServices();
  renderContacts();
})();
