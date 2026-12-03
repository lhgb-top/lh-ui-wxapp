---
'@lh-ui/wxapp': patch
---

### 文档漂移与登记一致性修复批（M-w11 批次二）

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
