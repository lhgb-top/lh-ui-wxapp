# Skeleton スケルトン

データの準備が整う前にプレースホルダー図形（テキスト行 / アバター / カスタムブロック）を表示し、準備完了後に実際のコンテンツへ切り替えます。

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

`loading` が `false` の時にデフォルトスロット（実際のコンテンツ）を描画します：

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>実際のコンテンツ</view>
</lh-skeleton>
```

## アバタープレースホルダーとアニメーション

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## 独立プレースホルダーブロック

`lh-skeleton-item` はコンテナから切り離して必要に応じて組み立てられます（幅 / 高さは各自インラインで指定）：

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| loading | スケルトンを表示するか（false でデフォルトスロットを描画） | boolean | `true` |
| rows | テキスト行数（最終行は自動的に 60% に短縮） | number | `3` |
| avatar | アバタープレースホルダーを表示 | boolean | `false` |
| animated | shimmer アニメーションを有効化 | boolean | `true` |

## Skeleton-item.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| variant | プレースホルダーブロックの形状（`text` / `rect` / `circle`） | string | `text` |
| animated | shimmer アニメーションを有効化 | boolean | `true` |
