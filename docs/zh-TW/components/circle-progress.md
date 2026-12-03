# CircleProgress 環形進度

環形進度展示：軌道圓 + 進度弧 + 環內百分比文案，服務任務進度、額度用量、
載入佔比等場景。純受控、無事件：進度完全由 `model-value` 驅動。

> **平台差異（登記）**：本端為 **canvas 2d 形態**——小程式模板不支援 SVG
> （share circle-progress 的 SVG 形態面向 web 端），軌道圓與進度弧由 share
> core 的 `drawCircleTrack` / `drawCircleArc` 直接在 `<canvas type="2d">`
> 上繪製（取上下文方式與 lh-chart 一致：SelectorQuery `.node()` + dpr 後備
> 儲存）；環內文案用絕對定位 view 覆蓋（`lh-circle-progress__text`），
> 確保文字天然清晰。wxml 無法呼叫函式，文案 / 類別名 / 無障礙屬性由 logic 層
> `createLhCircleProgressViewState` 預算後直傳模板。`format` 為函式屬性，
> 小程式不支援函式屬性，**本端不實作**——文案格式化由使用方自行覆蓋
> text 值（如slot 化或自行包一層元件），預設文案為取整百分號。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="環形進度 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="漸層環形進度 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（上圖僅結構示意）</p>

## 基礎用法

`model-value` 為 0-100 的百分比（負數 / 超百由 share `clampPercent` 鉗制）：

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## 漸層色組

`color` 傳陣列時首尾作漸層端點（canvas 2d 線性漸層，對角方向）：

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## 尺寸 / 描邊 / 自訂色

`size` 為環直徑（canvas 寬高），`stroke-width` 為描邊寬度；
`track-color` 自訂軌道色，未傳走端內回退色（與 styles 令牌同源）：

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## 逆時針 / 起始角

`clockwise` 預設順時針；`start-angle` 以 12 點鐘方向為 0 度、順時針為正：

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## 無文案

`show-text=false` 追加 `--no-text` 修飾（WXSS 隱藏文案覆蓋層）：

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## 描邊端點形狀

`linecap` 可選 `butt` / `round` / `square`，預設 `round`：

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 進度百分比 0-100（受控，鉗制到 [0, 100]） | `number \| null` | `0` |
| size | 環尺寸 px（直徑，canvas 寬高） | `number \| null` | `120` |
| stroke-width | 描邊寬度 px | `number \| null` | `6` |
| color | 進度色：單色或漸層色陣列（首尾作漸層端點；未傳走回退主色） | `string \| string[]` | `''` |
| track-color | 軌道色（未傳走回退軌道色） | `string` | `''` |
| clockwise | 順時針 | `boolean` | `true` |
| start-angle | 起始角度（度，0 = 12 點鐘方向，順時針為正） | `number \| null` | `0` |
| show-text | 展示預設百分比文案 | `boolean` | `true` |
| format | 文案格式化器（**小程式不支援函式屬性，本端不實作**，佔位對齊契約） | `null` | `null` |
| linecap | 描邊端點形狀（butt / round / square） | `string` | `'round'` |
| label | 無障礙可達名稱（未傳取百分比文案兜底） | `string` | `''` |

## 無障礙

根節點 `aria-role="progressbar"` + `aria-valuenow` / `aria-valuemin=0` /
`aria-valuemax=100` 值域語意；`label` 提供可達名稱（如「上傳進度」），
未傳時以百分比文案兜底。元件無事件產出。
