# Anchor 錨點

跳轉到頁面內指定位置。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">區塊一</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">區塊二</div></div>
    </div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">区块一内容</view>
<view id="section-2">区块二内容</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: '区块一' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

點選錨點：傳了 `target` 時拋出 `update:scrollIntoView` 事件由使用者綁
scroll-view 的 `scroll-into-view`；未傳時 `wx.pageScrollTo({ selector })` 兜底。
錨點節點在使用者頁面內，度量走頁面級 SelectorQuery。

## 巢狀

`items` 支援 `children` 巢狀（層級自動縮排）：

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| items | 錨點列表（`id` / `title` / `children`） | array | `[]` |
| target | 錨定 scroll-view 標記（傳了走事件契約） | string | — |
| scroll-top | 捲動高度注入 | number | `0` |
| offset | 頂部偏移 | number | `0` |
| direction | 排列方向 | string | `vertical` |
| smooth | 平滑捲動（頁面級兜底用） | boolean | `true` |

## Events

| 事件 | 說明 | 回呼參數 |
| --- | --- | --- |
| change | 啟用錨點變化 | `{ id }` |
| click | 點選錨點連結 | `{ id }` |
| update:scrollIntoView | 捲動定位契約（綁 scroll-into-view） | `{ id }` |
