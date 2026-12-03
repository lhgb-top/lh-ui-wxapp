# Barcode 條碼

條碼展示：文字經 share core 的自研編碼器（CODE128 A/B/C 子集自動
擇優 + 加權和 mod 103 校驗位；EAN-13 含 L/G/R 三套編碼與校驗位，
**零第三方程式庫相依**，標準資料自研實作）編碼為模組位元陣列後繪製在 canvas
上，服務商品標籤、票據、掃碼場景。純受控、無事件：渲染完全由 `value`
驅動。

> **平台差異（登記）**：本端為 **canvas 2d 形態**——小程式模板不支援
> SVG（share barcode styles 的 SVG 形態面向 web 端），模組位元陣列由
> share core 的 `encodeBarcode` 產出後，經 `drawBarcodeToCanvas` 直接
> 繪製在 `<canvas type="2d">` 上（取得 context 的方式與 lh-qrcode 一致：
> SelectorQuery `.node()` + dpr 後備緩衝）；畫布寬度 = 模組數 × 2px
> （整數模組寬保證條紋邊緣清晰可掃描）。**空態 / 編碼失敗降級**：空
> `value` 或編碼失敗（CODE128 超 ASCII / EAN13 校驗位不匹配）時元件層
> `try/catch` 守護，清空畫布並告警，不阻塞渲染。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value：<code>lh-ui</code>（CODE128 自動擇優 A/B/C 子集）</div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（上圖僅結構示意）</p>

## 基礎用法

`value` 為編碼內容（CODE128 支援 ASCII 0-127，自動擇優 A/B/C 子集）：

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

`type="EAN13"` 時 `value` 為 12 或 13 位數字：12 位自動補校驗位，
13 位校驗失敗拋錯降級（空態，不阻塞渲染）：

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 可讀數字

`show-text` 在條碼下方渲染可讀文字（EAN-13 為補全校驗位的 13 位數字，
CODE128 為原文），等寬字型由 styles 令牌承載：

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## 條高與靜區

`height` 為條高 px（canvas 高度，預設 64），`margin` 為左右靜區模組數
（預設 10）：

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 前景 / 背景色

`color` 為條色、`bg-color` 為底色。canvas 不能消費 `var(--lh-*)`
令牌，未傳時回退與 share styles 令牌同源的字面量色板：

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## 空態 / 編碼失敗

空 `value` 或編碼失敗（CODE128 含中文等超 ASCII 字元 / EAN13 校驗位
不匹配）時，元件清空畫布並告警，不拋錯：

```xml
<lh-barcode value="" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 編碼內容（EAN13 為 12 或 13 位數字） | string | `''` |
| type | 編碼制式（`CODE128` / `EAN13`） | string | `'CODE128'` |
| height | 條高 px（canvas 高度） | number | `64` |
| margin | 左右靜區模組數 | number | `10` |
| color | 前景色（條色，未傳走回退深色 `#1D2129`） | string | `''` |
| bg-color | 背景色（未傳走回退淺色 `#FFFFFF`） | string | `''` |
| show-text | 底部可讀數字 | boolean | `false` |

## 無障礙

根節點 `aria-role="img"` + `aria-label` 可達名稱（未傳文案時以 `value`
兜底）。元件無事件產出。
