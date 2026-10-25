---
specdojo:
  id: lsd-original-project
  type: project
  status: draft
  rulebook: edu-scratch:lsd-slidev-rulebook
theme: neversink
colorSchema: light
title: オリジナル作品を作ろう！
layout: cover
color: white
slide_info: false
info: |
  これまでに学んだプログラミングの仕組みを振り返り、4つのコースから選んで自分だけのオリジナル作品を作り、見せ合う活動の投影スライド。
---

<!-- markdownlint-disable MD003 MD022 -->

# オリジナル作品を作ろう！

**1コマ｜45分**

これまでに学んだ仕組みを使って、自分だけのオリジナル作品を作ろう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

:: note ::

選ぶ → 変える → 動かす → 見せ合おう！

---
layout: top-title-two-cols
color: white
---

:: title ::

# 今日のめあて

:: left ::

<SpeechBubble position="r" color="violet" shape="round" maxWidth="390px">

これまでに学んだ仕組みを組み合わせて、**自分だけのオリジナル作品**を作り、友だちと見せ合おう！

</SpeechBubble>

:: right ::

<ul class="check-list">
  <li>4つのコースから1つ選んで決める</li>
  <li>1つ変えるたびに緑の旗で試す</li>
  <li>最初から再開できる作品を保存する</li>
  <li>友だちと動かし合い工夫を伝える</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# これまでの学びを振り返ろう

:: content ::

<div class="course-grid">
  <div class="course-card course-a">
    <h3>第1回 追いかけっこ</h3>
    <p>基本操作・座標・当たり判定</p>
  </div>
  <div class="course-card course-b">
    <h3>第2回 風船割り</h3>
    <p>変数・乱数・クローン</p>
  </div>
  <div class="course-card course-c">
    <h3>第3回 アート</h3>
    <p>ペン・音楽・角度と規則性</p>
  </div>
  <div class="course-card course-d">
    <h3>第4回 AIじゃんけん</h3>
    <p>AI拡張・画像学習と判定</p>
  </div>
</div>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="620px">

今日は順位を競うのではなく、**自分らしい工夫を見つけ合う発表会**だよ！

</SpeechBubble>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-course
---

# コースを選んで、

# アイデアを決めよう

4つのコースから、自分が一番わくわくする題材を1つ選ぼう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# えらべる4つのコース

:: content ::

<div class="course-grid">
  <div class="course-card course-a">
    <h3>A: ゲーム制作コース</h3>
    <p>追いかけっこや風船割りを改造！速さ、障害物、得点、演出を変えよう。</p>
  </div>
  <div class="course-card course-b">
    <h3>B: デジタルアートコース</h3>
    <p>ペンと音を連動！角数、回転、ペンの色、楽器を変えて美しい模様を描こう。</p>
  </div>
  <div class="course-card course-c">
    <h3>C: AIコース</h3>
    <p>AIじゃんけんを改造！新しい手やポーズを学習させ、セリフや判定を増やそう。</p>
  </div>
  <div class="course-card course-d">
    <h3>D: 完全オリジナルコース</h3>
    <p>ゲーム×ペン、音×AIなど、学んだ仕組みを2つ以上自由に組み合わせよう！</p>
  </div>
</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 作品を開いてアイデアを決めよう

:: left ::

1. 過去に保存した作品（または先生のサンプル）を開く
2. 「何を変えるか」アイデアを1〜2点に絞る
   - スピードや数値を大きく・小さくする
   - スプライトや背景を変える
   - 音やメッセージ、ルールを足す

:: right ::

<StickyNote color="orange-light" width="100%" title="アイデアのコツ">

欲張りすぎず、45分で確実に動かせる小さな工夫から始めよう！1つできたら次の工夫を足せば大丈夫。

</StickyNote>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>Stretch3の「ファイル」→「コンピューターから読み込む」で選んだ作品を開こう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-create
---

# 1つ変えて動かし、

# 試行錯誤しよう

ブロックや数値を1つ変えるたびに緑の旗を押して、動きを比べよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-5
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 最初に戻す（初期化）を忘れずに

:: left ::

- 旗を押したとき、最初に戻るようにする
- 位置、向き、得点、ペンの線をリセット
- 何度でも最初から遊べるように整えよう

<StickyNote color="yellow-light" width="100%" title="改造のヒント">

数値やブロックを1つ変えたら、すぐ緑の旗を押して動かそう！

</StickyNote>

:: right ::

<ScratchBlocks label="開始時の初期化ブロックの例" :scale="0.72">

```text
緑の旗が押されたとき
x座標を (0) 、y座標を (0) にする
[90 v] 度に向ける
[得点 v] を [0] にする
全部消す
表示する
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を2回続けて押しても、同じ位置・同じ状態から始まるか確かめよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# コース別の改造ヒント（ゲーム・アート）

:: left ::

### A: ゲーム制作コース

- 敵の速さや出現間隔を乱数で変える
- 制限時間を付けたり、障害物を増やす
- 得点が10点になったらクリアにする

<StickyNote color="orange-light" width="100%" title="ゲームの問い">

速さや障害物を変えると、ゲームの難しさはどう変わる？

</StickyNote>

:: right ::

### B: デジタルアートコース

- 描くペンの色や太さを変えてみる
- 回転の角度や繰り返しの数を変える
- 音を鳴らしながら美しい模様を描く

<StickyNote color="teal-light" width="68%" title="アートの問い">

角の数や音を変えると、作品の印象はどう変わる？

</StickyNote>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# コース別の改造ヒント（AI・オリジナル）

:: left ::

### C: AIコース

- チョキや新しいポーズを追加学習させる
- 判定された確率でセリフを変える
- 勝敗に合わせて演出や背景を変える

<StickyNote color="green-light" width="100%" title="AIの問い">

学習させる写真の枚数を増やすと、判定はどう変わる？

</StickyNote>

:: right ::

### D: 完全オリジナルコース

- ゲームの動きに合わせてペンで軌跡を描く
- 音を鳴らしながらAIで操作する
- 2つ以上の仕組みを自由に組み合せる

<StickyNote color="purple-light" width="68%" title="オリジナルの問い">

別々の回で学んだ仕組みをどうつなげると面白くなる？

</StickyNote>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# うまくいかないときは

:: content ::

<Admonition title="デバッグの合言葉" color="rose-light" custom="text-xl">

**1つ変えたら、すぐ旗から動かす。直前に変えたブロックを外してみる。**

</Admonition>

<div class="content-safe mt-6">

- 思い通りに動かないときは、最後に変更したブロックを一度外して動かしてみよう。
- 「どのブロックで、どう動かしたかったか」を先生や友だちに伝えて相談しよう。
- 失敗は新しい発見のチャンス！直して動いたときの喜びを味わおう。

</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="shocked" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# ここまでできたら標準完成

:: content ::

<div class="completion-grid grid grid-cols-2 gap-5 text-2xl mt-5">
  <div class="p-4 rounded bg-orange-100">✓ コースの作品を読み込めた</div>
  <div class="p-4 rounded bg-green-100">✓ 1箇所以上の改造が動いた</div>
  <div class="p-4 rounded bg-amber-100">✓ 旗を押すと最初から再開できる</div>
  <div class="p-4 rounded bg-blue-100">✓ 自分の工夫を説明できる</div>
</div>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="620px">

標準完成ができたら、新しいルールや演出、音の追加など発展の工夫に挑戦しよう！

</SpeechBubble>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-share
---

# 友だちと作品を

# 見せ合おう

画面をそのままにして、互いの作品を動かし合おう！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 工夫したところを伝え合おう

:: left ::

1. Chromebookを机に置いたまま交代する
2. 友だちに実際に緑の旗を押して動かしてもらう
3. 「ここを工夫したよ」「ここを直したよ」と説明する
4. 動かしてもらったら「ありがとう」と伝えよう

:: right ::

<StickyNote color="blue-light" width="100%" title="見せ合いのルール">

- 順位や勝ち負けはつけない
- 友だちの作品の面白いアイデアを見つけて褒めよう
- 「どうやって作ったの？」と質問してみよう

</StickyNote>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# 作品を保存しよう

:: content ::

<div class="content-safe">

Stretch3はブラウザを閉じると作品が消えてしまいます。必ず保存しよう！

**保存の操作手順：**

1. 画面の上の **「ファイル」** をクリック
2. **「コンピューターに保存する」** を選ぶ
3. ファイル（`.sb3`）がChromebookに保存されたか確認

</div>

<SpeechBubble position="t" color="orange" shape="round" maxWidth="620px">

保存したファイルがあれば、お家でも続きを作ったり遊んだりできるよ！

</SpeechBubble>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-reflection
---

# 5回の授業を

# ふりかえろう

全5回でたくさんの仕組みを使って作品を作れたね。

思い通りにいかなくても「試して直す」ことが一番の力だよ。これからもScratchで自分の「こうしたい！」を形にしていこう！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>
