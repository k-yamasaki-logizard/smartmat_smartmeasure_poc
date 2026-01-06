# Research Develop

Next.jsを使用した実験的なアプリケーションのひな形です。Docker化された状態で提供されています。

## 技術スタック

- **フレームワーク**: Next.js 14+ (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **UIコンポーネント**: shadcn/ui
- **リンター**: ESLint
- **フォーマッター**: Prettier
- **コンテナ**: Docker & Docker Compose

## ディレクトリ構造

```
src/
  app/          → ページ単位のルート構成
  components/   → 共通コンポーネント
    common/     → 汎用コンポーネント
  lib/          → 共通ロジック・ユーティリティ
  hooks/        → カスタムフック
  types/        → TypeScript型定義
  services/     → API・DBアクセス層
```

## セットアップ

### ローカル開発環境

1. 依存関係のインストール

```bash
npm install
```

2. 環境変数の設定（オプション）

必要に応じて `.env.local` ファイルを作成して環境変数を設定できます。

```bash
# .env.local の例
NEXT_PUBLIC_APP_NAME=Research Develop
```

3. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて確認してください。

### Dockerを使用した開発

#### 開発環境（ホットリロード対応）

1. 開発用Docker Composeで起動

```bash
docker-compose -f docker-compose.dev.yml up --build
```

2. コンテナの停止

```bash
docker-compose -f docker-compose.dev.yml down
```

#### 本番環境

1. 本番用Docker Composeで起動

```bash
docker-compose up --build
```

2. コンテナの停止

```bash
docker-compose down
```

## 利用可能なスクリプト

- `npm run dev` - 開発サーバーを起動
- `npm run build` - 本番用ビルドを作成
- `npm run start` - 本番サーバーを起動
- `npm run lint` - ESLintでコードをチェック
- `npm run format` - Prettierでコードをフォーマット
- `npm run format:check` - フォーマットをチェック（CI用）

## 開発ガイドライン

### コーディング規約

- TypeScriptを使用し、すべての関数に明示的な戻り値型を指定
- ESLintとPrettierの設定に従う
- コンポーネントはProps型を必ず定義
- ファイル先頭に機能概要コメントを記載

### UIコンポーネント

- shadcn/uiを標準採用
- 汎用コンポーネントは `src/components/common/` に配置
- ページ固有UIは `src/components/[page]/` に配置

### API開発

- Next.jsのRoute Handlersを使用（`app/api/[name]/route.ts`）
- バリデーションはzodを使用
- APIレスポンス形式: `{ success: boolean, data?: any, error?: string }`

## ライセンス

このプロジェクトは実験的な目的で作成されています。

