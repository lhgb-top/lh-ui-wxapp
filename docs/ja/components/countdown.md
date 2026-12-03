# Countdown カウントダウン

リアルタイムカウントダウン：壁時計の時刻差分で駆動（バックグラウンド切り替えでも
ズレなし）。制御された直接表示と非制御の自動進行の 2 つのモードをサポートし、
書式化トークンは `DD / HH / mm / ss / S` です。純粋なロジックは
`@lh-ui/share/lib/core/countdown/logic` を消費します。

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## 制御された直接表示

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // ゼロ到達のコールバック
  },
})
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 残りミリ秒（制御された直接表示：コンポーネントは自動駆動しない） | `number` | — |
| time | 非制御の総時間 ms（マウント後に auto-start で自動進行） | `number` | — |
| format | 書式化文字列（トークン `DD/HH/mm/ss/S`） | `string` | `'HH:mm:ss'` |
| auto-start | 非制御モードでマウント後に自動開始 | `boolean` | `true` |
| millisecond | フレームごとの更新（ミリ秒位を表示する場合は有効化を推奨） | `boolean` | `false` |
| disabled | 無効（グレーアウトしてカウントダウンを一時停止） | `boolean` | `false` |
| aria-label | アクセシビリティ名（未指定の場合は書式化文案を使用） | `string` | — |

## Events

| イベント | 説明 | detail |
| --- | --- | --- |
| change | 残りミリ秒の変化（非制御でステップごとのコールバック） | `{ value }` |
| finish | カウントダウンのゼロ到達 | — |

## アクセシビリティ

- ルート要素は `aria-role="timer"`。到達名は `aria-label` または書式化文案を使用します
