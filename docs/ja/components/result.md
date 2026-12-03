# Result 結果

結果フィードバックページ：ステータスアイコン + タイトル + サブタイトル + 追加エリア（デフォルトスロット）。クラス名とデフォルトアイコンはすべて share core の純関数（`getResultClassNames` / `getResultIconName` が真源）を使用します。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">送信成功</div>
      <div class="lh-result__subtitle">申請は送信されました。3 営業日以内に審査が完了する予定です</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">送信失敗</div>
      <div class="lh-result__subtitle">ネットワークエラーが発生しました。しばらくしてから再試行してください</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-result
  status="success"
  title="送信成功"
  sub-title="申請は送信されました。3 営業日以内に審査が完了する予定です"
>
  <lh-button type="primary" bind:click="onBack">ホームに戻る</lh-button>
</lh-result>
```

## 4 つのステータス

```xml
<lh-result status="success" title="成功"></lh-result>
<lh-result status="warning" title="注意"></lh-result>
<lh-result status="info" title="情報"></lh-result>
<lh-result status="error" title="エラー"></lh-result>
```

`icon` を指定しない場合、ステータスに応じてデフォルトアイコン（check / warning / error / info、share `getResultIconName` が真源）にフォールバックします。

## カスタムアイコン

`icon` には icon-map 内のグリフ名を指定します（空文字 = アイコンなし）：

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="カスタムアイコン"></lh-result>
<lh-result status="success" icon="" title="アイコンなし"></lh-result>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| status | ステータス `success` / `warning` / `info` / `error` | string | `info` |
| icon | カスタムアイコン名（icon-map 内のグリフ、空文字 = アイコンなし） | string | — |
| icon-size | アイコンのフォントサイズ（px） | number | `64` |
| title | タイトル | string | `''` |
| sub-title | サブタイトル | string | `''` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 追加エリア（操作ボタンなど） |

## 端末側フォールバック

- アイコンは iconfont グリフのみサポート（share アイコンセットの MP 利用可能サブセット）。カスタム `icon` は icon-map 内のグリフ名である必要があり、そうでない場合は空のグリフとして描画されます。
- aria 属性は適用されません（MP にはアクセシビリティ属性の経路がありません）。
