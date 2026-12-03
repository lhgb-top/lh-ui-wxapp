# Collapse 折りたたみパネル

折りたたみパネルでコンテンツ領域を収納します。アクティブキーの切り替え /
アコーディオン / 項目のクラス名はすべて share core の純関数
（`toggleCollapseKey` / `getCollapseItemClassNames` が真源）を利用します。

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">一貫性 Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">現実の生活と一致：現実生活のプロセスや論理を保ち、ユーザーの使い慣れた言葉や概念に従います。</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">フィードバック Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="一貫性 Consistency" name="1">
    現実の生活と一致：ユーザーの使い慣れた言葉や概念に従います。
  </lh-collapse-item>
  <lh-collapse-item title="フィードバック Feedback" name="2">
    操作フィードバック：インターフェイスのスタイルとインタラクションのモーションを通じて、ユーザーが自身の操作を明確に認知できるようにします。
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('アクティブキーの変化：', event.detail?.value ?? [])
  },
})
```

非制御の口径：`model-value` が非空の場合は制御が有効になり、それ以外は
`default-active-keys` で内部状態を初期化します。切り替え時に `update:model-value`
と `change` が同時に発火します。

## アコーディオン

`accordion` を有効にすると、同時にアクティブな項目は 1 つのみ保持されます（すべて折りたたんだ状態も許可）：

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="第 1 項目" name="1">コンテンツ 1</lh-collapse-item>
  <lh-collapse-item title="第 2 項目" name="2">コンテンツ 2</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` はタイトルのフォールバック文案（`title` スロットを優先）です。`name` は項目の
一意キーで、未指定の場合は relations の序数でフォールバックします。`disabled` で
切り替えを無効化します。

## Props —— Collapse

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 制御されたアクティブキー（単値または配列。非空時に制御が有効） | string / number / array | `[]` |
| accordion | アコーディオン（同時にアクティブな項目は 1 つのみ、すべて閉じた状態を許可） | boolean | `false` |
| default-active-keys | 初期アクティブキー（非制御口径の内部状態の初期値） | array | `[]` |

## Props —— CollapseItem

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | タイトル（title スロットのフォールバック文案） | string | `''` |
| disabled | 無効（切り替え不可） | boolean | `false` |
| name | 一意キー（未指定時は relations の序数にフォールバック） | string / number | — |

## Events —— Collapse

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:model-value | アクティブキーの変化 | `{ value }` |
| change | アクティブキーの変化 | `{ value }` |

## Events —— CollapseItem

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:click | ヘッダーのクリック（無効状態では発火しない） | `{ key }` |

## Slots —— CollapseItem

| スロット | 説明 |
| --- | --- |
| default | 折りたたみ内容 |
| title | タイトル（title prop にフォールバック） |

## プラットフォームメモ

- 高さの遷移アニメーションは組み込みません：share は `grid-template-rows` 0fr/1fr の
  テクニックで JS を使わない高さ測定の遷移を行いますが、端末のコンテンツ領域は
  `wx:if` で直接開閉し（アニメーションなし）、矢印の回転修飾クラスのみ適用されます
- aria 属性は組み込みません（MP にアクセシビリティ属性のチャンネルがありません）
