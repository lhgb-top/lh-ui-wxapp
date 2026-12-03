# Signature サイン

サインキャンバス：タッチペンの軌跡を二次ベジェで平滑化（差分描画）してリアルタイムに表示し、アンドゥ、クリア、消しゴム、一時画像のエクスポートをサポートします。フォームの手書きサインや確認の控えなどのシーンに対応します。canvas 2d 形態で、軌跡は share core/signature の純関数で駆動します。

> **プラットフォーム差異（登録）**：本端は **canvas 2d 形態**です——小程序にはタッチイベントしかなく（pointer なし）、`touches[0].clientX/Y` はビューポート座標のため、コンポーネント層でキャンバスのレイアウトオフセットを減算しキャンバス座標系に正規化します（ctx は dpr で scale 済み、物理ピクセル換算は ctx.scale が担う、lh-chart / lh-qrcode と同一の基準）。wxml からは関数を呼べないため、キャンバスの高さ / 空状態 / アクセシビリティラベルは logic 層の `createLhSignatureViewState` が算出したものをテンプレートに直接渡します。**エクスポートの基準**：canvas 2d には同期 `toDataURL` がないため、端末側の `toDataURL(type?, quality?)` は `wx.canvasToTempFilePath` で非同期エクスポートし、結果は `export` イベント経由で `{ url, tempFilePath }` として返ります（失敗時は警告し、例外は投げません）。

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        サインしてください
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">線幅 3 · 高さ 200 · ガイドライン</span>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（上図は構造のイメージです）</p>

## 基本的な使い方

デフォルトの線幅は 3、キャンバスの高さは 200（幅 100% は親コンテナで決定）。`selectComponent` 経由でコンポーネントのメソッドを呼び出します：`undo()` でアンドゥ、`clear()` でクリア、`isEmpty()` で空判定、`toDataURL(type?, quality?)` でエクスポート：

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // 最後の筆を取り消す
sig.clear()                     // キャンバスをクリア
sig.isEmpty()                   // 空かどうか
sig.toDataURL('image/png', 1)   // 非同期エクスポート → bind:export が url を受信
```

## ガイドライン

`guideline` で基準の破線を有効化します（キャンバスの下から 2/3 の位置、中国語のサイン習慣に合わせる）：

```xml
<lh-signature guideline />
```

## ペンの色 / 線幅 / 背景色のカスタマイズ

canvas は `var(--lh-*)` トークンを消費できないため、未指定時は share styles のトークンと同源のリテラルカラーパレット（ペンの色 `#1D2129`、背景 `#FFFFFF`）にフォールバックします：

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## 高さ

`height` はキャンバスの高さ px（デフォルト 200、不正な値は 200 にフォールバック）：

```xml
<lh-signature height="{{ 120 }}" />
```

## 消しゴム

`eraser` で消去モードを有効化します：以降の筆は `destination-out` 合成でパス下の既存の筆跡を消去します（アンドゥ / 再描画は合成モードで再現）：

```xml
<lh-signature eraser />
```

## 無効化

`disabled` で描画を無効化します（`--disabled` 修飾を重ね、タッチに反応しない）：

```xml
<lh-signature disabled />
```

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| `start` | 筆を下ろす（touchstart） | `{ point: { x, y } }`（キャンバス座標） |
| `signing` | 筆を動かす（touchmove） | `{ point: { x, y } }` |
| `end` | 筆を離す（touchend） | `{ point: { x, y } }`（直近の点） |
| `export` | `toDataURL` のエクスポート完了 | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## メソッド

| メソッド | 説明 | 戻り値 |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | 一時画像をエクスポート（非同期、結果は `export` イベントで返却。type は `image/png` / `image/jpeg` をサポート） | `void` |
| `clear()` | キャンバスをクリア | `void` |
| `undo()` | 最後の筆を取り消す（空のスナップショットは no-op） | `void` |
| `isEmpty()` | キャンバスが空かどうか | `boolean` |

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| pen-color | ペンの色（未指定時はダーク `#1D2129` にフォールバック） | `string` | `''` |
| line-width | 線幅（不正な値は 3 にフォールバック） | `number \| null` | `3` |
| background-color | 背景色（未指定時はライト `#FFFFFF` にフォールバック） | `string` | `''` |
| disabled | 描画を無効化 | `boolean` | `false` |
| guideline | ガイド基準線 | `boolean` | `false` |
| height | キャンバスの高さ px（不正な値は 200 にフォールバック） | `number \| null` | `200` |
| eraser | 消しゴムモード | `boolean` | `false` |

## アクセシビリティ

ルートノードは `aria-role="img"` + `aria-label="サイン"`。空状態のプレースホルダーは `lh-signature__placeholder`（筆跡がない時に「サインしてください」を表示）。コンポーネントは内部状態であり、受控プロパティはありません。筆跡は完全にタッチで駆動します。
