# Tag タグ

マーク付けと選択に使用するタグです。

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">タグ</span>
    <span class="lh-tag lh-tag--success">成功</span>
    <span class="lh-tag lh-tag--warning">警告</span>
    <span class="lh-tag lh-tag--danger">危険</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">角丸</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">アウトライン</span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-tag type="primary">タグ</lh-tag>
<lh-tag type="success">成功</lh-tag>
<lh-tag type="warning">警告</lh-tag>
<lh-tag type="danger">危険</lh-tag>
```

## 閉じる可能

```xml
<lh-tag closable type="primary" bind:close="onClose">閉じる可能</lh-tag>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | 型 | string | `default` |
| size | サイズ | string | グローバル設定または `medium` |
| closable | 閉じる可能 | boolean | `false` |
| disabled | 無効（close を発火しない） | boolean | `false` |
| round | 角丸 | boolean | `false` |
| hit | アウトライン形態 | boolean | `false` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | タグの内容（文案） |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| bind:close | 閉じるボタンのタップ | — |
