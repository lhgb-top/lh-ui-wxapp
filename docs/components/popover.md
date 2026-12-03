# Popover 气泡弹出框

点击/hover 元素弹出气泡，承载较丰富的内容。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">标题</div>
      <div class="lh-popover__content">这是一段气泡内容。</div>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-popover title="标题" placement="top">
  <lh-button size="small">点击弹出</lh-button>
  <view slot="content">这是一段气泡内容。</view>
</lh-popover>
```

触发器在默认插槽；气泡内容放 `content` 具名插槽。弹层走 root-portal +
两帧异步度量（方位翻转 + 箭头指向触发器中心）。

## 方位 / 宽度 / 箭头

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| placement | 弹出方位（share 12 方位） | string | `top` |
| trigger | 触发方式（hover / focus 端上降级为点击） | string | `click` |
| width | 弹层宽度 | string / number | — |
| title | 标题 | string | — |
| visible | 是否显示（受控） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| arrow | 显示箭头 | boolean | `true` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器 |
| content | 气泡内容 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:visible | 显隐变化 | `{ value }` |
| show / hide | 显隐 | — |
