# Popconfirm 气泡确认框

点击元素弹出气泡确认框，承载中等风险的即时确认操作。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">确定删除该条记录吗？</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-popconfirm
  title="确定删除该条记录吗？"
  confirm-text="删除"
  cancel-text="再想想"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">删除</lh-button>
</lh-popconfirm>
```

弹层走 root-portal + 两帧异步度量（share computePosition 方位翻转），
页内透明遮罩处理点击外部关闭（**遮罩关闭不发 cancel**）。

## 语义类型

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 确认内容 | string | — |
| type | 语义类型（`info` / `warning` / `danger`） | string | `warning` |
| placement | 弹出方位（share 12 方位） | string | `top` |
| trigger | 触发方式（hover / focus 端上降级为点击） | string | `click` |
| visible | 是否显示（受控） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| show-icon | 展示语义图标 | boolean | `true` |
| confirm-text | 确认按钮文案 | string | `确定` |
| cancel-text | 取消按钮文案 | string | `取消` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:visible | 显隐变化 | `{ value }` |
| confirm | 点击确认 | — |
| cancel | 点击取消（遮罩关闭不发） | — |
| show / hide | 显隐 | — |
