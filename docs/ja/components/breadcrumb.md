# Breadcrumb パンくずリスト

現在のページのパスを表示し、以前の任意の階層にすばやく戻れます。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">ホーム</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">コンポーネント</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">パンくずリスト</span></div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">首页</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">组件</lh-breadcrumb-item>
  <lh-breadcrumb-item>面包屑</lh-breadcrumb-item>
</lh-breadcrumb>
```

`to` が空でなく最後の項目でないとき、クリック可能なリンクとして描画され、
クリックすると `wx.navigateTo` に進みます。

## 折りたたみ

`max-items` は最大表示項目数を制御します（超過時に中間項目を折りたたみ、省略記号ボタンを表示、
クリックで展開します）：

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>一级</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>六级（当前）</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| separator | 区切り文字 | string | `/` |
| max-items | 最大表示項目数（`< 2` では折りたたまない） | number | `0` |

## Breadcrumb-item.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| to | 遷移先ページのパス（`/` 先頭、最後の項目でない場合はリンクとして描画） | string | — |

## Breadcrumb-item.slots

| スロット | 説明 |
| --- | --- |
| default | 項目の内容 |
