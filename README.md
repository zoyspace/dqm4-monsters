# DQM モンスター図鑑

『ドラゴンクエストモンスターズ４ 枯れ木の国のビアンカ・フローラ』の非公式攻略データベースです。Void 標準の React ページと API を使い、英語版と日本語版でそれぞれ図鑑詳細580ページを静的生成し、検索や絞り込みはブラウザー内で処理します。Tailwind CSS v4 と shadcn/ui 方式のボタンを使っています。

## 表示言語

日本語版は既存のURL（例：`/monsters/001`）、英語版は `/en` 以下（例：`/en/monsters/001`）です。ナビゲーションの言語リンクで、開いているページ・検索条件・ページ内リンクを保ったまま切り替えられます。モンスター名は両言語で検索でき、図鑑番号は共通です。

英語の図鑑名と参照データは、元データと同じ固定リビジョンのCSVを使用します。英語の効果説明は元データの英語資料に基づくため、日本語版と記述の粒度が異なる場合があります。英語データは `python scripts/import-english.py /path/to/pinned-csv-directory` で再生成できます。

## ローカルで起動

Node.js 24.22 以降が必要です。

```sh
npm ci
npm run db:migrate
npm run dev
```

`npm run check` で Void の型生成と TypeScript の検査、`npm run build` で ローカル DB のマイグレーション、Worker とクライアントのビルド、固定ページの静的生成を実行します。ビルドの動作確認には `npm run preview` を使います。

書き込み可能な dev registry の設定が必要な環境では、`CLOUDFLARE_DEV_REGISTRY_PATH` にプロジェクト内の `.void/dev-registry` などを指定できます。

## 回帰テスト

```sh
npm test
npx playwright install chromium --only-shell
npm run build
npm run test:e2e
```

`npm test` は同梱の実データを使って配合ルールを検査します。ブラウザーテストは本番にアクセスせず、ビルド済みの静的サイトで図鑑・配合検索・スライムの操作を確認します。既存の Chromium を使う場合は `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` に実行ファイルを指定できます。

## Cloudflare Workers へデプロイ

`config/cloudflare/wrangler.jsonc` は、ビルドで生成した `dist/client` を Workers Static Assets として配信します。拡張子のない図鑑URLを維持し、存在しないページには `404.html` を返します。D1・KV・R2 の作成は不要です。

### 最初に CLI から公開する場合

Cloudflare アカウントで `workers.dev` のサブドメインを設定し、`<サブドメイン>` を実際の値に置き換えます。

```sh
npm ci
npx wrangler login
SITE_ORIGIN=https://dqm-monster-guide.<サブドメイン>.workers.dev npm run build
npm run deploy
```

`SITE_ORIGIN` は canonical、sitemap.xml、robots.txt の生成に使います。独自ドメインで公開する場合はそのURLを指定して再ビルドしてください。

### GitHub から自動デプロイする場合

Cloudflare の Workers & Pages で対象の Worker を開き、Settings → Builds から GitHub リポジトリを接続します。

| 設定 | 値 |
| --- | --- |
| 本番ブランチ | `main` |
| ビルドコマンド | `npm run build` |
| デプロイコマンド | `npm run deploy` |
| Node.js | `.node-version` の指定を使用 |
| ビルド環境変数 `SITE_ORIGIN` | 実際の本番URL |

ダッシュボード上の Worker 名と `config/cloudflare/wrangler.jsonc` の `name` を一致させます。プレビュー環境でも `SITE_ORIGIN` には本番URLを設定してください。

## データ

初期データは [MetalKid/Databases](https://github.com/MetalKid/Databases/tree/af467cec1a378f7fc77cd2914d6e4c83cbcd7a6d/DragonQuestMonsters4) の CSV から生成した SQL マイグレーションで登録します。図鑑番号付き580体・配合850件を収録しています。系統やランクを指定した配合条件のため、図鑑番号のない条件行もデータベースに保持しています。

`python scripts/import-catalog.py /path/to/csv-directory` で固定リビジョンのデータマイグレーションを再生成できます。未取得 CSV は指定先にダウンロードします。出現データは昼・夜を区別し、位置や出現率などの原データも保持します。図鑑の「登録データはありません」は未収録を示し、出現しないという意味ではありません。適用済みのデータを更新するときは、新しいマイグレーションを追加してください。元データのライセンスは `public/MetalKid-LICENSE.txt` を参照してください。
