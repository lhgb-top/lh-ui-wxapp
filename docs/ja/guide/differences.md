# vue3 / uniapp との差異

lh-ui-wxapp は vue3 版（lh-ui-plus）および uniapp 版と、同じ契約の真源（share の
`core/<name>/types.ts`）と同じ SCSS スタイルソースを共有します。**API の命名、
BEM クラス名、トークンは完全に統一**されています。差異はすべて、ミニプログラムの
ネイティブランタイムと Vue ランタイムの境界に起因します。コンポーネントを移行する
際は本ページをチェックリストとして照らし合わせてください。

## コンポーネントモデル

| 項目 | vue3 / uniapp | wxapp |
| --- | --- | --- |
| 描画の载体 | Vue コンポーネント / uni SFC | ネイティブ `Component` コンストラクタ + WXML/WXSS/WXS |
| コンポーネント登録 | グローバル / ローカル import | ページ json での `usingComponents` 明示宣言（本来的にオンデマンド） |
| テンプレート構文 | Vue テンプレート | WXML（`wx:if` / `wx:for`） |
| 複雑な class 計算 | computed | observers で算出して data に格納、または WXS をインライン記述 |

## データとイベント

- **v-model はありません**：フォームコンポーネントは常に明示的な制御です——`value`
  属性を渡し `bind:change` イベントで書き戻します。状態は利用側が保持します
  （各コンポーネントの例にある `Page({ data })` の付随コードを参照）。
- **イベント名は vue3 と統一**：`bind:click`、`bind:change`、`bind:close` など。
  コンポーネント内部は `triggerEvent` で発火し、`detail` がコールバック引数を運びます。
- **provide/inject はありません**：グローバル設定（size / zIndex / locale / theme）は
  [ConfigProvider](/components/config-provider) の JS モジュールシングルトン
  （`setLhConfig` / `getLhConfig`）経由で、`app.ts` の起動時に一度だけ設定します。

## スタイル

- **WXSS は CSS のサブセット**：share のスタイルソースはビルド時に浄化されます——
  `:root` → `page`、暗色 `[data-theme='dark']` → `page.dark`、H5 専用ルール
  （`:hover` / `:focus` / `::placeholder` / `@media prefers-*`）は削除、
  論理プロパティ（margin-inline-start など）は等価の物理プロパティに置換、
  `:not()` とワイルドカードはマッピングまたは削除されます。浄化は CI ゲート
  `verify:wxss` で強制されます。
- **px をそのまま出力**：uniapp の D-1 決定と同様、rpx は使用しません
  （rpx が必要な場合は各自で換算してください）。
- **色は常に `var(--lh-*, fallback)`**：テーマトークンは `src/theme/index.wxss`
  （利用側の app.wxss から `@import`）によって注入され、暗色は `page.dark` または
  ConfigProvider でラップされた `.dark` クラスからカスケードします。
- **アイコンは iconfont フォント**（base64 埋め込み）であり svg ではありません——
  ミニプログラムは `<svg>` をサポートしていません。

## 挙動の差異

- **グローバル設定の反映タイミング**：コンポーネントは class の計算時にグローバルの
  size フォールバックを読み取ります。マウント済みのインスタンスは自身の属性が
  変化したときにのみ再計算します。`app.ts` の起動時に一度 `setLhConfig` を呼ぶ
  用法には影響しません。実行中にグローバル設定を動的に変更し、既存インスタンスに
  即座に反映させたい場合は、属性の更新を一度トリガーするかノードを再構築してください。
- **オーバーレイ系コンポーネント**（Dialog など）のスクロール貫通は `catchtouchmove`
  でブロックします。`position: fixed` の親要素に連鎖する問題はありませんが、
  ESC キーで閉じるなどのデスクトップ操作は機能しません。
- **WeChat オープン機能**：Button は `open-type`（getUserInfo / getPhoneNumber /
  share など）をそのまま渡し、コールバックは `bind:opentypeevent` で生の detail を
  取得します——vue3 版にこの属性は存在しません。
