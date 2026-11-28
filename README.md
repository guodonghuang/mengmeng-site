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
