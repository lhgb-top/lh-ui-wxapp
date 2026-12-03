---
'@lh-ui/wxapp': minor
---

# 新增 CheckboxGroup / RadioGroup / MenuItemGroup（group 语义三组件，M-w13）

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
