# InputNumber 計數器

數字輸入：`+/-` 控制項 + 鍵盤輸入草稿。範圍約束與步進走 share core 純函式。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值 | number \| null | `null` |
| min | 最小值 | number | `-Infinity` |
| max | 最大值 | number | `Infinity` |
| step | 步長 | number | `1` |
| step-strictly | 只能輸入步長倍數 | boolean | `false` |
| precision | 數值精度 | number | — |
| disabled | 停用 | boolean | `false` |
| size | 尺寸 | string | `''` |
| controls | 顯示 +/- 控制項 | boolean | `true` |
| placeholder | 佔位符 | string | `''` |

## 端內降級

- 輸入草稿在失焦 / Enter 鍵時提交，與 uniapp 同款兩步提交
