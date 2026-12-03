# Rate 評分

星級評分：整星點選，文案與回顯走 share core 純函式。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 分</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值（星數） | number | `0` |
| max | 最大星數 | number | `5` |
| allow-half | 半星（端上已降級為整星點選，見下） | boolean | `false` |
| readonly | 唯讀 | boolean | `false` |
| disabled | 停用 | boolean | `false` |
| character | 自訂字元 | string | `★` |
| show-score | 顯示分數文案 | boolean | `false` |
| score-template | 分數模板（`{score}` 佔位） | string | `{score}` |

## 端內降級

- `allow-half` 半星在端上降級為整星：MP 觸控事件無可靠半像素落點判定，
  點選即落在整星（與 uniapp 端 MP 分支同款降級）
