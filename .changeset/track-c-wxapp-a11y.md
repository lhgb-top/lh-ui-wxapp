---
'@lh-ui/wxapp': patch
---

Track C：小程序端交互组件无障碍（aria）属性补齐，不影响库 API。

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
  + `aria-disabled`；lh-tree-select 触发器 `role=combobox` +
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
