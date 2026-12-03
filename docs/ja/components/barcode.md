# Barcode バーコード

バーコード表示：テキストは share core の自研エンコーダー（CODE128 は A/B/C サブセットの自動
最適選択 + 重み付き和 mod 103 のチェックディジット、EAN-13 は L/G/R 三系統のエンコードと
チェックディジットを含む、**サードパーティ依存ゼロ**、標準データの自研実装）でモジュールビット配列に
エンコードされた後 canvas に描画され、商品ラベル、チケット、バーコードスキャンのユースケースに
サービスを提供します。純制御・イベントなし：描画は完全に `value` で駆動されます。

> **プラットフォーム差異（登録）**：本端は **canvas 2d 形態**です。小プログラムのテンプレートは
> SVG をサポートしないため（share barcode styles の SVG 形態は web 向け）、モジュールビット配列は
> share core の `encodeBarcode` で产出された後、`drawBarcodeToCanvas` によって `<canvas type="2d">`
> に直接描画されます（コンテキストの取得方法は lh-qrcode と同一：SelectorQuery `.node()` + dpr の
> バッファ）。キャンバス幅 = モジュール数 × 2px（整数モジュール幅でバーのエッジをクリアに保ち、
> スキャン可能にします）。**空状態 / エンコード失敗のフォールバック**：空の `value` やエンコード失敗
> （CODE128 が ASCII 範囲外 / EAN13 のチェックディジット不一致）時、コンポーネント層の `try/catch`
> が守り、キャンバスをクリアして警告し、描画をブロックしません。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value：<code>lh-ui</code>（CODE128 は A/B/C サブセットを自動選択）</div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（上図は構造のイメージです）</p>

## 基本的な使い方

`value` はエンコード対象の内容です（CODE128 は ASCII 0-127 をサポートし、A/B/C サブセットを
自動選択します）：

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

`type="EAN13"` のとき `value` は 12 桁または 13 桁の数字です。12 桁はチェックディジットを
自動補完し、13 桁はチェック失敗時にエラーからフォールバックします（空状態になり、
描画をブロックしません）：

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## 読み取り可能数字

`show-text` はバーコードの下に読み取り可能なテキストを描画します（EAN-13 はチェックディジットを
補完した 13 桁の数字、CODE128 は原文）。等幅フォントは styles のトークンが担います：

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## バーの高さとクワイエットゾーン

`height` はバーの高さ px（キャンバスの高さ、デフォルト 64）、`margin` は左右のクワイエットゾーンの
モジュール数（デフォルト 10）です：

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## 前景 / 背景色

`color` はバーの色、`bg-color` は背景色です。canvas は `var(--lh-*)` トークンを消費できないため、
未渡時は share styles のトークンと同源のリテラル色値にフォールバックします：

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## 空状態 / エンコード失敗

空の `value` やエンコード失敗（CODE128 に中国語など ASCII 範囲外の文字を含む / EAN13 の
チェックディジット不一致）時、コンポーネントはキャンバスをクリアして警告し、エラーを投げません：

```xml
<lh-barcode value="" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | エンコード内容（EAN13 では 12 桁または 13 桁の数字） | string | `''` |
| type | エンコード方式（`CODE128` / `EAN13`） | string | `'CODE128'` |
| height | バーの高さ px（キャンバスの高さ） | number | `64` |
| margin | 左右クワイエットゾーンのモジュール数 | number | `10` |
| color | 前景色（バーの色、未渡時は濃色 `#1D2129` にフォールバック） | string | `''` |
| bg-color | 背景色（未渡時は淡色 `#FFFFFF` にフォールバック） | string | `''` |
| show-text | 下部の読み取り可能数字 | boolean | `false` |

## アクセシビリティ

ルートノードは `aria-role="img"` + `aria-label` のアクセシブル名を持ちます（文案未渡時は
`value` でフォールバック）。コンポーネントはイベントを発火しません。
