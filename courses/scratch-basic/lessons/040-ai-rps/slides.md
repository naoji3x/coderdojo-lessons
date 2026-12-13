---
specdojo:
  id: lsd-ai-rps
  type: project
  status: draft
  rulebook: edu-scratch:lsd-slidev-rulebook
  based_on:
    - lpl-ai-rps
theme: neversink
colorSchema: light
title: AIにじゃんけんを覚えさせよう！
layout: cover
color: white
slide_info: false
info: |
  Stretch3のカメラ機能とAI拡張（ML2Scratch）を使って手の形を機械学習させ、条件分岐で勝敗を判定する「AIじゃんけん」を作る授業の投影スライド。
---

<!-- markdownlint-disable MD003 MD022 -->

# AIにじゃんけんを覚えさせよう！

**第4回｜45分**

Stretch3のカメラとAI（機械学習）を使って、自分の手を覚えさせよう。<br/>AIが判定した手と勝負する「AIじゃんけん」を作ろう！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

:: note ::

データを教える → AIが見分ける → 勝敗を決める。

---
layout: top-title-two-cols
color: white
---

:: title ::

# 今日のめあて

:: left ::

<SpeechBubble position="r" color="violet" shape="round" maxWidth="390px">

カメラに手をかざして、**AIとじゃんけん勝負ができるゲーム**を作ろう。

</SpeechBubble>

:: right ::

<ul class="check-list">
  <li>自分の手（3つの形）をAIに覚えさせる</li>
  <li>カメラの手をAIが見分けて勝敗を判定する</li>
  <li>旗を押して何度でも勝負を再開できる</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-observe
---

# AIってなんだろう？

# カメラに身の回りの物をかざしてみよう

<div class="text-xl mt-6">「AIはどうやって物を見分けている？」を観察してみよう。</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
---

:: title ::

# AIが見分ける仕組み

:: left ::

## 学習済みAIを見てみよう

<StickyNote color="orange-light" width="100%" title="観察">

ペン、消しゴム、本などをカメラに見せると、AIは何て答える？

</StickyNote>

- AIは色や輪郭などの「特徴」をまとめて見て判断しているよ。

:: right ::

## 今日の新しい作り方

- 今までは人間が「すべての動きのルール」を指示していたね。
- 今日は**たくさんの写真を見せてAIに覚えさせる**よ！
- AIが覚えた結果を「もし〜なら」につなげよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# 今日使う4つの考え方

:: content ::

<div class="idea-grid">
  <div class="idea-card idea-ai">
    <h3>1. AIと機械学習</h3>
    <p>写真から特徴を学んで、種類を見分ける仕組み。</p>
  </div>
  <div class="idea-card idea-train">
    <h3>2. 画像学習（ML2Scratch）</h3>
    <p>グー・チョキ・パーをカメラでたくさん撮影して教える。</p>
  </div>
  <div class="idea-card idea-judge">
    <h3>3. 条件分岐（もし〜なら）</h3>
    <p>AIの判定とコンピュータの手を比べて勝敗を決める。</p>
  </div>
  <div class="idea-card idea-restart">
    <h3>4. 初期化と再開</h3>
    <p>旗で前の結果を消して、新しく勝負を始める。</p>
  </div>
</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-setup
---

# 1. はじめの準備をしよう

# 新しいプロジェクトとML2Scratch

<div class="text-xl mt-6">カメラを使えるようにして、手元を映す準備をしよう。</div>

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

# カメラの準備と画面の角度

:: left ::

## 拡張機能を追加する

1. Stretch3を開く（最初の猫がいる状態）
2. 左下の「**拡張機能を追加**」を押す
3. 「**ML2Scratch**」を選ぶ
4. カメラの確認で「**許可**」を選ぶ

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>カメラ映像が出て、手元が映るか確認しよう。</p>

:: right ::

## カメラの向きのコツ

<StickyNote color="blue-light" width="100%" title="大切なポイント">

顔ではなく、手元だけが映るようにChromebookの画面を手前に傾けよう！

</StickyNote>

- 背景に動く人や物が入らないように注意しよう

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-train
---

# 2. AIに手の形を覚えさせよう

# グー・チョキ・パーを機械学習！

<div class="text-xl mt-6">カメラに向かって手をかざし、AIに写真を登録しよう。</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 3つの手を学習させよう

:: left ::

## ラベルに手を登録する

- **ラベル 1**：グーの手
- **ラベル 2**：チョキの手
- **ラベル 3**：パーの手

ボタンを押しながら各ラベル**20〜30枚**撮影しよう！

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>手をかざして画面の判定ラベル（1・2・3）が変わるか確かめよう。</p>

:: right ::

## 上手に学習させるコツ

<StickyNote color="orange-light" width="100%" title="強いAIにするコツ">

じっと止まるより、手を**少し傾けたり前後に動かして**撮ろう！

</StickyNote>

- 時間が足りないときは、まず「グー」と「パー」から学習させよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-judge
---

# 3. 勝敗を判定しよう

# コンピュータの手とAIの判定を比べる

<div class="text-xl mt-6">AIが見分けた手を使って、勝ち・負け・あいこを決めよう。</div>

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

# コンピュータの手を作ろう

:: left ::

## 猫にブロックを組もう

- 旗を押すと「じゃん・けん・ぽん！」と合図する
- 変数「**相手の手**」を作ってかくす
- **乱数**で決めて ✊✌️✋ で出す

この下に、**AIの判定ブロックをつなぐよ！**

:: right ::

<ScratchBlocks label="相手キャラクター：基本の合図" :scale="0.55">

```text
緑の旗が押されたとき
[じゃん・けん・ぽん！] と (2) 秒言う
[相手の手 v] を ((1) から (3) までの乱数) にする
もし &lt;(相手の手) = [1]&gt; なら
  [✊] と (2) 秒言う
end
もし &lt;(相手の手) = [2]&gt; なら
  [✌️] と (2) 秒言う
end
もし &lt;(相手の手) = [3]&gt; なら
  [✋] と (2) 秒言う
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を押して、相手が合図とともに手を出すか確認しよう。</p>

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

# まず「グー（ラベル1）」の勝負を作ろう

:: left ::

## 「もし〜なら」で比べる

自分が**グー**（ラベル1）のとき：

- 相手が ✊（1）：あいこ
- 相手が ✌️（2）：勝ち！
- 相手が ✋（3）：負け…

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>カメラにグーをかざして旗を押し、勝敗のセリフが出るか試そう。</p>

:: right ::

<ScratchBlocks label="グーを出したときの勝敗判定" :scale="0.62">

```text
もし &lt;(ラベル) = [1]&gt; なら
  もし &lt;(相手の手) = [1]&gt; なら
    [あいこでしょ！] と (2) 秒言う
  end
  もし &lt;(相手の手) = [2]&gt; なら
    [あなたの勝ち！] と (2) 秒言う
  end
  もし &lt;(相手の手) = [3]&gt; なら
    [まけちゃった…] と (2) 秒言う
  end
end
```

</ScratchBlocks>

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

# チョキ（2）とパー（3）も判定しよう

:: left ::

## 3つの手を完成させよう

- **チョキ**（ラベル2）を作る
- **パー**（ラベル3）を作る
- 右クリックで「複製」しよう！

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>チョキやパーもカメラにかざして、勝ち・負け・あいこを試そう。</p>

:: right ::

## 到達の目安を確認しよう

<StickyNote color="yellow-light" width="100%" title="到達の目安">

- **最低完成形**：グーで勝敗判定が正しく動く
- **標準完成形**：3つの手すべてで判定が動く

</StickyNote>

- 1つずつ落ち着いて確かめながら組み立てよう。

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

# 旗を押したらリセットして再開

:: left ::

## 何度も勝負できるようにする

- 旗を押したとき、前の勝負の数を消す
- 相手の手をリセットする
- 新しい合図を出して次の勝負を始める
- ✊✌️✋の「もし」は残す

前の数が残っていると、次の勝負が分からなくなるよ！

:: right ::

<ScratchBlocks label="初期化と再開のブロック" :scale="0.65">

```text
緑の旗が押されたとき
[相手の手 v] を [0] にする
[じゃん・けん・ぽん！] と (2) 秒言う
[相手の手 v] を ((1) から (3) までの乱数) にする
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>勝負の後、もう一度旗を押して次の勝負が始まるか確かめよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# ここまでできたら標準完成！

:: content ::

<div class="completion-grid grid grid-cols-2 gap-5 text-2xl mt-5">
  <div class="p-4 rounded bg-orange-100">✓ ML2Scratchで3つの手を学習できた</div>
  <div class="p-4 rounded bg-green-100">✓ カメラの手をAIが正しく見分ける</div>
  <div class="p-4 rounded bg-amber-100">✓ 勝ち・負け・あいこが判定できる</div>
  <div class="p-4 rounded bg-yellow-100">✓ 旗を押して何度でも勝負できる</div>
</div>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="740px">

AIが君の手を見分けて、じゃんけん勝負ができたね！

</SpeechBubble>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 発展ミッション

標準完成までできた人は、好きな1つを選んで改造しよう。

:: left ::

## AIをパワーアップしよう

<ul class="mission-list">
  <li>角度や距離を変えた写真を追加して判定を強くする</li>
  <li>背景や服の色が変わっても見分けられるか試す</li>
  <li>別のポーズ（例: 指1本など）を試してみる</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

:: right ::

## ゲームを楽しく演出する

<ul class="mission-list">
  <li>勝ったときに音を鳴らす</li>
  <li>負けたときの演出を入れる</li>
  <li>「あいこ」で連続勝負にする</li>
</ul>

---
layout: top-title
color: white
---

:: title ::

# うまくいかないときは

:: content ::

<Admonition title="デバッグの合言葉" color="rose-light" custom="text-xl">

**AIが迷ったら、カメラと学習データを見直そう。**

カメラに顔や背景の人が映っていない？　写真を20枚以上、手を少し動かしながら撮った？

</Admonition>

困ったら、「AIが何と判定していて、どう動かしたいか」を先生や友だちに伝えよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="shocked" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# 作品を保存して、友だちと見せ合おう

:: content ::

1. 左上の「**ファイル**」メニューをクリック
2. 「**コンピューターに保存する**」を選ぶ
3. ファイル（`.sb3`）が保存できたか確認しよう

Stretch3はブラウザを閉じると作品が消えてしまうため、必ず保存しよう。<br/>
保存できたら、隣の人に手を出してもらって遊んでみよう！（友だちの手でもAIは分かるかな？）

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-reflection
---

# ふりかえり

今までは「すべてのルール」をプログラミングしたけれど、<br/>
今日は「たくさんの写真を見せてAIに覚えさせる」方法を体験したね！

次回（第5回）は、これまでの4回の作品の中から、<br/>
好きな作品を選んで自分だけのオリジナル作品に大改造します！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>
