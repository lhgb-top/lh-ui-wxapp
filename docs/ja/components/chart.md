# Chart チャート

軽量チャートコンポーネント：折れ線 / 面積 / 棒 / 円 / ドーナツの 5 形態を統合し、
canvas 2d API を直接記述してレンダリング、サードパーティのチャートライブラリ
依存はゼロです。目盛り計算・幾何計算・ヒット判定は share のフレームワーク非依存の
純関数基盤（`core/chart`）を利用し、同一の幾何産出を将来的に web 端でそのまま
SVG レンダリングできます。

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（上図は構造のイメージです）</p>

## 基本的な使い方

`type` で図形タイプを切り替え、`data` は `{ labels, series }` 構造（uCharts と同構の形式）です：

```xml
<!-- 折れ線 -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- 棒（stack 積み上げ） -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- 面積 -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- 円 -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- ドーナツ（または pie + inner-radius） -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['月曜', '火曜', '水曜', '木曜'],
      series: [
        { name: '訪問数', data: [120, 200, 150, 80] },
        { name: '注文件数', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['青花瓷', '松花绿', '藤黄', '朱砂'],
      series: [{ name: '工芸構成比', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## 折れ線のスムージング

`smooth` は単調三次ベジェ（Fritsch–Carlson、単調データでオーバーシュートしません）を使用します：

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## 積み上げ

`stack` は棒 / 面積をカテゴリごとに積み上げます（負の値は 0 として積み上げに含まれ、正負の比較が必要な場合はグループ形式を使用してください）：

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## ドーナツ

`type="donut"`（内半径のデフォルトは 0.6）、または `type="pie"` に `inner-radius`（0-1 の比率）を指定：

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## インタラクション

- **タッチ tooltip**：チャートにタッチ / ドラッグしてデータポイントがヒットすると、WXSS の浮層ヒントが表示されます。棒グラフは単一シリーズの値を表示し、折れ線はカテゴリごとに全シリーズを表示（十字線基準）、円グラフは扇区の値と構成比を表示します。指を離すと `select` イベントが発火します（`detail: { label, seriesName, value, x, y }`）。
- **凡例**：凡例項目をタップするとシリーズ（棒 / 折れ線）または扇区（円グラフ）の表示・非表示を切り替え、自動的に再描画します。
- **入場アニメーション**：`animated` は棒の伸長 / 折れ線の描画 / 扇区のスキャン（canvas
  requestAnimationFrame、450ms）を制御します。

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## 空データ状態

シリーズがない、またはデータがすべて空の場合にプレースホルダー文案を描画します（`empty-text` のデフォルトは「暂无数据」）：

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="統計データなし"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | 図形タイプ（`bar` / `line` / `area` / `pie` / `donut`） | string | `line` |
| data | データ（`{ labels?: string[], series: { name, data: number[], color? }[] }`） | object | `{ series: [] }` |
| height | キャンバスの高さ（px、幅はコンテナに追従） | number | `320` |
| animated | 入場アニメーション | boolean | `true` |
| show-legend | 凡例を表示（タップで表示・非表示を切り替え可能） | boolean | `true` |
| show-tooltip | タッチヒント層 | boolean | `true` |
| smooth | line の折れ線スムージング | boolean | `false` |
| stack | bar / area の積み上げ形式 | boolean | `false` |
| inner-radius | pie の内半径の比率（0 で塗りつぶし / 0.6 でドーナツ。donut のデフォルトは 0.6 で、このプロパティとは低い方を優先） | number | `0` |
| empty-text | 空データ状態の文案 | string | — |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| select | タッチがデータポイントにヒットして指を離した時に発火 | `{ label, seriesName, value, x, y }` |

::: tip プラットフォームメモ
- 小程序のテンプレートは SVG をサポートしません：share の chart スタイルソースは web の SVG 形態を対象としており、本端では `<canvas type="2d">` + Path2D で同一の幾何産出を消費します（クロスエンド同構）。
- canvas は CSS 変数を直接読み取れません：テーマ色（明色 / 暗色 / プリセット）は非表示プローブビューの computedStyle で具象色に解析し、解析失敗時は同系統のカラーパレットにフォールバックします。
- `--lh-chart-bar-radius` 棒の角丸トークンは v1 時点では canvas 描画に参加しません（棒は直角）。
- Skyline レンダリングエンジン下での canvas 2d のサポート度は実機での回帰確認が必要です。WebView モードでの使用を推奨します。
:::
