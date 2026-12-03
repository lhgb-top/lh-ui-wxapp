# プラットフォーム能力と検証

WeChat ミニプログラムのネイティブランタイムにおける能力の境界、コンポーネントライブラリの
適合戦略、そして「単体テスト合格 ≠ ミニプログラムで利用可能」を補う実機検証のフローです。

## プラットフォーム能力マトリクス（P0 コンポーネントの個別結論）

| コンポーネント | ネイティブ実装方法 | デグレ / 注意 |
| --- | --- | --- |
| button | 内蔵 `<button>` タグ + カスタムスタイル | open-type の WeChat オープン機能を維持、コールバックは `bind:opentypeevent` でそのまま転送 |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + base64 フォント | `<svg>` 非対応。iconfont パイプラインは uniapp と同源 |
| input | 内蔵 `<input>` タグ（複数行は未開放） | v-model は `bind:input` + 制御された `value` に対応。プラットフォーム属性をそのまま転送 |
| tag | スタイルのみの `<view>` | プラットフォーム差異なし |
| checkbox / radio | 自前描画の view（スタイル制御可能、vue3 と視覚的に一致） | group のセマンティクスはコンポーネント内 `triggerEvent` でエミュレート |
| switch | 自前描画の view | 内蔵 `<switch>` はスタイルを統一しづらいため不使用 |
| dialog | ページレベルのオーバーレイ + カスタムアニメーション、`catchtouchmove` でスクロール貫通をブロック | ESC 閉じるは機能しない（キーボードなし） |
| config-provider | JS モジュールのシングルトン + イベント送出 | provide/inject なし |
| message / loading | マウントポイントコンポーネント + モジュールレベルの store プッシュ | ページごとに host を一つ配置。未配置時は開発時警告 |

M-w5 レイアウト・基本コンポーネントの適合結論（対応済み）：

| コンポーネント | ネイティブ実装方法 | デグレ / 注意 |
| --- | --- | --- |
| divider | スタイルのみの `<view>` | デフォルトスロットのテキストは検出不可能なため、テキストは `text` prop を使用 |
| space | `<view>` + gap トークン | サイズは share プリセットのマッピング経由 |
| row / col | CSS Grid（`grid-column` のインライン配置） | レスポンシブブレイクポイントは未開放（matchMedia なし）。gutter は後回し |
| layout 系 | 純粋なコンテナ `<view>` | shared アイソレーションは lh-layout の浄化産物を再利用。aside の幅はインライン |
| avatar | `<image mode>` | fit→mode のマッピング。失敗時のフォールバックチェーンは アイコン→テキスト |
| badge | スタイルのみの `<view>` | offset は後回し |
| card | スタイルのみの `<view>` | hover セマンティクスなし。shadow=hover は always として描画 |
| empty | `<view>` + iconfont | svg イラストなし、iconfont でフォールバック |
| image | `<image mode>` + lazy-load | プレビューは `wx.previewImage` を使用（自前 Viewer は teleport 依存のため未提供） |

## WXSS ホワイトリスト

ミニプログラムは対応していないスタイルを黙って破棄します（エラーにならず、ただ効かなくなる）。
コンポーネントライブラリは二重の防線を持ちます：

1. **ビルド時の浄化**：`build:styles` が share のスタイルソースを機械的に正当な WXSS へ
   変換します（[違い](/guide/differences) のスタイル一覧を参照）。
2. **産物ゲート**：`verify:wxss` がすべての生成産物（theme / iconfont / コンポーネント /
   サービス host）をスキャンし、ワイルドカード、属性セレクタ、`:not()`、`:nth-*`、
   裸タグ、`:hover`、`@media prefers-*` にヒットするとビルドを失敗させます。
   `prepublishOnly` のハードゲートです。

## 実機検証（代替不可）

単体テスト / typecheck / ゲートの合格は JS ロジック層と産物の合法性しかカバーしません。
**視覚とインタラクションは実機ルートが必須**です：

1. WeChat 開発者ツールで `miniprogram/` ディレクトリを開く
2. ツールメニュー「npm のビルド」（本リポジトリの demo ミラーは `miniprogram_npm/` を
   事前配置済みで、ビルド後に一貫した形態で上書きされます）
3. コンパイルしてホームページをプレビューし、各コンポーネントの demo ページを確認
4. 重点：ライト/ダークテーマの切り替え（config-provider が `.dark` カスケードをラップ）、
   オーバーレイマスク（dialog のスクロール貫通）、命令型サービス
   （message / loading のマウントポイント）

## 最低 Base Library とプロジェクト設定

- コンポーネントライブラリは基本コンポーネント API（`Component` / WXS / CSS 変数）しか
  使用せず、上位の Base Library 依存はありません。demo プロジェクトは
  `lazyCodeLoading: requiredComponents` を有効化してオンデマンド注入します。
- 利用側プロジェクトは **npm ビルド**と **CSS 変数**をサポートする必要があります
  （**Base Library ≥ 3.5.0**。[インストール](/guide/installation) と一致）。
