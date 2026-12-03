# Timeline タイムライン

時間の流れの情報を垂直に表示します：各ノードはドット、タイムスタンプ、内容で
構成されます。

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">バージョン 0.1.0 リリース</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">M-w6 データ表示バッチ提供</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">バージョン 0.1.0 リリース</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">M-w6 データ表示バッチ提供</lh-timeline-item>
</lh-timeline>
```

## セマンティック型と中空ノード

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">メインフロー開始</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">チェック合格</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">流量制限アラート</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">ロールバック完了</lh-timeline-item>
</lh-timeline>
```

## 交互モード

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="左">1 つ目の項目は左</lh-timeline-item>
  <lh-timeline-item timestamp="右">2 つ目の項目は右</lh-timeline-item>
</lh-timeline>
```

交互する側はコンテナが relations 経由で自動的に計算します（奇数インデックスは
右寄せ）、末尾の項目は自動的に軸線を取り除きます。

## Timeline.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| mode | レイアウトモード（`left` / `alternate`） | string | `left` |

## Timeline-item.props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| timestamp | タイムスタンプの文案 | string | — |
| type | ノードのセマンティック型（`primary` / `success` / `warning` / `danger`） | string | — |
| hollow | 中空のノード | boolean | `false` |

## Timeline-item.slots

| スロット | 説明 |
| --- | --- |
| default | ノードの内容 |
| dot | ドットのカスタム内容 |
