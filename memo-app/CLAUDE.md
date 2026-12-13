# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

React 19 と Vite 8 で作るメモアプリ。現在は初期の雛形段階で、`src/App.jsx` は見出しを表示するだけ。UI の言語は日本語（`<html lang="ja">`、コンポーネント内の文言や README も日本語）。

## コマンド

```bash
npm install        # 依存関係をインストール
npm run dev        # Vite 開発サーバーを起動
npm run build      # 本番用ビルド（dist/ に出力）
npm run preview    # ビルド結果（dist/）をプレビュー
npm run lint       # Oxlint で静的解析（設定: .oxlintrc.json）
npx oxlint src/App.jsx   # 単一ファイルだけを lint
```

テストフレームワークやテスト用スクリプトはまだ設定されていない。

## アーキテクチャ

- 起動の流れ: `index.html` → `src/main.jsx`（`#root` に `StrictMode` で `<App />` をマウントし、グローバルな `src/index.css` を読み込む）→ `src/App.jsx`。
- TypeScript ではなく素の JavaScript/JSX。`@types/react` はエディタ補完用に入っているだけで、`tsconfig` はない。
- Lint は ESLint ではなく Oxlint（`react` と `oxc` プラグイン）。`react/rules-of-hooks` はエラー、`react/only-export-components` は警告。Vite の Fast Refresh を保つため、コンポーネントのファイルからはコンポーネント（と定数）だけを export する。

## リポジトリ構成の注意

git リポジトリのルートは `memo-app/` ではなく親ディレクトリ（`C:/Users/naoki/workspace`）。`memo-app/` は同じリポジトリ内で他のプロジェクトと並んでいるので、git コマンドはその前提で実行する。
