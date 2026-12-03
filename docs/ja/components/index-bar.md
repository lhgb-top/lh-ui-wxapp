# IndexBar インデックスバー

アドレス帳式のインデックスバー：右側の字母インデックス + グループアンカーの位置決め。
scroll-spy のアクティブ換算（`resolveActiveIndex`）とタッチ換算（`hitIndexBar`）は
すべて `@lh-ui/share/lib/core/index-bar/logic` の純ロジックを消費します。本端の
スクロール载体はコンポーネント自身がレンダリングする scroll-view です
（`scroll-into-view` によるアンカー位置決め + `bindscroll` 駆動の scroll-spy。
アンカーの計測は createSelectorQuery のコンポーネントスコープを使用）。

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">阿部</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">青木</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">坂東</div>
      <div style="padding:10px 0;">別所</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

> **プラットフォーム差異（登録）**：本端のアンカー位置決めは scroll-into-view に統一し、
> アンカーの計測は createSelectorQuery（コンポーネントスコープ）で行います。web 三端は
> DOM scrollTo、uniapp は同様に scroll-view が载体、alipay についてはそのドキュメントを
> 参照してください。

## 基本的な使い方

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## ハイライト色のカスタマイズ

```xml
<lh-index-bar index-list="{{['甲', '乙', '丙']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="甲"><lh-index-bar-item>甲一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="乙"><lh-index-bar-item>乙一</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="丙"><lh-index-bar-item>丙一</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index-list | インデックス項目の配列（未指定時はデフォルトで A-Z 26 項目。空配列の場合はサイドバーを描画しません） | `string[] \| null` | A-Z |
| sticky | アンカーグループ見出しの吸着（登録：本端は CSS の口径を保持） | `boolean` | `true` |
| sticky-offset-top | 吸着オフセット px（ナビゲーションバーのスペース確保用） | `number` | `0` |
| highlight-color | アクティブインデックスのハイライト色（未指定時は indexBar.highlightColor トークンを取得） | `string` | — |

## Events

| イベント | 説明 | ペイロード |
| --- | --- | --- |
| select | サイドバーインデックス項目のクリック / タッチ | `{ index: string }` |

## Slots

| スロット | 説明 | ペイロード |
| --- | --- | --- |
| default | グループ内容（lh-index-bar-group / lh-index-bar-item のペア） | — |
| item | インデックス項目のカスタムレンダリング | `index` |

## LhIndexBarGroup Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| index | グループのインデックスキー（indexList の項目と一致、必須） | `string` | — |

## LhIndexBarItem Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| disabled | 無効化（コントラストを下げる） | `boolean` | `false` |

## アクセシビリティ

ルートノードは `aria-role="navigation"` + `aria-label="インデックスバー"`。
