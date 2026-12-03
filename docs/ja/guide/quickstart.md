# クイックスタート

## 最小ページ

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "ホーム",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">クリック</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## 命令型サービス（message / loading）

ミニプログラムにはノードを動的にマウントする仕組みがないため、命令型サービスは **マウントポイントコンポーネントパターン** を採用します。ページの wxml に host コンポーネントを配置するだけで利用できます（配置しなくてもエラーにはならず、開発時の `console.warn` が発生するのみです）：

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('保存しました')
  },
  onSubmit() {
    showLhLoading({ text: '送信中' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## props / イベント命名の統一

すべてのコンポーネントの props とイベント名は vue3 / react / uniapp 版と一対一で統一されています（契約の真源は `@lh-ui/share` の `src/core/<component>/types.ts`）。プラットフォーム間の移行ではテンプレート構文を変えるだけで済みます。命名規則:

- 属性は常に **kebab-case**（`label-position`、`show-word-limit`）。ミニプログラムのテンプレート慣例に合わせる
- イベントは常に **bind:&lt;name&gt;**（`bind:click`、`bind:change`、`bind:close`）
- 真偽値属性はミニプログラムの記法に従う（`disabled`、`plain` と書けば true）
