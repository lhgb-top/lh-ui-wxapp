# Qrcode 二維碼

二維碼展示：文字經自研純 JS 編碼器（完整 ISO/IEC 18004 鏈路：UTF-8 位元組
模式 → Reed-Solomon 糾錯 → 8 種遮罩擇優 → 格式 / 版本資訊，版本 1-40
全支援，**零第三方依賴**）編碼為模組矩陣後繪製在 canvas 上，服務網址
分享、票據、登入碼等情境。純受控、無事件：渲染完全由 `value` 驅動。

> **平台差異（登記）**：本端為 **canvas 2d 形態**——小程式範本不支援
> SVG（share qrcode styles 的 SVG / img 形態面向 web 端），模組矩陣由
> share core 的 `encodeQrcode` 產出後，經 `drawQrcodeToCanvas` 直接繪製
> 在 `<canvas type="2d">` 上（取上下文方式與 lh-chart / lh-circle-progress
> 一致：SelectorQuery `.node()` + dpr 後備儲存）；wxml 無法呼叫函式，畫布
> 尺寸 / 無障礙標籤由 logic 層 `createLhQrcodeViewState` 預算後直傳範本。
> **空態 / 超容量降級**：空 `value` 或文字超出 v40-H 容量（編碼器拋錯）
> 時元件層 `try/catch` 守衛，清空畫布（`clearRect`）並告警，不阻塞渲染。

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value：<code>https://www.lhgb.top</code></div>
        <div>糾錯級別：M（預設）</div>
        <div>版本：自動（5 位元組 → v1）</div>
        <div>靜默區：4 模組（spec 最小值）</div>
        <div>編碼器：自研純 JS，零第三方依賴</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（上圖僅結構示意）</p>

## 基礎用法

`value` 為編碼文字（UTF-8，支援中文）。糾錯級別預設 `M`、版本自動選
最小可容納、靜默區預設 4 模組：

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## 糾錯級別

`level` 可選 `L` / `M` / `Q` / `H`，級別越高抗污損能力越強（同內容
矩陣更密）：

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## 固定版本

`version` 為 1-40（0 = 自動選最小可容納版本）。固定版本時小於容量的
內容也會按指定版本渲染：

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## 靜默區

`margin` 為靜默區模組數（spec 最小值 4，預設 4）：

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## 前景 / 背景色

`color` 為模組色、`bg-color` 為底色。canvas 不能消費 `var(--lh-*)`
令牌，未傳時回退與 share styles 令牌同源的字面量色板：

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## 尺寸

`size` 為畫布寬高 px（預設 120），模組單元像素隨尺寸等比縮放：

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## 空態 / 超容量

空 `value` 或文字超出 v40-H 容量（約 1.2KB UTF-8）時，元件清空畫布
並告警，不拋錯：

```xml
<lh-qrcode value="" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| value | 編碼文字（UTF-8 支援中文；空字串 = 空態清空畫布） | `string` | `''` |
| level | 糾錯級別（L / M / Q / H） | `string` | `'M'` |
| version | 版本 1-40（0 = 自動選最小可容納；非法值回退 0） | `number \| null` | `0` |
| margin | 靜默區模組數（spec 最小 4；非法值回退 4） | `number \| null` | `4` |
| color | 前景色（模組色，未傳走回退深色 `#1D2129`） | `string` | `''` |
| bg-color | 背景色（未傳走回退淺色 `#FFFFFF`） | `string` | `''` |
| size | 畫布尺寸 px（canvas 寬高） | `number \| null` | `120` |
| label | 無障礙可達名稱（未傳取 value 兜底） | `string` | `''` |

## 無障礙

根節點 `aria-role="img"` + `aria-label` 可達名稱；`label` 提供自訂
名稱（如「lh-ui 官網二維碼」），未傳時以 `value` 兜底。元件無事件產出。
