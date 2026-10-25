---
theme: neversink
colorSchema: light
title: 風船割りゲームを作ろう！
layout: cover
color: white
slide_info: false
info: |
  Scratchで風船割りゲームを作り、変数・乱数・クローン・メッセージを体験する授業の投影スライド。
---

<!-- markdownlint-disable MD003 MD022 -->

# 風船割りゲームを作ろう！

**第2回｜45分**

変数・乱数・クローン・メッセージを組み合わせて、<br/>自分だけの「遊べる仕組み」を作ろう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

:: note ::

小さく作る → 動かす → 直す。

---
layout: top-title-two-cols
color: white
---

:: title ::

# 今日のめあて

:: left ::

<SpeechBubble position="r" color="violet" shape="round" maxWidth="390px">

風船をクリックして、**得点を集めるゲーム**を作ろう。

</SpeechBubble>

:: right ::

<ul class="check-list">
  <li>風船を割ると得点が増える</li>
  <li>風船がちがう場所に現れる</li>
  <li>10点でクリア画面になる</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-observe
---

# 完成見本を遊んで、

# ゲームのしかけを見つけよう

<div class="text-xl mt-6">「何が変わった？」を言葉にできたら、作るヒントになる。</div>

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

# 見つけるヒント

:: left ::

## 風船を割ると？

<StickyNote color="orange-light" width="100%" title="観察 1">

どこの数字が変わる？

</StickyNote>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

:: right ::

## 10点になると？

<StickyNote color="yellow-light" width="100%" title="観察 2">

画面はどう変わる？

</StickyNote>

---
layout: top-title
color: white
---

:: title ::

# 今日使う4つの考え方

:: content ::

<div class="idea-grid">
  <div class="idea-card idea-variable">
    <div class="idea-card-heading"><h3>1. 変数</h3><BackPack :size="58" mood="happy" color="#ff8c1a" /></div>
    <p>得点を数える、ゲームの記録係。</p>
  </div>
  <div class="idea-card idea-random">
    <div class="idea-card-heading"><h3>2. 乱数</h3><Planet :size="58" mood="excited" color="#43a047" /></div>
    <p>風船の場所を毎回変える、びっくり係。</p>
  </div>
  <div class="idea-card idea-clone">
    <div class="idea-card-heading">
      <h3>3. クローン</h3>
      <span class="clone-characters"><IceCream :size="32" mood="happy" color="#ffb300" /><IceCream :size="32" mood="happy" color="#ffb300" /><IceCream :size="32" mood="happy" color="#ffb300" /></span>
    </div>
    <p>同じ風船を増やす、コピー係。</p>
  </div>
  <div class="idea-card idea-message">
    <div class="idea-card-heading"><h3>4. メッセージ</h3><SpeechBubbleGuy :size="58" mood="happy" color="#ffc107" /></div>
    <p>クリアを伝える、合図係。</p>
  </div>
</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-variable
---

# 1. 得点を作ろう <BackPack :size="62" mood="happy" color="#ff8c1a" />

風船を割った数を、見えるルールにしよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-5
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 得点は「変数」で数える <BackPack :size="52" mood="happy" color="#ff8c1a" />

:: left ::

1. 旗を押したら、得点を0にする
2. 風船をクリックしたら、1増やす
3. すぐ旗から動かして確かめる

**改造してみよう：** 得点の表示や、1回に増える数を変えるとどうなる？

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>ブロック名と「得点」変数の選び方は、授業用端末で確認しよう。</p>

:: right ::

<ScratchBlocks label="得点を始める・増やすブロック" :scale="0.82">

```text
緑の旗が押されたとき
[得点 v] を (0) にする
背景を [開始 v] にする

このスプライトが押されたとき
[得点 v] を (1) ずつ変える
このクローンを削除する
```

</ScratchBlocks>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-random
---

# 2. 風船の出る場所を変えよう <Planet :size="62" mood="excited" color="#43a047" />

同じ場所ばかりではないから、ゲームがもっと楽しくなる。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-5
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 乱数で場所を決める <Planet :size="52" mood="excited" color="#43a047" />

:: left ::

- 乱数は、決めた範囲から数字をえらぶ仕組み
- x座標とy座標の両方を変える
- 数字を変えたら、もう一度遊んで比べよう

**改造してみよう：** 乱数の範囲をせまくすると、風船の出方はどう変わる？

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>座標の範囲とブロックの入れ方は、完成見本で安全な範囲を確認しよう。</p>

:: right ::

<ScratchBlocks label="ランダムな場所へ行くブロック" :scale="0.7">

```text
緑の旗が押されたとき
x座標を ((-200) から (200) までの乱数) 、y座標を ((-140) から (140) までの乱数) にする
```

</ScratchBlocks>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-clone
---

# 3. 風船を次々に出そう <span class="clone-characters"><IceCream :size="38" mood="happy" color="#ffb300" /><IceCream :size="38" mood="happy" color="#ffb300" /><IceCream :size="38" mood="happy" color="#ffb300" /></span>

クローンは「同じ風船のチームメイト」。役目を分けよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-5
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# クローンで風船を増やす <span class="clone-characters"><IceCream :size="32" mood="happy" color="#ffb300" /><IceCream :size="32" mood="happy" color="#ffb300" /><IceCream :size="32" mood="happy" color="#ffb300" /></span>

:: left ::

- 元の風船：新しい風船を出す係
- クローン：画面に現れてクリックされる係
- 割れた風船：仕事が終わったら消える係

**改造してみよう：** 出る間隔と、消えるまでの時間を変えるとどうなる？

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>クローンの作成間隔と、消すタイミングは完成見本で確認しよう。</p>

:: right ::

<ScratchBlocks label="クローンを作る・動き始めるブロック" :scale="0.7">

```text
緑の旗が押されたとき
隠す
ずっと
  [自分自身 v] のクローンを作る
  (1) 秒待つ
end

クローンされたとき
表示する
(3) 秒待つ
このクローンを削除する
```

</ScratchBlocks>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-message
---

# 4. 10点でクリアにしよう <SpeechBubbleGuy :size="62" mood="happy" color="#ffc107" />

合図を送って、背景を切り替えよう。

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

# メッセージは「別の場所へ送る合図」 <SpeechBubbleGuy :size="52" mood="happy" color="#ffc107" />

:: left ::

<ScratchBlocks label="10点で「クリア」を送るブロック" :scale="0.64">

```text
もし &lt;(得点) = (10)&gt; なら
  [クリア v] を送る
end
```

</ScratchBlocks>

:: right ::

<ScratchBlocks label="メッセージを受けて背景を変えるブロック" :scale="0.64">

```text
[クリア v] を受け取ったとき
背景を [クリア v] にする
すべてを止める
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>「クリア」メッセージと背景名を、実際に作成・選択してから動かそう。</p>

**改造してみよう：** クリアに必要な得点や、クリア画面の表示を変えるとどうなる？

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
  <div class="p-4 rounded bg-orange-100">✓ 得点が増える</div>
  <div class="p-4 rounded bg-green-100">✓ 違う場所に現れる</div>
  <div class="p-4 rounded bg-amber-100">✓ 風船が次々に出る</div>
  <div class="p-4 rounded bg-yellow-100">✓ 10点でクリアになる</div>
</div>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="720px">

できたら、となりの人にも一度遊んでもらおう！

</SpeechBubble>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
---

:: title ::

# 発展ミッション

:: left ::

標準完成までできた人は、好きな1つを選んで改造しよう。

<ul class="mission-list">
  <li>クリアに必要な得点を変える</li>
  <li>風船が出る間隔を変える</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

:: right ::

<ul class="mission-list">
  <li>クリア画面を工夫する</li>
  <li>自分のゲームのルールを説明する</li>
</ul>

---
layout: top-title
color: white
---

:: title ::

# うまくいかないときは

:: content ::

<Admonition title="デバッグの合言葉" color="rose-light" custom="text-xl">

**1つ変えたら、すぐ動かす。**

旗から始めた？　得点は0から？　まず1個の風船で動きを確かめた？

</Admonition>

困ったら、「何をしたかったか」を先生や友だちに伝えよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="shocked" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-reflection
---

# ふりかえり

作品を端末に`.sb3`形式で保存して、となりの人と1回ずつ遊び合おう。

得点・乱数・クローン・メッセージは、ゲームをどう変えた？

次回は、図形と音を組み合わせたプログラミングアートを作ります。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>
