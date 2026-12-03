# Navbar 顶部导航栏

应用级顶部导航：中间标题 + 左 / 右操作（文字与图标可同显）。fixed 固定
顶部时自动占位防塌陷（占位高度 44px，与 styles 令牌同值）。事件
`left-click` / `right-click` 由内层 `catchtap` 抛出，使用方在回调里自行
`wx.navigateBack` 等导航动作。

> **平台差异（登记）**：fixed 与占位几何由本端落地（share styles 的
> `--fixed` 修饰类 + `.lh-navbar__placeholder` 占位视图）；placeholder
> 缺省跟随 fixed（share `resolveNavbarProps` 归一）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>返回</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">lh-ui 组件库</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>设置</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

`title` 为中间标题，`left-text` / `left-icon` 与 `right-text` /
`right-icon` 任一非空即渲染对应操作区：

```xml
<lh-navbar title="lh-ui 组件库" left-text="返回" left-icon="arrow-left" />
```

## 左 / 右操作事件

操作区 `catchtap` 抛 `left-click` / `right-click`（空 detail）：

```xml
<lh-navbar
  title="详情"
  left-text="返回"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## 固定顶部与占位

`fixed` 固定顶部（z-index 1000，低于 floating-panel 与弹层栈），
`placeholder` 缺省跟随 `fixed`（占位防塌陷）；显式 `placeholder="{{false}}`
则不占位（自行管理布局）：

```xml
<lh-navbar title="固顶" fixed="{{true}}" />
<!-- 等价于 -->
<lh-navbar title="固顶" fixed="{{true}}" placeholder="{{true}}" />
```

## 底部分隔线

`bordered` 默认 `true`（底部分隔线）；`bordered="{{false}}" 关闭：

```xml
<lh-navbar title="无分隔线" bordered="{{false}}" />
```

## 自定义标题插槽

未传 `title` 时默认插槽承载标题区内容：

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>自定义标题</text>
  </view>
</lh-navbar>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 中间标题 | string | `''` |
| left-text | 左侧按钮文字（与 left-icon 可同显） | string | `''` |
| left-icon | 左侧图标名（iconfont 字形名） | string | `''` |
| right-text | 右侧按钮文字（与 right-icon 可同显） | string | `''` |
| right-icon | 右侧图标名（iconfont 字形名） | string | `''` |
| bordered | 底部分隔线 | boolean | `true` |
| fixed | 固定顶部 | boolean | `false` |
| placeholder | fixed 时占位防塌陷（缺省同 fixed） | boolean | — |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 标题区（未传 title 时生效） |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| left-click | 左侧操作点击（showLeft 门控渲染） | — |
| right-click | 右侧操作点击（showRight 门控渲染） | — |
