# Popconfirm 確認バルーン

要素をタップすると確認バルーンがポップアップし、中リスクの即時確認操作を
受け持ちます。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">このレコードを削除してもよろしいですか？</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-popconfirm
  title="このレコードを削除してもよろしいですか？"
  confirm-text="削除"
  cancel-text="もう一度考える"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">削除</lh-button>
</lh-popconfirm>
```

ポップオーバー層は root-portal + 2 フレーム計測定位（share の computePosition による
方位反転）で動作し、ページ内の透明マスクが外側タップによるクローズを処理します
（**マスクによるクローズは cancel を発火しません**）。

## セマンティックタイプ

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| title | 確認内容 | string | — |
| type | セマンティックタイプ（`info` / `warning` / `danger`） | string | `warning` |
| placement | ポップアップ方位（share の 12 方位） | string | `top` |
| trigger | トリガー方式（hover / focus は端末ではタップにフォールバック） | string | `click` |
| visible | 表示するか（制御） | boolean | `false` |
| disabled | 無効化 | boolean | `false` |
| show-icon | セマンティックアイコンを表示 | boolean | `true` |
| confirm-text | 確認ボタンの文案 | string | `确定` |
| cancel-text | キャンセルボタンの文案 | string | `取消` |

## Slots

| スロット | 説明 |
| --- | --- |
| default | トリガー |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| update:visible | 表示 / 非表示の変化 | `{ value }` |
| confirm | 確認のタップ | — |
| cancel | キャンセルのタップ（マスクによるクローズでは発火しない） | — |
| show / hide | 表示 / 非表示 | — |
