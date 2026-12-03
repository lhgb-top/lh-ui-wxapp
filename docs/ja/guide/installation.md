# インストール

## 前提条件

- WeChat 開発者ツール（Stable 版を推奨）
- ミニプログラム Base Library ≥ 3.5.0

## npm でインストール

ミニプログラムプロジェクトのルート（`project.config.json` があるディレクトリ）でインストールします：

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

その後、WeChat 開発者ツールのメニュー：**ツール → npm のビルド** で `miniprogram_npm/` を生成します。

## テーマとアイコンの読み込み

`app.wxss` でトークンと iconfont を読み込みます。**プラットフォームの仕様に注意**：WXSS の `@import` は npm パッケージ名を解決しません（パッケージ名 → `miniprogram_npm` のマッピングは `usingComponents` の js/json にのみ適用）。wxss は相対パスで書く必要があります。`app.wxss` と `miniprogram_npm` はどちらも miniprogramRoot にあるため、`./miniprogram_npm/...` と統一して記述します：

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> コンポーネントが依存する `@lh-ui/share` のランタイムは、同じ npm ビルドの処理で cjs 形式として解決されるため、手動で読み込む必要はありません。

## コンポーネントのオンデマンド読み込み

ページまたはコンポーネントの `.json` で `usingComponents` を宣言します（本来的にオンデマンドで、未使用ページのバンドル容量は増えません）：

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## グローバル設定（任意）

`app.ts` でグローバルなサイズ / テーマ / 言語を設定します（各プラットフォームの ConfigProvider と揃っています）：

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
