# README

学習用 Vite + React + TypeScript プロジェクト

このリポジトリは Vite を使った最小構成の React+TypeScript 学習用テンプレートです。主に TSX の書き方、開発サーバの起動方法、よくあるエラーとその対処法をまとめています。

目次

- 概要
- 前提
- すばやい起動手順
- npm スクリプト
- プロジェクト構成（主要ファイル）
- TSX の書き方（例）
- よくあるエラーと対処
- 開発のヒント（エディタ設定 / Lint / フォーマット）
- 参考リンク

概要

学習目的で作成された軽量プロジェクトです。エントリは [`src/main.tsx`](src/main.tsx:1) です。簡単なモーダルコンポーネントの例は [`src/components/Modal.tsx`](src/components/Modal.tsx:1) を参照してください。

前提

- Node.js (推奨: 16 以上)
- npm / pnpm / bun のいずれか（本リポジトリは npm を前提に説明します）

すばやい起動手順

1. 依存関係のインストール

```bash
npm install
```

pnpm や bun を使う場合:

```bash
pnpm install
# または
bun install
```

2. 開発サーバ起動

```bash
npm run dev
```

pnpm / bun:

```bash
pnpm dev
# または
bun run dev
```

ビルドとプレビュー

```bash
npm run build
npm run preview
```

npm スクリプト（package.json の例）

- dev: 開発サーバ起動（ホットリロード）
- build: 本番ビルド
- preview: ビルドをローカルで確認

プロジェクト構成（抜粋）

- [`index.html`](index.html:1)
- [`package.json`](package.json:1)
- [`vite.config.ts`](vite.config.ts:1)
- [`src/main.tsx`](src/main.tsx:1)
- [`src/components/Modal.tsx`](src/components/Modal.tsx:1)
- [`src/style.css`](src/style.css:1)

TSX の書き方（簡単なポイント）

- JSX は return 内で単一の親要素を返す必要があります。複数要素はフラグメントでラップできます: <>...</>
- イベントハンドラは camelCase（例: onClick）。class は className を使用します。
- 自閉じタグは必ず閉じること: <br /> など。
- TypeScript でコンポーネントを書くときは Props の型を定義すると安全です。

例: 関数コンポーネント（Props あり）

```typescript
import React from 'react';

type GreetingProps = {
  name: string;
};

export const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <>
      <h1>こんにちは、{name} さん</h1>
      <button onClick={() => alert(`Hello ${name}`)}>挨拶</button>
    </>
  );
};
```

よくあるエラーと対処

- "Adjacent JSX elements must be wrapped..."  
  -> 複数の JSX 要素が隣接していると出ます。親要素（div または <>...</>）でラップしてください。

- "Expected corresponding JSX closing tag for <X>"  
  -> タグの開閉が合っていない場合に発生します。特に自閉じタグやネストに注意。

- TypeScript の型エラー（interface の書き方など）  
  -> interface 宣言は `interface ModalProps { ... }` のように = は不要です。

デバッグのコツ

- ターミナルのエラーメッセージはファイル名と行番号が出るのでまず確認する（例: vite エラー）。
- HMR（ホットリロード）で変化が反映されない場合はキャッシュやサーバ再起動を試す。

開発のヒント（VSCode）

- 推奨拡張: ESLint, Prettier, EditorConfig for VS Code, TypeScript Hero など
- settings.json に以下を入れると便利:

```json
{
  "editor.formatOnSave": true,
  "eslint.enable": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

Lint / Format

- ESLint と Prettier を導入するとコードの一貫性が保てます。簡易導入:

```bash
npm install -D eslint prettier eslint-config-prettier eslint-plugin-react
npx eslint --init
```

参考リンク

- Vite: https://vitejs.dev/
- React (JSX/TSX): https://ja.reactjs.org/
- TypeScript: https://www.typescriptlang.org/
- create-vite (テンプレート): https://create-vite.dev/

トラブルシューティング例（本リポジトリで見られたもの）

- Modal の interface を `interface ModalProps = {}` としてしまうとパースエラーになります（`=` を削除してください）。該当ファイル: [`src/components/Modal.tsx`](src/components/Modal.tsx:1)

最後に

初学者が迷いやすいポイントを盛り込みました。README を見て問題が解決しない場合はターミナルのエラー出力（該当行）をコピーして共有してください。