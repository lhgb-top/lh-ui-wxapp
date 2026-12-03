# MenuItemGroup 選單群組

選單群組容器（純展示型）：分組標題 + 組內選單項列表，配合 `lh-menu` 使用；標題可用
`title` 屬性或 `title` 插槽。

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">題材</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">水墨</div>
    <div style="padding: 8px 16px;">丹青</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">技法</div>
    <div style="padding: 8px 16px;">工筆</div>
  </div>
</div>
<p class="sim-note">非真機渲染 · 真實效果以開發者工具預覽為準</p>

## 基礎用法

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

| 屬性 | 說明 | 型別 | 預設值 |
| --- | --- | --- | --- |
| title | 分組標題（也可用 title 插槽） | `string` | `''` |

## Slots

| 名稱 | 說明 |
| --- | --- |
| default | 組內選單項（lh-menu-item / lh-sub-menu） |
| title | 分組標題（覆寫 title 屬性） |

## 無障礙

- 列表容器 `aria-role="group"`；標題為普通文字節點
