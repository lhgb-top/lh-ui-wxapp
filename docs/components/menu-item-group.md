# MenuItemGroup 菜单分组

菜单分组容器（纯展示型）：分组标题 + 组内菜单项列表，配合 `lh-menu` 使用；标题可用
`title` 属性或 `title` 插槽。

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">题材</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">水墨</div>
    <div style="padding: 8px 16px;">丹青</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">技法</div>
    <div style="padding: 8px 16px;">工笔</div>
  </div>
</div>
<p class="sim-note">非真机渲染 · 真实效果以开发者工具预览为准</p>

## 基础用法

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="题材">
    <lh-menu-item index="ink">水墨</lh-menu-item>
    <lh-menu-item index="danqing">丹青</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">插槽标题</view>
    <lh-menu-item index="gongbi">工笔</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| title | 分组标题（也可用 title 插槽） | `string` | `''` |

## Slots

| 名称 | 说明 |
| --- | --- |
| default | 组内菜单项（lh-menu-item / lh-sub-menu） |
| title | 分组标题（覆盖 title 属性） |

## 无障碍

- 列表容器 `aria-role="group"`；标题为普通文本节点
