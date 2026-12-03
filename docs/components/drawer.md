# Drawer 抽屉

从屏幕边缘滑出的浮层，承载明细操作。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">遮罩</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">右侧面板</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-button bind:click="open">打开抽屉</lh-button>
<lh-drawer model-value="{{visible}}" title="标题" bind:update:model-value="onClose">
  <view>抽屉内容</view>
  <view slot="footer">底部按钮</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` 受控，变化经 `update:model-value` 回传。进出过渡由阶段类 +
setTimeout 状态机承载（300ms，对齐 share scss 时长）。

## 方向与尺寸

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

方向 `right` / `left` / `top` / `bottom`；尺寸左右为宽、上下为高，数字转 px。

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 是否显示（受控） | boolean | `false` |
| title | 标题 | string | — |
| direction | 方向 | string | `right` |
| size | 面板尺寸 | string / number | `30%` |
| mask-closable | 点击遮罩关闭 | boolean | `true` |
| show-close | 显示关闭按钮 | boolean | `true` |
| lock-scroll | 锁定滚动穿透 | boolean | `true` |
| close-on-esc | ESC 关闭（端上无 ESC，声明忽略） | boolean | `true` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 抽屉体 |
| footer | 底部 |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 显隐变化 | `{ value }` |
| open | 打开（model-value false→true） | — |
| close | 关闭 | `{ reason }` |
