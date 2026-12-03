 # MengMeng Games · 萌萌游戏站

 把 `guodonghuang/mengmeng-site` 打造成一个简约灵动的游戏站：首页展示已开发好的游戏（内置可玩的**五子棋**），并展示其他外部游戏网站（点击跳转）。底部可动态配置联系方式（微信群 / 公众号二维码 + 名称）。带管理员登录页，可配置全部内容（含修改密码）。

 域名 `mengmeng.cc.cd` 已在 Cloudflare 上配置好。

 ## 架构

 - **前端（GitHub Pages → Cloudflare Pages）**：`index.html` / `admin.html` / `styles.css` / `config.js` / `gomoku.js`
   部署后通过 Cloudflare 域名 `mengmeng.cc.cd` 访问（CNAME 已指向 GitHub Pages）。
 - **API（Cloudflare Worker + D1）**：`worker/`
   - 路由 `mengmeng.cc.cd/api/*`
   - `GET /api/config`：公开读取站点配置（游戏 / 联系方式 / 文案）
   - 管理员鉴权（JWT，7 天有效）：登录 / 退出 / 读全量 / 写入 / 改密码
   - 数据存 D1（`mengmeng` 数据库）：`auth` / `config` / `tokens` 三张表

 中国 IP 可达性：Cloudflare 的 Pages 与 Worker 在中国大陆走的是 Cloudflare 边缘 + 自有网络，**通常可访问**；若个别运营商对 443/CDN 有限制，可在 Cloudflare 控制台开启「中国大陆网络优化」（需企业版 / 付费）。本方案默认使用标准 Cloudflare 全球网络。

 ## 设计

 像素街机风（Pixel Art）：霓虹蓝红绿配深色底，标题用 Press Start 2P，正文用 VT323 + 系统中文字体；卡片微悬浮、霓虹描边、灵动的入场与滚动动画；已适配 `prefers-reduced-motion`、键盘焦点、44px 触控目标。

 ## 部署步骤（Cloudflare 控制台已打开，按序操作）

 ### 1. 创建 D1 数据库
 1. 控制台 → Workers & Pages → Databases (D1) → **Create D1 database**，名字 `mengmeng`。
 2. 记下 `database_id`。
 3. 在该数据库的 **Query** 页粘贴 `worker/schema.sql` 并执行（建表 + 默认配置）。

 ### 2. 创建 Worker
 1. Workers & Pages → **Create worker** → 名字 `mengmeng-api`。
 2. 用 `worker/index.js` 覆盖代码。
 3. Settings → 绑定 D1：变量名 `DB`，选 `mengmeng` 数据库。
 4. Settings → 环境变量：
    - `JWT_SECRET`：填一段长随机串（32+ 字符）
    - `JWT_TTL_HOURS`：`168`

 ### 3. 配置路由（把 /api 指向 Worker）
 Worker → **Settings → Triggers → Routes → Create route**：
 - 域名：`mengmeng.cc.cd`，路径：`/api/*`
 - 或在 wrangler 里用 `worker/wrangler.jsonc`（把 `zone_id`、`database_id`、`JWT_SECRET` 填好后执行 `npx wrangler deploy`）

 ### 4. 创建管理员账号（一次性）
 方式 A（控制台）：在 D1 控制台对 `auth` 表执行 `worker/seed` 里的 SQL，把 `pass_hash`/`salt` 换成生成好的值。
 方式 B（本地）：
 ```bash
 export CLOUDFLARE_API_TOKEN=xxx CLOUDFLARE_ACCOUNT_ID=yyy
 # 先填好 wrangler.jsonc 的 zone_id / database_id / JWT_SECRET
 node worker/seed.mjs admin 你的强密码
 ```

 ### 5. 前端部署（GitHub Pages → Cloudflare Pages）
 - GitHub 仓库 `guodonghuang/mengmeng-site` 已开启 Pages。
 - 把本目录里的 `index.html`、`admin.html`、`styles.css`、`config.js`、`gomoku.js` 提交到仓库（保留 `CNAME`）。
 - Cloudflare Pages 指向该仓库 → 构建输出目录 `/`，自定义域名 `mengmeng.cc.cd`。

 ## 接口一览

 | 方法 | 路径 | 鉴权 | 说明 |
 |---|---|---|---|
 | GET | `/api/config` | 无 | 公开配置 |
 | POST | `/api/admin/login` | 无 | `{username,password}` → `{token}` |
 | POST | `/api/admin/logout` | 是 | 吊销当前 token |
 | GET | `/api/admin/config` | 是 | 全量配置 |
 | PUT | `/api/admin/config` | 是 | 按 `site`/`games`/`contacts` 局部更新 |
 | POST | `/api/admin/password` | 是 | `{current,next}` 改密码 |
 | GET | `/api/me` | 是 | 当前用户 |

 管理入口：`https://mengmeng.cc.cd/admin.html`

 ## 说明
 - 前端在接口不可达时会回退到内置默认配置（`config.js` 的 `fallback`），保证站点永不白屏。
 - 内置五子棋为纯本地双人 / 轮流落子，无需后端。
 - 二维码图片支持 URL（可上传到 D1/R2 或用外链）。
# 素履 SUULY · 袜子内衣商城

时尚简约风格的袜子内衣电商演示站：前台展示商品/轮播/服务，后台支持登录、改密与商城图文配置，保存后前台即时生效。

## 本地运行

```powershell
cd mengmeng-site
python -m http.server 8899
# 前台: http://localhost:8899/
# 后台: http://localhost:8899/admin.html
```

默认管理员账号：`admin` / `admin123`（首次登录后可在后台「修改密码」中更改）。

## 目录结构

| 文件 | 说明 |
|---|---|
| index.html | 前台商城首页（hero/轮播/商品/服务/联系方式） |
| admin.html | 后台管理页（登录 + 配置中心 + 修改密码） |
| styles.css | 时尚简约浅色主题 |
| data.js | 出厂默认商城图文数据 |
| store.js | 本地配置存储层（localStorage，前台/后台共用） |
| auth.js | 本地管理员鉴权（SHA-256 散列 + session） |
| shop.js | 前台渲染逻辑 |

## 数据方案说明

- 商城图文与账号凭据均保存在浏览器 `localStorage` / `sessionStorage`，为**本地演示方案**，无需服务器。
- 换浏览器或清除站点数据后，配置会回到 `data.js` 的出厂默认值，密码重置为 `admin123`。
- 生产环境可将 `store.js` 的读写替换为 API（如 Cloudflare Worker + D1，原仓库的部署方式），`auth.js` 替换为服务端鉴权，页面结构保持不变。

## 已知限制

- 商品图片使用占位图服务（picsum.photos），正式使用请替换为自有商品图。
- 「加入购物袋」目前为演示按钮，未接入真实下单流程。
- 密码散列未加盐、且存储在前端，仅为演示；生产必须使用服务端鉴权。
