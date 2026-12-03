# lh-ui-uniapp との関係

`@lh-ui/wxapp` と `@lh-ui/uniapp` はどちらも lh-ui ファミリーの web 系統に属し、
どちらも WeChat ミニプログラムを対象としますが、**並行関係であり代替関係ではありません**：

| 項目 | lh-ui-uniapp | lh-ui-wxapp |
| --- | --- | --- |
| 技術スタック | uni-app（Vue 3 構文、H5 + WeChat ミニプログラムへコンパイル） | WeChat ミニプログラムネイティブ（Component + WXML/WXSS/WXS） |
| 適したプロジェクト | H5 とミニプログラムでコードを共有 | 純粋な WeChat ミニプログラムネイティブプロジェクト |
| 実行時依存 | vue3 ランタイム（uni-app コンパイルチェーン） | **サードパーティフレームワークゼロ**、`@lh-ui/share` のみ |
| コンポーネント形態 | easycom SFC ソース（`.vue`） | ネイティブコンポーネントディレクトリ（`.ts` + `.wxml` + `.wxss` + `.json`） |
| 配布 | npm ソース（easycom パス） | npm ソース（`usingComponents` 宣言） |
| 実機検証 | uni-app コンパイル + 開発者ツール | 開発者ツールで demo プロジェクトを直接開く |

## 選び方

- H5 とミニプログラムでコードを共有する必要がある → **uniapp**
- 純粋な WeChat ミニプログラムプロジェクトで、フレームワークのオーバーヘッドをゼロにしネイティブエコシステムに直接つなげたい → **wxapp**

## 共有資産

両エディションは `@lh-ui/share` の core 純関数、locales テキスト、唯一の SCSS スタイルソースを共有します。スタイル浄化パイプライン（`build-styles`）、
`verify-wxss` ホワイトリストゲート、iconfont パイプラインは**同源で三端同期**
（uniapp / wxapp / alipay）。一か所変更した場合は三リポジトリへ同期してください。
