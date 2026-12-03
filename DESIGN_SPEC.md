 # 素履 SUULY · 前端 UI 设计规范
 
 目标：将像素游戏风改造为**时尚简约**的袜子内衣商城。浅底、克制配色、细字距、高级感。
 
 ## 配色（CSS 变量，:root）
 
 | 变量 | 值 | 用途 |
 |---|---|---|
 | --bg | #FAF8F5 | 页面底（米白） |
 | --bg-2 | #F2EFE9 | 分区底 / 卡内底 |
 | --ink | #232220 | 主文字 |
 | --ink-2 | #5C5952 | 次级文字 |
 | --ink-3 | #9B968A | 辅助/占位文字 |
 | --line | #E5E1D8 | 分隔线 / 边框 |
 | --accent | #4A6B5D | 主行动色（灰绿，克制） |
 | --accent-ink | #FFFFFF | 主行动色上的文字 |
 | --card | #FFFFFF | 卡片底 |
 | --shadow | 0 1px 2px rgba(35,34,32,.04), 0 10px 28px rgba(35,34,32,.06) | 卡片悬浮 |
 
 ## 字体
 
 - 中文：`Noto Sans SC`（Google Fonts，300/400/500/700）
 - 英文/数字装饰：`Cormorant Garamond`（衬线，用于 eyebrow 与价格点缀）
 - 字阶：h1 clamp(34px,5.2vw,56px)/600；h2 26px/600；正文 15px/400；辅助 13px
 - 字距：eyebrow 0.35em 全大写；正文 0.01em；标题 0.02em
 
 ## 形状与节奏
 
 - 圆角：卡片 10px，按钮 999px（pill），输入框 8px
 - 间距：4/8 倍数，section 间 80px，卡内 16-24px
 - 按钮：高 44px，pill，主按钮 accent 底白字，次按钮描边
 
 ## 页面布局要点
 
 前台 index.html（自上而下）：sticky 顶栏 → Hero（全幅图+左下文案+双 CTA）→ 轮播（16:6 卡）→ 商品（eyebrow 标题行 + pill tab + 自动换行网格 minmax(240px,1fr)）→ 品牌故事（图文左右分栏，band 底色）→ 服务（auto-fit 卡）→ 页脚三列。移动端：故事/页脚/表单网格收为单列，商品网格自适应。
 
 后台 admin.html：登录卡居中（宽 420px）；配置中心为 .card.panel 堆叠，表单 .form-grid 双列（移动端单列），列表 .list-row 行删改，操作后 toast 提示。
 
 ## 可访问性
 
 - 正文对比度 ≥ 4.5:1（ink/bg 达标）；按钮与链接保留 :focus-visible 描边
 - 触控目标 ≥ 44px（按钮 min-height 44px）
 - 图片必有 alt；图标用 SVG/Unicode 符号而非游戏 emoji
 
 ## 不要做
 
 - 不用像素字体（Press Start 2P / VT323）
 - 不用游戏风 emoji（🎮）做结构图标
 - 不做大面积渐变/霓虹色/玻璃拟态
 - 不做暗色底（本需求为浅底）
 - 不引入构建工具/框架，保持纯静态
