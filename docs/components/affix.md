# Affix 固钉

将页面元素固定在可视范围内。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">吸顶固钉</span>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法（页面级滚动）

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>吸顶固钉</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scrollTop` 由使用方注入（页面滚动经 `onPageScroll`，scroll-view 经
`bindscroll` 的 `detail.scrollTop`）。占位度量走 createSelectorQuery，
fixed 时量占位、非 fixed 时量自身（避免反馈死锁）。

## 吸底

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

`offset-bottom > 0` 时走吸底判定（优先于 offset-top）。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| offset-top | 距顶部偏移 | number | `0` |
| offset-bottom | 距底部偏移（>0 时吸底） | number | `0` |
| target | 滚动容器标记（端上不生效，仅对齐 API） | string | — |
| scroll-top | 滚动高度注入（驱动判定） | number | `0` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| change | 吸附状态变化 | `{ fixed }` |

::: tip 端内降级
IntersectionObserver 优化路径 MP 不支持，统一走 scroll 驱动度量；
`target`（H5 滚动容器选择器）端上不生效。
:::
