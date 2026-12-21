# Slidev で投影スライドを作る

授業や講演で投影するスライドは [Slidev](https://sli.dev/) で作る。
この文書では、スライドの置き場所・書き方・確認と出力の手順をまとめる。

## 1. 前提

- `npm install` 済みであること。Slidev（`@slidev/cli`）と既定テーマ（`@slidev/theme-default`）は開発依存として入っている。
- コマンドはリポジトリのルートで `npx slidev` として実行する。

## 2. 置き場所

スライドは活動ディレクトリごとに1つ置き、ファイル名は `slides.md` に固定する。

```text
courses/<コース ID>/lessons/<3桁の連番>-<活動 ID>/
  lesson-plan.md   # 指導案
  slides.md        # 投影スライドの正本
  assets/          # この活動だけで使う素材
  public/          # 必要なときだけ。フロントマターやコンポーネントで使う画像
  components/      # 必要なときだけ。この活動だけで使う Slidev のコンポーネント
  dist/            # ビルドの出力。Git で管理しない
```

例：[第2回 風船割りゲーム](../../courses/scratch-basic/lessons/020-balloon-game/slides.md)

Slidev は `slides.md` があるディレクトリを基準にする。
そのため、活動ディレクトリが1つの Slidev プロジェクトになり、`public/`・`components/`・`dist/` もその中に置く。

## 3. 書き方

### 3.1. ファイルの先頭

最初のフロントマターで、テーマとタイトルを指定する。
フロントマターの直後には、markdownlint の2つの規則を止める注釈を置く。

```markdown
---
theme: default
title: 風船割りゲームを作ろう！
info: |
  スライドの説明。
---

<!-- markdownlint-disable MD003 MD022 -->

# 風船割りゲームを作ろう！
```

- 2ページ目以降のページ設定（区切りの `---` の直後に書く `layout: ...` など）は、markdownlint には普通の Markdown に見える。
  最後の設定の行と、その下の `---` が setext 形式の見出しと判定され、MD003（見出しの書き方）と MD022（見出しの前後の空行）の警告が出る。
- Slidev では区切りの直後に空行を入れられないため、slides.md の中でこの2つの規則だけを止める。ほかの規則と、slides.md 以外の Markdown には影響しない。
- 注釈はページの先頭に置く。Slidev はページの最後にある注釈を発表者メモとして扱うが、先頭の注釈は画面にもメモにも出ない。

### 3.2. ページの区切り

`---` だけの行でページを区切る。

```markdown
# 今日のめあて

風船をクリックして得点を集めるゲームを作ろう。

---

# 完成見本を見てみよう
```

- 各ページの題名は H1 にする。Slidev の標準の書き方で、1つのファイルに H1 が複数並ぶ。
- そのため `.markdownlint-cli2.yaml` の `overrides` で、`courses/**/slides.md` にだけ `.markdownlint-slidev.yaml`（`MD025: false`）を当て、H1 は1つという規則（MD025）を止める。`lesson-plan.md` など、ほかの Markdown では MD025 が効く。
- ページの中の小見出しは H2 にする。H1 から H3 へ飛ぶと MD001 の警告が出る。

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

### 3.5. Scratch のブロック図

Scratch のプログラムを説明するときは、全デッキで共有する `ScratchBlocks` コンポーネントを使う（置き場は 3.7）。図の元になる scratchblocks の記法は、コンポーネントの子要素として文字で書く。画像に変換して置くより、Git の差分でブロックの変更を確認しやすい。

````markdown
<ScratchBlocks label="得点を増やすブロック" :scale="0.8">

```text
緑の旗が押されたとき
[得点 v] を (0) にする

このスプライトが押されたとき
[得点 v] を (1) ずつ変える
```

</ScratchBlocks>
````

- `ScratchBlocks` の直後と直前には空行を置き、元の記法は `text` のコードブロックに入れる。コンポーネントがコードブロックの `pre` 要素から文字列を読むため、改行・字下げ・空行が保持される。
- `label` は図の目的を短く示す。`scale` はスライドの余白に合わせて調整する。
- コンポーネントは `scratchblocks` に日本語と英語の翻訳を読み込ませ、Scratch 3 風のブロックとしてブラウザ上で描画する。C 型ブロックを閉じる `end` は英語として解釈される。
- スプライト名、変数名、メッセージ名、背景名は授業で使うものに合わせて置き換える。Scratch 3 の正確なブロック名・メニュー位置・引数は、使用する端末で実機確認してから確定する。
- 外部のスプライト画像をブロック図の代わりに使わない。画像を使う必要がある場合は、`assets/` または `public/` に置き、出典と利用条件を記録する。

### 3.6. 見た目（style.css）

文字の大きさ・余白・案内役の位置など、デッキ全体の見た目は、活動ディレクトリの `style.css` にまとめる。

- Slidev は、`slides.md` と同じディレクトリの `style.css` を全ページに自動で読み込む。`slides.md` から読み込む行は書かない。
- `slides.md` の中の `<style>` は、`<style src>` を含めて、そのページだけに効く（Slidev が scoped にする）。全体の見た目には使わない。
- レイアウトごとの規則（例: 表紙の `.slidev-layout.cover p`）は、テーマのレイアウトにも同じ強さの規則があり、テーマが後から読み込まれて勝つことがある。効かない場合は `.slidev-layout.cover.cover p` のように class を重ねて強くする。
- 見た目を変えたら、`slidev export --format png` で全ページを書き出し、変える前と比べる。

### 3.7. 複数のデッキで共有するコンポーネント

複数のデッキで使うコンポーネントは、活動ディレクトリへコピーせず、`slidev-addons/` のローカルの addon に置く。

```text
slidev-addons/scratch-blocks/
  package.json                    # 名前は slidev-addon-scratch-blocks
  components/ScratchBlocks.vue    # 直すのはこの1つだけ
```

- `package.json` の `slidev.addons` に書いた addon は、このリポジトリのすべてのデッキで読み込まれる。`slides.md` に設定を書かなくても `<ScratchBlocks>` を使える。
- addon は `package.json` の `devDependencies` に `file:` で入れている。取り込んだ後や clone した後は、`npm install` を流す。
- 1つの活動だけで使うコンポーネントは、これまでどおり活動ディレクトリの `components/` に置く。
- コンポーネントが見つからなくても `slidev build` は成功するが、ブロック図は描かれない。addon や `package.json` の設定を変えたら、`slidev export --format png` でブロック図が出ることを確かめる。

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

終了は `Ctrl+C` で行う。

### 4.1. VS Code から使う場合

Dev Container の中で起動した場合も、VS Code のポート転送でホストのブラウザから `http://localhost:3030/` を開ける。
VS Code はコンテナの中の `localhost` へ直接つなぐため、追加の設定はいらない。

### 4.2. tmux や SSH から使う場合

VS Code を通さずに、tmux や SSH で入ったターミナルから起動した場合は、次の3つがそろわないとブラウザから開けない。

1. **Slidev をすべてのアドレスで待ち受けさせる。** `--remote` を付けて起動する。

   ```bash
   npx slidev courses/scratch-basic/lessons/020-balloon-game/slides.md --remote
   ```

   - 付けない場合、Slidev はコンテナの中の `localhost`（`127.0.0.1` や `[::1]`）でしか待ち受けない。
     Docker のポート公開はコンテナのネットワークインターフェースへ転送するため、届かない。
   - `--remote` を付けると `0.0.0.0` で待ち受ける。待ち受けるアドレスは `--bind` で変えられる。
   - `--remote` は Slidev のリモート操作も有効にするため、URL を開ける人なら誰でも発表者用の画面を操作できる。
     共有のネットワークでは `--remote <パスワード>` でパスワードを設定する。

2. **コンテナのポートをホストへ公開する。** `devcontainer.json` の `appPort` に `3030` を指定する。
   - `appPort` はコンテナを作るときにだけ反映されるため、追加・変更した後はコンテナを作り直す。
   - 公開されているかは、ホストで `docker ps` を実行し、PORTS 欄に `0.0.0.0:3030->3030/tcp` があるかで確かめる。
   - `portsAttributes` は VS Code の設定のため、VS Code を使わない場合は効かない。

3. **ブラウザで正しいアドレスを開く。** 別の PC から SSH でホストへつないでいる場合、その PC の `localhost` はホストではない。次のどちらかで開く。
   - `http://<ホストの IP アドレス>:3030/` を開く。ホストのファイアウォールで `3030` 番ポートを許可しておく。
   - SSH でポートを転送してつなぎ、その PC で `http://localhost:3030/` を開く。

     ```bash
     ssh -L 3030:localhost:3030 <ユーザー>@<ホスト>
     ```

待ち受けているアドレスは、コンテナの中で `ss -ltn | grep 3030` を実行すると分かる。
`[::1]:3030` や `127.0.0.1:3030` なら `--remote` が付いていない。`0.0.0.0:3030` や `*:3030` なら外から届く。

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

- 出力には、開発依存の `playwright-chromium` が入れる Chromium を使う。Chromium の実行に必要なシステムのライブラリと日本語のフォント（`fonts-noto-cjk`）は、Dev Container の作成時に入る。
- 別の環境で次のようなエラーが出る場合は、システムのライブラリが足りない。`sudo npx playwright install-deps chromium` で入れる。

  ```text
  error while loading shared libraries: libnspr4.so: cannot open shared object file
  ```

- 日本語が四角（□）で表示される場合は、日本語のフォントが入っていない。

- `--output` を省くと、実行したディレクトリに `slides-export.pdf` が作られる。必ず `--output` で活動の `dist/` を指定する。
- 形式は `--format` で選ぶ（`pdf`・`png`・`pptx`・`pptx-editable`・`md`）。`pptx` はページが画像になるため、PowerPoint で文字を編集できない。文字を編集したい場合は `--format pptx-editable` を使う。
- クリックで順に表示する部分を1枚ずつ出力したい場合は `--with-clicks` を付ける。

## 7. Git で管理するもの

| 対象                                | 管理   |
| ----------------------------------- | ------ |
| `slides.md`                         | する   |
| `assets/`・`public/`・`components/` | する   |
| `slidev-addons/`                    | する   |
| `dist/`                             | しない |
| `node_modules/.slidev/`             | しない |
