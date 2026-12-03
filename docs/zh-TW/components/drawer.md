# Drawer 抽屜

從螢幕邊緣滑出的浮層，承載明細操作。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">遮罩</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">右側面板</span>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-button bind:click="open">打开抽屉</lh-button>
<lh-drawer model-value="{{visible}}" title="标题" bind:update:model-value="onClose">
  <view>抽屉内容</view>
  <view slot="footer">底部按钮</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` 受控，變化經 `update:model-value` 回傳。進出過渡由階段類別 +
setTimeout 狀態機承載（300ms，對齊 share scss 時長）。

## 方向與尺寸

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

方向 `right` / `left` / `top` / `bottom`；尺寸左右為寬、上下為高，數字轉 px。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| model-value | 是否顯示（受控） | boolean | `false` |
| title | 標題 | string | — |
| direction | 方向 | string | `right` |
| size | 面板尺寸 | string / number | `30%` |
| mask-closable | 點選遮罩關閉 | boolean | `true` |
| show-close | 顯示關閉按鈕 | boolean | `true` |
| lock-scroll | 鎖定捲動穿透 | boolean | `true` |
| close-on-esc | ESC 關閉（端上無 ESC，宣告忽略） | boolean | `true` |

## Slots

| 插槽 | 說明 |
| --- | --- |
| default | 抽屜體 |
| footer | 底部 |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| update:model-value | 顯隱變化 | `{ value }` |
| open | 開啟（model-value false→true） | — |
| close | 關閉 | `{ reason }` |
