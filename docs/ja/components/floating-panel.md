# FloatingPanel フローティングパネル

底部のフローティングパネル：アンカー段階で高さをスナップさせ、ヘッダーのハンドル
（またはコンテンツ領域全体）を指に追従してドラッグし、離すと最も近い段階にスナップ
します。フィルターパネル、詳細の補助、底部アクションなどのユースケースに対応します。

> **プラットフォーム差異（登録）**：ルートノードの `position: fixed` は share styles の
> `.lh-floating-panel` が提供し（bottom: 0、left/right: 0）、高さはインライン style が
> 担います（スナップ段階の px）。ドラッグ中は `--dragging` を重ねて高さのトランジションを
> オフにして追従させます（share styles のトランジションは JS 駆動のドラッグ状態スイッチに
> 委ねます）。小プログラムには touch イベントしかなく（pointer なし）、`touches[0].clientY` を
> share の `computeDragHeight` でパネル高さに換算します。wxml から関数は呼べないため、段階の
> 高さ / クラス名 / アクセシビリティラベルは logic 層の `createLhFloatingPanelViewState` が
> 事前計算してテンプレートへ直接渡します。ビューポート高さは
> `wx.getWindowInfo().windowHeight`（`getSystemInfoSync` をフォールバック）とし、
> 制御を優先します：`model-value` の変化があればパネル高さを再計算します。

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">ページ内容</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>段階 0 · 高さ 60px（デフォルトアンカー [60, '40%']）</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">上ドラッグで上昇 · 下ドラッグで下降 · 離すと最寄りの段階にスナップ</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（上図は構造のイメージです）</p>

## 基本的な使い方

デフォルトのアンカーは `[60, '40%']`（40% はビューポート高さで px に換算）、`model-value` が
現在のスナップ段階を制御します（制御、デフォルト 0）。ヘッダーのハンドルをドラッグして
追従し、離すと最寄りの段階にスナップして `change` / `heightChange` をブロードキャストします：

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>コンテンツ</view>
</lh-floating-panel>
```

## カスタムアンカー

`anchors` は数値 px または `'パーセント'` 文字列（ビューポート高さで換算）で、昇順に
重複排除します。空配列の場合はデフォルト `[60, '40%']` にフォールバックします：

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default` はパネル内容、`header` はデフォルトのハンドルを上書きします
（未指定時は `lh-floating-panel__handle` をレンダリング）：

```xml
<lh-floating-panel>
  <view slot="header">ここをドラッグ</view>
  <view>コンテンツ</view>
</lh-floating-panel>
```

## ヘッダーのみドラッグ

`content-draggable=false` の場合、コンテンツ領域は純粋なスクロールコンテナとなり、
ドラッグはヘッダーのハンドルのみ可能です：

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## セーフエリアと無効化

`safe-area-inset-bottom`（デフォルト true）は `--safe-area` の底部余白を重ねます。
`disabled` はドラッグを無効化します（パネルは現在の段階に固定）：

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| `update:model-value` | 離してスナップした後、制御対象の段階を書き戻します | `{ value: index }` |
| `change` | スナップ段階の変化（離した時に発生） | `{ index }` |
| `heightChange` | パネル高さの変化（離した時に発生） | `{ height }` |

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| anchors | スナップ高さの配列（数値 px または 'パーセント'。空の場合はデフォルト `[60, '40%']` にフォールバック） | `Array<number \| string>` | `[]` |
| model-value | 現在のスナップ段階のインデックス（制御、範囲外はクランプ） | `number \| null` | `0` |
| content-draggable | コンテンツ領域のドラッグ可否（false の場合はヘッダーのみ） | `boolean` | `true` |
| safe-area-inset-bottom | 底部セーフエリアの余白 | `boolean` | `true` |
| disabled | ドラッグを無効化 | `boolean` | `false` |

## アクセシビリティ

ルートノードは `aria-role="region"` + `aria-label`（フォールバックは
「フローティングパネル 第 i / N 段」）。
