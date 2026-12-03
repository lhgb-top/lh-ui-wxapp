# Tabs タブ

内容として関連はあるが、異なる大きな分類に属する領域を分割して表示します。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>ユーザー</text></div>
      <div class="lh-tabs__tab"><text>ロール</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">ユーザー管理の内容</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="ユーザー">ユーザー管理の内容</lh-tab-pane>
  <lh-tab-pane name="b" label="ロール">ロール設定の内容</lh-tab-pane>
  <lh-tab-pane name="c" label="権限" disabled>権限の内容</lh-tab-pane>
</lh-tabs>
```

タブヘッダーは `scroll-view`（scroll-x）で受け持ち溢れを防止します。パネルは
常駐してレンダリングされ、`hidden` で表示 / 非表示を切り替えます。タブの
レコードは `lh-tab-pane` が relations 経由で登録・集計します（label の変化は
コンテナに通知されて再集計されます）。

## カードと閉じる

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

`tab-remove` の発火後、使用側が対応する `lh-tab-pane` ノードを取り除きます。

## Tabs.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | アクティブなタブ名（制御、`bind:update:model-value` で書き戻し） | string | — |
| type | スタイル（`line` / `card`） | string | `line` |
| closable | タブを閉じられるか | boolean | `false` |
| addable | 追加可能 | boolean | `false` |
| tab-position | タブヘッダーの位置（`top` / `bottom`） | string | `top` |

## Tab-pane.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| name | タブ名（一意の識別子） | string | — |
| label | タブヘッダーの文案 | string | — |
| disabled | 無効（ヘッダーがタップ不可） | boolean | `false` |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | アクティブタブの変化 | `{ value }` |
| tab-change | アクティブタブの変化 | `{ name }` |
| tab-remove | 閉じるボタンのタップ | `{ name }` |
| tab-add | 追加ボタンのタップ | — |

::: tip プラットフォームメモ
キーボードナビゲーション（roving tabindex）は接入しません。plus の `lazy` /
`before-leave` / `editable` / `border-card` は提供しません（uniapp の移植決定と
一致します）。
:::
