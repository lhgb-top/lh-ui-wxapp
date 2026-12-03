# DatePicker 日期选择器

日期选择：面板为 view 自绘三视图（日期 7 列网格 ⇄ 月份 12 格 ⇄ 年份
12 格，点标题逐级下钻），`lh-root-portal` 承载 + 两帧度量 + 页内透明
遮罩。日历生成 / 格式化走 share core 纯函数。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">至</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">结束日期</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026年 11月</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">日</span>
        <span class="lh-date-picker-panel__weekday">一</span>
        <span class="lh-date-picker-panel__weekday">二</span>
        <span class="lh-date-picker-panel__weekday">三</span>
        <span class="lh-date-picker-panel__weekday">四</span>
        <span class="lh-date-picker-panel__weekday">五</span>
        <span class="lh-date-picker-panel__weekday">六</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">今天</span>
        <span class="lh-date-picker-panel__btn">确定</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

两步提交：面板内点选进入暂存，点「确定」才提交（与 plus / uniapp 一致）；
月份 / 年份模式点击即选中并关闭。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值（Date / 区间二元组 / null） | Date \| Date[] \| null | `null` |
| mode | 模式 `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | 尺寸 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `true` |
| placeholder | 占位符（未传时按 format 生成） | string | `''` |
| format | 显示格式（`yyyy` / `MM` / `dd` 定宽 token） | string | `yyyy-MM-dd` |
| readonly | 只读 | boolean | `false` |
| range-separator | 区间分隔符 | string | `至` |

## 端内降级

- `datetime` / `range` 与家族台账 P-08 一致仅类型预留（外部传入区间值时
  确认不会覆盖）；`cellClassName` / `disabledDate` / `minDate` / `maxDate`
  为函数 / Date 类 props，无法跨 properties 传递，不接入
- 键盘导航不接入（MP 无键盘事件）；底栏文案走 share locales
  (`datepicker.today` / `datepicker.confirm`)，经
  `<lh-config-provider locale="en-US">` 或 `setLhConfig({ locale })`
  切换，语言未命中回退中文兜底
