# Alert アラート

静的な警告表示：セマンティックアイコン、タイトル、説明、オプションの閉じる操作。

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">情報提示</div>
        <div class="lh-alert__description">これは info タイプのアラートです。</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">成功提示</div>
        <div class="lh-alert__description">操作は正常に完了しました。</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-alert type="info" title="信息提示" description="这是一条 info 类型的警告。"></lh-alert>
<lh-alert type="success" title="成功提示"></lh-alert>
<lh-alert type="warning" title="警告提示"></lh-alert>
<lh-alert type="danger" title="错误提示"></lh-alert>
```

## アイコンとアウトラインスタイル

```xml
<lh-alert type="info" show-icon title="带图标"></lh-alert>
<lh-alert type="success" show-icon plain title="朴素 + 图标"></lh-alert>
```

## 閉じる操作

```xml
<lh-alert type="warning" closable title="可关闭的警告" bind:close="onAlertClose"></lh-alert>
```

閉じるノードをクリックすると、コンポーネントが内蔵の非表示処理を行い `close` イベントを発火します。

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| type | セマンティックタイプ（`info` / `success` / `warning` / `danger`） | string | `info` |
| title | タイトル（存在すると `--with-title` を追加） | string | — |
| closable | 閉じる操作を有効化（閉じるノードを描画） | boolean | `false` |
| show-icon | セマンティックアイコンを表示 | boolean | `false` |
| plain | アウトラインスタイル | boolean | `false` |
| close-label | 閉じるノードのアクセシビリティ文案 | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | 説明内容 |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| close | 閉じるノードのクリック時に発火（コンポーネントは同時に内蔵の非表示処理を行う） | — |
