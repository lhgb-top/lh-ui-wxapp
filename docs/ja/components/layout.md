# Layout レイアウトコンテナ

ページの骨格コンテナ：`lh-layout` + `lh-header` / `lh-aside` / `lh-main` / `lh-footer`。

<div class="sim-frame">
  <div class="lh-layout lh-layout--vertical" style="height: 180px; border: 1px solid #d8d3cc; border-radius: 8px; overflow: hidden;">
    <div class="lh-layout-header" style="padding:10px;background:#dfe8f5;color:#3a5a8c;font-size:12px;text-align:center;">トップバー</div>
    <div class="lh-layout-main" style="padding:10px;background:#fff;color:#5a5a5a;font-size:12px;text-align:center;flex:1;">メイン領域</div>
    <div class="lh-layout-footer" style="padding:10px;background:#f5f2ec;color:#8a8a8a;font-size:12px;text-align:center;">ボトムバー</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方（上-中-下）

```xml
<lh-layout direction="vertical" style="height: 400rpx;">
  <lh-header>トップバー</lh-header>
  <lh-main>メイン領域</lh-main>
  <lh-footer>ボトムバー</lh-footer>
</lh-layout>
```

## サイドバー構成

```xml
<lh-layout>
  <lh-aside width="80">サイドバー</lh-aside>
  <lh-layout direction="vertical">
    <lh-header>トップバー</lh-header>
    <lh-main>メイン領域</lh-main>
  </lh-layout>
</lh-layout>
```

## Layout Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| direction | 並び方向（horizontal / vertical。Aside を含む場合は horizontal + ネスト） | string | `horizontal` |

## Aside Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| width | サイドバーの幅（数値は px として扱う） | number / string | `300` |
| extra-class | カスタムクラス名（ページレベルの上書きケース。通常は `addGlobalClass` のみで可） | string | — |

## Header / Main / Footer Props

3 つの純粋なコンテナコンポーネントは同じ props を共有します。スタイルルールは lh-layout の
精製産物にあり、`styleIsolation: 'shared'` 経由で再利用します。

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| extra-class | カスタムクラス名（ページレベルの上書きケース。通常は `addGlobalClass` のみで可） | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | コンテナの内容（5 つのコンポーネントすべてが純粋なスロットコンテナ） |
