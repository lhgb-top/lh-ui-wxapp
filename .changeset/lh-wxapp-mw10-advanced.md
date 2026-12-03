---
'@lh-ui/wxapp': minor
---

M-w10 高难批：新增 3 个组件目录。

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
