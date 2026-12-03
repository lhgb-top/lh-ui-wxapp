# FloatingPanel 懸浮面板

底部懸浮面板：以錨點檔位吸附高度，頭部把手（或內容區整體）拖曳跟手，
鬆手吸附最近檔位，服務篩選面板、詳情補充、底部操作等場景。

> **平台差異（登記）**：root 節點 `position: fixed` 由 share styles
> `.lh-floating-panel` 提供（bottom: 0、left/right: 0），高度由內聯
> style 承載（吸附檔位的 px）；拖曳中疊加 `--dragging` 關閉高度過渡
> 跟手（share styles 的過渡交由 JS 驅動的拖曳態開關）。小程式只有
> touch 事件（無 pointer），`touches[0].clientY` 經 share
> `computeDragHeight` 換算面板高度；wxml 無法呼叫函式，檔位高度 /
> 類別名 / 無障礙標籤由 logic 層
> `createLhFloatingPanelViewState` 預算後直傳範本。視區高度取
> `wx.getWindowInfo().windowHeight`（`getSystemInfoSync` 兜底），
> 受控優先：`model-value` 變化即重算面板高度。

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">頁面內容</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>檔位 0 · 高度 60px（預設錨點 [60, '40%']）</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">上拖升高 · 下拖收低 · 鬆手吸附最近檔</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準（上圖僅結構示意）</p>

## 基礎用法

預設錨點 `[60, '40%']`（40% 按視區高度換算 px），`model-value` 控制
當前吸附檔位（受控，預設 0）。拖曳頭部把手跟手，鬆手吸附最近檔位並
廣播 `change` / `heightChange`：

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>内容</view>
</lh-floating-panel>
```

## 自訂錨點

`anchors` 為數值 px 或 `'百分比'` 字串（按視區高度換算），升序去重；
空陣列回退預設 `[60, '40%']`：

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## 插槽

`default` 為面板內容；`header` 覆蓋預設把手（不傳時渲染
`lh-floating-panel__handle`）：

```xml
<lh-floating-panel>
  <view slot="header">点此拖拽</view>
  <view>内容</view>
</lh-floating-panel>
```

## 僅頭部拖曳

`content-draggable=false` 時內容區為純捲動容器，拖曳僅限頭部把手：

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## 安全区與停用

`safe-area-inset-bottom`（預設 true）疊加 `--safe-area` 底部留白；
`disabled` 停用拖曳（面板固定在當前檔位）：

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## 事件

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| `update:model-value` | 鬆手吸附後回寫受控檔位 | `{ value: index }` |
| `change` | 吸附檔位變化（鬆手產出） | `{ index }` |
| `heightChange` | 面板高度變化（鬆手產出） | `{ height }` |

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| anchors | 吸附高度陣列（數值 px 或 '百分比'；空回退預設 `[60, '40%']`） | `Array<number \| string>` | `[]` |
| model-value | 當前吸附檔位下標（受控，越界鉗制） | `number \| null` | `0` |
| content-draggable | 內容區可拖曳（false 時僅頭部） | `boolean` | `true` |
| safe-area-inset-bottom | 底部安全區留白 | `boolean` | `true` |
| disabled | 停用拖曳 | `boolean` | `false` |

## 無障礙

根節點 `aria-role="region"` + `aria-label`（兜底「懸浮面板 第 i / N 檔」）。
