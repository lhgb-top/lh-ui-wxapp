# ColorPicker 顏色選擇器

顏色選擇：飽和度板 + 色相 / 透明度滑桿（觸控拖曳即時提交）+ 預設色板 +
hex/rgb 輸入。顏色換算 / 類別名全部走 share core 純函式
（`parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb` 真源）。

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## 透明度 / 預設色板

`show-alpha` 開啟透明度滑桿（棋盤格底）；`predefine` 傳預設色陣列
（hex / rgb 字串，share `parseColorString` 解析，非法色跳過）：

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## 輸出格式

`format` 支援 `hex`（預設）與 `rgb`；面板內輸入框兩步提交（鍵盤完成鍵 /
失焦），非法輸入回退當前值：

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## 觸控拖曳

飽和度板 / 滑桿與 uniapp MP 分支同構：touchstart 記軸並預熱度量、
touchmove 以 `touches[0]` 相對軌道矩形換算即時提交、touchend 收會話。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 當前顏色（hex / rgb 字串，空串為未選） | string | `''` |
| format | 輸出格式 `hex` / `rgb` | string | `hex` |
| show-alpha | 透明度滑桿 | boolean | `false` |
| predefine | 預設色板（hex / rgb 字串陣列） | array | `[]` |
| size | 尺寸 `small` / `medium` / `large` | string | `medium` |
| disabled | 停用 | boolean | `false` |
| clearable | 可清空 | boolean | `false` |
| placeholder | 未選時的佔位文案 | string | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 顏色變化（拖曳即時 / 輸入與色塊提交時） | `{ value }` |
| change | 顏色變化 | `{ value }` |
| clear | 清空 | — |
| visible-change | 面板顯隱 | `{ visible }` |

## 端內降級

- 飽和度板背景為當前色相的 hsl 純色（uniapp MP 分支同款；「橫向白→純色、
  縱向透明→黑」雙層漸層 share styles 無此規則，端上不私自補視覺，留
  share 側統一補）
- 鍵盤微調（APG slider pattern）不接入：MP 無鍵盤事件，拖曳 / 色塊 /
  輸入為準
- aria 屬性不接入（MP 無障礙屬性通道）
