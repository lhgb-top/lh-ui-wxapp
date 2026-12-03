# CircleProgress 円形プログレス

リング型の進捗表示：トラックの円 + 進捗の円弧 + リング内のパーセンテージ文案で、
タスクの進捗、枠の使用量、読み込みの割合などのユースケースに対応します。
完全に制御駆動でイベントはなし：進捗はすべて `model-value` で駆動します。

> **プラットフォーム差異（登録）**：本端は **canvas 2d 形態**です——小程序のテンプレートは
> SVG をサポートせず（share circle-progress の SVG 形態は web 端向け）、トラック円と
> 進捗円弧は share core の `drawCircleTrack` / `drawCircleArc` が `<canvas type="2d">` に
> 直接描画します（コンテキストの取得方法は lh-chart と同じ：SelectorQuery `.node()` + dpr の
> バックアップ保存）。リング内の文案は絶対配置の view で重ね表示
> （`lh-circle-progress__text`）し、テキストが本来鮮明に描画されるようにしています。
> wxml から関数は呼べないため、文案 / クラス名 / アクセシビリティ属性は logic 層の
> `createLhCircleProgressViewState` が事前計算してテンプレートに直渡しします。
> `format` は関数プロパティであり、小程序は関数プロパティをサポートしないため
> **本端では実装しません**——文案のフォーマットは利用者が text 値を自前で上書き
> してください（slot 化、またはコンポーネントをもう一层包むなど）。デフォルトの文案は
> 小数点以下切り捨てのパーセント表記です。

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="進捗リング 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="グラデーション進捗リング 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（上図は構造のイメージです）</p>

## 基本的な使い方

`model-value` は 0-100 のパーセンテージです（負の値 / 100 超は share `clampPercent` がクランプします）：

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## グラデーション色セット

`color` に配列を渡すと先頭と末尾がグラデーションの端点になります（canvas 2d の線形グラデーション、対角方向）：

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## サイズ / ボーダー / カスタム色

`size` はリングの直径（canvas の幅・高さ）、`stroke-width` はボーダーの幅です。
`track-color` でトラック色をカスタマイズでき、未指定の場合は端末固有のフォールバック色
（styles トークンと同源）になります：

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## 反時計回り / 開始角

`clockwise` のデフォルトは時計回りです。`start-angle` は 12 時方向を 0 度とし、時計回りを正とします：

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## 文案なし

`show-text=false` で `--no-text` 修飾クラスを追加します（WXSS が文案のオーバーレイ層を非表示）：

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## ボーダー端点の形状

`linecap` は `butt` / `round` / `square` から選択可能、デフォルトは `round`：

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 進捗のパーセンテージ 0-100（制御、[0, 100] にクランプ） | `number \| null` | `0` |
| size | リングサイズ px（直径、canvas の幅・高さ） | `number \| null` | `120` |
| stroke-width | ボーダーの幅 px | `number \| null` | `6` |
| color | 進捗色：単色またはグラデーション色の配列（先頭と末尾がグラデーションの端点。未指定の場合はフォールバックの主色） | `string \| string[]` | `''` |
| track-color | トラック色（未指定の場合はフォールバックのトラック色） | `string` | `''` |
| clockwise | 時計回り | `boolean` | `true` |
| start-angle | 開始角度（度、0 = 12 時方向、時計回りを正） | `number \| null` | `0` |
| show-text | デフォルトのパーセンテージ文案を表示 | `boolean` | `true` |
| format | 文案フォーマッター（**小程序は関数プロパティをサポートせず、本端では実装しません**。契約整合のためのプレースホルダー） | `null` | `null` |
| linecap | ボーダー端点の形状（butt / round / square） | `string` | `'round'` |
| label | アクセシビリティの到達名（未指定の場合はパーセンテージ文案でフォールバック） | `string` | `''` |

## アクセシビリティ

ルートノードは `aria-role="progressbar"` + `aria-valuenow` / `aria-valuemin=0` /
`aria-valuemax=100` の値域セマンティクスを持ちます。`label` が到達名を提供し
（例：「アップロード進捗」）、未指定の場合はパーセンテージ文案でフォールバックします。
コンポーネントはイベントを産出しません。
