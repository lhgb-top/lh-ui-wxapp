# RadioGroup 单选组

单选分组容器：组内维护当前选中值（受控 `model-value`），子项点击经微信原生
relations 上报组 toggle，组再统一下发选中态 / 组级禁用 / 组级尺寸。不写分组标签时，
`lh-radio` 的「page 层透传 model-value」用法完全不变。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">水墨（当前选中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">组级禁用项</span>
    </label>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<view class="demo-note">当前值：{{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="水墨" value="ink"></lh-radio>
  <lh-radio label="丹青" value="danqing"></lh-radio>
  <lh-radio label="写意（禁用）" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 当前选中值（受控） | `unknown` | `undefined` |
| disabled | 组级禁用（叠加子项） | `boolean` | `false` |
| size | 组级尺寸（`small` / `medium` / `large`） | `string` | `'medium'` |
| name | 原生表单名（契约占位） | `string` | `''` |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| change | 选中值变化（重复点选同一项不触发） | `{ value }` |

## 无障碍

- 组壳 `aria-role="radiogroup"`；选中标记由 `.lh-radio__box::after` 伪元素绘制

## relations 协议（端内实现登记）

与 lh-checkbox-group 同构：组声明 descendant、子项声明 ancestor，子项 attached 反查
拉初始态、组 linked 下发（幂等）；选中判定真源 share core（`isRadioChecked`，
Object.is 比较）。
