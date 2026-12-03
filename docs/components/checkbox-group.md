# CheckboxGroup 复选框组

复选框分组容器：组内维护已选值集合（受控 `model-value`），子项点击经微信原生
relations 上报组 toggle，组再统一下发选中态 / 组级禁用 / 组级尺寸——page 层不再需要
手工维护 values 数组。不写分组标签时，`lh-checkbox` 的「单项受控」用法完全不变。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">水墨（组内选中）</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">丹青</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">组级禁用项</span>
    </label>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<view class="demo-note">当前值：{{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="水墨" value="ink"></lh-checkbox>
  <lh-checkbox label="丹青" value="danqing"></lh-checkbox>
  <lh-checkbox label="写意（禁用）" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

外部整体赋值（全选 / 反选 / 表单回填）直接改 `values`，组会同步下发子项：

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 已选值集合（受控） | `unknown[]` | `[]` |
| disabled | 组级禁用（叠加子项，子项自身 disabled 仍独立生效） | `boolean` | `false` |
| size | 组级尺寸（`small` / `medium` / `large`） | `string` | `'medium'` |
| name | 原生表单名（契约占位） | `string` | `''` |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| change | 子项点击导致集合变化 | `{ values }` |

## 无障碍

- 组壳 `aria-role="group"`；子项勾选标记由 `.lh-checkbox__box::after` 伪元素绘制

## relations 协议（端内实现登记）

- 组声明 `../lh-checkbox/lh-checkbox` 的 descendant 关联；子项声明 ancestor
- 子项 attached 时反查组拉初始态；组 linked 时对子项下发（双重兜底，幂等）
- 选中集合计算真源在 share core（`toggleCheckboxValue` 不可变更新）
