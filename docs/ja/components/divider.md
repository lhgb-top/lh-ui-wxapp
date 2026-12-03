# Divider 区切り線

コンテンツを区切る区切り線です。水平 / 垂直および文案付きの形式をサポートします。

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">第 1 章</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">第 2 章</div>
  </div>
</div>
<p class="sim-note">実機描画ではありません · 実際の表示は開発者ツールのプレビューを参照してください</p>

## 基本的な使い方

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## 文案付き

> 端末内の差異：vue3 / uniapp 端はデフォルトスロットで文案をホストしますが、
> 小程序はスロットにコンテンツがあるかを検出できないため、端末内での等価な prop は
> `text` です。スロットのコンテンツは文案の後に連結して表示されます。

```xml
<lh-divider text="第 1 章"></lh-divider>
<lh-divider text="左寄せ" label-position="left"></lh-divider>
<lh-divider text="点線" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| プロパティ | 説明 | 型 | デフォルト |
| --- | --- | --- | --- |
| direction | 方向（horizontal / vertical） | string | `horizontal` |
| dashed | 破線 | boolean | `false` |
| text | 文案（端末内での等価形式、上記の差異説明を参照） | string | — |
| label-position | 文案の配置（left / center / right） | string | `center` |
| border-style | ボーダースタイル（dashed / dotted）。dashed より優先 | string | — |

## Slots

| スロット | 説明 |
| --- | --- |
| default | text 文案の後に追加されるコンテンツ（小程序はスロットのコンテンツを検出できないため、主文案には text prop を使用してください） |
