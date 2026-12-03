---
'@lh-ui/wxapp': minor
---

新增「新组件族批次 4」五件：Navbar 顶部导航栏 / Tabbar 底部标签栏 /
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
  + dpr 后备存储），CODE128 / EAN-13 编码消费 share 自研编码器（零第三方
  依赖）；画布宽 = 模块数 × 2px 保证条纹可扫描；空 value 与编码失败
  try/catch 降级空态。

附五件 demo 页（miniprogram/pages/{navbar,tabbar,action-sheet,notice-bar,barcode}）
+ app.json 注册、docs 页 + 侧边栏条目、每件 14-20 例单测与 registry
反向登记（FACTORIES + 默认值断言 + BEM 静态类守卫）。
