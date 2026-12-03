# Select 选择器

下拉选择：触发器（文案 / 清除 / 箭头）+ 弹层（`lh-root-portal` 承载，两帧
度量定位）+ 页内透明遮罩（点击外部关闭）。面板内 `scroll-view` 承载选项，
`filterable` 时面板内含筛选输入。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">选项一</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">请选择</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: '选项一', value: '1' },
      { label: '选项二', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值 | any | — |
| options | 选项（`{label, value, disabled?}`） | array | `[]` |
| size | 尺寸 | string | `''` |
| disabled | 禁用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| placeholder | 占位符 | string | `''` |
| filterable | 可筛选 | boolean | `false` |
| placement | 弹出方位 | string | `bottom` |

## 端内降级

- 过渡动效未绑定（进出态由 visible 开合直接承载）
- 键盘导航不接入（MP 无键盘事件）
