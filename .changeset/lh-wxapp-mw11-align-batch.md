---
'@lh-ui/wxapp': minor
---

### M-w11 对齐批：share 后期新组件 8 个 + 优化项落地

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
