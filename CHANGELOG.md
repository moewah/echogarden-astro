# 更新日志

EchoGarden（echogarden-astro）的版本变更记录。版本号遵循语义化版本，git tag 与本文档段落一一对应。

## 0.7.0 — Registration - 2026-12-31

版面骨架一轮重构：裁线从视口钉回版心，阅读工具收进底部横排浮窗。代号 Registration（印刷套准 / 对版）。含内容 schema（weekly `series`）与 i18n key 变更，`siteConfig.wechat` 语义变化，升级前先看文末「升级提示」。

### 新功能

- **版心裁线重构**：`PageFrame` 从视口四角十字改为版心左右两道竖轨（fixed z55，与 `wrap` 盒边重合，<768px 隐藏）；套准十字收敛到顶栏底边两端与页脚收口线两端，压在「横线 × 竖轨」交点；版心几何 token 化（`--wrap-w` / `--wrap-pad` / `--frame-gutter` / `--anchor-gap`），wrap、竖轨、菜单内边距、详情页锚点全部派生，禁手写版心常量
- **顶栏改为文档流内一格**：随页面滚走、同底透明、常态无毛玻璃；移动端下拉为覆盖层（展开态顶栏同底 backdrop-blur），跨 ≥768px 自动收起；Hero / PageHeader 撤掉为固定顶栏预留的留白
- **底部横排阅读浮窗**：周刊与影辑详情页共用——向上滚动显示浮窗（目录 · 当前节 / 评论入口 / 分享 / AI 辅助 / 二维码），向下滚动显示方形回顶按钮，浮层打开时锁定浮窗；全局二维码退出悬浮链，改为内页浮窗的 popover 面板
- **八渠道分享菜单 `ShareMenuPanel`**：文末 inline / 浮窗 popover 两态共用，渠道为系统 / X / Telegram / LinkedIn / Bluesky / Mastodon / 邮件 / 复制链接；AI 辅助阅读补复制成功 / 失败反馈
- **周刊系列（轻量落地）**：`seriesConfig` 登记「系列 ID ↔ 标题」唯一事实，文章 frontmatter 只填 `series: <id>`，正文后渲染图版行续接条（封面 + 上置期号 + 标题 + 右对齐日期，零客户端 JS）；未登记降级不渲染并构建 warn，同 ID 仅一篇不渲染；模板默认空登记表
- **阅读正文 16px**：周刊与影辑正文 15px → 16px，`text-autospace` 补中西混排留白（行宽不动：680px @16 = 42.5 字）

### 精修与修复

- **锚点落点校正**：`#fig-N` 等锚点改用目标自身 `scroll-margin`（`--anchor-gap` 32px），撤掉旧固定顶栏时代的 100px 硬编码；影辑详情页锚点脚本改 `scrollIntoView({ behavior: 'instant' })`
- **悬浮链收口**：`--z-float` 56 盖过版心裁线、`--float-right` md 起自动收进右竖轨内侧；悬浮控件底色统一 `--panel`、横排浮窗与回顶高度统一 40px
- **周刊评论入口**锚点对齐 CORR 区块标题；移动端折叠目录删除（浮窗目录接管），PC gutter 目录保持
- **动态卡片折叠开关**移到封底条按钮旁，修点底部按钮焦点跳卡顶的问题
- `Icon` 新增 `menu-3` / `message-circle`

### 升级提示

- **weekly schema 新增可选 `series` 字段**（slug 正则）：填了未在 `seriesConfig.series` 登记的 ID 会构建 warn 且不渲染系列条；同 ID 只有一篇时不渲染
- **`siteConfig.wechat` 语义变化**：不再渲染全站右下角悬浮二维码，改为周刊 / 影辑详情页阅读浮窗的 popover 面板（`WechatQr` 组件由内页按需挂载）；`--float-qr-offset` 整链偏移机制随之删除
- **i18n key 变动**：新增 `tools.*`（阅读浮窗）、`share.*`（分享共用）、`weekly.series` / `seriesCount`；删除 `weekly.share*` 旧键与 `wechatQr` 键（自定义翻译时同步）
- **影辑封面小样与索引条**锚点呼吸位统一走 `--anchor-gap`，自定义 CSS 里手写的 `scroll-margin-top: 100px` 应一并调整

## 0.6.0 - 2026-12-03

影辑与子页的两轮设计语言改版：接触印样、卷宗状态与序章页头。无破坏性配置变更；含 i18n key 与内容 schema 变更，升级前先看文末「升级提示」。

### 新功能

- **影辑索引改「印样册架」**：一册 = 封面 + 本册最近 4 帧小样条 + 一行册级注记（作者 · 日期），不再是一张档案索引卡；末帧续接——整卷超过 5 帧时第 4 帧盖遮罩静默写「更多 →」，前三帧完整
- **影辑详情页三段改版**：SELECTED 精选、CONTACT SHEET 整卷小样、FIELD NOTES 拍摄手记归位暗房工序语言；页底新增 AlbumRail 册架续接条（封面 + 册名 + 状态章 + 编号 / 帧数，最多 8 枚，超出收口到索引页）
- **卷宗状态章**：专辑 schema 新增 `open` 字段（不填 = 封卷），页头与索引卡显示「未封 / 封卷」；新增 `Stamp` 戳记组件（方角、accent 描边、不旋转），精选层封面 / 高光改戳记形态
- **MW-CAT 编号与展示顺序解耦**：编号按 `date` 升序分配（最早一册 = 001，新册接号，旧册不动），索引按 `date` 倒序陈列；同日并列按文件名字母序
- **序章页头**：六类子页共用同一套几何——器件词方标 + 档案号定位行、kicker（期号 / 辑号）、状态章；圆形图标框退场；周刊详情页新增署名行（作者 · 日期）
- **首页板块改版**：Projects 改台账形态、RemoteBlog 改期刊架（期刊行 = 期号 + 标题 + 日期）、Highlights 用接触印样小样
- **子页收口**：留言页改索引卡、新增 `mat-frame` 卡纸衬框、404 卷终界标
- **影辑详情页 JSON-LD 升级**：`ImageGallery` + 逐帧 `ImageObject`（挂 `#fig-N` 锚点、`contentLocation` / `creator`）；`WebPage` 实体改逐页 `@id`，导航实体挂站点根

### 精修与修复

- **状态章移出标题**：章不进 `h1` / `h2`，标题可访问名不再被状态字污染（读屏不再念「册名 未封」）
- **RemoteBlog 摘要链路移除**：期刊架不再展示描述，`RemotePost.description`、正文纯文本化工具与条码图形随之删除（死代码清理）
- **GitHub 最新条数 1 → 2**；mono 元数据字号按 2026-10-10 收敛表补齐（影辑详情页照片数据行 11.5px、标签带胶囊 10.5px）

### 升级提示

- **专辑 schema 新增 `open` 字段（可选）**：不填即封卷；想标「未封」的专辑在 frontmatter 加 `open: true`。照片 `note` 字段已删除，仍在用的 frontmatter 会被 Zod 校验拦下
- **i18n key 变动**：新增 `photos.selected` / `contactSheet` / `sheetAside` / `coverMark` / `highlightMark` / `photographer` / `metaDate` / `metaLocation` / `metaFrames` / `selectedAside` / `more` / `statusOpen` / `statusSealed`、`photos.otherAlbums*`、`guestbook.index`、`projects.open`、`page.*En`；`RemotePost` 类型不再有 `description` 字段（自定义翻译时同步）

## 0.5.0 - 2026-10-21

动态页与周刊详情页的两轮导航改版、动态置顶、字体全量自托管。**含配置层面的破坏性变更**（`siteConfig.fonts` 删除），升级前先看文末「升级提示」。

### 新功能

- **动态置顶**：Memos 实例侧把 memo 置顶（`pinned`）后，站点把它排到列表最前、卡片头加 `PINNED` 标记（图钉图形 + mono 10.5px，编号退 `--faint`）；置顶照常占展示条数额度（`limit`），被挤掉的是时间序里最旧的一条非置顶记录；排序口径为「置顶在前，其余按创建时间从新到旧」，页面与增量端点共用同一纯函数 `selectDisplaySet`
- **动态页索引栏改版为「索引台」**：提示行常驻、标签选中态改短竖标；折叠淡出改缓入缓出
- **首页 hero 目录末行「另一卷」留言入口**：留言（`CORR`）以卷号身份进目录，行尾 `↗` 预告离开本页；不做板块、不参与编号顺延，区分只用卷号 / 英文副标（`GUEST FILING`）/ 箭头，不加线
- **周刊正文目录改版**：PC 是版心外 gutter 的竖向刻度轴（静止态发丝线 + 向右刻度，h2 长 / h3 短、当前节 accent 加长），悬停滑出索引卡；移动端是封面顶部的折叠襟（原生 `<details>`，默认收起）。目录在构建期渲染成静态 HTML，禁 JS 下锚点跳转照常；原先右下角的悬浮目录按钮与底部滑出面板删除，右下角只剩 AI 辅助 / 返回顶部 / 二维码
- **字体全量自托管**：拉丁定稿 Plus Jakarta Sans（变量版 26.7 KB）+ 等宽 IBM Plex Mono 拆 Latin1 / Pi 两片（Pi 解锁 `U+2190–2199` 箭头区），字体随 `public/fonts/` 分发（含 OFL 授权），**全站零外部字体请求**；`siteConfig.fonts` 三态开关与 `Fonts` 类型随之删除
- **CJK 栈改苹方打头**：macOS / iOS 落苹方，Windows 落雅黑，Linux 点名 `Noto Sans CJK SC`；拉丁跨平台一致，CJK 观感随平台变

### 精修与修复

- **accent 单语义收敛**：动态卡标签胶囊去 accent（改 hair 描边 + soft 字，accent 只留给同排编号）；Hero SPEC 状态圆点单点强调（`ONLINE` 退 soft）
- **动态卡片精修**：卡头标签胶囊 10.5px 并继承卡片头；置顶标记移到编号右侧；日期与分类胶囊互换位置（日期上行卡头右端，胶囊下沉封底条左端）；封底条改为有内容才渲染；卡框归位 `--line`（卡内分隔仍 `--hair`）
- **长文折叠**：淡出改为藏住切线（遮罩零点固定在裁剪边上方 1lh），修掉被横切字形的切口；折叠估算改走开了 `breaks` 的 marked 实例，逐行写的 memo 不再低估行数
- **周刊列表**：行分隔改发丝线（顶部保留实线，与首页同构）；卡片描述统一 13px
- **周刊详情页**：评论区内外边距对齐留言页
- **Artalk 表情分组**：选中态下划线由 `box-shadow` 改 `border-bottom`（§2.4 禁止阴影）

### 升级提示

- **`siteConfig.fonts` 字段删除（破坏性）**：字体不再有外部依赖，配置里整段删掉（`mode` / `mirror` 及 `types/siteConfig.ts` 的 `Fonts` 同步删除）；沿用旧配置会在 `astro check` / 构建时报类型错误
- **`src/styles/global.css` 新增四条 `@font-face`**：如果你 fork 后改过这份文件的字体声明，注意与自托管字体合并；字重可达集合由 `@font-face` 的 `font-weight` 区间唯一维护
- **sans 字族 Mulish → Plus Jakarta Sans**：品牌名渲染宽度只宽 0.9%，Hero 字号系数无需重算；自备字体或换族时注意 `Layout.astro` 的 `latinPreload` 预加载路径要同步
- **i18n key 变动**：新增 `moments.pinned`、`hero.otherVolume`、`weekly.toc` / `tocEn` / `tocExpand` / `tocCollapse` / `tocCount`；删除孤儿键 `weekly.tocClose`（自定义翻译时同步）

## 0.4.0 - 2026-10-15

动态页第二次改版：版面收成单列卡片流、卡片头与记录栏换元数据、长文折叠落地。**含 i18n key 与配置字段变更**，升级前先看文末「升级提示」。

### 新功能

- **动态页改为单列卡片流**：撤回 0.3.0 的瀑布流与「展示方式切换」——切一下展示方式就换一副卡片长相，等于把「排布」偷偷变成第二种设计语言
  - 版面：桌面索引栏 240px + 卡片列上限 680px，侧栏与卡片列整体居中（原先索引栏 174px + 无限宽记录栏）；索引栏与记录栏头行改基线对齐
  - 卡片头改为「编号 + 分类胶囊」，编号由封底条上移，去掉头像与昵称——单作者档案流里每卡重复同一身份是噪音，编号与日期才是区分卡片的元数据
  - 记录栏头行两端布局：左「N RECORDS · M TAGS」（标签数与记录数同口径，筛选时一起变），右「刷新」文字控件；状态文本移到按钮左侧，按钮恒占右端
  - 列表尾注 `LAST SYNCED` 前置 accent 记号；`/moments/` 页不再读 `localStorage` 里的排布记忆
- **动态卡片长文折叠（纯 CSS，零浏览器 JS）**：超长记录的正文裁到 12 行、底部三行淡出、封底条右端出「↓ 展开更多 / ↑ 收起内容」
  - 开关是卡片首子节点的 sr-only checkbox，正文裁剪层与按钮都用兄弟选择器读它；禁用 JS 下折叠照常可用，键盘 Tab + Space 可切
  - **不截断正文**：全文始终在 DOM 里，折叠只是 `max-height` + `overflow: hidden` 的视觉裁剪——爬虫、页内查找、JSON-LD `articleBody` 都拿到完整文本
  - 判据在构建期（`utils/memos.ts` 的 `estimateMemoLines`）：用与渲染同一个 lexer 折算「13.5px 正文行」，超过 `maxLines + 4` 才折；不量运行期高度、不引 JS
  - 裁剪范围只有正文：图墙缩略图与音视频 / 文件附件不参与折叠，折起来也原样留在卡片底部
- **动态卡片附件排布**：>2 图走轮播（翻页键改浮层，不再占网格列），≤2 图走网格；缩略图恒为方形——撤掉「加载后按方向改 4:3 / 3:4」的整套机制（远程附件拿不到宽高，代价是整卡高度跳变 CLS）
- **动态页重新纳入阅读模式作用范围**：`/moments/` 同样以连续正文为主（且已收窄为单列），与周刊 / 影辑详情一样只需要纸面，不要背景层。作用页回到「周刊详情 + 影辑详情 + 动态页」（推翻 0.3.0 的移出判断，旧判断留在 CHANGELOG 里不改写）

### 修复

- **周刊详情页封面 `preset="card"` 死属性**：`PhotoImg` / `OptImage` 从来没有这个 prop，它经 `...rest` 直落到 Astro `<Image>`，产物里每个周刊详情页都有一枚 `<img preset="card">` 非法属性，且无任何消费方
- **正文链接下划线线色回到 0.2.2 的观感**：去掉 `text-decoration-color: var(--hair)` 与悬停升 accent 的规则，线色跟随文字（`currentColor`），两态同色。推翻 0.3.0「静止态发丝线、悬停升级」的判断——线色与文字同色读起来才是「链接」，而不是压在字下的一条分隔线；`text-decoration-thickness: 1px` 与 `text-underline-offset: 0.3em` 保留未动
- **首页 hero 高度改为内容驱动，目录与索引列表归位**：`#top` 去掉 `min-height:100svh`，以及只为撑高服务的 `flex flex-col` 与内层 `flex-1`（无最小高度时整条撑高链失效，留着是死代码）——一屏 hero 在高视口下唯一的可观察效果就是一片空白（1440px 高的竖屏实测 ≈400px）；代价是超高视口（≥1100px）首屏底部会露出下一板块，hero 不再独占一屏。「目录」标题与索引列表收进同一个 flex 子块：父列是 `justify-between`、余量按子块个数均分，标题独立在外时该列变成 3 个子块，空白于是落到标题两侧，把目录与它自己的列表分开

### 升级提示

- **`memosConfig.display` 新增 `fold` 字段**：`{ enabled: true, maxLines: 12 }`，控制动态卡片的长文折叠。`maxLines` 由 `/moments/` 页注入 `--memo-fold-lines`（CSS 单一事实源，组件不写兜底默认值）；`enabled: false` 时开关、裁剪类、按钮与变量全部不出现。新增 MomentCard 的消费页时必须一起注入该变量
- **i18n key 变动**：删除 `moments.viewLabel` / `moments.viewStream` / `moments.viewMasonry`（展示方式切换已移除），新增 `moments.tags` / `moments.foldMore` / `moments.foldLess`（自定义翻译时同步）
- **`Icon.astro` 删除 `refresh` 图形**：唯一引用点（动态页刷新按钮）已改为文字控件。fork 后仍在模板里写 `<Icon name="refresh" />` 的会渲染成空，改用文字或自备图形
- **动态页排布记忆失效**：`localStorage` 的 `mh-moments-layout` 不再被读取，旧值留在浏览器里无害，不必清理

## 0.3.0 - 2026-10-14

自上版（0.2.3）以来的界面基座与内容版面重构，外加 Artalk / Memos 的兼容性对齐。**含配置层面的破坏性变更**，升级前先看文末「升级提示」。

### 新功能

- **动态页改为索引栏 + 记录栏双排布版面**：`/moments/` 从「PageHeader + 一列卡片」换成编目工作台
  - 左索引栏 = 标签索引（带条数）/ 可跨年的日期索引日历 / COLLECTION 收录规则；右记录栏可在**卡片栏与瀑布流**之间切换，选择记入 `localStorage`
  - 卡片改三带结构（头像与作者名 + 分类胶囊 / 正文 / 编号与日期）；作者信息取 Memos 用户表，查不到时降级回站主身份
  - 展示条数收成一处配置 `memosConfig.display.limit`（默认 30）：页面、增量端点、`getMemos` / `syncMemos` 默认值共读同一字段
  - 记录栏头行控件与 Artalk 分页 / 表情插件按钮同档为 30×30（图标 15px），记录数从列表尾注移到头行刷新键左侧，展示方式字形 `◫` → `▥`（与 `▤` 同族同墨迹）
- **留言区（Artalk）并入档案语言**：仍是覆盖层（CSS 覆盖 + 注入 DOM + MutationObserver），不 fork、不自建表单
  - 编辑器改 01–04 字段行：序号 + mono 英文标签 + 无边框 / 无底色 / 无圆角的值 + 字段间虚线，中文提示下沉为 placeholder
  - 状态件（回复 / 取消编辑）抽成编辑器顶部独立状态栏，无状态时整条隐藏；工具条只剩插件按钮 + 发送
  - 表情面板只对颜文字分组卡片化、筛选行移到面板顶部；分页并入站内分页语言（含禁用态）；空态并入站内空态排版
  - 评论条目收整：归档单内衬 24 → 20px；头像 50×50 → 30×30、正文列起点回到与表单标签列对齐；表情筛选行四边不描线（分界交给 active 的 accent 下划线）；颜文字卡片补常态透明描边 + 悬停升 accent，与 Emoji / 图片组同一套悬停语言
- **灯箱**：控件收进底部横档（原先绝对定位浮在图上，图一撑满舞台就压图），新增 FIT ⇄ 1:1 缩放——锚点缩放一条路径供按钮 / 滚轮 / 捏合 / 双击共用，放大后可拖拽平移并夹住边界
- **全站基座纪律**：焦点环 / 断行 / 滚动条 / 按压态统一；正文链接下划线改为发丝线、悬停升 accent；出链标记 `↗` 统一为 mono 10.5px
- **排版体系**：正文 15px + 标题六级等比梯度；mono 元数据字号收敛为四档（12 / 11.5 / 10.5 / 10px）；引用块取消合成斜体（`em` / `i` 不受影响）
- **字体**：sans 字族最终定为 Mulish，字体栈按平台补齐 CJK 后备；默认加载模式 `off` → `mirror`，开箱即得跨平台一致的混排
- **顶栏与 Hero**：导航居中到页面中轴（`/ ARCHIVE` 后缀在 md–lg 段隐藏，为导航留余量）；Hero 大标题加容器宽约束（大屏不再溢出贴上 SPEC 卡）；移动端菜单汉堡 ↔ 关闭图标
- **首页板块**：近期文章改条码封签目录卡（BARCODE 器件）；项目展示改条目块（撤表头、三列基线对齐）；板块底部收束行间距统一 24px
- **周刊详情页**：文末版权块定为档案卡片面；卷首提要独立成栏；悬浮目录去序号前缀、目录层级收齐；代码块改为语言标签栏 + 常驻复制按钮（移除行号）

### 修复

- **Memos 正文渲染管线**：单换行不再丢成空格（开 `breaks`）；行尾两空格硬换行不再被删；tag 清理不再吃掉 shebang、`#fff`、`#anchor`；脚注定义不再产出站内死链
- **动态卡片内联插图**：`![](/file/attachments/{uid})` 不再被当站内路径解析（404 破图），也不再与附件图墙重复渲染同一张图；卡片内图片去 FIG 标签 / 边框 / 底色（FIG 只在灯箱里体现）
- **图片占位与防塌陷**：容器新增 `is-loaded` 状态——未载入保底 `min-height`、载入后撤销、破图留在占位态
- **SEO 与内容**：`sitemap.xml` 的 `lastmod` 改为逐页内容日期；RSS 正文互文链接绝对化；影辑 `date` 改为必填（示例影辑补 date）
- **首页与动态页细节**：近期文章卡片标题尾重复的出链标记移除；项目展示语言圆点 `--accent` → `--faint`、移动端编号与语言间距放宽；关于我登记卡戳记窄屏不再折行（11.5px → 10.5px）；Hero 的「在 线」戳记移除
- 留言页左侧栏在收窄窗口后不再压在归档单上；动态页移出阅读模式作用范围（作用页收回「周刊详情 + 影辑详情」）

### 兼容性

- **Artalk 2.10**（放行 `2.10.x`）：锚点 `artalkConfig.version`，实测 **2.10.0**；主次版本不符时评论区显示空态、构建不炸
- **Memos 0.31**（放行 `0.31.x`）：锚点 `memosConfig.version`，实测 **0.31.0**；版本比对按主次版本，同一主次版本的补丁号自动放行
- **运行环境**：`engines.node` ≥ 22.12.0；依赖升级到 Astro 7.3.8、`@astrojs/node` ^11.1.7、marked ^18、Shiki ^4.5、TypeScript 6
- **统计**：Umami 会话回放与 tracker 并列加载、清掉失效字段（统计关闭时产物零统计代码）

### 升级提示

- **`memosConfig.display` 字段变更**：`truncate` 与 `collapseThreshold` 已删除，改为单一 `limit`（展示条数上限，默认 30）。沿用旧字段会在 `astro check` / 构建时报类型错误，删掉那两行即可；`limit` 同时决定增量同步端点的比对集合，不要在调用点多处各写一个数字
- **i18n key 变动**：新增 `comments.labelName/labelEmail/labelLink/labelMessage` 与 `comments.hint*`；删除孤儿键 `hero.online`、`i18n.sections.guestbook.en`、`i18n.sections.moments.en`（自定义翻译时同步）
- **静态部署**：`memosConfig.refresh.enabled` 必须保持 `false`（`npm run build` 会在配置加载阶段拦截并提示）；要做增量刷新改用 Hybrid 模式（`npm run build:server` + Node 运行时）

## 0.2.3 - 2026-09-21

### 新功能

- **周刊 RSS 摘要模式补「阅读全文」链接**：`summary` 模式下条目只有封面图 + 摘要段落，订阅者读完点不进原文；`full` 模式不加（本就是全文，链接多余）

### 修复

- **RSS 内容处理加固**（两处外部 / 生成内容此前没有边界处理）
  - `rss.xml`：`description` 用字符串拼接 CDATA，内容里出现 `]]>` 会提前闭合 CDATA 段、产出非法 XML；改为 `wrapCdata` 拆分结束序列（保留原内容并保持外层 XML 合法）；封面图 URL 补 `escapeXml`（与同一标签内的 `alt` 一致）
  - `remoteBlog`：摘要原样透传，带 HTML 的摘要会打坏卡片结构；新增 `toPlainText`（先拆 CDATA 壳，再去注释、`script`/`style` 与标签，块级标签转空格，空白归一）统一输出纯文本
  - `decodeEntities` 补齐：命名实体大小写不敏感、补 `&apos;`、支持 `&#x4e2d;` / `&#20013;` 数值实体；越界码点原样保留不抛异常
- **远端文章卡片等高改由容器约束**：原先在标题行用 `min-h-[2lh]` 占位，窄屏单列时会多留一行空白；改为容器 `md:min-h-[180px]`——桌面端由容器统一最小高度保证网格内等高，移动端不再强制占位
- **字重声明对齐可达集合**：`<strong>` / `<b>` 在 `global.css` base 层显式钉住 600——UA 默认的 `bolder` 会跳到未声明的 700 / 900，同一行中英混排会变成两种重量
- **`/llms.txt` 的两处声明与实际不一致**：路由声明的 `Content-Type` 改回与线上实际一致的 `text/plain`；`describedby` 去掉 `type="text/markdown"`
- **项目板块的 GitHub 地址换成示例值**：模板内置示例数据，不应指向作者真实账号——fork 后会直接拉取作者仓库、跳转到作者主页

### 构建

- **memos 同步端点改为 server 模式注入**：端点是全站唯一动态路由，此前靠 `build-static.mjs` 在构建前把 `src/pages/api/memos/sync.ts` 临时 rename 出去、`finally` 再恢复
  - 端点移到 `src/endpoints/memos-sync.ts`，由 `astro.config.mjs` 的 `memosSyncRoute` 集成仅在 `BUILD_MODE=server` 时 `injectRoute`；`build-static.mjs` 的移文件机制整段删除，只留 `BUILD_MODE=static` 与产物校验
  - **顺带修好一条长期失效的路径**：静态 profile 下 `astro preview` 原先必报 `No adapter found`——Astro 看到源码树里那条未预渲染路由会把 `buildOutput` 判成 `server`，而纯静态构建没有 adapter；端点移出路由树后 `astro preview` 裸跑即起（静态走静态预览分支，server 模式由 adapter 服务）
  - `prerender: false` 必须显式传给 `injectRoute`：注入路由取 `prerenderInjected ?? 默认值`，而默认值 =（`output !== 'server'`），本项目不设 `output`
- **`projectsConfig` 补显式类型契约**：新增 `src/types/github.ts`，消除全站最后一个无类型注解的配置对象

### 文档

- **AGENTS 与 `config/README` 对齐代码事实**：校正过期规则（板块间距是 `pt-` 而非 `py-`、编号体系 `MW-PRJ` / `MW-CAT` / `FORM CORR-01`、`rounded-full` 例外清单、`.img-ph--post`、mono 字距区间）、消除重复事实源（config 清单收敛到 `config/README.md` 单一事实）、补文档缺口（悬浮链 token、字体加载三态、`utils/og.ts` 按页出图、产物守卫、端点注入规则）
- 清掉方案 B 执行后残留的「兜底项目 / 兜底文章 / 兜底数据 / 回退 config 内置静态数据」描述——实现是「拉取失败返回 `null` → 组件渲染空态」，注释与清单与实现相反会误导维护

## 0.2.2 - 2026-09-16

### 修复

- **阅读深度埋点的两处实现缺陷**（`weekly-scroll-depth` / `weekly-read-complete`）
  - 分母混算视口相对与文档相对坐标：`rect.top + offsetHeight − innerHeight − docTop` 展开后含 `−scrollY`，分母随滚动递减、各档阈值提前触发（100% 档约在真实滚动量一半处上报）；改为 `max = offsetHeight − innerHeight`，与滚动位置无关。连带修掉旧式在「滚动量 ≥ 正文高 − 视口高」后静默停止上报的中途断流
  - 完读判定原先只在滚动事件里比对停留时长，「先滚到底、再慢慢读完」被漏判；改为滚到 100% 时若停留不足则挂定时器到门槛复核
  - 守卫改用 `!(readGate > 0)`：原先的 `readGate <= 0` 对 NaN 放行，会让每个到过底的读者立即被上报为 Reader
  - **口径断裂点**：深度分布与完读率的基线自本次起重新起算，与修复前的数据不可直接比较
- **首页登记卡左侧轨道落到留白中点并垂直居中**：发丝线与三颗打孔的横向位置由写死的 `21px` 改为与左侧留白同源（组件内 `--gutter`，卡片 `padding-left` 与轨道宽度共用一处事实），宽屏不再偏 20px（1440 视口原偏 −20.5px，移动端本就接近正确）；打孔改以自身中心定位，三颗点等距（23% / 50% / 77%）且点组中心落在卡片垂直中线；顺带清掉三个内联 `style`
- **页面标题与 SEO / JSON-LD 共用一处事实源**：`/moments/`、`/guestbook/`、影辑分页、周刊分页的页头标题与 JSON-LD 栏目名改取 `siteConfig.site.seo.pages.*.title`，不再取导航文案 `i18n.sections.*.title`——两套名字分叉时会出现「页面显示名 ≠ SEO 与分享卡片」。当前两处取值相同、产物不变，属消除未来漂移的潜伏修复
- **`/llms.txt` 栏目名同源**：`introSection` 与 `corePagesSection` 的栏目名改取 SEO 页名，与页面 `<title>`、JSON-LD 共用一个事实源；`llms.ts` 不再引用 `i18n.sections`（同为潜伏修复，产物不变）

## 0.2.1 - 2026-09-14

### 新功能

- **LLMs 语义扩展（可选，默认关闭）**：`llmsConfig.semantic` 支持身份路由（`sourceMap`）、精选区块（`curatedSections`）、读取规则与可选的实体元信息（`identity.entityType`）
  - 引用目标支持五种解析：站内路由 `route`、外部触点 `elsewhere`、内容集合 `weeklySlug` / `albumSlug`、站外 `url`；配置只保存引用，标题与 URL 由生成器从既有事实源解析
  - 板块开关关闭属合法降级（不输出、不留死链）；引用不存在或配置写错则**构建失败**并点名具体引用
  - 默认 `enabled: false`，零配置即可用；实体字段全部复用既有事实源，缺字段不输出、不生成虚假默认值
- **周刊文末分享升级为渠道菜单**：8 个渠道（系统分享 / X / Telegram / LinkedIn / Bluesky / Mastodon / 邮件 / 复制链接）
  - 支持键盘操作：`aria-haspopup` / `aria-expanded` 同步、Esc 关闭并回焦、外部点击关闭
  - 复制成功与失败状态同步到分享行副文案（`aria-live`），2.2s 后回退

### 修复

- `/llms.txt` 的概览段与核心页面入口改为随板块开关联动：关闭的板块不再被列为当前栏目、不再留下死链
- 核心页面与概览段的开关规则与语义层降级规则统一，消除同一文件内两套规则并存

### 样式

- **正文排版统一**：行高 1.9、段落与列表间距 1.1em；段与行的视觉间隙比由 1.52× 提升到 2.22×，长文分段更清晰
- 周刊详情、影辑正文、动态卡片改用同一套排版规则（`:is(.markdown-body, .album-body)`），删除影辑页与全局重复的 68 行规则，杜绝两处维护造成的数值漂移
- 影辑正文字号统一到 16px，与周刊一致

### 变更

- 站点占位地址改为 `https://example.com/`；外部博客占位改为示例站点与 `示例博客`——开源模板的默认值不再指向作者的真实站点

### 文档

- 配置说明补 LLMs 语义层字段表、引用方式与降级/报错规则
- 根 README 的 Nginx 示例补 `txt | xml` 的 charset 声明（避免纯文本产物在浏览器中乱码）

## 0.2.0 - 2026-09-13

首个开源发布。`0.1.0` 为开源前的内部版本号，未单独发布，其内容并入本次发布一并记录。

### 新功能

- **周刊详情页阅读工具改右下角悬浮链**：返回顶部 · 目录 · AI 辅助 · 公众号二维码四件统一为 44×44 方形控件、间距统一 8px；PC 不再单独占用右侧轨道，移动端不再有文末归档单
- **悬浮链坐标变量化**：`--float-base` / `--float-step` / `--float-qr-offset` 三个 token 派生全链位置，公众号入口关闭时整链自动下移，链上不留空洞
- **周刊文末归档签章式分享行**：分享作为「读后才做的动作」从阅读中工具分离，PC 与移动表现一致
- **周刊文末可折叠引用块**：原文链接 / 引用行 / 条款声明三段；折叠零 JS，引用行一键复制（clipboard API + textarea 降级）
- **公众号二维码入口**：右下角悬浮按钮，点击向上展开二维码卡片；`siteConfig.wechat` 分组控制开关与展示信息
- **阅读行为埋点**：正文滚动深度、完读判定（深度 100% 且停留达预估时长一半）、正文互文链接点击、目录点击层级

### 修复

- 灯箱：切换 / 关闭按钮闲置淡出，动态图不再重播闪烁（同 URL 不重设 `src`，关闭不删 `src`）
- 灯箱：修复淡出永不触发——初始程序化 focus 阻断判定，改用 `:focus-visible`

### 文档

- README 补项目题记「回响花园宣言」

### 构建

- 双构建 profile 正式化：`npm run build`（纯静态，任意托管）与 `npm run build:server`（Hybrid，Node 增量刷新）
- 静态构建附带产物校验：确认产物内无 `dist/server`、无 `/api/memos/sync`
