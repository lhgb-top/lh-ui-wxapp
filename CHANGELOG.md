# @lh-ui/wxapp

## 0.2.0

### Minor Changes

- 722712c: 新增「新组件族批次 4」五件：Navbar 顶部导航栏 / Tabbar 底部标签栏 /
  ActionSheet 动作面板 / NoticeBar 公告栏 / Barcode 条形码。逻辑全部消费
  `@lh-ui/share/lib/core/{navbar,tabbar,action-sheet,notice-bar,barcode}`
  纯函数（share core 已交付），端侧只做视图状态映射与事件胶水。

  - **lh-navbar**：标题 + 左/右操作（文字与 iconfont 图标可同显），fixed
    固顶（z-index 1000）+ placeholder 缺省跟随 fixed（占位 44px 与 styles
    令牌同值）；catchtap 抛 `left-click` / `right-click`。
  - **lh-tabbar**：items 驱动（图标 / 角标 99+ / 圆点 / 禁用），激活下标
    受控钳制，fixed 默认 true + 占位防塌陷 + 安全区留白；抛 `select` 与
    `update:model-value`（不集成路由，DEV-F1 先例）。
  - **lh-action-sheet**：items 相邻同 group 分组 + 禁用 + danger 危险色 +
    二级说明；显隐受控，遮罩走本端 overlay 体系（构建期内联补丁
    `.lh-action-sheet__overlay`，catchtouchmove 滚动锁同 dialog 口径，
    已在 build-styles.mjs 脚本头同源登记）；抛 `select` / `cancel` /
    `update:model-value`，cancel-text 缺省走 share locales 兜底「取消」。
  - **lh-notice-bar**：MP 端 **setData 驱动**跑马灯（每 30ms 推进
    speed × 30/1000 px，几何由 share shouldRollNotice /
    noticeRollDurationMs / noticeLoopText 换算；web 端 CSS animation 形态
    端上不用）；多行文案静态堆叠（端内登记口径）；抛 `close` /
    `replay`，`replay` 为实例方法供重播。
  - **lh-barcode**：canvas 2d 形态（对齐 lh-qrcode：SelectorQuery `.node()`
    - dpr 后备存储），CODE128 / EAN-13 编码消费 share 自研编码器（零第三方
      依赖）；画布宽 = 模块数 × 2px 保证条纹可扫描；空 value 与编码失败
      try/catch 降级空态。

  附五件 demo 页（miniprogram/pages/{navbar,tabbar,action-sheet,notice-bar,barcode}）
  - app.json 注册、docs 页 + 侧边栏条目、每件 14-20 例单测与 registry
    反向登记（FACTORIES + 默认值断言 + BEM 静态类守卫）。

- 722712c: 新增 Carousel 轮播组件（新组件族批次 1 收尾）：原生 `swiper` 封装（不手写手势），
  autoplay / interval / circular 映射 + bind:change 回发统一收口，自绘 dots
  （bottom / overlay 两位置）；页序数学消费 `@lh-ui/share/lib/core/carousel/logic`。
  平台差异登记：WXML 无作用域插槽，页内容由使用方在默认插槽直写原生 swiper-item
  （透传形态），页数经 count 传入供自绘 dots；show-arrow 为 web 桌面端形态本端不渲染。
  附 demo 页（miniprogram/pages/carousel）、docs 页 + 侧边栏条目、logic 单测与
  registry 反向登记（share 的 carousel 样式补 `__swiper` 载体块与 overlay 指示器
  left/right 回退，WXSS 无 inset-inline）。
- 722712c: 新增 `lh-circle-progress` 进度环组件（新组件族批次 2）：canvas 2d 形态渲染
  轨道圆 + 进度弧（小程序模板不支持 SVG，绘制收口在 share core 的
  drawCircleTrack / drawCircleArc，取上下文方式与 lh-chart 一致：SelectorQuery
  `.node()` + dpr 后备存储 + ctx.scale），环内文案用绝对定位 view 覆盖
  （lh-circle-progress__text，默认取整百分号）。视图状态映射 / 钳制 / 颜色
  归一 / 无障碍属性全部消费 `@lh-ui/share` core/circle-progress 纯函数
  （clampPercent / formatCircleText / getCircleProgressClassNames /
  getCircleProgressAria / resolveCircleColors），wxml 无法调函数，文案 / 类名 /
  aria 由 logic 层 createLhCircleProgressViewState 预算后直传模板。支持
  渐变色组（数组首尾作 canvas 线性渐变端点）、size / stroke-width 尺寸、
  track-color 轨道色、clockwise 逆时针、start-angle 起始角（12 点钟为 0、
  顺时针为正）、show-text=false（--no-text 修饰隐藏文案覆盖层）、linecap
  描边端点形状、label 无障碍可达名称。color / track-color 未传时回退与
  share styles 令牌同源的字面量色板（canvas 不能消费 var(--lh-*) token）。
  format 为函数属性，小程序不支持，本端不实现（使用方自行覆盖 text 值）。
  纯受控、无事件、无内部态，十个属性任一变化经 observers 联动重算视图状态
  并按 wx.nextTick 合流重绘（size 变化时重建 canvas 后备存储）。含 demo 页
  （pages/circle-progress，app.json 已登记）+ docs 页（含 SVG 模拟器）+
  侧边栏「新组件族」条目 + registry 工厂映射 + 24 例单测。
- 722712c: 新增 Countdown 倒计时组件（新组件族批次 3 打样）：墙钟差值驱动（后台切换不漂移），
  受控直显（model-value，不自驱动）与非受控自走（time + auto-start）双模式；格式化
  令牌 `DD/HH/mm/ss/S`；纯逻辑消费 `@lh-ui/share/lib/core/countdown/logic`
  （splitDuration / parseCountdownFormat / formatCountdown / computeRemaining），
  样式来自 share `styles/countdown` 净化产物。wxml 逐段渲染（tokenFlags 由 logic 层
  预计算，wxml 无分支逻辑）。附 demo 页（app.json 已登记）、docs 页 + 侧边栏条目、
  registry 工厂映射；share 重建 lib 后本地联动复测通过（312 tests）。
- 722712c: 新增 `lh-ellipsis` 组件：多行 CSS line-clamp（`--lh-ellipsis-rows` 变量）+ middle 位置 JS 截断（`truncateMiddle`），支持 expandable 展开/收起（受控 `expanded` 属性 / 非受控内部态）、自定义 action-text、i18n action 文案与 aria 无障碍标签。事件 `change`（detail: { expanded }）与 `clickaction`。截断与状态逻辑消费 `@lh-ui/share` core 纯函数（cjs lib 产物），无平台特化。含 demo 页（pages/ellipsis）+ docs 页（含 HTML 模拟器）+ 注册表守卫 + 13 例测试。另补登批次 1 五组件（list/search/pull-refresh/index-bar/watermark）的 docs 侧边栏「新组件族」分组（此前漏登）。
- 722712c: 新增 `lh-floating-panel` 悬浮面板组件（新组件族批次 3）：fixed 底部
  吸附面板，锚点几何全部消费 share core/floating-panel 纯函数——
  `normalizeAnchors`（百分比按视口高度换算 px + 升序去重，空列表回退
  默认 [60, '40%']）、`computeDragHeight`（拖拽跟手 + 钳制锚点区间）、
  `resolveSnapIndex`（松手吸附最近档位）、`anchorHeightAt`（档位取高）、
  `getFloatingPanelClassNames` / `getContentDraggableClass` /
  `getFloatingPanelAria` / `resolveFloatingPanelProps`（类名 / 无障碍 /
  契约归一）。root 节点 position: fixed 由 share styles
  `.lh-floating-panel` 提供（bottom: 0、left/right: 0），高度由内联
  style 承载，拖拽中叠加 --dragging 关闭过渡跟手，safe-area-inset-bottom
  （默认 true）叠加 --safe-area 底部留白。触控拖拽基于小程序 touch
  事件（无 pointer）：头部把手区（header slot 默认渲染 __handle）始终
  可拖，content-draggable（默认 true）时内容区整体可拖（模板 wx:if
  双分支，false 时为纯滚动容器）。视口高度取
  wx.getWindowInfo().windowHeight（getSystemInfoSync 兜底）。受控优先：
  model-value 变化即重算面板高度；松手后回写受控档位（setData 回写 +
  triggerEvent update:model-value 双通道，switch 同款口径）并广播
  change（detail: {index}）与 heightChange（detail: {height}）。
  props：anchors（默认 []，logic 层回退默认锚点）、model-value（默认 0）、
  content-draggable、safe-area-inset-bottom、disabled（禁拖，叠加
  --disabled）。含 demo 页（pages/floating-panel，app.json 已登记）+
  docs 页（含模拟器块）+ 侧边栏「新组件族」条目 + registry 工厂映射 +
  单测（22 条）。
- 722712c: # 新增 CheckboxGroup / RadioGroup / MenuItemGroup（group 语义三组件，M-w13）

  - **CheckboxGroup / RadioGroup**：微信小程序原生 relations 协议（descendant/ancestor）
    承载组态——子项点击回调组 toggle，组经子项 `_syncGroupState` 下发选中集合 /
    当前值 / 组级禁用 / 组级尺寸，支持同页多分组；选中集合与单选判定真源在
    share core（`toggleCheckboxValue` / `isRadioChecked`，Object.is 语义、不可变更新）。
    page 层不再需要手工维护 values 数组；不写分组标签时子组件旧用法完全兼容
  - **checkbox / radio 组态升级**：新增 size 属性（组模式由组统一下发，覆盖自身声明；
    `--small/--large` 修饰类落 share styles 真源）、relations ancestor 声明、
    `_syncGroupState` 下发入口与生效率计算（组级禁用取或、组态覆盖 model-value）
  - **MenuItemGroup**：纯展示型分组（title 属性 + title 插槽 + 组内列表容器），
    类名真源 share core/menu 的 `getMenuItemGroupClassNames`
  - **build-styles 同源登记**：SCSS_NAME_ALIASES 增 checkbox-group → checkbox、
    radio-group → radio、menu-item-group → menu（组壳样式在父级 scss；
    与 uniapp 仓三端同步口径一致，改后已在脚本头登记 M-w13）
  - 附 demo 页 ×3（miniprogram/pages，app.json 已登记）、契约测试 tests/group.spec.ts、
    docs 页 ×3 + 侧边栏条目
  - 真机验证项：relations 建联时序（子先于父 / 父先于子双兜底已实现）、
    组级尺寸在子项的视觉覆盖

- 722712c: 新增 `lh-highlight` 关键词高亮组件（新组件族批次 2）：把 content 按 keywords
  （数组 / 单字符串两种形态）切分为命中段 / 普通段，命中段以 `lh-highlight__mark`
  标记（家族令牌取色 + semibold），普通段纯文本；多关键词按长度降序最长匹配。
  分段 / 命中计数 / 截断 / 大小写归一 / 无障碍标签全部消费 `@lh-ui/share`
  core/highlight 纯函数（`splitByKeywords` / `countHighlightHits` /
  `truncateHighlightContent` / `getHighlightClassNames` / `getHighlightAria`），
  wxml 无法调函数，分段序列由 logic 层 `createLhHighlightViewState` 预算后直传
  模板（`wx:for segments` + `wx:key="key"`）。支持 case-sensitive 大小写敏感、
  highlight-class / highlight-style 命中样式透传、max-length 截断（截断后关键词
  仍参与分段，无二次截断）、无命中 --plain 修饰。无事件、无内部态，七个属性
  任一变化经 observers 联动 refresh 重算。含 demo 页（pages/highlight，
  app.json 已登记）+ docs 页（含 HTML 模拟器）+ 侧边栏「新组件族」条目 +
  registry 工厂映射 + 19 例单测。
- 722712c: 新增 `lh-image-preview` 图片预览组件（新组件族批次 2）：**降级为
  wx.previewImage 原生 API 薄壳**——免费获得原生缩放 / 滑动 / 双指能力，
  web 三端自绘（portal + 手势）的形态不在本端交付。组件不渲染遮罩 /
  swiper / 手势层，根视图为触发器包裹层（default slot，点击即从当前下标
  打开）；同时提供 `open(index?)` / `close()` 方法（使用方经
  selectComponent 调用）。下标换算（loop 取模回绕 / 边界钳制）、开合判定、
  下标文案、无障碍标签、props 契约归一全部消费 `@lh-ui/share`
  core/image-preview 纯函数（resolveImagePreviewIndex / isPreviewOpen /
  getImagePreviewClassNames / getImagePreviewIndexText /
  getImagePreviewAria / resolveImagePreviewProps），wx.previewImage 在组件
  方法内调用（logic 层 buildOpenParams 只产纯参数，便于单测 mock）。
  modelValue 回写走 switch 同款 setData 回写 + triggerEvent
  ('update:model-value') 双通道；事件 change（detail: { index }）与
  close（detail: {}）。【登记降级差异】swipe-duration /
  close-on-press-overlay / show-close / min-zoom / max-zoom 为 API 面对齐
  占位，wx.previewImage 无对应能力，本端不生效；close() 无原生关闭 API，
  置 modelValue=-1 并触发 close 事件（差异登记于 docs 平台差异章节）。
  含 demo 页（pages/image-preview，app.json 已登记）+ docs 页（含
  div.sim-frame 模拟器块）+ 侧边栏「新组件族」条目 + registry 工厂映射 +
  27 例单测。
- 722712c: 新增 `lh-index-bar` 索引栏组件（新组件族批次 1 收尾件，三件套）：

  - **组件**：`lh-index-bar`（侧栏 + 自渲染 scroll-view）+ `lh-index-bar-group`
    （锚点分组，prop `index`；锚点 id 供 scroll-into-view 定位）+
    `lh-index-bar-item`（普通条目，`disabled`）
  - **能力**：点击 / 触摸侧栏定位分组（`scroll-into-view` 锚点定位）、
    `bindscroll` 驱动 scroll-spy 激活联动（锚点度量经 createSelectorQuery
    组件作用域，视口 rect 换算回内容相对偏移）、激活索引高亮
    （`highlight-color`）、`item` 插槽、触摸提示气泡
  - scroll-spy 换算（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）消费
    share core 纯逻辑；demo 页（app.json 登记）与 docs 页同步登记；
    单测 10 例（视图状态映射 + 侧栏索引项构建 + properties 默认值）

- 722712c: 新增 `lh-list` 滚动列表组件（新组件族批次 1 收尾）：

  - **形态**：`scroll-view` 承载（`scroll-y` + `lower-threshold` +
    `bindscrolltolower`），状态机与触底门消费 `@lh-ui/share/lib/core/list/logic`
  - **底部三态**：loading（内嵌 `lh-spinner`）/ finished（「没有更多了」走语言包）/
    error（点击重试回写 `update:error` 并重发 `load`）
  - **immediateCheck**：节点 ready 后以 SelectorQuery 量内容高度，不足一屏即
    触发 load；度量不可得时保守跳过
  - **平台差异登记**：`empty-text` 与 empty 插槽因内容计数不可得在本端不生效；
    页面级滚动由使用方页面 `onReachBottom` 自行驱动（组件受控工作）
  - 单测覆盖视图状态映射 + 触底门 + properties 默认值；demo 页与 docs 页同步登记

- 722712c: 新增 `lh-pull-refresh` 下拉刷新组件（新组件族批次 1）：

  - **形态**：scroll-view refresher 事件映射（refresher-enabled /
    refresher-triggered 受控、bindrefresherrefresh 到顶触发），状态机与
    文案派生全部消费 `@lh-ui/share/lib/core/pull-refresh/logic` 纯逻辑
  - **事件**：input（触发时回写 true，v-model 路径）+ refresh（到顶触发）
  - **Slots**：default（内容）+ head（自定义头部）
  - 平台差异登记：alipay 端无 refresher，降级页面级 onPullDownRefresh；
    demo 页与 docs 页同步登记；单测覆盖视图状态映射 + 语言包兜底 +
    properties 默认值

- 722712c: 新增 `lh-qrcode` 二维码组件（新组件族批次 2 末件）：canvas 2d 形态渲染，
  编码器为**自研纯 JS**（share core/qrcode，实现完整 ISO/IEC 18004 链路：
  UTF-8 字节模式 → Reed-Solomon 纠错分块 → 交织 → 函数图形 → 8 种掩码
  惩罚择优 → 格式信息与版本信息 BCH，版本 1-40 全支持），**零第三方依赖**。
  矩阵经 share `encodeQrcode` 产出后由 `drawQrcodeToCanvas` 直接绘制在
  `<canvas type="2d">` 上（小程序模板不支持 SVG，取上下文方式与 lh-chart /
  lh-circle-progress 一致：SelectorQuery `.node()` + dpr 后备存储 +
  ctx.scale），wxml 无法调函数，画布尺寸 / 无障碍标签由 logic 层
  createLhQrcodeViewState 预算后直传模板。支持 level 纠错级别（L/M/Q/H）、
  version 固定版本（0 = 自动选最小可容纳）、margin 静默区、color / bg-color
  前景背景色（未传回退与 share styles 令牌同源的字面量色板，canvas 不能
  消费 var(--lh-*) token）、size 画布尺寸、label 无障碍可达名称
  （未传取 value 兜底）。空 value 与超容量（encodeQrcode 抛错）经组件层
  try/catch 守卫降级空态：清空画布（clearRect）并告警，不阻塞渲染。
  纯受控、无事件、无内部态，八个属性任一变化经 observers 联动重算视图状态
  并按 wx.nextTick 合流重绘（size 变化时重建 canvas 后备存储）。含 demo 页
  （pages/qrcode，app.json 已登记）+ docs 页（含模拟器块）+ 侧边栏
  「新组件族」条目 + registry 工厂映射 + 单测。
- 722712c: 新增 `lh-search` 搜索框组件（新组件族批次 1）：

  - **形态**：原生 input 封装（confirm-type="search"，bindconfirm 映射到 search
    事件）；bindinput 经防抖合并回写（triggerEvent input，v-model 路径）
  - **Props**：model-value / placeholder / shape（round 默认、square）/
    clearable（默认 true）/ disabled / readonly / max-length（0 = 不截断）/
    cancel-text / aria-label
  - **Events**：input（防抖合并回写）/ search / cancel / clear / focus / blur
  - 清除 / 取消显隐由 share core/search 纯函数派生；demo 页与 docs 页同步登记；
    单测覆盖视图状态映射 + 防抖触发器 + properties 默认值

- 722712c: 新增 `lh-signature` 签名组件（新组件族批次 3）：canvas 2d 触控笔迹，
  笔迹由 share core/signature 纯函数驱动——touchmove 经
  `drawSmoothSegment` 增量绘制（二次贝塞尔平滑），undo 走快照
  （`pushStroke` / `undoStroke` / `isSnapshotEmpty`）+ 整体重绘
  （`redrawSnapshot`），橡皮擦经 `globalCompositeOperation`
  `destination-out` 合成擦除（share redrawSnapshot 无擦除语义，端侧
  包一层 redrawSignature：普通笔画 source-over、橡皮擦笔画
  destination-out 回放）。canvas 宽 100%、高 = height px（默认 200），
  取上下文与 lh-qrcode / lh-circle-progress 同口径（SelectorQuery
  `.node()` + dpr 后备存储 + ctx.scale），触点换算用画布布局偏移
  （fields rect）。 props：pen-color 笔色、line-width 线宽（默认 3）、
  background-color 背景色、disabled 禁用、guideline 辅助基准线、
  height 画布高度、eraser 橡皮擦模式（canvas 不能消费 var(--lh-*)
  token，色值未传回退与 share styles 令牌同源的字面量色板）。事件：
  start / signing / end（detail: point {x, y}，画布坐标）；导出
  `toDataURL(type?, quality?)` 走 wx.canvasToTempFilePath 异步导出
  （canvas 2d 无同步 toDataURL，差异基于本仓命令式服务回调口径），
  结果经 `export` 事件传回 { url, tempFilePath }，失败告警不抛错。
  方法：toDataURL / clear / undo / isEmpty（使用方经 selectComponent
  调用）。七个属性任一变化经 observers 联动重算视图状态并按
  wx.nextTick 合流重绘（height 变化时重建 canvas 后备存储）。含 demo
  页（pages/signature，app.json 已登记）+ docs 页（含模拟器块）+
  侧边栏「新组件族」条目 + registry 工厂映射 + 单测（30 条）。
- 722712c: 新增 `lh-watermark` 水印组件（新组件族批次 2 首件）：

  - **能力**：文字水印（多行 `\n` 分隔）/ 图片水印（image 优先于 content）、
    `gap-x/gap-y` 平铺换算（gap-y 未传取 gap-x）、`rotate` 旋转、`opacity`
    不透明度、`z-index` 层级、`fullscreen` 全屏覆盖、`disabled` 关闭
  - **平台差异（登记）**：本端统一 **CSS 网格平铺** 形态（同 uniapp 口径，
    无 canvas tile），平铺位置换算走 share core 的 `layoutWatermarkCells`
    纯函数；容器尺寸经 createSelectorQuery 组件作用域度量（ready 与
    props 变化时重算，上限 60 单元防极端尺寸性能问题）
  - demo 页（app.json 登记）与 docs 页同步；单测 8 例（视图状态映射 +
    平铺单元构建 + properties 默认值）

- 722712c: M-w10 高难批：新增 3 个组件目录。

  - `lh-table`：MP 形态（外层 scroll-x + 内层 scroll-y 表体）、多级表头
    （share buildHeaderCells + 内联 grid 定位）、虚拟滚动（share
    computeRange 开窗 + 幽灵容器）、排序 / 筛选面板（root-portal 两帧度量
    - 草稿 → 确定两步提交）、斑马纹 `--even` 修饰类对齐 build-styles 的
      nth-child 改写
  - `lh-virtual-list`：scroll-view + 幽灵容器 + 定高开窗（share
    computeRange），声明式 item-size 契约
  - `lh-calendar`：纯 view 7 列 42 格网格（share generateCalendarDays），
    单选 / range / multiple 三模式 + input 折叠形态

  同步 3 demo 页 + 3 docs 页 + sidebar「数据展示」组扩容 + build-styles
  补丁 2 条（table 筛选遮罩、calendar 面板与网格布局补丁）。

  端内降级登记（docs 详列）：固定列 sticky 剔除、列宽拖拽不接入、
  sorter / formatter / filterMethod / itemSize 等函数类 props 不跨
  properties 传递、header / cell / default 插槽不接入（MP 无作用域插槽）、
  键盘导航不接入、文案固定中文。

- 722712c: ### M-w11 对齐批：share 后期新组件 8 个 + 优化项落地

  **新增组件**（全部消费 `@lh-ui/share/lib/core/<name>` 纯函数真源，零 core 副本）：

  - **lh-link**：语义色 + 下划线形态（`getLinkClassNames` 真源）；端内无
    href 导航语义，点击走 `bind:click`；下划线经构建期补丁落到 text 节点。
  - **lh-text**：排版级别 / 语义色 / 布尔修饰 / 单行多行省略
    （`getTextClassNames` / `getEllipsisStyle` 真源）+ copyable 复制按钮
    （端内以 `copy-text` 为内容来源走 `wx.setClipboardData`）。
  - **lh-result**：四状态结果页（`getResultClassNames` / `getResultIconName`
    真源），iconfont 字形承载。
  - **lh-collapse / lh-collapse-item**：激活键切换 / 手风琴
    （`toggleCollapseKey` 真源），relations 父子联动同 menu 家族口径；
    高度过渡端上不接入（wx:if 直接开合）。
  - **lh-input-tag**：标签录入（`insertInputTag` / `removeInputTag` 真源）；
    enter 走软键盘完成键、comma / space 走尾字符判定（MP 无按键事件）。
  - **lh-autocomplete**：输入即过滤（`filterSuggestions` 真源）+ root-portal
    建议面板；选中回填 label、提交 value（share 契约）。
  - **lh-mentions**：@ 提及（`getMentionContext` / `insertMention` 真源）；
    光标位置端上不可读，以文本末尾为光标（仅支持尾部 @ 触发，与 uniapp
    MP 分支同口径）。
  - **lh-color-picker**：饱和度板 + 色相 / 透明度滑杆触摸拖拽（uniapp MP
    分支同构）+ 预设色板 + hex/rgb 输入（`parseColorString` / `formatColor`
    / `rgbToHsv` / `hsvToRgb` 真源）。

  **优化项落地（清查登记的「暂缓」项）**：

  - **locale 文案通路**：新增 `src/utils/locale.ts` 桥接 config 单例与
    share `lhlocale`（t / 插值 / subscribe）；`<lh-config-provider>` 增
    `locale` 属性（或 `setLhConfig({ locale })`），语言变更即时重渲染；
    table / date-picker / time-picker / transfer / pagination 五组件接入
    share 语言包（未命中回退中文兜底），撤掉对应「文案固定中文」降级。
  - **受控态**：lh-tree 增 `expanded-keys` / `selected-keys` /
    `checked-keys`（非 null 受控生效，切换发 `update:*-keys`）、lh-table
    增 `filtered-values`（非 null 受控生效，筛选发 `update:filtered-values`）；
    撤掉对应「受控模式不接入」降级。
  - **transfer 全选半选**：`lh-checkbox` 增 `indeterminate` 属性（share
    styles 的 `--indeterminate` 修饰类），transfer 全选框 some 态半选。
  - **cascader multiple 多选**：面板叶子项点击切换勾选（不关面板）、触发器
    tags 展示（`__tags` / `__tag` / `__tag-more`，标签 ✕ 移除）、
    `collapse-tags` 折叠为 1 条 + `+N`（uniapp 同构，值发末级数组）；撤掉
    「multiple 不接入」降级。

  配套：`src/index.ts` 登记 + 工厂导出、registry 契约（FACTORIES / 默认值 /
  wxml BEM 守卫）、281 条单测、14 个 demo 页（app.json 68 页）、docs 页
  带 sim-frame + 端内降级登记；SCSS 别名 collapse-item → collapse 与
  COMPONENT_WXSS_PATCHES 6 条（link / text / autocomplete / input-tag /
  mentions / color-picker，AGENTS.md 红线 2 同口径登记，三仓脚本头同步）；
  计划文档新增「后期优化方案（M-w12 候选）」章节留档未落地项。

- 722712c: ### M-w12 统计图批：新增 lh-chart 组件（零第三方图表库）

  家族首个统计图组件，canvas 2d 手写渲染（禁 ECharts / F2 / uCharts 等
  运行时依赖），数据契约与刻度 / 几何 / 命中检测走本次同步新增的 share
  `core/chart` 纯函数底座（见 share changeset chart-core）。

  **新增组件**（`src/components/lh-chart/`，逻辑层引 share core 真源）：

  - **五图型**：`type="line|area|bar|pie|donut"` 单组件收口（uCharts 式 type +
    data 范式）：折线 / 面积（直线或单调三次贝塞尔平滑）、柱状（分组并排 /
    `stack` 堆叠，正负值锚 0 基线）、饼图 / 环图（`donut` 内半径缺省 0.6）。
  - **canvas 2d**：`<canvas type="2d">` + dpr 缩放（防字体模糊）+ Path2D
    消费 share 几何的 SVG path 字符串（与 web 端同构）；入场动画 450ms
    （柱生长 / 折线描画 / 面积淡入 / 扇区扫描，`animated` 可关）。
  - **触摸交互**：canvas hit-test（最近邻 / 区间 / 极坐标）+ WXSS view
    浮层 tooltip（折线按类目显示全部系列，饼图带占比百分比）；抬手触发
    `select` 事件（`{ label, seriesName, value, x, y }`）。
  - **图例**：WXSS 图例点击切换系列 / 扇区显隐，自动重绘（隐藏后色板位置经
    originIndex 保持稳定；pie/donut 图例语义为扇区 labels）。
  - **主题取色**：几何颜色为 `var(--lh-chart-series-N)` token 字符串
    （WXSS 级联自动跟随明暗主题）；canvas 绘制前经隐藏探针视图的
    computedStyle 解析为具体颜色，失败回退同源色板（探针 API 支持度 =
    P0 真机验证项）。
  - **空数据态**：无系列 / 数据全空 / 图例全隐时渲染占位文案，canvas
    节点按需重建。
  - **单测**：tests/chart.spec.ts（端侧 logic + mock ctx 渲染断言）+
    registry FACTORIES / 默认值断言 / wxml 静态类名守卫（新增
    `__probe` 补丁经 build-styles.mjs 注入并按红线 2 例外口径登记）。

  **配套**：`src/index.ts` 登记 + 工厂导出、demo 页（app.json +1 页）、
  docs 页（带端内降级登记）、build-styles.mjs 增 chart 探针补丁（M-w12
  同源登记）；Skyline 渲染引擎下 canvas 2d 支持度列为真机回归项。

- 722712c: 修复 message/loading 宿主组件样式断供：挂载点组件此前不在 build-styles 组件扫描范围，宿主 wxss 从未生成，demo 里消息与加载遮罩无样式渲染。现由净化管线产出 lh-message-host.wxss / lh-loading-host.wxss 并纳入 verify:wxss 门禁（build-styles / verify-wxss 与 uniapp 三仓同步）。

  补齐 lh-config-provider 四件套：新增 logic.ts / types.ts（getLhConfigProviderClasses 纯函数），组件 options 改引 logic 层，与其余组件接线一致；新增 config-provider / loading 独立 demo 页。

- 722712c: 新增布局与基础组件 9 项（13 个目录，对齐 share core 契约与 uniapp 粒度）：Divider（text prop 为端内文案形态）、Space、Grid（lh-row/lh-col，CSS Grid + virtualHost，响应式断点与 gutter 暂缓）、Layout 家族（layout/header/aside/main/footer，纯容器 + shared 隔离复用样式）、Avatar（fit 映射 `<image mode>`，失败回退链）、Badge、Card（loading 骨架行）、Empty（iconfont 插画兜底）、Image（wx.previewImage 预览、原生 lazy-load）。

  布局类组件（space/row/col/layout 家族）json 追加 `virtualHost: true`——flex/grid 子项语义要求宿主节点虚拟化，registry 测试反向断言该清单。

  修复 kebab 键归一缺失的一类潜在运行时 bug：properties 的 kebab-case 键（`label-position` / `model-value` / `close-on-click-modal` / `active-text` / `open-type` 等）未转 camelCase 即传入 logic 层，导致 lh-input float label 永不浮起、lh-radio 永不显示选中、lh-dialog 点遮罩关不掉、lh-switch 文案失效、lh-button 的 open-type 从未透传（单测直传 camelCase 掩盖了全部五处）。新增 `src/utils/props.ts` 的 `normalizePropsKeys` 并在组件层统一接线。

  docs 基建：新增 `build:docs-styles` 管线（净化 WXSS 复用为模拟器样式，`page` 作用域映射 `.sim-frame`），全站 16 个内容页补齐真实类名模拟器；sidebar 重组为 8 组；guide 新增端差异 / 平台能力与验证 / 常见问题三页。

- 722712c: 新增数据展示组件批 9 个目录（M-w6，对齐 share core 契约与 uniapp 粒度）：Statistic（精度 + 千位分隔 + 超大数字符串路径不丢精度）、Timeline / Timeline-item（relations 父子联动：alternate 交替侧与末项去轴线由容器下发，替代 uniapp 的 provide/inject）、Descriptions（span 归一换行 + 末行补位，内联 flex 百分比行布局）、Skeleton / Skeleton-item（loading 门控默认插槽，avatar 占位与 shimmer 动画）、Alert（语义图标 iconfont + closable 内置隐藏与 close 事件）、Progress（line 形态，circle 端内降级、百分比钳制与 100 自动 success、状态色/自定义色）、Spinner（小程序端 view + border 三边着色圆环，尺寸经 share LH_SPINNER_SIZE_PX 映射内联）。

  构建期组件内联 wxss 补丁机制（AGENTS.md 红线 2 已登记例外）：`build-styles.mjs` 新增 `COMPONENT_WXSS_PATCHES`，目前仅注入 spinner 的 `.lh-spinner__ring` + `@keyframes lh-spinner-ring-rotate`（share spinner 样式源只覆盖 H5 SVG 环，与 uniapp 小程序端 SFC 内联样式同构）；同步新增 SCSS_NAME_ALIASES 的 timeline-item / skeleton-item → 父级 scss 别名（wxapp 无组件间样式引用机制）。两处均在 wxapp 与 uniapp 两仓脚本头完成同源登记。

  端内差异登记：progress 的 color（函数）与 format（函数）wxml 数据绑定不可传、alert 的 title/close 具名插槽、skeleton 的逐行具名插槽、descriptions 的逐项作用域插槽均不支持，docs 各页已注明。demo 新增 7 页（timeline / skeleton 页内含子组件演示），docs 新增 7 页并挂入「数据展示」导航组。

  修复 share core 契约漂移一处：`getInputWrapperModifiers` 的 Pick 参数已扩展 `labelPosition`，lh-input 的 wrapper 类计算补传该字段（share 仓 lib 产物更新后暴露，typecheck 捕获）。

  测试基建：新增 `tests/runtime-smoke.spec.ts`——模拟小程序 Component 运行时（properties 默认值注入 / attached / observers 按观察键调度 / setData 只对实际变化的键重触发 / triggerEvent / relations 节点联动），对全部 34 个组件工厂跑完整胶水链路，覆盖纯函数单测的盲区（含 timeline relations 的 alternate 交替侧与末项下发、alert close 事件产出）。

- 722712c: 新增导航批 15 个组件目录（M-w7，对齐 share core 契约与 uniapp 粒度）：Breadcrumb / Breadcrumb-item（maxItems 折叠 + 点省略号展开，relations 下发位置参数；item `to` 走 wx.navigateTo）、Pagination（受控 current、picker selector 条数切换、草稿 + confirm/blur 跳页）、Steps / Step（状态推导 + 横向折行 `--line-last`（子项自度量 offsetTop 上报，度量失败降级不挂）、可点击切换）、Tabs / Tab-pane（relations 收集页签记录、scroll-x 头部、面板常驻 hidden 显隐、closable/addable）、Menu / Menu-item / Sub-menu（relations 三级联动、uniqueOpened 互斥、横向 / 折叠态子菜单飞出面板走 root-portal + 两帧度量 + 页内遮罩）、Affix（scrollTop 注入驱动 + 占位/自身双度量防反馈死锁、吸底判定）、Anchor（页面级 SelectorQuery 锚点度量、点击抛 update:scrollIntoView 事件契约 + wx.pageScrollTo 兜底、嵌套层级）、BackTop（阈值显隐 + 阶段类过渡状态机、scrollend 150ms 防抖、回顶事件契约/页面滚动兜底）、Dropdown / Dropdown-item（root-portal 弹层 + share computePosition 方位翻转、trigger hover→点击降级 / contextmenu→longpress、command 上抛、visible 受控）。

  新增弹层定位基建（M-w7 提前建设，供本批 dropdown / sub-menu 与后续 M-w8/M-w9 弹层复用）：`lh-root-portal` 组件（原生 root-portal，基础库 ≥ 2.25.2，低版本页内 fixed 兜底，容器指针穿透自节点恢复 auto）+ `src/utils/measure.ts`（组件作用域 / 页面级双重度量 + 视口尺寸）+ `src/utils/overlay.ts`（z-index 自 2000 递增 + 弹层栈）。build-styles.mjs 扩展：`COMPONENT_WXSS_PATCHES` 增 root-portal / sub-menu / dropdown 三条补丁（root-portal 为纯端内补丁组件——无 share scss 时仅写补丁产物，主循环存在性守卫），SCSS_NAME_ALIASES 增 breadcrumb-item / step / tab-pane / menu-item / sub-menu / dropdown-item 父级别名；三仓同步登记已写入 uniapp 脚本头。

  端内差异 / 暂缓登记（docs 各页注明）：嵌套 sub-menu 暂不支持（relations 无法对同一目标声明父子两端）；hover / 键盘导航 / focus-trap 不接入；affix 的 target 端上不生效；dropdown 触发器滚出视口不自动收起、进出过渡不绑定；菜单文案暂为固定中文（组件层 locale 通路待后续批次）。

- 722712c: 新增反馈与弹层批 4 个组件（M-w8，对齐 share core 契约与 uniapp 粒度）：Drawer（方向/尺寸走 share 真源；进出过渡为阶段类 + setTimeout 状态机，300ms 对齐 share scss 时长；root-portal 承载，遮罩 catchtouchmove 拦截滚动穿透；maskClosable 默认 true 同 uniapp UI 层覆盖）、Popconfirm（语义类型/图标走 share 真源；root-portal 弹层两帧度量 + 遮罩点击关闭但**不发 cancel**；hover/focus 触发降级为点击）、Popover（方位 12 选 + 箭头/宽度控制；matchTriggerWidth 选项为 M-w9 select 铺路）、Tooltip（触发器根 inline-block 收缩防浮偏；点击/长按同一显隐守卫；effect 固定 dark）。

  新增 notification 命令式服务（对齐仓内 message / loading 挂载点模式）：`src/notification/` 的 store（listener-set 发布订阅 + 全局 duration/offset 配置 + id 生成与 onClose 回调）+ service（openLhNotification 与 success/info/warning/danger 快捷方法，error 需直传 type）+ `lh-notification-host`（四角分组渲染走 share groupNotificationsByPosition，自动关闭定时器在 host 实例上，detached 时 closeAll 避免滞留）。`LH_WXAPP_HOSTS` 追加 lh-notification-host。

  build-styles 增 popconfirm / popover / tooltip 三条 `__mask` 遮罩补丁（同 M-w7 sub-menu/dropdown 口径）与 HOST_SCSS 的 notification 宿主样式映射。

  端内差异登记（docs 各页注明）：弹层进出过渡不绑定（MP transitionend 不可靠，drawer 除外）；hover / focus 触发降级点击；显隐延迟仅 H5 hover/focus 生效；popconfirm 遮罩关闭不发 cancel；notification 定时器在 host 实例而非 store（同 message，异于 uniapp）。demo 新增 5 页，docs 新增 5 页（反馈组扩容 + 命令式服务组挂 Notification）。

- 722712c: M-w9 表单批：新增 14 个组件目录（表单组）。

  - 容器与控件：`lh-form`（校验上下文 + validate/validateField/resetFields）、
    `lh-form-item`、`lh-input-number`、`lh-rate`（整星点选）、`lh-segmented`、
    `lh-slider`（触摸拖拽 + 松手提交）
  - 弹层选择：`lh-select`（filterable）、`lh-cascader`（逐列 scroll-view +
    搜索）、`lh-date-picker`（日期 / 月份 / 年份三视图 + 两步提交）、
    `lh-time-picker`（三列 scroll-view + scroll-into-view 锚点）
  - 数据型：`lh-upload`（chooseMedia 守卫回退 + 内置 wx.uploadFile +
    自绘进度）、`lh-transfer`（双 scroll-view + 内嵌 lh-checkbox）、`lh-tree`
    （扁平渲染 + 级联勾选 + 虚拟化开窗）、`lh-tree-select`（触发器 + 内嵌
    lh-tree，share 无 core 的登记胶水组合）

  同步 9 个 demo 页 + 14 个 docs 页 + sidebar「表单组件」组扩容；
  `build-styles.mjs` 新增 cascader / date-picker / time-picker / transfer /
  tree / tree-select 的 `COMPONENT_WXSS_PATCHES` 条目（遮罩与少量 SFC 内联
  同构补丁，uniapp 仓三仓同步登记）；新增约 60 条 logic 层单测与
  properties 默认值断言。

  端内降级登记（docs 逐组件详列）：request / load / disabledDate 等函数
  props 无法跨 properties 传递；datetime / range 仅类型预留（家族 P-08）；
  键盘导航与拖放不接入；全选半选态不接入；文案固定中文。

### Patch Changes

- 722712c: 补齐 86 个组件页的九语言译本（文档站九语言内容完整里程碑）：
  - docs/{en,zh-TW,ja,ko,es,ar,fr,ru}/components/ 下除既有 segmented 外的全部
    86 个组件页共 688 页，按根级 docs/i18n/glossary.md 术语表与各语言既有
    guide/页面文风翻译；H1 统一取自 docs/.vitepress/data/component-labels.ts
    的九语言标签值，并对既有 segmented.md 的 H1 做了同一性修正；
  - 代码块/HTML 模拟块内的意境词（水墨/丹青/青花瓷/松花绿/藤黄/朱砂等）
    按术语表保留中文原词（en/ja/ko/zh-TW）或中文+括注（es/ar/fr/ru），
    `DD天HH:mm:ss.S` 类格式串、API 真实默认值串（`确定`/`取消`/`至` 等）
    逐字保留；`sim-note`、表头、`:::tip` 等按各语言既有体例本地化；
  - 至此 87 个组件页在九语言下全部齐备，语言切换不再触发回退/404 兜底。
- 722712c: 文档站九语言 + 主题预设切换器（统一工程）：
  - config.ts 重写为家族 LOCALES + UI + buildLocales 模式（内容门禁 existsSync），
    补 nav / 侧边栏 / 页脚 / 暗色开关九语言文案，指南服务标签数据化；
  - 新增 data/component-labels.ts（8 组 87 项，九语言标签沿用兄弟仓同源数据）；
  - 新增预设色板切换器 + useDocsPresetTheme composable + config 防闪烁脚本 +
    `--vp-c-brand*` 映射 + scripts/local-share-alias.mjs 本地联动守卫；
  - 完成指南（6 篇）、服务（3 篇）、首页与 segmented 组件页九语言译本，
    组件页翻译按批次推进中；
  - 修复切换器语言判断：page.lang 恒 undefined（PageData 无此字段），改用
    useData().lang（按路由解析 locale lang），外语页切换器标题与预设名
    不再固定显示中文。
- 722712c: 修复文档站「切换语言 404 / 落到中文首页」家族级缺陷：
  - VitePress 语言菜单按「当前页路径 + 目标 locale 前缀」纯字符串拼链接、零
    存在性校验，译本缺页时切语言会 404（线上再被 nginx try_files 兜底成中文
    首页）。新增 config 构建期 locale 页面清单（生成 locale-pages.ts，gitignore），
    主题语言菜单拦截器据此把缺译本的目标回退到该语言首页；
  - 侧栏条目级门禁：缺译本的组件页从该语言侧栏隐藏，整组为空时隐藏整组；
    nav 入口门禁：「组件」链接回退到该语言首个存在的组件页；
  - 新增 NotFound 组件：缺失路径命中 locale 前缀且中文原文存在时，提示
    「本页暂无该语言译本」并给出原文链接与该语言首页链接；
  - 修复切换器语言判断（page.lang 恒 undefined → useData().lang，见既有
    changeset）之外顺带的同类问题。译本补齐后门禁自动失效。
- 722712c: 修复 0.1.0 已发组件的模板 BEM 漂移（组件实际渲染无样式，share styles 是唯一真源）：switch 轨道 `__track`/`__thumb`/`__text` → `__core`/`__label`（滑块由 `::after` 绘制）；input `__control` → `__inner`；dialog 遮罩 `__mask` → `__overlay`；checkbox / radio 勾选标记改由 `__box::after` 伪元素绘制（删除无效的 iconfont `__mark` 子节点）；message 宿主图标逻辑修正为 share `getMessageIconName`（info/success/warning/danger 各有语义图标、loading 无图标，此前恰好写反）并移除不存在的 `lh-message__dot` 兜底；loading 宿主删除无样式的 `lh-loading__spinner`/`__icon` 包裹类；dialog 补 `open` 事件（visible false→true 时触发，对齐 uniapp 契约）。

  新增 registry 防漂移守卫：`LH_WXAPP_VERSION` 与 package.json version 反向断言；组件 wxml 静态 `lh-*` 类名必须存在于净化产物 wxss（BEM 真源守卫，未来批次自动受益）。`LH_WXAPP_VERSION` 由占位 '0.0.0' 修正为与 package.json 一致。

  docs 准确性对齐：dialog（sim 遮罩类名、补 open 事件、z-index 默认值改为「—」）、card（删除虚构的 header 插槽）、layout 家族（补 `extra-class` props 表）、image（sim 错误态由 `--error` 修饰符改为 `__error` 占位元素）、platform（基础库统一 ≥3.5.0、修正 input 行陈述、回填 M-w5 适配矩阵）、icon（iconfont 引入路径改为相对 miniprogram_npm 形态）、9 个组件页补齐 Slots 章节、loading 服务 background 默认值表述精确化。

- 722712c: ### 文档漂移与登记一致性修复批（M-w11 批次二）

  - **17 个 M-w9/M-w10 文档页补齐 sim-frame 模拟器**与「非真机渲染」声明条
    （form / form-item / input-number / rate / segmented / slider / select /
    cascader / date-picker / time-picker / upload / transfer / tree /
    tree-select / table / virtual-list / calendar）：静态 HTML 直接引用
    净化产物类名，与 M-w1~M-w8 页面同构（计划文档 §九 D19 契约）。
  - **补齐 6 个缺失 demo 页**：rate / segmented / slider / input-number /
    form-item / root-portal（4 件套 + app.json + 首页清单），demo 工程从
    54 页升至 60 页。
  - **cascader.md Props 表补登** `multiple` / `cascading` / `collapse-tags`
    （实际 properties 均存在，原文档只在降级段提及）；table.md /
    calendar.md 的 `type: null` 属性补「任意类型，数字 px / 字符串 CSS
    长度」与受控值容错口径说明。
  - **platform.md 降级条目同步到组件页**：badge `offset` 暂缓、card
    `shadow=hover→always`（原仅登记在平台能力矩阵）。
  - **计划文档回填**：P1 留位段（select/form/tooltip/breadcrumb/pagination
    均已交付）、M-w3「CI/release workflow 未建」（实际已建）、§八契约测试
    实际落位说明（并入 `tests/registry.spec.ts`，未建 `tests/contract/`
    属有意口径）。
  - 附带批次一登记项：table 筛选面板「不随滚动重定位」降级、calendar
    `model-value` 容错解析口径（对齐 date-picker 的 P-08）。

- 722712c: ### 运行时修复批（M-w11 批次一）

  修复清查发现的视口度量类高危 bug 与若干一致性缺陷（均被「单测直传
  viewportHeight / 手工 Date」掩盖，本轮一并补回归测试）：

  - **lh-virtual-list**：`viewportHeight` 从未被写入，`computeRange` 拿 0
    视口退化成只渲染约 4 项（列表下半部永久空白）。数值型 `height` prop
    先行兜底 + `ready` 生命周期用 `measureRect` 校准；`height` 变化重置兜底。
  - **lh-table**：虚拟模式视口度量从 `attached` 移到 `ready`（违反
    `measure.ts` 自身「度量须在 ready 之后」红线，attached 度量必落空），
    度量前以数值 `height` / `max-height` 兜底；筛选面板度量失败改为自动
    关闭（原状态：全屏遮罩在、面板不可见）；`onBodyScroll` 帧级合并
    （`wx.nextTick`，去抖全量重算）。
  - **lh-tree**：`onScroll` 补 scrollTop 相等性守卫（与 virtual-list / table
    同口径）；`virtual-height` 非正值经 `clampViewportHeight` 净化，不再走
    0 视口退化窗口。
  - **lh-calendar**：`buildViewState` 补 `initialized` 守卫（防 attached 前
    observer 渲染「公元 0 年」面板）；`model-value` 容错解析（`Date` /
    时间戳 / `yyyy-MM-dd`[ `HH:mm`] 字符串，wxml 绑定会序列化 Date），
    选中态与回显文案同步走该解析，无法识别的值回退「今天」锚点——已登记
    端内降级（对齐 date-picker 的 P-08 口径）。
  - 测试加固：`getViewportFallback` / `getTableViewportFallback` /
    `clampViewportHeight` / `normalizeCalendarDate` 纯函数断言 + 退化窗口
    与序列化受控值回归锚点；`wx.nextTick` 全局声明补齐。

- 722712c: docs 补齐 root-portal 组件文档页（弹层承载：原生 root-portal / 低版本页内 fixed 双形态、z-index 递增分配、pointer-events 穿透机制），并在 sidebar「配置」分组登记。
- c0873ae: 升级 `@lh-ui/share` 至 ^0.6.0——消费 share 0.6.0 新增的 core 子路径（barcode/qrcode/navbar/tabbar/action-sheet/notice-bar/countdown 等），修复 CI 单仓 clone 回退 npm 时的 typecheck 失败
- 722712c: 测试深度重构（统一补齐工程质量加固 Track B）：纯测试结构调整，不影响库 API。

  - **拆巨石**：`tests/components.spec.ts`（232 例挤在单文件）按组件拆为
    `tests/components/<name>.spec.ts` 共 66 个文件（含 checkbox-radio /
    cascader 各自合并同族 describe），断言一字不改、用例计数不丢；同时把
    原平铺的 21 个新组件 spec 统一收纳进 `tests/components/`（import 相对
    路径相应改写），仓库测试组织变为「tests/components/ 组件按件归属 +
    tests/ 根下仅留 registry / runtime-smoke / services 三件基础设施」。
  - **countdown 零覆盖补齐**：新增 `tests/components/countdown.spec.ts`
    共 18 例——logic 层（props 归一 / 逐段渲染 segments+values / DD 取整
    与 HH 取模口径 / S 三位补零 / 负值 NaN 钳制 / 令牌段判定 /
    computeRemaining 墙钟差值）+ Component 调度层（受控 model-value 直显
    与非受控 autoStart 自驱动分流、pause/start 记住剩余、reset 回到 time
    总时长、disabled 门控、millisecond 16ms 帧率、归零 finish 收口、
    detached 摘除 ticker）。
  - **抬下限**：原 6-7 例的薄弱件补到 ≥8——carousel 6→9、list 6→8、
    search 6→8、pull-refresh 7→8；新组件族 14 件全部 ≥8（其中 ellipsis 13、
    highlight 19、index-bar 10、watermark 9、circle-progress 24、
    image-preview 27、qrcode 27、signature 30、floating-panel 21）。
  - 全仓用例 624 → 651，单测文件 25 → 91。

- 722712c: Track C：小程序端交互组件无障碍（aria）属性补齐，不影响库 API。

  - **share 真源优先**：有 `@lh-ui/share/core` 专属 `get*Aria` 真源的组件
    经 logic 层展平落图——lh-autocomplete / lh-mentions 触发器
    `role=combobox` + `aria-expanded` + `aria-haspopup=listbox` +
    `aria-controls`，面板 `role=listbox`，选项 `role=option` +
    `aria-selected` + `aria-disabled`；lh-breadcrumb-item 末项
    `aria-current=page`；lh-calendar 日期格 `aria-current=date`（选中）/
    `aria-disabled`（range 约束外）、翻页按钮 `aria-label`；lh-form-item
    内容区 `aria-invalid` + `aria-describedby`（关联错误文案元素 id，
    share `getFormFieldErrorId`）+ `aria-required`；lh-input 无可见 label
    时以 placeholder 为 `aria-label`、字数统计走 `aria-describedby`；
    lh-upload 触发区 `role=button` + `aria-disabled`（share
    `getUploadDropzoneAria`）、文件项 `aria-describedby` 关联状态描述元素
    （share `getUploadFileAria`）、上传进度条 `role=progressbar` +
    `aria-valuenow`。
  - **端侧轻量口径（share 无对应模块，对齐 uniapp 端同构）**：lh-backtop
    `role=button` + `aria-label`（返回顶部）；lh-color-picker 触发器
    `role=button` + `aria-expanded` + `aria-label` + `aria-disabled`，
    饱和度板 / 色相 / 透明度滑杆 `role=slider` + `aria-valuemin` /
    `aria-valuemax` / `aria-valuenow`；lh-input-tag 输入框 `aria-label`、
    删除按钮 `role=button` + `aria-label`（移除标签）；lh-transfer 列表
    `role=listbox` + `aria-multiselectable`、列表项 `role=option` +
    `aria-selected` + `aria-disabled`、移动按钮 `role=button` + `aria-label`
    - `aria-disabled`；lh-tree-select 触发器 `role=combobox` +
      `aria-haspopup=tree` + `aria-controls` + `aria-label`（树本体节点
      aria 由 lh-tree 承载）；lh-virtual-list 视口 `role=list`、项
      `role=listitem`。
  - **同步修正端内降级登记**：移除各件「aria 属性不接入（MP 无障碍属性
    通道）」的过时登记（MP wxml 支持 `aria-*` 属性）；可达名称文案统一
    走 share locales（backtop / colorPicker / inputTag / transfer /
    treeSelect / upload / ariaLabels 命名空间）。
  - **lh-collapse**：容器仅承载类名 + 默认插槽，无自身交互面，aria 落图
    在 lh-collapse-item（头部 `role=button` + `aria-expanded` +
    `aria-disabled`，此前批次已补），本件无需改动。
  - **测试**：新增 `tests/a11y.spec.ts` 共 26 例集中断言上述展平函数与
    挂载产物（含 lh-input / lh-breadcrumb-item 的 attached data 落图），
    tests 目录 `aria-` 断言 4 → 32，全仓用例 651 → 677。

## 0.1.0

### Minor Changes

- 9cc8916: 原生微信小程序组件库首次立项（总纲 D24，2026-11-03）。M-w1 阶段交付：

  - 仓脚手架：package.json / AGENTS.md / LICENSE / tsconfig / .changeset / .gitignore
  - share 消费机制：`scripts/local-share-sync.mjs` 三级存在性守卫（同级 `../lh-ui-share` 的 `es/`+`lib/` 产物 → npm 包 → 报错），同步到 gitignore 的 `vendor/`；组件内以 `@lh-ui/share/lib/core/<name>/logic` 显式 cjs 路径引用（开发者工具 npm 构建对 `exports` 子路径解析不确定，M-w1 待实测回填结论）
  - 构建管线（与 `lh-ui-uniapp` 同源、三端同步：uniapp / wxapp / alipay）：
    - `build-styles.mjs`：share SCSS → sass → postcss 净化（`:root`→`page`、暗色→`page.dark`、H5-only 规则剔除、逻辑属性物理兜底、通配映射）→ 组件 `lh-*.wxss`
    - `verify-wxss.mjs`：WXSS 白名单门禁（`prepublishOnly` 硬卡，规则与 uniapp 对齐）
    - `build-iconfont.mjs`：share `LH_ICON_SVGS_CONST` → ttf → base64 自足 `iconfont.wxss`（小程序不支持 `<svg>`）
    - `build-components.mjs`：tsc 编译组件 TS → `dist/components/`（开发者工具 npm 构建不编译包内 TS，必须发布 js）
  - P0 组件：button / icon / input / tag / checkbox / radio / switch / dialog / config-provider + message / loading 命令式服务（挂载点组件模式，同 uniapp D-3）
  - demo 工程 `miniprogram/`：微信开发者工具打开即预览（发包排除）
  - 测试：Vitest 测组件逻辑层（`createLh<Name>Options` 纯函数工厂）+ 契约测试（组件 properties ↔ share core types）+ registry 反向扫描
  - docs 站：VitePress（5188，部署 `/lhui/wxapp/`），组件示例用内联静态 HTML 手机框模拟器（D19 模式）

  零第三方框架依赖：运行时 dependencies 唯一 `@lh-ui/share`（家族第一方共享层，不受「不得依赖第三方库」约束）。API 与 vue3 / react / uniapp 对齐，组件 props 契约真源是 share core `types.ts`。

  本地验证（2026-11-03 全链路通过）：typecheck 0 error（联动兄弟 share 源码）、单测 32/32（Vitest）、
  build 全链路（iconfont 37 图标 / styles theme+9 组件 / tsc / demo 镜像 107 文件）、verify:wxss 门禁
  零违规、lint 0 error 0 warning、docs:build 16 页。修复要点：wx.ts options 签名放宽（this/参数
  方差）、枚举类 props cast、lh-config-provider 移入 src/components 对齐 registry、vitest alias 用
  process.cwd() 而非 import.meta.url、tsc 构建绕开 npx 包装器直跑 node。
