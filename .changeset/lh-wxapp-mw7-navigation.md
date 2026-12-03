---
'@lh-ui/wxapp': minor
---

新增导航批 15 个组件目录（M-w7，对齐 share core 契约与 uniapp 粒度）：Breadcrumb / Breadcrumb-item（maxItems 折叠 + 点省略号展开，relations 下发位置参数；item `to` 走 wx.navigateTo）、Pagination（受控 current、picker selector 条数切换、草稿 + confirm/blur 跳页）、Steps / Step（状态推导 + 横向折行 `--line-last`（子项自度量 offsetTop 上报，度量失败降级不挂）、可点击切换）、Tabs / Tab-pane（relations 收集页签记录、scroll-x 头部、面板常驻 hidden 显隐、closable/addable）、Menu / Menu-item / Sub-menu（relations 三级联动、uniqueOpened 互斥、横向 / 折叠态子菜单飞出面板走 root-portal + 两帧度量 + 页内遮罩）、Affix（scrollTop 注入驱动 + 占位/自身双度量防反馈死锁、吸底判定）、Anchor（页面级 SelectorQuery 锚点度量、点击抛 update:scrollIntoView 事件契约 + wx.pageScrollTo 兜底、嵌套层级）、BackTop（阈值显隐 + 阶段类过渡状态机、scrollend 150ms 防抖、回顶事件契约/页面滚动兜底）、Dropdown / Dropdown-item（root-portal 弹层 + share computePosition 方位翻转、trigger hover→点击降级 / contextmenu→longpress、command 上抛、visible 受控）。

新增弹层定位基建（M-w7 提前建设，供本批 dropdown / sub-menu 与后续 M-w8/M-w9 弹层复用）：`lh-root-portal` 组件（原生 root-portal，基础库 ≥ 2.25.2，低版本页内 fixed 兜底，容器指针穿透自节点恢复 auto）+ `src/utils/measure.ts`（组件作用域 / 页面级双重度量 + 视口尺寸）+ `src/utils/overlay.ts`（z-index 自 2000 递增 + 弹层栈）。build-styles.mjs 扩展：`COMPONENT_WXSS_PATCHES` 增 root-portal / sub-menu / dropdown 三条补丁（root-portal 为纯端内补丁组件——无 share scss 时仅写补丁产物，主循环存在性守卫），SCSS_NAME_ALIASES 增 breadcrumb-item / step / tab-pane / menu-item / sub-menu / dropdown-item 父级别名；三仓同步登记已写入 uniapp 脚本头。

端内差异 / 暂缓登记（docs 各页注明）：嵌套 sub-menu 暂不支持（relations 无法对同一目标声明父子两端）；hover / 键盘导航 / focus-trap 不接入；affix 的 target 端上不生效；dropdown 触发器滚出视口不自动收起、进出过渡不绑定；菜单文案暂为固定中文（组件层 locale 通路待后续批次）。
