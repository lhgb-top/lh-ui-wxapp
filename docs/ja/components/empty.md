# Empty 空の状態

空状態のプレースホルダー：アイコンイラスト + 説明 + アクション領域。

> 端内の差異：デフォルトの水墨画イラストは svg 形態ですが、小プログラムは `<svg>` を
> サポートしないため iconfont のアイコンイラストにフォールバックします。カスタムイラストは
> `image` prop で指定します。vue3 / uniapp 端のデフォルトスロットイラストは、小プログラムが
> スロットの内容を検出できないためサポートされません。

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">ここには何もありません</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-empty description="ここには何もありません"></lh-empty>
```

## カスタム画像とアクション領域

```xml
<lh-empty image="https://…/empty.png" description="関連する結果が見つかりませんでした">
  <lh-button slot="actions" size="small" type="primary">ホームに戻る</lh-button>
</lh-empty>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| description | 空状態の説明文案 | string | — |
| image | カスタム画像 URL（デフォルトのアイコンイラストを差し替え） | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| actions | 下部アクション領域（ボタングループ） |
