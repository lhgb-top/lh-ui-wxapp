# Countdown 倒數計時

即時倒數計時：牆鐘差值驅動（背景切換不漂移），支援受控直顯與非受控自走兩種模式，
格式化令牌 `DD / HH / mm / ss / S`。純邏輯消費 `@lh-ui/share/lib/core/countdown/logic`。

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 受控直顯

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // 歸零回呼
  },
})
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 剩餘毫秒（受控直顯：元件不自驅動） | `number` | — |
| time | 非受控總時長 ms（掛載後 auto-start 自走） | `number` | — |
| format | 格式化串（令牌 `DD/HH/mm/ss/S`） | `string` | `'HH:mm:ss'` |
| auto-start | 非受控模式掛載後自動開始 | `boolean` | `true` |
| millisecond | 逐幀重新整理（毫秒位顯示時建議開啟） | `boolean` | `false` |
| disabled | 停用（灰化並暫停計時） | `boolean` | `false` |
| aria-label | 無障礙名稱（未傳取格式化文案） | `string` | — |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 剩餘毫秒變化（非受控每步回呼） | `{ value }` |
| finish | 倒數計時歸零 | — |

## 無障礙

- 根元素 `aria-role="timer"`，可達名稱取 `aria-label` 或格式化文案
