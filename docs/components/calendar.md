# Calendar 日历

纯 view 7 列网格（42 格按周分行，share `generateCalendarDays` 真源），
月份翻页 `shiftCalendarMonth`。单选 / range（两次点击确定起止）/
multiple 三种选择模式；input 模式为触发框 + 内联面板收起。

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">2026年 11月</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">日</span>
            <span class="lh-calendar__weekday">一</span>
            <span class="lh-calendar__weekday">二</span>
            <span class="lh-calendar__weekday">三</span>
            <span class="lh-calendar__weekday">四</span>
            <span class="lh-calendar__weekday">五</span>
            <span class="lh-calendar__weekday">六</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前选中（单选 Date / range 与 multiple 为 Date[]。wxml 绑定会序列化 Date，组件内置容错解析：`Date` / 数值时间戳 / `yyyy-MM-dd`[ `HH:mm`] 字符串，见端内降级；properties 声明为 `type: null` 任意类型） | Date \| number \| string \| Date[] | `null` |
| selection | 选择模式 `single` / `range` / `multiple` | string | `single` |
| range | 可选日期范围约束（区间外日期禁用） | array | `null` |
| mode | 展示形态 `panel` 常驻 / `input` 点击展开 | string | `panel` |
| panels | 同时展示的月面板数 | number | `1` |
| placeholder | input 模式的占位文本 | string | `''` |
| close-on-select | input 模式选中后是否自动收起面板 | boolean | `true` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 选中变化 | `{ value }` |
| change | 选中变化 | `{ value }` |

## 端内降级

- `header` / `cell` 具名插槽不接入（MP 无作用域插槽）
- 键盘导航不接入（MP 无键盘事件）；文案固定中文
- `model-value` 容错口径：wxml 数据绑定会序列化 `Date`（时间戳 / `yyyy-MM-dd` 字符串），
  组件内置容错解析（`Date` / 数值时间戳 / `yyyy-MM-dd`[ `HH:mm`] 字符串），无法识别的值
  回退到「今天」锚点（与 date-picker 的 P-08 预留口径一致）；选中态与回显文案同样走该解析，
  其他序列化形态需调用方先自行转为上述三种形态之一
