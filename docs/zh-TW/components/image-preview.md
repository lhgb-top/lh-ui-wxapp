# ImagePreview 圖片預覽

圖片預覽：全螢幕查看圖片列表，支援原生縮放與滑動。觸發器由 default slot
包裹，點選即開啟；也可經 `selectComponent` 呼叫 `open(index)` / `close()`
命令式控制。

> **平台差異（登記）**：本端**降級為 `wx.previewImage` 原生 API 薄殼**——
> web 三端自繪（portal + 手勢 + 自繪 swiper）的形態不在本端交付，原生
> 預覽免費獲得縮放 / 滑動 / 雙指能力。元件本身**不渲染遮罩 / swiper /
> 手勢層**，根視圖只是觸發器包裹層（default slot）。下標換算（loop 回繞 /
> 邊界鉗制）、開合判定、下標文案、無障礙標籤全部消費 share
> core/image-preview 純函式；`swipe-duration` / `close-on-press-overlay` /
> `show-close` / `min-zoom` / `max-zoom` 為 **API 面對齊佔位**，
> `wx.previewImage` 無對應能力，**本端不生效**。`close()` 無原生關閉 API：
> 置 `model-value = -1` 並觸發 `close` 事件。

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具 / 真機 wx.previewImage 為準（上圖僅結構示意）</p>

## 基礎用法

`images` 為圖片地址列表，`model-value` 為當前下標（`-1` = 關閉，
受控）。default slot 包裹觸發器，點選即從當前下標開啟：

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## 方法呼叫

經 `selectComponent` 呼叫 `open(index)` / `close()`：

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">打开第 2 张</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index 缺省時取 0
}
```

`open(index)` 的下標經 share `resolveImagePreviewIndex` 歸一：`loop=true`
（預設）時越界 / 負數按總數取模回繞，否則鉗制到首 / 末張。

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | `open()` 成功開啟後觸發（原生預覽切換不回呼，受控回寫由使用方跟進） | `{ index: number }` |
| close | `close()` 觸發（`wx.previewImage` 無原生關閉回呼） | `{}` |
| update:model-value | `open()` / `close()` 回寫 modelValue 時觸發（對齊 dialog / drawer 口徑） | `{ value: number }` |

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| images | 圖片地址列表（空陣列時 `open()` 守護不開啟） | `string[]` | `[]` |
| model-value | 當前下標（受控；`-1` = 關閉） | `number \| null` | `-1` |
| loop | 循環翻頁（作用於 `open(index)` 的下標歸一） | `boolean` | `true` |
| show-index | 展示下標指示（本端不渲染自繪指示，僅產出 `indexText` 視圖欄位） | `boolean` | `true` |
| swipe-duration | 滑動動畫時長 ms（**佔位對齊 API 面，不生效**） | `number \| null` | `300` |
| close-on-press-overlay | 點選遮罩關閉（**佔位對齊 API 面，不生效**） | `boolean` | `true` |
| show-close | 展示關閉按鈕（**佔位對齊 API 面，不生效**） | `boolean` | `true` |
| min-zoom | 雙指縮放下限（**佔位對齊 API 面，原生預覽自管縮放，不生效**） | `number \| null` | `1` |
| max-zoom | 雙指縮放上限（**佔位對齊 API 面，原生預覽自管縮放，不生效**） | `number \| null` | `3` |

## 方法

| 方法 | 說明 | 參數 |
| --- | --- | --- |
| open | 開啟原生預覽（index 缺省取 0，loop 歸一；空列表守護告警不開啟） | `(index?: number)` |
| close | 關閉（無原生關閉 API：置 modelValue = -1 並觸發 close 事件） | — |

## 無障礙

根視圖 `aria-role="button"` + `aria-label`（未傳自訂標籤時兜底
「圖片預覽 第 i / N 張」）；開啟態由 share `getImagePreviewClassNames`
產出 `lh-image-preview--visible` 修飾（本端範本不渲染遮罩，類別名僅作
開合態視圖欄位供使用方識別）。
