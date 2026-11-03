# Dialog 对话框

页面级遮罩弹窗。滚动穿透用 `catchtouchmove` 拦截（小程序无 DOM 解法）。

> 小程序无 ESC 键，`close-on-press-escape` 声明保留（API 对齐）但在端上不生效。

## 基础用法

```xml
<lh-button type="primary" bind:click="open">打开</lh-button>

<lh-dialog visible="{{visible}}" title="提示" bind:close="onClose">
  <view>内容区</view>
  <view slot="footer">
    <lh-button bind:click="onClose">取消</lh-button>
    <lh-button type="primary" bind:click="onConfirm">确定</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| visible | 是否展示 | boolean | `false` |
| title | 标题 | string | — |
| width | 宽度（数值补 px） | number / string | — |
| top | 距顶偏移 | string | — |
| lock-scroll | 锁滚动（遮罩 catchtouchmove） | boolean | `true` |
| close-on-click-modal | 点遮罩关闭 | boolean | `true` |
| close-on-press-escape | ESC 关闭（端上忽略） | boolean | `true` |
| position | 位置 | string | `center` |
| z-index | 层级 | number | 全局配置 |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 内容区 |
| footer | 操作区（按钮行） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| bind:close | 关闭 | `{ reason }`（modalClick / close） |
