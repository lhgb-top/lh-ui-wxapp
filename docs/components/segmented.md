# Segmented 分段控制器

单选分段：选项归一化与选中判定走 share core 纯函数。

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">日</span>
    <span class="lh-segmented__option">周</span>
    <span class="lh-segmented__option">月</span>
    <span class="lh-segmented__option">年</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 绑定值 | string \| number | — |
| options | 选项（`{label, value, disabled?}`） | array | `[]` |
| disabled | 禁用 | boolean | `false` |
| size | 尺寸 | string | `''` |
