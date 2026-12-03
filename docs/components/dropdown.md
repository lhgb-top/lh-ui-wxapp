# Dropdown 下拉菜单

将动作或菜单折叠到下拉菜单中。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">下拉菜单 ▾</span>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">下拉菜单 ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">操作一</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>操作二</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>操作三</lh-dropdown-item>
  </view>
</lh-dropdown>
```

默认插槽承载触发器；菜单项放在 `menu` 具名插槽内。菜单由 `lh-root-portal`
承载（两帧异步度量对齐 share computePosition），页内透明遮罩处理点击外部关闭。

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## 触发方式

```xml
<!-- hover / focus 端上降级为点击切换 -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu 由 longpress 承载 -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| trigger | 触发方式（`click` / `hover` / `contextmenu`） | string | `click` |
| placement | 弹出方位（share 12 方位） | string | `bottom-start` |
| visible | 是否显示（受控，`bind:update:visible` 回传） | boolean | `false` |
| disabled | 禁用 | boolean | `false` |
| hide-on-click | 点击菜单项后自动关闭 | boolean | `true` |
| popper-class | 弹层附加类名 | string | — |
| max-height | 菜单最大高度 | string / number | — |

## Dropdown-item.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| command | 指令值（点击时上抛） | string / number | — |
| disabled | 禁用 | boolean | `false` |
| divided | 显示分隔线 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:visible | 显隐变化 | `{ value }` |
| command | 点击菜单项 | `{ command }` |
| visible-change | 显隐变化 | `{ visible }` |

## Slots

| 插槽 | 说明 |
| --- | --- |
| default | 触发器 |
| menu | 菜单内容（lh-dropdown-item） |

::: tip 端内降级
触发器滚出视口不自动收起（无统一滚动/尺寸变化监听通道）；进出过渡不绑定。
:::
