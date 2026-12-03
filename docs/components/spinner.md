# Spinner 加载旋转图

轻量旋转加载指示器：view + border 圆环（小程序端无 SVG）。

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-spinner></lh-spinner>
```

## 尺寸

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## 颜色

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

不传 `color` 时跟随文本色（`currentColor` 继承），可与文本混排。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| size | 尺寸（`mini` / `small` / `medium` / `large` / `x-large`） | string | `medium` |
| color | 颜色（空串跟随文本色） | string | — |
