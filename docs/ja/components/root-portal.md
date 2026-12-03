# RootPortal ポータル

ポップアップレイヤーのホストコンテナ：ポップアップをページノードツリーから切り離して描画し、コンポーネントツリー内の fixed レイヤーが親の `overflow` / `z-index` で切り捨てられる問題を解決します。

> select / cascader / date-picker / time-picker / popover / popconfirm / drawer などのポップアップ系コンポーネントは内部で本コンポーネントを使用しているため、通常は直接導入する必要はありません。カスタムポップアップを作る場合にのみ必要です。

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">ページツリーから切り離されたポップアップ</div>
      <div style="font-size: 12px; color: #909399;">コンテナはポインタを透過し、コンテンツがインタラクションを回復します</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">ポップアップコンテンツ</view>
</lh-root-portal>
```

コンテナは `position: fixed` の全画面 + `pointer-events: none`（タップはページに透過）で固定され、ポップアップコンテンツは自身のノードで `pointer-events: auto` を復元しないとインタラクションできません。

## ポータルの仕組み

- 基礎ライブラリ **≥ 2.25.2**：WeChat ネイティブの `<root-portal>` を使用します。コンテンツは実際にページノードツリーから切り離されます。
- 低バージョンの基礎ライブラリ：ページ内 fixed view にフォールバックします（ページツリーからは切り離されず、z-index でレイヤーを保証）。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| z-index | レイヤー。指定しない、または ≤ 0 の場合は overlay モジュールが 2000 から昇順に割り当てます | number | `0` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | ポップアップコンテンツ（配置と `pointer-events: auto` は自身で処理） |

## 端末側フォールバック

- 基礎ライブラリ < 2.25.2 ではネイティブ `<root-portal>` がなく、コンテンツはページツリーから切り離されません。祖先ノードに `overflow: hidden` / `transform` が存在する場合、ポップアップが切り捨てられることがあります。
- イベント・スタイルソースなし（share に root-portal スタイルはなく、wxss は build-styles の COMPONENT_WXSS_PATCHES が注入。詳細は AGENTS.md のレッドライン 2 例外登録を参照）。
