# PullRefresh 下拉刷新

下拉刷新：手势状态机 pulling → loosing → loading → success，位移换算与
状态机全部消费 `@lh-ui/share/lib/core/pull-refresh/logic` 纯逻辑。本端滚动
载体是组件自渲染的 scroll-view（`refresher-enabled` 系列 prop，不手写手势）。

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">条目 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">条目 2</div>
    <div style="padding: 10px 0;">条目 3</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

> **平台差异（登记）**：uniapp/wxapp 用 scroll-view refresher 事件映射；
> alipay 端无 refresher，降级为页面级 `onPullDownRefresh`（登记页面级用法）；
> web 三端为 touch 手势。

## 基础用法

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">条目 {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## 自定义头部

`head` 具名插槽替换默认文案提示：

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>下拉刷新</text></view>
  <view>内容</view>
</lh-pull-refresh>
```

## 禁用

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 刷新中（受控） | `boolean` | `false` |
| head-height | 头部高度 / 触发阈值 px（映射 refresher-threshold） | `number` | `50` |
| pulling-text | 下拉提示（未传走语言包 pullRefresh.pulling） | `string` | `''` |
| loosing-text | 释放提示（未传走语言包 pullRefresh.loosing） | `string` | `''` |
| loading-text | 刷新中提示（未传走语言包 pullRefresh.loading） | `string` | `''` |
| success-text | 成功提示（未传走语言包 pullRefresh.success） | `string` | `''` |
| disabled | 禁用下拉（refresher-enabled=false） | `boolean` | `false` |
| aria-label | 无障碍名称 | `string` | `''` |

## Events

| 事件 | 说明 | detail |
| --- | --- | --- |
| input | 刷新态变化（触发时回写 true；v-model 路径） | `{ value }` |
| refresh | 到顶触发刷新（使用方拉数据后置 model-value=false） | — |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 页面内容 |
| head | 自定义头部 |

## 无障碍

根节点 `aria-busy` 反映刷新中；`aria-label` 未传时为空。
