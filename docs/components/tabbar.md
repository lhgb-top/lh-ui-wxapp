# Tabbar 底部标签栏

应用级底部导航：`items` 驱动的标签项序列（图标 + 文案 + 角标 / 圆点），
激活项受控（`model-value`，越界钳制）。fixed 默认 `true`（z-index 1050，
高于 navbar 低于 floating-panel），placeholder 缺省 `true` 占位防塌陷，
`safe-area-inset-bottom` 默认 `true` 留出底部安全区。不集成路由：切换抛
`select` + `update:model-value`，使用方在回调里自行 `wx.switchTab` 等。

> **平台差异（登记）**：图标渲染为 iconfont 字形类（小程序模板不支持
> SVG，同 lh-icon 口径）；激活态图标 `activeIcon` 缺省回退 `icon`；
> 占位几何由本端落地（`.lh-tabbar__placeholder` 视图，高度 50px 与
> share styles 令牌同值）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>首页</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>发现</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>消息</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>我的</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准（角标与圆点为绝对定位）</p>

## 基础用法

`items` 为标签项列表，`model-value` 为激活下标（受控，越界钳制）：

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: '首页', icon: 'home' },
      { text: '发现', icon: 'find', activeIcon: 'find-fill' },
      { text: '消息', icon: 'message', dot: true },
      { text: '我的', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('切换到', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## 角标与圆点

`badge` 为数字角标（`>99` 显示 `99+`），`dot` 为圆点提示；同传时 `badge`
优先：

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: '消息', icon: 'message', badge: 120 },
    { text: '动态', icon: 'find', dot: true },
  ]}}"
/>
```

## 禁用项

`disabled` 项置灰且点击无动作（不抛 `select`）：

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: '首页', icon: 'home' },
    { text: '禁用', icon: 'user', disabled: true },
  ]}}"
/>
```

## 非固顶形态

`fixed="{{false}}"` 时随文档流渲染（无占位）；`safe-area-inset-bottom`
控制底部安全区留白：

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 激活项下标（受控，越界钳制） | number | `0` |
| items | 标签项列表（见下表） | array | `[]` |
| fixed | 固定底部 | boolean | `true` |
| placeholder | fixed 时占位防塌陷 | boolean | `true` |
| safe-area-inset-bottom | 底部安全区留白 | boolean | `true` |

### items 项

| 字段 | 说明 | 类型 |
| --- | --- | --- |
| text | 标签文案 | string |
| icon | 图标名（iconfont 字形名） | string |
| activeIcon | 激活态图标名（缺省用 icon） | string |
| dot | 圆点提示（与 badge 互斥，badge 优先） | boolean |
| badge | 数字角标（>99 显示 99+；为 true 时显示圆点） | number / true |
| disabled | 禁用该项（置灰不可点） | boolean |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| select | 切换标签（禁用项与重复激活不抛） | `{ index, item }` |
| update:model-value | 激活下标变化（受控通道） | `{ value }` |
