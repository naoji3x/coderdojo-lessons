# Slidev で投影スライドを作る

授業や講演で投影するスライドは [Slidev](https://sli.dev/) で作る。
この文書では、スライドの置き場所・書き方・確認と出力の手順をまとめる。

## 1. 前提

- `npm install` 済みであること。Slidev（`@slidev/cli`）と既定テーマ（`@slidev/theme-default`）は開発依存として入っている。
- コマンドはリポジトリのルートで `npx slidev` として実行する。
- `package.json` の `slides:*` スクリプトは以前の Marp 用で、Slidev では使わない。Marp は今後撤去する予定である。

## 2. 置き場所

スライドは活動ディレクトリごとに1つ置き、ファイル名は `slides.md` に固定する。

```text
courses/<コース ID>/lessons/<3桁の連番>-<活動 ID>/
  lesson-plan.md   # 指導案
  slides.md        # 投影スライドの正本
  assets/          # この活動だけで使う素材
  public/          # 必要なときだけ。フロントマターやコンポーネントで使う画像
  components/      # 必要なときだけ。Slidev のコンポーネント
  dist/            # ビルドの出力。Git で管理しない
```

例：[第2回 風船割りゲーム](../../courses/scratch-basic/lessons/020-balloon-game/slides.md)

Slidev は `slides.md` があるディレクトリを基準にする。
そのため、活動ディレクトリが1つの Slidev プロジェクトになり、`public/`・`components/`・`dist/` もその中に置く。

## 3. 書き方

### 3.1. ファイルの先頭

最初のフロントマターで、テーマとタイトルを指定する。

```markdown
---
theme: default
title: 風船割りゲームを作ろう！
info: |
  スライドの説明。
---

# 風船割りゲームを作ろう！
```

### 3.2. ページの区切り

`---` だけの行でページを区切る。

```markdown
## 今日のめあて

風船をクリックして得点を集めるゲームを作ろう。

---

## 完成見本を見てみよう
```

### 3.3. 順番に表示する

`v-click` で囲んだ部分は、クリックするたびに順に表示される。

```markdown
<v-click>

答えは、ここでクリックしてから見せる。

</v-click>
```

書き方の詳細は [Slidev の公式ドキュメント](https://sli.dev/guide/syntax) を参照する。

### 3.4. 画像

| 使う場所                   | 置き場所                     | 参照の書き方       |
| -------------------------- | ---------------------------- | ------------------ |
| スライド本文               | 活動ディレクトリの `assets/` | `./assets/xxx.png` |
| フロントマター（背景など） | 活動ディレクトリの `public/` | `/xxx.png`         |
| コンポーネント             | 活動ディレクトリの `public/` | `/xxx.png`         |

- 本文の画像は、相対パスで書くとビルドに含まれる。
- フロントマターやコンポーネントの画像は、`public/` に置かないとビルド後に表示されない。
- 外部素材を使う場合は、出典と利用条件を確認してから置く。

## 4. 確認しながら書く

開発サーバーを起動すると、保存するたびにブラウザの表示が更新される。

```bash
npx slidev courses/scratch-basic/lessons/020-balloon-game/slides.md
```

| 画面           | URL                                |
| -------------- | ---------------------------------- |
| スライド       | `http://localhost:3030/`           |
| 発表者用の画面 | `http://localhost:3030/presenter/` |
| 一覧           | `http://localhost:3030/overview/`  |

Dev Container の中で起動した場合は、VS Code のポート転送でホストのブラウザから開ける。
終了は `Ctrl+C` で行う。

## 5. ビルドする

投影用の HTML を作る。

```bash
npx slidev build courses/scratch-basic/lessons/020-balloon-game/slides.md
```

- 出力先は、既定で活動ディレクトリの `dist/` になる。
- `--out <ディレクトリ>` で出力先を変えられる。
- 複数の活動をビルドするときは、1つずつコマンドを実行する。
  1回のコマンドに複数の `slides.md` を渡すと、最初に読み込んだデッキの基準ディレクトリが使われ、ほかのデッキの `public/` などが正しく扱われない。
- ビルドすると、活動ディレクトリに `node_modules/.slidev/` が作られる。`dist/` とともに `.gitignore` で除外しているため、commit されない。

## 6. PDF などに出力する

`slidev export` で PDF・PNG・PPTX に出力できる。

```bash
npx slidev export courses/scratch-basic/lessons/020-balloon-game/slides.md \
  --output courses/scratch-basic/lessons/020-balloon-game/dist/slides.pdf
```

- 出力には Playwright が必要である。現在は `playwright-chromium` を入れていないため、実行すると次のエラーになる。導入は移行作業で行う予定である。

  ```text
  Error: The exporting for Slidev is powered by Playwright, please install it via `npm i -D playwright-chromium`
  ```

- `--output` を省くと、実行したディレクトリに `slides-export.pdf` が作られる。必ず `--output` で活動の `dist/` を指定する。
- 形式は `--format` で選ぶ（`pdf`・`png`・`pptx`・`pptx-editable`・`md`）。`pptx` はページが画像になるため、PowerPoint で文字を編集できない。文字を編集したい場合は `--format pptx-editable` を使う。
- クリックで順に表示する部分を1枚ずつ出力したい場合は `--with-clicks` を付ける。

## 7. Git で管理するもの

| 対象                                | 管理   |
| ----------------------------------- | ------ |
| `slides.md`                         | する   |
| `assets/`・`public/`・`components/` | する   |
| `dist/`                             | しない |
| `node_modules/.slidev/`             | しない |
