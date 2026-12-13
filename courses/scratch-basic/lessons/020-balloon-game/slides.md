---
specdojo:
  id: lsd-balloon-game
  type: project
  status: draft
  rulebook: edu-scratch:lsd-slidev-rulebook
  based_on:
    - lpl-balloon-game
theme: neversink
colorSchema: light
title: 風船割りゲームを作ろう！
layout: cover
color: white
slide_info: false
info: |
  Scratchで風船割りゲームを作り、乱数・クローン・得点（変数）・メッセージを体験する授業の投影スライド。
---

<!-- markdownlint-disable MD003 MD022 -->
<!-- Slidev のページごとに H1 を置くため、このファイルだけ MD025 を無効化する。 -->

# 風船割りゲームを作ろう！

**第2回｜45分**

乱数・クローン・得点（変数）・メッセージを組み合わせて、<br/>自分だけの「遊べる仕組み」を作ろう。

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

<div class="text-xl leading-loose mt-6">まずはパワーアップ版を見て、次に今日作るゲームで遊ぼう。<br/>「何が変わった？」を言葉にできたら、作るヒントになる。</div>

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
  <div class="idea-card idea-random">
    <div class="idea-card-heading"><h3>1. 乱数</h3><Planet :size="58" mood="excited" color="#43a047" /></div>
    <p>風船の場所を毎回変える、びっくり係。</p>
  </div>
  <div class="idea-card idea-clone">
    <div class="idea-card-heading">
      <h3>2. クローン</h3>
      <span class="clone-characters"><IceCream :size="32" mood="happy" color="#ffb300" /><IceCream :size="32" mood="happy" color="#ffb300" /><IceCream :size="32" mood="happy" color="#ffb300" /></span>
    </div>
    <p>同じ風船を増やす、コピー係。</p>
  </div>
  <div class="idea-card idea-variable">
    <div class="idea-card-heading"><h3>3. 得点（変数）</h3><BackPack :size="58" mood="happy" color="#ff8c1a" /></div>
    <p>得点を数える、ゲームの記録係。</p>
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
class: section-slide section-random
---

# 1. 風船の出る場所を変えよう <Planet :size="62" mood="excited" color="#43a047" />

同じ場所ばかりではないから、ゲームがもっと楽しくなる。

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

# 準備：風船のスプライトを用意しよう

:: left ::

1. **新しいプロジェクト**を開く
2. 最初からいる**猫を削除**する
3. 「スプライトを選ぶ」から<br/>**Balloon1**を追加する

:: right ::

<StickyNote color="green-light" width="100%" title="ここだけ確認">

スプライトの一覧に<br/>**Balloon1**だけが残っている？

</StickyNote>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>Balloon1を選んでから、コードを作り始めよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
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
- x座標とy座標を変え、もう一度遊んで比べよう

**改造してみよう：** 乱数の範囲をせまくすると、風船の出方はどう変わる？

:: right ::

<ScratchBlocks label="Balloon1（風船）を選んで作る" :scale="0.7">

```text
緑の旗が押されたとき
x座標を ((-200) から (200) までの乱数) 、y座標を ((-140) から (140) までの乱数) にする
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>座標の範囲とブロックの入れ方を確認しよう。</p>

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

# 参考：ステージの座標と乱数の範囲

:: left ::

- **x座標＝横の位置**<br/>左はマイナス、右はプラス
- **y座標＝縦の位置**<br/>下はマイナス、上はプラス
- 真ん中は **x: 0、y: 0**

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>風船の大きさに合う範囲か、旗で試そう。</p>

:: right ::

<svg viewBox="0 0 480 320" role="img" aria-label="ステージは横がマイナス240から240、縦がマイナス180から180。中心は0、0。今回の乱数は内側の範囲。" class="w-full h-64">
  <rect x="40" y="30" width="400" height="260" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="2" />
  <rect x="73" y="59" width="334" height="202" fill="#e9f9ec" stroke="#43a047" stroke-width="2" stroke-dasharray="8 5" />
  <path d="M20 160 H460 M240 310 V10" fill="none" stroke="#14213d" stroke-width="2" />
  <path d="M450 154 L460 160 L450 166 M234 20 L240 10 L246 20" fill="none" stroke="#14213d" stroke-width="2" />
  <!-- text に直接 px を指定し、テーマの相対文字サイズや親からの継承による拡大を防ぐ。 -->
  <g fill="#14213d" text-anchor="middle">
    <text x="54" y="186" style="font-size: 22px">-240</text><text x="426" y="186" style="font-size: 22px">240</text>
    <text x="274" y="48" style="font-size: 22px">180</text><text x="278" y="285" style="font-size: 22px">-180</text>
    <text x="267" y="186" style="font-size: 22px">0, 0</text><text x="457" y="143" style="font-size: 22px">x</text><text x="220" y="22" style="font-size: 22px">y</text>
    <text x="240" y="110" fill="#267136" style="font-size: 20px">今回の乱数（点線の内側）</text>
  </g>
</svg>

**x: -200〜200**<br/>**y: -140〜140**

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-clone
---

# 2. 風船を次々に出そう <span class="clone-characters"><IceCream :size="38" mood="happy" color="#ffb300" /><IceCream :size="38" mood="happy" color="#ffb300" /><IceCream :size="38" mood="happy" color="#ffb300" /></span>

クローンは「同じ風船のチームメイト」。役目を分けよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-4
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# クローンで風船を増やす

:: left ::

<ScratchBlocks label="風船：元の風船のコード" :scale="0.85">

```text
緑の旗が押されたとき
隠す
ずっと
  [自分自身 v] のクローンを作る
  (1) 秒待つ
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗で風船が出て、5秒後に消えるか試そう。</p>

:: right ::

<ScratchBlocks label="風船：クローンされた側のコード" :scale="0.85">

```text
クローンされたとき
x座標を ((-200) から (200) までの乱数) 、y座標を ((-140) から (140) までの乱数) にする
表示する
(5) 秒待つ
このクローンを削除する
```

</ScratchBlocks>

旗の下の乱数を、<br/>クローンの開始時へ移そう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
---

:: title ::

# 元の風船とクローンの仕事を分けよう

:: left ::

## 作る側：元の風船

1. **緑の旗**で動き始める
2. 自分は**隠れる**
3. **1秒ごと**にクローンを作る

**改造してみよう：** 出る間隔や消えるまでの時間を変えると？

:: right ::

## 作られる側：クローン

1. **クローンされたとき**に始まる
2. **乱数の場所**へ行き、表示する
3. **5秒後**に自分を消す

両方とも、風船に作る。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-variable
---

# 3. 得点を作ろう <BackPack :size="62" mood="happy" color="#ff8c1a" />

風船を割った数を、見えるルールにしよう。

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

# 準備：変数「得点」を作ろう

:: left ::

1. 「変数」の **「変数を作る」** を押す
2. 名前を **「得点」** にする
3. **「すべてのスプライト用」** を選んでOK

:: right ::

<StickyNote color="green-light" width="100%" title="ここだけ確認">

ステージに<br/><strong>「得点」</strong>が表示されている？

</StickyNote>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>「すべてのスプライト用」で作れているか確かめよう。</p>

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

# 得点は「変数」で数える <BackPack :size="52" mood="happy" color="#ff8c1a" />

:: left ::

## ステージ：得点を0にする

<ScratchBlocks label="ステージを選んで作る" :scale="0.82">

```text
緑の旗が押されたとき
[得点 v] を (0) にする
```

</ScratchBlocks>

**改造してみよう：** 増える数を変えると？

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>得点は「すべてのスプライト用」。旗で0に戻るか試そう。</p>

:: right ::

## 風船：クリックで1点

<ScratchBlocks label="風船（スプライト）を選んで作る" :scale="0.82">

```text
このスプライトが押されたとき
[得点 v] を (1) ずつ変える
このクローンを削除する
```

</ScratchBlocks>

クローンを押して、<br/>得点が増えて消えるか確かめよう。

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

# 準備：背景「開始」「クリア」を追加しよう

:: left ::

1. **ステージ**を選ぶ
2. 「背景を選ぶ」から**好きな背景**を選ぶ
3. 「背景」タブで名前を **「開始」** にする
4. もう1つ選び、名前を **「クリア」** にする

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>背景は2つある？　旗で「開始」になる？</p>

:: right ::

## ステージ：旗で「開始」にする

<ScratchBlocks label="ステージを選んで足す" :scale="0.82">

```text
緑の旗が押されたとき
[得点 v] を (0) にする
背景を [開始 v] にする
```

</ScratchBlocks>

得点を0にするブロックの下に足そう。<br/>背景は好きなものでOK。変えるのは名前だけ！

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

# メッセージは「別の場所へ送る合図」 <SpeechBubbleGuy :size="52" mood="happy" color="#ffc107" />

:: left ::

## 風船（スプライト）：送る

<ScratchBlocks label="得点を増やした後、消す前に判定" :scale="0.75">

```text
このスプライトが押されたとき
[得点 v] を (1) ずつ変える
もし &lt;(得点) = (10)&gt; なら
  [クリア v] を送る
end
このクローンを削除する
```

</ScratchBlocks>

**改造してみよう：** 何点でクリアにする？

:: right ::

## ステージ：受け取る

<ScratchBlocks label="ステージを選んで作る" :scale="0.82">

```text
[クリア v] を受け取ったとき
背景を [クリア v] にする
[すべてを止める v]
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>合図と背景の「クリア」を選び、10点まで遊ぼう。旗で開始に戻る？</p>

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
layout: top-title
color: white
---

:: title ::

# 時間があれば：「クリア」の文字を描こう

:: content ::

<ul class="check-list">
  <li>ステージを選び、「背景」タブで背景「クリア」を開く</li>
  <li>文字を書くツール（テキストツール）で「クリア！」と書く</li>
  <li>10点まで遊んで、クリアの画面に文字が出るか確かめよう</li>
</ul>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="720px">

標準完成のあとに、余裕があれば。使うツールは、画面で確かめながら探そう。

</SpeechBubble>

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

# 発展ミッション

標準完成までできた人は、好きな1つを選んで改造しよう。

:: left ::

<ul class="mission-list">
  <li>クリアに必要な得点を変える</li>
  <li>風船が出る間隔を変える</li>
  <li>クリア画面を工夫する</li>
  <li>自分のゲームのルールを説明する</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

:: right ::

<ul class="mission-list">
  <li>風船の色をランダムに変える</li>
  <li>風船をクリックしたら音が鳴る</li>
  <li>クリアしたら音楽が流れる</li>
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

乱数・クローン・得点・メッセージは、ゲームをどう変えた？

次回は、図形と音を組み合わせたプログラミングアートを作ります。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>
