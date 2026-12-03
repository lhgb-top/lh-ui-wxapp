# Signature 簽名

簽名畫布：觸控筆跡經二次貝塞爾平滑（增量繪製）即時呈現，支援撤銷、
清空、橡皮擦與匯出臨時圖片，服務表單手寫簽名、確認回執等情境。
canvas 2d 形態，筆跡由 share core/signature 純函式驅動。

> **平台差異（登記）**：本端為 **canvas 2d 形態**——小程序只有 touch
> 事件（無 pointer），`touches[0].clientX/Y` 為視區座標，元件層先減去
> 畫布版面配置偏移歸一到畫布座標系（ctx 已按 dpr scale，物理像素換算由
> ctx.scale 承載，與 lh-chart / lh-qrcode 同口徑）；wxml 無法呼叫函式，
> 畫布高度 / 空態 / 無障礙標籤由 logic 層
> `createLhSignatureViewState` 預算後直傳模板。**匯出口徑**：canvas 2d
> 無同步 `toDataURL`，端側 `toDataURL(type?, quality?)` 走
> `wx.canvasToTempFilePath` 非同步匯出，結果經 `export` 事件傳回
> `{ url, tempFilePath }`（失敗告警不拋錯）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        請簽名
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">線寬 3 · 高度 200 · 輔助線</span>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（上圖僅結構示意）</p>

## 基礎用法

預設線寬 3、畫布高度 200（寬度 100% 由父容器決定）。經
`selectComponent` 呼叫元件方法：`undo()` 撤銷、`clear()` 清空、
`isEmpty()` 判空、`toDataURL(type?, quality?)` 匯出：

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // 撤銷最後一筆
sig.clear()                     // 清空畫布
sig.isEmpty()                   // 是否為空
sig.toDataURL('image/png', 1)   // 非同步匯出 → bind:export 接收 url
```

## 輔助線

`guideline` 開啟基準虛線（位於畫布偏下 2/3 處，對齊中文簽名習慣）：

```xml
<lh-signature guideline />
```

## 自訂筆色 / 線寬 / 背景色

canvas 不能消費 `var(--lh-*)` 令牌，未傳時回退與 share styles 令牌
同源的字面量色板（筆色 `#1D2129`、背景 `#FFFFFF`）：

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## 高度

`height` 為畫布高度 px（預設 200，非法值回退 200）：

```xml
<lh-signature height="{{ 120 }}" />
```

## 橡皮擦

`eraser` 開啟擦除模式：後續筆畫以 `destination-out` 合成擦除路徑下的
既有筆跡（undo / 重繪按合成模式回放）：

```xml
<lh-signature eraser />
```

## 停用

`disabled` 停用繪製（疊加 `--disabled` 修飾，觸控不回應）：

```xml
<lh-signature disabled />
```

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| `start` | 落筆（touchstart） | `{ point: { x, y } }`（畫布座標） |
| `signing` | 行筆（touchmove） | `{ point: { x, y } }` |
| `end` | 抬筆（touchend） | `{ point: { x, y } }`（最近一點） |
| `export` | `toDataURL` 匯出完成 | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## 方法

| 方法 | 說明 | 傳回 |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | 匯出臨時圖片（非同步，結果經 `export` 事件傳回；type 支援 `image/png` / `image/jpeg`） | `void` |
| `clear()` | 清空畫布 | `void` |
| `undo()` | 撤銷最後一筆（空快照 no-op） | `void` |
| `isEmpty()` | 畫布是否為空 | `boolean` |

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| pen-color | 筆色（未傳走回退深色 `#1D2129`） | `string` | `''` |
| line-width | 線寬（非法值回退 3） | `number \| null` | `3` |
| background-color | 背景色（未傳走回退淺色 `#FFFFFF`） | `string` | `''` |
| disabled | 停用繪製 | `boolean` | `false` |
| guideline | 輔助基準線 | `boolean` | `false` |
| height | 畫布高度 px（非法值回退 200） | `number \| null` | `200` |
| eraser | 橡皮擦模式 | `boolean` | `false` |

## 無障礙

根節點 `aria-role="img"` + `aria-label="簽名"`；空態佔位
`lh-signature__placeholder`（無筆跡時展示「請簽名」）。元件為內部態，
無受控 prop：筆跡完全由觸控驅動。
