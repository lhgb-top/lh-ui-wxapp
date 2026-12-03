# Notification 通知

ページの四隅に浮かぶグローバルな通知リマインダーです。

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">保存しました</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

ページにマウントポイントコンポーネントを一つ配置するだけで、命令型サービスを利用できます:

```xml
<!-- ページの wxml に一つ配置するだけ -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: 'システム通知',
  content: 'これは通知メッセージです',
  type: 'info',
})
// 早期に閉じる
handle.close()
```

## セマンティックショートカット

```ts
openLhNotification.success('保存しました')
openLhNotification.info('情報のタイトル')
openLhNotification.warning('ストレージ容量がまもなく満了します')
openLhNotification.danger('同期に失敗しました')
// error は type を直接渡す必要があります（uniapp と同じ口径）
openLhNotification({ title: 'エラー', type: 'error' })
```

## 配置と常駐

```ts
openLhNotification({ title: '左下', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

四隅の位置: `top-right`（デフォルト）/ `top-left` / `bottom-right` / `bottom-left`。
`duration: 0` は自動閉じせず、手動で閉じるしかありません。

## グローバル設定

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| Prop | 説明 | Type | Default |
| --- | --- | --- | --- |
| title | タイトル（必須） | string | — |
| content | 内容 | string | — |
| type | セマンティックタイプ | string | `info` |
| duration | 自動閉じまでの時間（0 = 自動閉じしない） | number | グローバル設定（デフォルト `4500`） |
| position | 配置 | string | `top-right` |
| show-close | 閉じるボタンを表示 | boolean | `true` |
| onClick | クリックコールバック（カードをクリックしてもコールバックのみ発火し、閉じない） | function | — |
| onClose | 閉じたときのコールバック | function | — |

::: tip プラットフォーム内の仕組み
このリポジトリの message / loading 命令型サービスと同様: モジュールレベルの store と
listener-set による pub-sub。自動閉じのタイマーは host インスタンス上にあり、
detach 時に一括クリーンアップされます（ページ移動後に setData とコールバックが
残留するのを防ぐ）。host が未配置の場合は開発時の警告を出力します。
:::
