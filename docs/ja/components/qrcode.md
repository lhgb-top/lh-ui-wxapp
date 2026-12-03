# Qrcode QRコード

QR コードの表示：テキストを自作の純 JS エンコーダー（完全な ISO/IEC 18004
パイプライン：UTF-8 バイトモード → Reed-Solomon 誤り訂正 → 8 種のマスクから
最適なものを選択 → フォーマット / バージョン情報。バージョン 1-40 をフルサポート、
**サードパーティ依存ゼロ**）でモジュール行列にエンコードし canvas に描画します。
URL 共有、チケット、ログインコードなどのシーンに対応します。純粋な制御型で
イベントはありません：レンダリングは完全に `value` によって駆動します。

> **プラットフォーム差異（登録）**：本端は **canvas 2d 形態**です——小プログラムの
> テンプレートは SVG をサポートしていません（share qrcode styles の SVG / img 形態は
> web 端向け）。モジュール行列は share core の `encodeQrcode` が出力したのち、
> `drawQrcodeToCanvas` が `<canvas type="2d">` に直接描画します
> （コンテキストの取得方法は lh-chart / lh-circle-progress と同一：
> SelectorQuery `.node()` + dpr のバックバッファ）。wxml から関数は呼べないため、
> キャンバスサイズ / アクセシビリティラベルは logic 層の
> `createLhQrcodeViewState` が事前計算してテンプレートに直送します。
> **空状態 / 容量超過のフォールバック**：`value` が空、またはテキストが v40-H の
> 容量を超える（エンコーダーがエラーを投げる）とき、コンポーネント層が
> `try/catch` で守り、キャンバスをクリア（`clearRect`）して警告を出し、
> レンダリングはブロックしません。

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value：<code>https://www.lhgb.top</code></div>
        <div>誤り訂正レベル：M（デフォルト）</div>
        <div>バージョン：自動（5 バイト → v1）</div>
        <div>クワイエットゾーン：4 モジュール（spec の最小値）</div>
        <div>エンコーダー：自作の純 JS、サードパーティ依存ゼロ</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（図は構造のイメージです）</p>

## 基本的な使い方

`value` がエンコード対象のテキストです（UTF-8、中国語対応）。誤り訂正レベルは
デフォルト `M`、バージョンは収容可能な最小を自動選択、クワイエットゾーンは
デフォルトで 4 モジュールです：

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## 誤り訂正レベル

`level` は `L` / `M` / `Q` / `H` から選べます。レベルが高いほど汚損への
耐性が強くなります（同内容なら行列がより密になります）：

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## バージョンの固定

`version` は 1-40（0 = 収容可能な最小バージョンを自動選択）。バージョンを
固定すると容量より短い内容でも指定バージョンでレンダリングされます：

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## クワイエットゾーン

`margin` はクワイエットゾーンのモジュール数です（spec の最小値は 4、
デフォルトは 4）：

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## 前景 / 背景色

`color` がモジュールの色、`bg-color` が地の色です。canvas は `var(--lh-*)`
トークンを消費できないため、未渡し時は share styles トークンと同源の
リテラルカラーパレットにフォールバックします：

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## サイズ

`size` はキャンバスの幅・高さ px（デフォルト 120）。モジュール単位の
ピクセルはサイズに合わせて等比縮放します：

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## 空状態 / 容量超過

`value` が空、またはテキストが v40-H の容量（約 1.2KB UTF-8）を超えるとき、
コンポーネントはキャンバスをクリアして警告を出し、エラーを投げません：

```xml
<lh-qrcode value="" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| value | エンコード対象のテキスト（UTF-8、中国語対応。空文字列 = 空状態でキャンバスをクリア） | `string` | `''` |
| level | 誤り訂正レベル（L / M / Q / H） | `string` | `'M'` |
| version | バージョン 1-40（0 = 収容可能な最小を自動選択。不正値は 0 にフォールバック） | `number \| null` | `0` |
| margin | クワイエットゾーンのモジュール数（spec の最小は 4。不正値は 4 にフォールバック） | `number \| null` | `4` |
| color | 前景色（モジュールの色。未渡し時はダーク色 `#1D2129` にフォールバック） | `string` | `''` |
| bg-color | 背景色（未渡し時はライト色 `#FFFFFF` にフォールバック） | `string` | `''` |
| size | キャンバスサイズ px（canvas の幅・高さ） | `number \| null` | `120` |
| label | アクセシビリティ名（未渡し時は value でフォールバック） | `string` | `''` |

## アクセシビリティ

ルートノードは `aria-role="img"` + `aria-label` のアクセシビリティ名です。
`label` がカスタム名を提供します（例：「lh-ui 公式サイトの QR コード」）。
未渡し時は `value` でフォールバックします。コンポーネントにイベントの出力は
ありません。
