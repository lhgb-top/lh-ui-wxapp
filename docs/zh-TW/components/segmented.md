# Segmented 分段選擇器

單選分段：選項歸一化與選中判定走 share core 純函式。

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">日</span>
    <span class="lh-segmented__option">週</span>
    <span class="lh-segmented__option">月</span>
    <span class="lh-segmented__option">年</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值 | string \| number | — |
| options | 選項（`{label, value, disabled?}`） | array | `[]` |
| disabled | 停用 | boolean | `false` |
| size | 尺寸 | string | `''` |
