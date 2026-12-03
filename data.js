/* 素履 SUULY · 出厂默认配置（商城图文数据）
   后台修改会写入 localStorage 覆盖此默认值；“恢复默认”可回到这份数据。 */
(function () {
  var img = function (n) {
    // 占位图服务，可按需替换为自有 CDN 地址
    return 'https://picsum.photos/seed/' + n + '/640/800';
  };

  window.SuulyDefaults = {
    site: {
      name: '素履 SUULY',
      tagline: '柔软，从贴身开始',
      domain: 'suuly.example',
      storyTitle: '贴身的分寸感',
      storyText: '我们相信好的基础衣物应当安静、合身、经得起日常。素履 SUULY 专注袜子与内衣两条产品线，以克制的配色与亲肤面料，陪你走过每一个日常。每一件都可被认真洗涤，也能被久穿不厌。',
      copyright: '© 2026 素履 SUULY · 柔软，从贴身开始'
    },
    hero: {
      image: img('suuly-hero'),
      eyebrow: 'NEW SEASON',
      title: '柔软，从贴身开始',
      tagline: '袜子与内衣系列 · 简约剪裁 · 亲肤面料'
    },
    story: { image: img('suuly-story') },
    slides: [
      { id: 'i_1', img: img('suuly-slide-1'), caption: '纯棉基础袜 · 上新' },
      { id: 'i_2', img: img('suuly-slide-2'), caption: '无痕内衣 · 轻装出行' },
      { id: 'i_3', img: img('suuly-slide-3'), caption: '秋冬加厚系列' }
    ],
    products: [
      { id: 'p_1', name: '纯棉基础短袜', price: '29', cat: 'socks', tag: '热卖', img: img('suuly-p1'), desc: '精梳棉，四季通用' },
      { id: 'p_2', name: '中筒罗纹袜', price: '39', cat: 'socks', tag: '新款', img: img('suuly-p2'), desc: '罗纹织法，回弹贴合' },
      { id: 'p_3', name: '加绒保暖袜', price: '49', cat: 'socks', tag: '', img: img('suuly-p3'), desc: '秋冬加厚，亲肤不痒' },
      { id: 'p_4', name: '无痕背心式内衣', price: '79', cat: 'underwear', tag: '热卖', img: img('suuly-p4'), desc: '轻弹无痕，日常通勤' },
      { id: 'p_5', name: '棉质中腰内裤 3 件装', price: '89', cat: 'underwear', tag: '', img: img('suuly-p5'), desc: '100% 精梳棉，透气贴身' },
      { id: 'p_6', name: '运动压缩短袜', price: '59', cat: 'both', tag: '运动', img: img('suuly-p6'), desc: '缓震透气，运动场景' }
    ],
    services: [
      { id: 'sv_1', title: '7 天无理由退换', icon: '↩', desc: '贴身衣物除外，袜类支持无理由' },
      { id: 'sv_2', title: '全场包邮', icon: '🚚', desc: '满 99 元包邮，偏远地区除外' },
      { id: 'sv_3', title: '会员积分', icon: '✦', desc: '消费 1 元积 1 分，积分抵现' },
      { id: 'sv_4', title: '客服在线', icon: '💬', desc: '9:00-21:00 在线答疑' }
    ],
    contacts: [
      { id: 'c_1', type: 'wechat-mp', name: '微信公众号', sub: 'suuly_official', qr: '' },
      { id: 'c_2', type: 'wechat-group', name: '会员微信群', sub: '进群享专属价', qr: '' }
    ]
  };
})();
