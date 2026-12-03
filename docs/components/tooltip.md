# Tooltip 文字提示

点击/长按目标元素弹出文本提示。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">这是一段提示文案</span>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-tooltip content="这是一段提示文案" placement="top">
  <lh-button size="small">上方提示</lh-button>
</lh-tooltip>
```

点击与长按走同一显隐守卫；触发器根固定 inline-block 收缩到内容宽度。

## 最大宽度

```xml
<lh-tooltip content="文案较长时通过 max-width 压缩换行。" max-width="160"></lh-tooltip>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| content | 文案 | string | — |
| placement | 弹出方位（share 12 方位） | string | `top` |
| trigger | 触发方式（端上：click / 长按；hover 降级为点击） | string | `click` |
| max-width | 最大宽度 | string / number | — |
| disabled | 禁用 | boolean | `false` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| visible-change | 显隐变化（单一事件，非 show/hide 拆分） | `{ visible }` |

::: tip 端内差异
effect 固定 dark（同 uniapp 端）；显隐延迟仅 H5 hover/focus 生效，
click 立即响应。
:::
