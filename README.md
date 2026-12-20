# 西東京清掃 ホームページ

東京都内のお墓清掃・お墓参り代行・アパート共用部清掃「西東京清掃」の公式サイトです。
HTML / CSS / Vanilla JavaScript だけで作った静的サイトで、Cloudflare Pages での公開を想定しています。

## ページ構成

| ページ | URL | ファイル |
|---|---|---|
| トップ | `/` | `index.html` |
| お墓清掃 | `/grave/` | `grave/index.html` |
| アパート清掃 | `/apartment/` | `apartment/index.html` |
| 事業者情報 | `/about/` | `about/index.html` |
| 利用規約 | `/terms/` | `terms/index.html` |
| プライバシーポリシー | `/privacy/` | `privacy/index.html` |
| 特定商取引法に基づく表記 | `/legal/` | `legal/index.html` |
| 404 | — | `404.html` |

## ローカルでの確認方法

リンクは `/grave/` のようなルート相対パスなので、HTMLファイルをダブルクリックで開くとリンクや画像が正しく動きません。
フォルダ内で簡易サーバーを起動して確認してください。

```bash
# Python がある場合
python -m http.server 8000
# → ブラウザで http://localhost:8000 を開く
```

## 設定の変更（js/config.js）

公式LINEのURLなどは `js/config.js` の `SITE_CONFIG` だけで管理しています。

| 項目 | 内容 |
|---|---|
| `lineUrl` | 公式LINEの友だち追加URL。**空のままだと、LINEボタンを押したときに「準備中」とメールアドレスを表示します** |
| `lineQrImage` | LINEのQRコード画像のパス（例：`/images/line-qr.png`）。設定するとPC表示のお問い合わせ欄にQRが出ます |
| `siteUrl` | 公開先URL（メモ用。HTML側の設定は下の「公開URL確定後の作業」で反映） |

## 画像素材（images/）

| ファイル | 用途 |
|---|---|
| `西東京清掃ロゴ.jpg` / `西東京清掃バナー.jpg` | 元素材（そのまま保管） |
| `logo.webp` | ヘッダー・フッター・代表者欄で使用（元素材を240pxに縮小） |
| `banner-800.webp` / `banner-1200.webp` | トップページのメインビジュアル（元素材を縮小） |

まだ素材がない箇所：

- **代表者の顔写真**：現在はロゴを表示しています。写真を `images/` に入れ、`index.html` と `about/index.html` の `.rep-avatar` 内の `img` の `src` を差し替えてください。
- **お墓・アパート・清掃箇所の写真**：現在はアイコンで表示しています（架空の実績写真は使いません）。
- **LINEのQRコード**：`images/` に入れて `config.js` の `lineQrImage` に設定してください。

## 公開前に必ず確定・置き換えるもの

ページ内の黄色い **【公開前に確定】** 表示は、設計書で「公開前に確定」とされている未確定事項です。決まったら該当HTMLの `<span class="tbd">【公開前に確定】</span>` を実際の内容に書き換えてください。

| 項目 | 場所 |
|---|---|
| 支払期限 | `terms/` 第4条、`legal/` |
| 振込手数料の負担 | `terms/` 第4条、`legal/` |
| 当日キャンセルの取扱い | `terms/` 第5条、`legal/` |
| 定期契約の最低契約期間・解約／頻度変更の条件 | `terms/` 第7条、`legal/` |
| 所在地・電話番号（法令に沿った開示方法を確認のうえ） | `legal/` |
| 規約・ポリシーの制定日 | `terms/`、`privacy/` |

残っていないかの確認：

```bash
grep -rn "公開前に確定" --include=*.html .
```

また、利用規約・プライバシーポリシーは設計書の記載事項に沿ったたたき台です。公開前に内容をご確認ください。
霊園での清掃代行ルールや、島しょ部など遠方の対応可否も設計書のチェックリストで未確認のため、サイト上では「対応可否は事前にご相談ください」という表現にとどめています。

## 公開URL確定後の作業

1. `js/config.js` の `siteUrl` に公開URLを入力
2. `sitemap.xml` の `https://SITE_URL` を公開URLに置換
3. `robots.txt` の `Sitemap:` 行のコメントを外してURLを入力
4. 各HTMLの `<head>` 内にコメントアウトしてある `canonical` / `og:url` / `og:image` のコメントを外し、`https://（公開URL）` を書き換え

## Cloudflare Pages での公開

1. このリポジトリを GitHub に push
2. Cloudflare ダッシュボード → Workers & Pages → 作成 → Pages → Git に接続 → このリポジトリを選択
3. ビルド設定：フレームワーク「なし」、ビルドコマンド「空欄」、出力ディレクトリ「`/`」
4. デプロイ後、全ページの表示・全リンク・LINEへの遷移を確認

## チラシ用URL（効果測定用）

- お墓清掃チラシ：`/grave/?utm_source=flyer&utm_medium=offline&utm_campaign=grave`
- アパート清掃チラシ：`/apartment/?utm_source=flyer&utm_medium=offline&utm_campaign=apartment`
