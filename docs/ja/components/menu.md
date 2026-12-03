# Menu ナビゲーションメニュー

ページや機能のナビゲーションを提供するメニューリストです。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">ワークスペース</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>コンポーネントライブラリ</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">ナビゲーションバー</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方（縦向きインライン）

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">ワークスペース</lh-menu-item>
  <lh-sub-menu index="1" title="コンポーネントライブラリ">
    <lh-menu-item index="1-2">基本コンポーネント</lh-menu-item>
    <lh-menu-item index="1-3">データ表示</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">ナビゲーションバー</lh-menu-item>
</lh-menu>
```

## 横向き（フライアウトパネル）

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">ホーム</lh-menu-item>
  <lh-sub-menu index="components" title="コンポーネント">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

横向き / 折りたたみ状態のサブメニューは `lh-root-portal` がフライアウトパネルを
受け持ち（2 フレーム計測定位で share の computePosition と整合）、ページ内の
透明マスクが外側タップによるクローズを処理します。

## Menu.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | アクティブ項目の index（制御、`bind:update:model-value` で回伝） | string | — |
| mode | モード（`horizontal` / `vertical`） | string | `vertical` |
| collapse | 折りたたみ（サブメニューはフライアウトパネルに切り替え） | boolean | `false` |
| default-openeds | デフォルトで開くサブメニューの index リスト | string[] | `[]` |
| openeds | 制御された開くリスト（非空時に有効） | string[] | `[]` |
| unique-opened | サブメニューを 1 つだけ開いたままにするか | boolean | `false` |

## Menu-item / Sub-menu.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index | 一意識別子（必須） | string | — |
| title | タイトル（sub-menu） | string | — |
| disabled | 無効化 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | アクティブ項目の変化 | `{ value }` |
| select | 選択された項目 | `{ index, indexPath }` |
| update:openeds | 開くリストの変化（制御モード） | `{ value }` |
| open / close | サブメニューの展開 / 折りたたみ | `{ index, indexPath }` |

::: tip プラットフォームメモ
ネストした sub-menu（sub-menu の中にさらに sub-menu）は今のところサポートしません：
小プログラムの relations では同一ターゲットに対して parent と child の両端を同時に
宣言できません。hover 展開は H5 のみで、本端では一律にタップで切り替えます。
:::
