# TimePicker 时间选择器

时间选择：时 / 分 / 秒三列 `scroll-view`（`format` 含 `ss` 才渲染秒列），
`scroll-into-view` 锚点定位到当前选中项；`lh-root-portal` 承载 + 两帧
度量 + 页内透明遮罩。列生成 / 格式化 / 合法性校验走 share core 纯函数。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">时</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">分</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">秒</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">确定</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

两步提交：列内点选直接落位（面板不关），点「确定」提交。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值（Date；null 未选择） | Date \| null | `null` |
| size | 尺寸 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `true` |
| placeholder | 占位符（未传时按 format 生成） | string | `''` |
| format | 时间格式（含 ss 才显示秒列） | string | `HH:mm:ss` |
| readonly | 只读 | boolean | `false` |
| start | 开始小时（与 0~23 求交集） | number | `0` |
| end | 结束小时 | number | `24` |
| step-hour | 小时列步进 | number | `1` |
| step-minute | 分钟列步进 | number | `1` |
| step-second | 秒列步进 | number | `1` |

## 端内降级

- `arrowControl` 箭头步进与键盘导航不接入（MP 无键盘事件；滚动交给
  scroll-view 原生滚动）
- `disabledHours` / `disabledMinutes` / `disabledSeconds` 为函数 props，
  无法跨 properties 传递，不接入（`start` / `end` 小时范围仍生效）
- 底栏文案走 share locales（`timepicker.now` / `timepicker.confirm`），
  经 `<lh-config-provider locale="en-US">` 或 `setLhConfig({ locale })`
  切换，语言未命中回退中文兜底
