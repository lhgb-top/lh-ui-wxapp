# NoticeBar 公告欄

跑馬燈播報：內容溢出容器時水平捲動（從右沿進、左沿出，無縫循環），
靜止模式與多行堆疊亦支援。`closeable` 關閉按鈕拋 `close` 後內部隱藏；
`replay` 方法可重播（拋 `replay` 並重新度量啟動）。

> **平台差異（登記）**：MP 端捲動為 **setData 驅動**——web 端走 CSS
> animation / rAF，本端每 30ms 節拍推進 `speed` × 30 / 1000 px，幾何
> （是否需要捲動、單輪時長、循環文字份數）全部由 share core/notice-bar
> 純函式換算。**多行文案（`\n` 分隔）為靜態堆疊**，捲動僅單行情境驅動
> （多行捲動在窄螢幕端無讀屏意義，端內登記口徑）。

<div class="sim-frame">
  <div style="display: flex; align-items: center; min-height: 36px; padding: 0 16px; background: #FDF6EC; color: #B8813B; font-size: 14px;">
    <span class="lh-iconfont lh-iconfont--notification" style="flex: 0 0 auto; margin-right: 4px; font-size: 16px; line-height: 1;"></span>
    <span style="flex: 1 1 auto; min-width: 0; height: 20px; overflow: hidden; white-space: nowrap; line-height: 20px;">
      <span style="display: inline-block;">系統公告：lh-ui 家族新增五個元件族成員，歡迎體驗。</span>
    </span>
    <span class="lh-iconfont lh-iconfont--close" style="flex: 0 0 auto; margin-left: 4px; font-size: 16px; line-height: 1;"></span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（捲動為執行時行為）</p>

## 基礎用法

`text` 為播報文案，`mode` 缺省 `roll`（內容溢出時捲動，速率 60px/s，
首播延遲 1000ms）：

```xml
<lh-notice-bar text="系统公告：lh-ui 家族新增五个组件族成员，欢迎体验。" />
```

## 左側圖示與關閉按鈕

`left-icon` 為通告圖示名（iconfont 字形名）；`closeable` 渲染右側關閉
按鈕，點選拋 `close` 後元件內部隱藏：

```xml
<lh-notice-bar
  text="可关闭的公告"
  left-icon="notification"
  closeable="{{true}}"
  bind:close="onClose"
/>
```

## 靜止模式

`mode="none"` 時內容靜止展示（不溢出時 roll 模式同樣靜止）：

```xml
<lh-notice-bar text="静止公告" mode="none" />
```

## 速率與首播延遲

`speed` 為捲動速率（px/s），`delay` 為首播延遲（ms）：

```xml
<lh-notice-bar text="{{text}}" speed="{{40}}" delay="{{500}}" />
```

## 重播

透過 `selectComponent` 拿到元件實例後呼叫 `replay` 方法（拋 `replay`
事件並重新度量啟動捲動）：

```xml
<lh-notice-bar id="notice" text="{{text}}" closeable="{{true}}" bind:replay="onReplay" />
```

```ts
Page({
  onReplay() {
    console.log('重播')
  },
  replay() {
    this.selectComponent('#notice').replay()
  },
})
```

## 多行文案

`\n` 分隔的文案逐行靜態堆疊（端內登記口徑，不捲動）：

```xml
<lh-notice-bar text="{{'第一行公告\n第二行公告'}}" mode="none" />
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| text | 播報文案（`\n` 分隔多行時逐行渲染） | string | `''` |
| mode | 播報模式（`roll` 跑馬燈 / `none` 靜止） | string | `'roll'` |
| speed | 捲動速率 px/s | number | `60` |
| delay | 首次播放延遲 ms | number | `1000` |
| closeable | 右側關閉按鈕 | boolean | `false` |
| left-icon | 左側通告圖示名（iconfont 字形名） | string | `''` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| close | 關閉按鈕點選（內部隱藏） | — |
| replay | 重播（`replay` 實例方法觸發） | — |
