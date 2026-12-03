# Dropdown ドロップダウン

アクションやメニューをドロップダウンメニューに折りたたみます。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">ドロップダウンメニュー ▾</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">ドロップダウンメニュー ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">アクション 1</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>アクション 2</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>アクション 3</lh-dropdown-item>
  </view>
</lh-dropdown>
```

デフォルトスロットがトリガーをホストし、メニュー項目は `menu` 名前付きスロットに
配置します。メニューは `lh-root-portal` がホストし（2 フレームの非同期計測で
share computePosition に整合）、ページ内の透明マスクが外部クリックでの
クローズを処理します。

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## トリガー方式

```xml
<!-- hover / focus は端末ではタップ切り替えに変換されます -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu は longpress でホスト -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| trigger | トリガー方式（`click` / `hover` / `contextmenu`） | string | `click` |
| placement | ポップアップの方向（share の 12 方位） | string | `bottom-start` |
| visible | 表示・非表示（制御、`bind:update:visible` で戻し） | boolean | `false` |
| disabled | 無効 | boolean | `false` |
| hide-on-click | メニュー項目のタップ後に自動で閉じる | boolean | `true` |
| popper-class | 浮層の追加クラス名 | string | — |
| max-height | メニューの最大の高さ | string / number | — |

## Dropdown-item.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| command | コマンド値（タップ時に親へ送信） | string / number | — |
| disabled | 無効 | boolean | `false` |
| divided | 区切り線を表示 | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:visible | 表示・非表示の変化 | `{ value }` |
| command | メニュー項目のタップ | `{ command }` |
| visible-change | 表示・非表示の変化 | `{ visible }` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー |
| menu | メニューのコンテンツ（lh-dropdown-item） |

::: tip プラットフォームメモ
トリガーがビューポートからスクロールアウトしても自動では閉じません（統一のスクロール / サイズ変化の監視チャンネルがないため）。出入のトランジションはバインドしません。
:::
