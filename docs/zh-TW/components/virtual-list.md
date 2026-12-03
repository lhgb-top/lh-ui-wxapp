# VirtualList 虛擬列表

定高虛擬列表：`scroll-view` 承載捲動視區 + phantom 撐總高 + window
translateY 開窗（share `computeRange` 真源）。`item-size` 宣告式定高
（動態高度模式端上不接入，見降級）。

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">項 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: '列表项 ' + (i + 1),
    })),
  },
})
```

項文案取 data 項的 `text` 欄位（回退 `String(item)`）。

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| data | 資料源（項文案取 text 欄位，回退 String(item)） | array | `[]` |
| height | 容器高度（數字為 px） | number \| string | `300` |
| item-size | 定高模式的項高 | number | `40` |
| overscan | 過掃描項數 | number | `2` |

## 端內降級

- `itemSize` 動態高度不接入：函式無法跨 properties 傳遞，端上僅支援
  `item-size` 宣告式定高（MP 無 ResizeObserver，與 uniapp MP 分支同口徑）
- default 插槽自訂項範本不接入：MP 無作用域插槽，項內無法拿到
  index / item 資料，項文案走 text 欄位
