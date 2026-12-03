# Anchor 锚点导航

跳转到页面内指定位置。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">区块一</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">区块二</div></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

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

点击锚点：传了 `target` 时抛 `update:scrollIntoView` 事件由使用者绑
scroll-view 的 `scroll-into-view`；未传时 `wx.pageScrollTo({ selector })` 兜底。
锚点节点在使用者页面内，度量走页面级 SelectorQuery。

## 嵌套

`items` 支持 `children` 嵌套（层级自动缩进）：

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| items | 锚点列表（`id` / `title` / `children`） | array | `[]` |
| target | 锚定 scroll-view 标记（传了走事件契约） | string | — |
| scroll-top | 滚动高度注入 | number | `0` |
| offset | 顶部偏移 | number | `0` |
| direction | 排列方向 | string | `vertical` |
| smooth | 平滑滚动（页面级兜底用） | boolean | `true` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| change | 激活锚点变化 | `{ id }` |
| click | 点击锚点链接 | `{ id }` |
| update:scrollIntoView | 滚动定位契约（绑 scroll-into-view） | `{ id }` |
