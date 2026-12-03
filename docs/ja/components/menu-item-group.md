# MenuItemGroup メニューグループ

メニューグループコンテナ（純粋な表示型）：グループタイトル + グループ内のメニュー項目
リストで、`lh-menu` と組み合わせて使用します。タイトルは `title` 属性または
`title` スロットで指定できます。

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">題材</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">水墨</div>
    <div style="padding: 8px 16px;">丹青</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">技法</div>
    <div style="padding: 8px 16px;">工筆</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="題材">
    <lh-menu-item index="ink">水墨</lh-menu-item>
    <lh-menu-item index="danqing">丹青</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">スロットタイトル</view>
    <lh-menu-item index="gongbi">工筆</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | グループタイトル（title スロットでも可） | `string` | `''` |

## Slots

| 名称 | 説明 |
| --- | --- |
| default | グループ内のメニュー項目（lh-menu-item / lh-sub-menu） |
| title | グループタイトル（title 属性を上書き） |

## アクセシビリティ

- リストコンテナは `aria-role="group"`。タイトルは通常のテキストノードです
