# ConfigProvider 設定

小程序には provide/inject がないため、グローバル設定は **JS モジュールのシングルトン +
イベント送出** で行います（share の LhLocale の純粋なイベントエミッター形式と同源）。

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" でラップ：.dark クラスがカスケードを経由してダークトークンに切り替えます</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">メインボタン</button>
    <button class="lh-button lh-button--default lh-button--medium">デフォルトボタン</button>
  </div>
  <div class="lh-tag lh-tag--primary">ダークモードのタグ</div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください（右上のテーマスイッチで明色と比較できます）</p>

## JS 設定（推奨）

`app.ts`：

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // グローバルサイズのフォールバック
      zIndex: 2000,        // オーバーレイ層の重なりの基準
      locale: 'zh-CN',     // 言語
      theme: 'cerblue',    // テーマのプリセット名
    })
  },
})
```

任意の場所で読み取るか、変化を購読できます：

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('設定の変化', next)
})
```

## ビューラップ（ダークモード）

ダークトークンは `.dark` クラスのカスケードで有効になります。ラッパーコンポーネントを
一層被せるだけで、サブツリー全体の明暗を切り替えられます：

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| メソッド / プロパティ | 説明 |
| --- | --- |
| `setLhConfig(patch)` | 設定をマージ更新してリスナーに通知 |
| `getLhConfig()` | 現在の設定を読み取る（読み取り専用ビュー） |
| `onLhConfigChange(fn)` | 変化を購読し、購読解除関数を返す |

## ConfigProvider Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| mode | テーマモード（light / dark） | string | `light` |
| locale | 言語（BCP-47、例：`zh-CN` / `en-US`。非空時に config シングルトンへ書き込み、share lhlocale と連動します。文案を組み込んだコンポーネントは即時に切り替わります） | string | `''` |

言語の注入には 2 つの等価な形式があります：

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

文案を組み込んだコンポーネント（table / date-picker / time-picker / transfer /
pagination）は言語の変化時に自動的に再描画されます。文案を組み込んでいない
コンポーネントは中国語のフォールバックを維持します。

## Slots

| スロット | 説明 |
| --- | --- |
| default | ラップ対象のページコンテンツ（ビューモードではダークのカスケードがサブツリーに作用） |
