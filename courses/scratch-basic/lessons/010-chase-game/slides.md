---
specdojo:
  id: lsd-chase-game
  type: project
  status: draft
  rulebook: edu-scratch:lsd-slidev-rulebook
  based_on:
    - lpl-chase-game
theme: neversink
colorSchema: light
title: 猫から逃げろ！追いかけっこゲーム
layout: cover
color: white
slide_info: false
info: |
  Scratchで追いかけっこゲームを作り、イベント・繰り返し・動き・マウス操作・条件分岐（当たり判定）を体験する授業の投影スライド。
---

<!-- markdownlint-disable MD003 MD022 -->

# 猫から逃げろ！追いかけっこゲーム

**第1回｜45分**

最初からいる猫を歩き回らせて、ネズミをマウスで動かして逃げる<br/>「追いかけっこゲーム」を作ろう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

:: note ::

ブロックをつなぐ → 動かす → 確かめる。

---
layout: top-title-two-cols
color: white
---

:: title ::

# 今日のめあて

:: left ::

<SpeechBubble position="r" color="violet" shape="round" maxWidth="390px">

猫から逃げる、**追いかけっこゲーム**を作ろう。

</SpeechBubble>

:: right ::

<ul class="check-list">
  <li>猫が画面中を歩き回る</li>
  <li>ネズミがマウスについてくる</li>
  <li>触れたらゲームオーバーになる</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-observe
---

# 完成見本を動かして、

# ゲームのしかけを見つけよう

<div class="text-xl mt-6">「猫とネズミはどう動いている？」を言葉にしてみよう。</div>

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

# 動きを見つけるヒント

:: left ::

## 猫はどう動く？

<StickyNote color="orange-light" width="100%" title="観察 1">

壁（端）に当たるとどうなる？　足はどう動いている？

</StickyNote>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

:: right ::

## ネズミはどう動く？

<StickyNote color="yellow-light" width="100%" title="観察 2">

何についてくる？　猫に触れるとどうなる？

</StickyNote>

---
layout: top-title
color: white
---

:: title ::

# 今日使う4つの仕組み

:: content ::

<div class="idea-grid">
  <div class="idea-card idea-event">
    <div class="idea-card-heading"><h3>1. イベント（旗）</h3><Cat :size="52" mood="excited" color="#ffc107" /></div>
    <p>緑の旗でスタートする、合図係。</p>
  </div>
  <div class="idea-card idea-loop">
    <div class="idea-card-heading"><h3>2. ずっと（繰り返し）</h3><Planet :size="52" mood="happy" color="#43a047" /></div>
    <p>動きを止めずに続ける、ループ係。</p>
  </div>
  <div class="idea-card idea-motion">
    <div class="idea-card-heading"><h3>3. 動きと見た目</h3><BackPack :size="52" mood="happy" color="#ff8c1a" /></div>
    <p>歩いて跳ね返る、アニメーション係。</p>
  </div>
  <div class="idea-card idea-condition">
    <div class="idea-card-heading"><h3>4. もし〜なら（条件）</h3><SpeechBubbleGuy :size="52" mood="happy" color="#ef4444" /></div>
    <p>猫に触れたかを調べる、判定係。</p>
  </div>
</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

# Scratchの画面の4つの場所を覚えよう

:: content ::

<div class="scratch-screen-layout">
  <div class="scratch-pane scratch-palette">
    <div class="scratch-pane-heading">
      <h3>① ブロックパレット</h3>
    </div>
    <div class="scratch-palette-chips">
      <span class="scratch-chip chip-motion">動き</span>
      <span class="scratch-chip chip-looks">見た目</span>
      <span class="scratch-chip chip-events">イベント</span>
      <span class="scratch-chip chip-control">制御</span>
    </div>
    <p>色分けされた命令ブロックが並んでいる場所。</p>
  </div>

  <div class="scratch-pane scratch-workspace">
    <div class="scratch-pane-heading">
      <h3>② コードエリア</h3>
    </div>
    <div class="scratch-workspace-preview">
      <div class="mini-block mb-event">⚑ が押されたとき</div>
      <div class="mini-block mb-loop">ずっと</div>
      <div class="mini-block mb-motion mb-indent">10 歩動かす</div>
    </div>
    <p>ブロックをドラッグして、パズルのように組み立てる場所。</p>
  </div>

  <div class="scratch-pane scratch-stage">
    <div class="scratch-pane-heading">
      <div class="stage-title-row">
        <h3>③ ステージと旗</h3>
        <div class="stage-buttons">
          <span class="stage-flag-btn" title="緑の旗">⚑</span>
          <span class="stage-stop-btn" title="赤い停止ボタン">●</span>
        </div>
      </div>
      <div class="scratch-sub">（緑の旗・赤い停止ボタン）</div>
    </div>
    <div class="scratch-stage-preview">
      <Cat :size="32" mood="excited" color="#ffab19" />
    </div>
    <p>猫が動く舞台。<strong>緑の旗</strong>でスタート、<strong>赤</strong>でストップ！</p>
  </div>

  <div class="scratch-pane scratch-sprites">
    <div class="scratch-pane-heading">
      <h3>④ スプライト一覧と背景（ステージ）</h3>
    </div>
    <div class="scratch-bottom-row">
      <div class="scratch-sprite-card">
        <Cat :size="24" mood="happy" color="#ffab19" />
        <span class="sprite-name">Cat（猫）</span>
      </div>
      <div class="scratch-stage-select-card">
        <span class="stage-select-icon">🖼️</span>
        <div class="stage-select-info">
          <span class="stage-select-name">ステージ</span>
          <span class="stage-select-sub">背景を選ぶ場所</span>
        </div>
      </div>
    </div>
    <p>登場キャラや背景を選ぶ場所。最初は<strong>猫</strong>が選ばれているよ。</p>
  </div>
</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-cat
---

# 1. 猫を歩き回らせよう

最初からいる猫にブロックをつないで、画面中を走らせよう。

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

# 猫を前に進めよう

:: left ::

- **緑の旗**で動き始める
- 「ずっと」の中に「10歩動かす」を入れる
- 旗を押して、猫がどう動くか確かめよう

**改造してみよう：** 10歩を5歩や20歩に変えると速さはどう変わる？

:: right ::

<ScratchBlocks label="猫（Cat）を選んで作る" :scale="0.8">

```text
緑の旗が押されたとき
ずっと
  (10) 歩動かす
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を押して、猫が右端まで進んで止まるか確かめよう。</p>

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

# 壁で跳ね返り、歩くアニメーションにしよう

:: left ::

- 「もし端に着いたら、跳ね返る」で壁から戻る
- 「回転方法を左右のみ」で逆さまを防ぐ
- 向きを「75度」にして画面全体を走らせる
- 「次のコスチュームにする」で足を動かす

:: right ::

<ScratchBlocks label="猫（Cat）：歩き回るコード" :scale="0.75">

```text
緑の旗が押されたとき
回転方法を [左右のみ v] にする
(75) 度に向ける
ずっと
  (10) 歩動かす
  次のコスチュームにする
  もし端に着いたら、跳ね返る
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>角度を75度や60度に変えて、跳ね返る向きの違いを確かめよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-mouse
---

# 2. ネズミをマウスで動かそう

スプライトを追加して、マウスから逃げる動きを作ろう。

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

# ネズミをマウスに向けて動かす

:: left ::

- 右下のボタンから「**Mouse1**」を追加
- コードを書く相手が**ネズミ**か確認
- 「マウスのポインターへ向ける」
- 「6歩動かす」でマウスを追う

**改造してみよう：** 6歩を猫（10歩）と比べると？

:: right ::

<ScratchBlocks label="ネズミ（Mouse1）を選んで作る" :scale="0.8">

```text
緑の旗が押されたとき
ずっと
  (マウスのポインター v) へ向ける
  (6) 歩動かす
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>マウスや指を動かして、ネズミがついてくるか試そう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-collision
---

# 3. 当たり判定とゲームオーバー

猫に触れたかを「もし〜なら」で判定し、ゲームを止めよう。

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

# 猫に触れたらゲームを止める

:: left ::

- ネズミの「ずっと」の中に「もし〜なら」を入れる
- 調べるブロックの「＜Catに触れた＞」をはめる
- 「ゲームオーバー！」とセリフを言う
- 「すべてを止める」で全体の動きをストップ

:: right ::

<ScratchBlocks label="ネズミ（Mouse1）：当たり判定" :scale="0.72">

```text
緑の旗が押されたとき
ずっと
  (マウスのポインター v) へ向ける
  (6) 歩動かす
  もし &lt;[Cat v] に触れた&gt; なら
    [ゲームオーバー！] と (2) 秒言う
    すべてを止める
  end
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>ネズミを猫に近づけて、セリフが出て止まるか試そう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="shocked" color="#8d99a6" />
</div>

---
layout: two-cols-title
columns: is-6
color: white
align: l-lt-lt
margin: tight
---

:: title ::

# 旗を押したらスタート位置に戻す

:: left ::

## 猫：左上からスタート

<ScratchBlocks label="猫（Cat）：スタート位置を追加" :scale="0.7">

```text
緑の旗が押されたとき
x座標を (-150) 、y座標を (100) にする
回転方法を [左右のみ v] にする
(75) 度に向ける
ずっと
  (10) 歩動かす
  次のコスチュームにする
  もし端に着いたら、跳ね返る
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>捕まった後、もう一度旗を押して離れた位置から再開できるか確かめよう。</p>

:: right ::

## ネズミ：右下からスタート

<ScratchBlocks label="ネズミ（Mouse1）：スタート位置を追加" :scale="0.7">

```text
緑の旗が押されたとき
x座標を (150) 、y座標を (-100) にする
ずっと
  (マウスのポインター v) へ向ける
  (6) 歩動かす
  もし &lt;[Cat v] に触れた&gt; なら
    [ゲームオーバー！] と (2) 秒言う
    すべてを止める
  end
end
```

</ScratchBlocks>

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
  <div class="p-4 rounded bg-orange-100">✓ 猫が画面を歩き回る</div>
  <div class="p-4 rounded bg-green-100">✓ ネズミがマウスで逃げる</div>
  <div class="p-4 rounded bg-amber-100">✓ 触れたらストップ</div>
  <div class="p-4 rounded bg-yellow-100">✓ 旗で最初から再開できる</div>
</div>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="740px">

できたら、旗を押して何秒逃げ切れるか挑戦しよう！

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

<ul class="mission-list">
  <li>猫の歩数（速さ）を変えて難しくする</li>
  <li>猫の最初の向き（角度）を変えてみる</li>
  <li>ネズミの歩数を変えて逃げやすくする</li>
  <li>変えた場所と動きの違いを説明する</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

:: right ::

<ul class="mission-list">
  <li>ゲームオーバーのセリフを変える</li>
  <li>捕まったときにニャーと音を鳴らす</li>
  <li>背景やスプライトの見た目を変える</li>
</ul>

---
layout: top-title
color: white
---

:: title ::

# うまくいかないときは

:: content ::

<Admonition title="デバッグの合言葉" color="rose-light" custom="text-xl">

**1つ変えたら、すぐ旗から動かす。**

猫は動いてる？　コードはネズミに書いた？　「もし〜なら」は「ずっと」の中にある？

</Admonition>

困ったら、「どのブロックで、どう動かしたかったか」を先生や友だちに伝えよう。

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

Scratchはブラウザを閉じると作品が消えてしまうため、必ず保存しよう。<br/>
保存できたら、隣の人と画面を見せ合って1回遊んでみよう！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-reflection
---

# ふりかえり

旗・ずっと・動き・マウス操作・もし〜ならで、どんなゲームができた？

次回は、乱数・クローン・得点（変数）・メッセージを使って、<br/>「風船割りゲーム」を作ります！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>
