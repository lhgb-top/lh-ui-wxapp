# Slider 滑桿

滑桿：觸控拖曳 + 軌道點選最近端落位，百分比與填充走 share core 純函式。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 綁定值 | number | `null` |
| min | 最小值 | number | `0` |
| max | 最大值 | number | `100` |
| step | 步長 | number | `1` |
| disabled | 停用 | boolean | `false` |
| range | 區間模式（端上未接入） | boolean | `false` |
| show-input | 顯示輸入框（端上未接入） | boolean | `false` |
| size | 尺寸 | string | `''` |
| marks | 刻度標記 | object | `null` |

## 端內降級

- 拖動中不回寫 `model-value`，鬆手提交（本地鏡像承載拖曳）
- 軌道度量在首次互動前預熱（非同步 SelectorQuery 快取）
- `range` / `show-input` / `marks` 端上未接入（MP 無可靠雙滑柄與輸入框連動）
