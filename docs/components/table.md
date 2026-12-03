# Table 表格

MP 形态（对齐 uniapp 的 MP 分支）：外层 `scroll-view`（scroll-x）整表横向
滚动 → 内层定宽 view → 表头 + 表体 `scroll-view`（scroll-y）。多级表头
与虚拟滚动全走 share core 纯函数。

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">姓名</span>
        <span class="lh-table__cell" style="flex: 1;">城市</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">年龄</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">张三</span>
        <span class="lh-table__cell" style="flex: 1;">北京</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">李四</span>
        <span class="lh-table__cell" style="flex: 1;">上海</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">王五</span>
        <span class="lh-table__cell" style="flex: 1;">深圳</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: '名称', width: 120 },
      {
        prop: 'info',
        label: '信息组',
        children: [
          { prop: 'age', label: '年龄', width: 100, sortable: true },
          { prop: 'city', label: '城市', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: '张三', age: 30, city: '北京' }],
  },
})
```

`columns.children` 配置即得多级表头（无限嵌套，表头按层级分行 grid
定位）；`sortable` 列点击表头排序（无 → asc → desc → 无循环）；
`filters` 列显示筛选触发器（草稿 → 确定两步提交）。

## 虚拟滚动

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

设置 `height` 后开启虚拟滚动（表体 phantom 撑总高 + window translateY，
固定行高 `row-height`，share `computeRange` 开窗），适合成百上千行。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| data | 行数据 | array | `[]` |
| columns | 列配置（`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`） | array | `[]` |
| height | 表体高度（设置后启用虚拟滚动；数字为 px，字符串为 CSS 长度。properties 声明为 `type: null` 任意类型，数字/字符串均可传入） | number \| string | `null` |
| max-height | 非虚拟模式下的最大高度（同上口径） | number \| string | `null` |
| row-height | 虚拟滚动行高 | number | `48` |
| stripe | 斑马纹（模板按索引补 `--even` 类） | boolean | `false` |
| border | 单元格边框 | boolean | `false` |
| size | 尺寸 `small` / `default` / `large` | string | `default` |
| row-key | 行键字段名 | string | `id` |
| default-sort-prop | 默认排序列 | string | `''` |
| default-sort-order | 默认排序方向 | string | — |
| default-filtered-values | 默认筛选状态（键为列 prop） | object | `{}` |
| filtered-values | 受控筛选状态（非 null 受控生效） | object | `null` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| sort-change | 排序变化 | `{ prop, order }` |
| filter-change | 筛选变化 | `{ prop, values }` |
| update:filtered-values | 筛选状态变化 | `{ value }` |
| row-click | 行点击 | `{ row }` |

## 端内降级

- 固定列 sticky 剔除（`fixed` 修饰类仍输出，但内联偏移在端上不可靠，
  与 uniapp MP 分支同口径）；列宽拖拽（resizable）与键盘步进不接入
- `sorter` / `formatter` / `filterMethod` 为函数，无法跨 properties 传递，
  不接入（排序走 share 默认比较，筛选按 prop 全等兜底）
- 受控 `filtered-values` 传非 null 对象即受控生效（筛选仅发
  `update:filtered-values`，回写后视图由 observer 驱动），否则以
  `default-filtered-values` 初始化内部状态；`slot` 自定义单元格不接入（单元格文案走
  `getCellValue`）；横向滚动需叶子列全部可换算为 px（无宽 / 百分比列
  存在时内层不定宽，横向滚动可能不生效，已登记平台限制）
- 文案走 share locales（`table.empty` / `table.filterReset` /
  `table.filterConfirm`），经 `<lh-config-provider locale="en-US">` 或
  `setLhConfig({ locale })` 切换，语言未命中回退中文兜底
- 筛选面板定位仅在打开时度量一次，不随页面滚动 / 尺寸变化重定位
  （端上无统一滚动尺寸监听通道，与 dropdown 同款口径）；面板度量失败时
  自动关闭并告警，避免「遮罩在、面板不可见」的不一致态
