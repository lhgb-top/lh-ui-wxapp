# BackTop 返回顶部

一键返回页面顶部。

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

点击回顶：传了 `target` 时抛 `update:scrollTop(0)` 由使用者绑 scroll-view
的 `scroll-top`；未传时 `wx.pageScrollTo` 兜底。显隐过渡走阶段类 + setTimeout
（无可靠 transitionend）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| target | 锚定 scroll-view 标记（传了走事件契约） | string | — |
| scroll-top | 滚动高度注入（显隐驱动） | number | `0` |
| visibility-height | 显示阈值 | number | `200` |
| right | 距右距离 px | number | `40` |
| bottom | 距下距离 px | number | `40` |
| smooth | 平滑滚动 | boolean | `true` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| click | 点击返回顶部 | — |
| scrollend | 滚动停止后 150ms 防抖触发 | `{ scrollTop }` |
| update:scrollTop | 回顶滚动契约（绑 scroll-top） | `{ value }` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 自定义内容（默认 iconfont 上箭头） |
