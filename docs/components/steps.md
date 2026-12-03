# Steps 步骤条

引导用户按照流程完成任务的导航条。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">填写信息</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">确认信息</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">支付完成</view></div></div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="填写信息" description="表单必填项"></lh-step>
  <lh-step title="确认信息" description="核对订单"></lh-step>
  <lh-step title="支付完成" description="等待发货"></lh-step>
</lh-steps>
```

横向折行的行末项连接线由 `--line-last` 摘除（子项自度量上报，度量失败降级为不挂）。

## 纵向

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="创建项目" description="2026-11-03"></lh-step>
  <lh-step title="首版交付" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| current | 当前步骤序号（0 起） | number | `0` |
| direction | 方向（`horizontal` / `vertical`） | string | `horizontal` |
| clickable | 步骤可点击切换 | boolean | `false` |
| status | 当前步骤的状态覆盖（`process` / `finish` / `error` / `wait`） | string | — |

## Step.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 标题 | string | — |
| description | 描述文案 | string | — |
| icon | 自定义图标（文本字形；默认 `✓` / `✕` / 序号） | string | — |

## Steps.events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:current | 可点击切换时回传 | `{ value }` |
| change | 可点击切换时触发 | `{ current }` |
