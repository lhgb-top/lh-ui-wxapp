# ActionSheet アクションシート

下部の丸みを持つカード型メニュー：`items` リスト（隣接する同じ `group` を一つにグループ化、無効化、危険色、
セカンダリ説明）+ 上部タイトル（任意）+ キャンセルボタン（明示的な空文字列で非表示）。表示・非表示は
制御（`model-value`、dialog と同じ口径）、オーバーレイは本端の overlay 体系（全面半透明、
`catchtouchmove` のスクロールロックも dialog と同様）に準じます。

> **プラットフォーム差異（登録）**：オーバーレイ `.lh-action-sheet__overlay` はビルド時のインライン
> パッチです（share styles はパネル本体のみを描画し、オーバーレイは各端の overlay 体系が担います）。
> 表示・非表示のトランジションは `--visible` 修飾クラスの transform で実現します（share styles が真源）。
> `cancel-text` のデフォルトは share locales（`actionSheet.cancel`、未ヒット時は
> 「取消」にフォールバック）に従います。

<div class="sim-frame">
  <!-- overlay クラスは fixed 配置ですが、シミュレーター内では局所的な絶対配置に切り替わります -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">操作を選択</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">撮影</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">アルバムから選択</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">削除</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">キャンセル</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

`model-value` で表示・非表示を制御します。項目を選択すると `select` と `update:model-value` が発火し、
キャンセルボタンは `cancel` と `update:model-value` を発火します。オーバーレイのクリックは
（`close-on-click-mask` のゲートを経て）`update:model-value` を発火します：

```xml
<lh-button type="primary" bind:click="open">打开动作面板</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="选择操作"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: '拍照' },
      { name: '从相册选择' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('选择', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('取消')
  },
})
```

## グループ化と無効化

同じ `group` に隣接する項目は一つのレベルにまとめられ（グループ間に区切り線）、グループをまたいでも
`index` は 0 から連続して採番されます。`disabled` の項目はグレーアウトして応答せず、
`color: 'danger'` は危険色になります：

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '保存图片', group: '操作' },
    { name: '分享', group: '操作' },
    { name: '删除', group: '操作', color: 'danger' },
    { name: '不可点', disabled: true },
  ]}}"
/>
```

## セカンダリ説明とカスタム色

`subname` は二行目の灰色テキストです。`color` にリテラル色値を渡すと文案ノードに
インラインで適用されます（`'danger'` は修飾クラス経由）：

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: '保存', subname: '保存到本地相册' },
    { name: '置顶', color: '#B87800' },
  ]}}"
/>
```

## キャンセルボタン

`cancel-text` を省略すると「取消」が描画され（locales のフォールバック）、
明示的な空文字列で非表示になります：

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="退出" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| model-value | 表示・非表示（制御） | boolean | `false` |
| items | アクション項目リスト（下表参照） | array | `[]` |
| title | 上部タイトル | string | `''` |
| cancel-text | キャンセルボタンの文案（空文字列で非表示、省略時は locales のフォールバック「取消」） | string | — |
| close-on-click-mask | オーバーレイクリックで閉じる | boolean | `true` |
| safe-area-inset-bottom | 下部セーフエリアの余白 | boolean | `true` |

### items 項目

| フィールド | 説明 | 型 |
| --- | --- | --- |
| name | 表示名 | string |
| subname | セカンダリ説明（二行目の灰色テキスト） | string |
| disabled | この項目を無効化（グレーアウトしてクリック不可） | boolean |
| color | テキスト色（`'danger'` は危険色の约定、またはリテラル色値） | string |
| group | グループ化キー（同じキーに隣接する項目を一つのグループに） | string |

## Events

| イベント | 説明 | コールバック引数 |
| --- | --- | --- |
| select | アクション項目の選択（無効化された項目は発火しない） | `{ index, item }` |
| cancel | キャンセルボタンのクリック | — |
| update:model-value | 表示・非表示の変化（制御チャネル：選択 / キャンセル / オーバーレイクリックで閉じる） | `{ value }` |
