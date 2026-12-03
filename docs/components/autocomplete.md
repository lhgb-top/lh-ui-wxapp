# Autocomplete 自动补全输入框

输入即过滤的建议输入框：过滤走 share core 纯函数（`filterSuggestions`
真源）；建议面板 `lh-root-portal` 承载 + 两帧度量 + 页内透明遮罩。

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="水墨" placeholder="输入关键字">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">水墨风格</div>
    <div class="lh-autocomplete__option">水墨丹青</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="输入关键字"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '水墨风格', value: 'ink' },
      { label: '青绿山水', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('选中提交值：', event.detail?.value)
  },
})
```

share 契约：`label` 是展示与输入回填文案，`value` 是提交值——选中后
输入框回填 label，`model-value` / `change` 提交 value，`select` 同时
携带两者。

## 过滤口径

`case-sensitive` 关闭时大小写不敏感；`trim` 开启时过滤前去除查询串首尾
空白（share `filterSuggestions` 真源）。空查询串返回全部选项。

## 聚焦展开

`open-on-focus` 开启（默认）时聚焦即展开建议面板；关闭后仅在输入时展开。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前值（输入态即查询串；选中后为选项 value） | string | `''` |
| options | 选项（label 展示与回填，value 提交；可 disabled） | array | `[]` |
| case-sensitive | 过滤大小写敏感 | boolean | `false` |
| trim | 过滤前 trim 查询串 | boolean | `true` |
| placeholder | 占位符 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| open-on-focus | 聚焦即展开建议面板 | boolean | `true` |
| placement | 弹出方位 | string | `bottom` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 值变化（输入即触发；选中提交 value） | `{ value }` |
| change | 值变化 | `{ value }` |
| select | 选中建议项 | `{ value, option }` |
| visible-change | 面板显隐 | `{ visible }` |

## 端内降级

- 键盘导航（上下高亮 / Esc / Enter 选中）不接入：MP input 无按键事件，
  点击选项即选中
- highlight 跟随手势不接入；aria 属性不接入（MP 无障碍属性通道）
- `fetch-suggestions` 函数类 prop 不接入：过滤统一走 options 静态列表 +
  share `filterSuggestions`
- 页内透明遮罩 `__mask` 与建议列表滚动容器 `__options` 为构建期补丁
  （uniapp 写在 SFC 内联样式，见 AGENTS.md 红线 2 登记）
