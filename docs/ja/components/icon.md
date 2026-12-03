# Icon アイコン

小プログラムは `<svg>` をサポートしないため、アイコンは **iconfont フォント**を使用します
（base64 をインライン埋め込みし、フォントファイルへの依存のない自己完結形態）。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> 使用前に `app.wxss` で iconfont をインポートしてください（WXSS の `@import` は npm パッケージ名を
> 解決しないため、`miniprogram_npm` からの相対パスでインポートします。[インストールドキュメント](/guide/installation)を参照）：
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## サイズ

`size` が数値の場合は px としてレンダリングします（`fontSize`）：

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## 色

色はインライン `style` で指定します（WXSS に currentColor の継承セマンティクスがなく、
class 経由では色を渡せません）：

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| name | アイコン名（share の `LH_ICON_SVGS_CONST` のリスト） | string | — |
| size | サイズ（数値は px） | number / string | フォントサイズを継承 |
| color | 色（CSS color 値） | string | 色を継承 |

## 説明

アイコンのソースは `@lh-ui/share` の `src/core/icon/svgs.ts` にあり、本リポジトリの
`build:iconfont` が base64 ttf にコンパイルします。アイコンの追加は share を変更した上で
ビルドを再実行してください。
