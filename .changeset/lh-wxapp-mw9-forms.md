---
'@lh-ui/wxapp': minor
---

M-w9 表单批：新增 14 个组件目录（表单组）。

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
