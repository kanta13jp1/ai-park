# AI Park

社員が実際に見て判断に使う社内ポータルサイトです。AI活用の学習コンテンツ、認定資格の学習ハブ、AIニュースの自動収集、Google Cloud の利用実績ダッシュボードなどを 1 か所に集約しています。

- 公開サイト: https://portal.ai-park.workers.dev/ （Cloudflare Access による `@ml-mightylink.com` 限定公開）
- 技術構成: Next.js 16（静的エクスポート `output: "export"`）+ React 19 + TypeScript + Tailwind CSS 4、Cloudflare Workers へデプロイ

> このリポジトリで作業する前に、必ず [AGENTS.md](./AGENTS.md) を読んでください。最重要ルールは「架空の内容を載せない」ことです。確認できていない内容（実在しない人物・部署名、測っていない数値、決まっていない予定など）は、事実のように掲載しません。内容がまだ無いページは工事中表示（`ComingSoonPage`）にします。

## 主なコンテンツ

サイト内のページ定義（`src/data/route-metadata.ts`）に基づく一覧です。準備中・PoC 中・β版のページも含まれます。各ページの状態はサイト上の表示と `src/data/feature-status.ts` が正本です。

### 学習・認定資格ハブ

- **Antigravity Academy**（`/academy`）: 公式ドキュメントと実機確認に基づく動画・図解付きカリキュラム（3 コース・全 12 レッスン・評価テスト）
- **Antigravity 情報局**（`/antigravity-info`）: Google Antigravity の機能解説、公式 YouTube 全 91 本の動画学習（進捗管理付き）、リファレンス FAQ
- **AWS・クラウド情報局**（`/aws-info`）: AWS 認定 6 資格（CLF-C02 / AIF-C01 / SAA-C03 / DVA-C03 / SOA-C03 / SAP-C03）統合学習ハブ
- **Azure・Microsoft Azure 情報局**（`/azure-info`）: Azure 認定 8 資格（AZ-900 / AI-900 / DP-900 / SC-900 / AZ-104 / AI-103 / AI-200 / AZ-305）統合学習ハブ
- **GCP・Google Cloud 情報局**（`/gcp-info`）: Google Cloud 認定全 11 資格（CDL / GAIL / ACE / ADP / PCA / PDE / PMLE / PCSE / PCDE / PCD / PCNE）統合学習ハブ
- **情報処理技術者試験情報局**（`/ipa-info`）: IPA 情報処理技術者試験・情報処理安全確保支援士 全 13 区分統合学習ハブ
- **LPIC・Linux 情報局**（`/lpic-info`）: LPIC-1 / LPIC-2 / LPIC-3 統合学習ハブ
- **生成AI 学習コンテンツ**（`/learning`）: AI 初級編チートシート、穴埋め実務プロンプト集、安全利用の基本ルール
- **Google Antigravity 導入ガイド**（`/guide`）: IDE・CLI（agy）の導入手順、会社 Google Cloud 設定、日本語化、安全な入力セルフチェック診断

### ニュース・利用状況

- **最新AIニュース & リリースレーダー**（`/news`）: 公式 RSS / Atom フィード自動巡回による生成 AI・Antigravity の最新リリース動向（データは `public/data/ai-news-live.json`、GitHub Actions で自動同期）
- **Antigravity / Gemini 利用監視**（`/gemini-stats`、`/usage-monitor`）: 社内 Google Cloud プロジェクトの無料トライアル残高・課金推移・利用実績ダッシュボード（データは `public/data/gcp-usage-live.json`、GitHub Actions で自動同期）

### 社内連携・その他

- **社内AIプロジェクト一覧**（`/ai-projects`）: 社内で進行中の AI 活用プロジェクトの可視化と GitHub Issue 連携ボード（β版）
- **アイデア宣言ボード**（`/idea-board`）: 業務改善・AI 活用アイデアの宣言と協力者募集ボード（GitHub Issues・Google Chat 連携 / β版）
- **ご意見・改善ToDoボード**（`/feedback-todo`）: 社員のご意見・改善要望と GitHub Issues を同期する改善バックログ（β版）
- **MCP 外部ツール連携ガイド**（`/mcp-hub`）: Model Context Protocol の仕組み解説、設定テンプレート、安全利用チェックリスト
- **社内Skillsカタログ**（`/skills-hub`）: AI Park 実運用 Skills のカタログと SKILL.md スターターテンプレート
- **AI勉強会アーカイブ**（`/study-archive`）: AI 勉強会の録画動画・議事メモ・次回課題・週次進捗のアーカイブ（β版）
- **AI Park カレンダー**（`/calendar`）、**開発ロードマップ**（`/roadmap`）、**Windows トラブルシューティング & FAQ**（`/troubleshooting`）、**お問い合わせ・ライセンスFAQ**（`/contact`）ほか

## リポジトリ構成

| パス | 内容 |
| --- | --- |
| `src/app/` | App Router のページ（ルートごとに `page.tsx`） |
| `src/components/` | UI コンポーネント |
| `src/data/` | ページのデータと正本台帳（`route-metadata.ts`、`feature-status.ts`、`preflight-checklist.ts` など） |
| `src/lib/` | 検索正規化・採点などの純粋ロジック |
| `public/data/` | 自動同期されるライブデータ（AI ニュース、GCP 利用実績） |
| `mcp/` | AI Park MCP サーバー（npm ワークスペース `@ai-park/mcp-server`） |
| `gas/` | Google Apps Script |
| `.agents/` | エージェント用スキルと MCP プラグイン |
| `scripts/` | デプロイゲート検証（`verify-deployment-gate.mjs`）、GCP セットアップなど |
| `tests/` | Node ネイティブテスト（`node --test`） |
| `docs/` | 開発者向けドキュメント（[DEVELOPER_UAT_GUIDE.md](./docs/DEVELOPER_UAT_GUIDE.md)） |

## 開発手順

前提: Node.js（CI と同じ系統）と npm。

```bash
npm install
npm run dev   # http://localhost:3000 で開発サーバーを起動
```

主なスクリプト:

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー |
| `npm run build` | デプロイゲート検証（`check:gate`）のうえ本番ビルド（静的エクスポート） |
| `npm run lint` | ESLint |
| `npm test` | `tests/*.test.mjs` を実行 |
| `npm run check:gate` | デプロイゲート検証のみ |
| `npm run mcp:build` / `npm run mcp:stdio` / `npm run mcp:http` | MCP サーバーのビルドと起動 |

## 検証ゲート（push 前必須）

CI（`.github/workflows/deploy.yml`）と同一のチェーンを、commit / push 前にすべてエラー 0 で通過させます。詳細な作法は [AGENTS.md](./AGENTS.md) が正本です。

```bash
npm run lint
npx tsc --noEmit
npm test
npm run check:gate
npm run build
```

`main` への push はそのまま本番（Cloudflare Workers）へ反映されます。

## 自動化ワークフロー

| ワークフロー | 内容 |
| --- | --- |
| `deploy.yml` | Cloudflare Workers へのデプロイ |
| `sync-ai-news.yml` | AI ニュースデータの定期同期 |
| `sync-gcp-usage.yml` | GCP Antigravity 利用実績データの定期同期 |
| `feedback-google-chat.yml` | Issue の Google Chat 通知 |
