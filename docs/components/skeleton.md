# Skeleton 骨架屏

在数据就绪前展示占位图形（文本行 / 头像 / 自定义块），就绪后切换为真实内容。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

`loading` 为 `false` 时渲染默认插槽（真实内容）：

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>真实内容</view>
</lh-skeleton>
```

## 头像占位与动画

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## 独立占位块

`lh-skeleton-item` 可脱离容器按需拼装（宽度/高度自行内联）：

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| loading | 是否展示骨架（false 渲染默认插槽） | boolean | `true` |
| rows | 文本行数（末行自动缩短为 60%） | number | `3` |
| avatar | 展示头像占位 | boolean | `false` |
| animated | 开启 shimmer 动画 | boolean | `true` |

## Skeleton-item.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| variant | 占位块形状（`text` / `rect` / `circle`） | string | `text` |
| animated | 开启 shimmer 动画 | boolean | `true` |
