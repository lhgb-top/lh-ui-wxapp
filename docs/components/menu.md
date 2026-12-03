# Menu 导航菜单

为页面和功能提供导航的菜单列表。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">工作台</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>组件库</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">导航批</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法（纵向内联）

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">工作台</lh-menu-item>
  <lh-sub-menu index="1" title="组件库">
    <lh-menu-item index="1-2">基础组件</lh-menu-item>
    <lh-menu-item index="1-3">数据展示</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">导航批</lh-menu-item>
</lh-menu>
```

## 横向（飞出面板）

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">首页</lh-menu-item>
  <lh-sub-menu index="components" title="组件">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

横向 / 折叠态的子菜单由 `lh-root-portal` 承载飞出面板（两帧异步度量对齐
share computePosition），页内透明遮罩处理点击外部关闭。

## Menu.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| model-value | 活跃项 index（受控，`bind:update:model-value` 回传） | string | — |
| mode | 模式（`horizontal` / `vertical`） | string | `vertical` |
| collapse | 折叠（子菜单改飞出面板） | boolean | `false` |
| default-openeds | 默认打开的子菜单 index 列表 | string[] | `[]` |
| openeds | 受控打开列表（非空时启用） | string[] | `[]` |
| unique-opened | 是否只保持一个子菜单打开 | boolean | `false` |

## Menu-item / Sub-menu.props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| index | 唯一标识（必填） | string | — |
| title | 标题（sub-menu） | string | — |
| disabled | 禁用 | boolean | `false` |

## Events

| 事件 | 说明 | 回调参数 |
| --- | --- | --- |
| update:model-value | 活跃项变化 | `{ value }` |
| select | 选中项 | `{ index, indexPath }` |
| update:openeds | 打开列表变化（受控模式） | `{ value }` |
| open / close | 子菜单展开 / 收起 | `{ index, indexPath }` |

::: tip 端内暂缓
嵌套 sub-menu（sub-menu 内再套 sub-menu）暂不支持：小程序 relations 无法
对同一目标同时声明 parent 与 child 两端。hover 展开仅 H5，本端一律点击切换。
:::
