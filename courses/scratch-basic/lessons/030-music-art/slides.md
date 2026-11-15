---
specdojo:
  id: lsd-music-art
  type: project
  status: draft
  rulebook: edu-scratch:lsd-slidev-rulebook
  based_on:
    - lpl-music-art
theme: neversink
colorSchema: light
title: 音楽と図形のプログラミングアート
layout: cover
color: white
slide_info: false
info: |
  Scratchの「ペン拡張」と「音楽拡張」を組み合わせ、繰り返しと角度による正多角形や幾何学模様を描き、音と同期させる授業の投影スライド。
---

<!-- markdownlint-disable MD003 MD022 -->

# 音楽と図形のプログラミングアート

**第3回｜45分**

ペン拡張と音楽拡張を組み合わせて、<br/>幾何学模様を描き、音と動きが重なるアートを作ろう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

:: note ::

形を描く → 音を合わせる → 回転して模様にする。

---
layout: top-title-two-cols
color: white
---

:: title ::

## 今日のめあて

:: left ::

<SpeechBubble position="r" color="violet" shape="round" maxWidth="390px">

ペンと音楽を組み合わせて、**動くプログラミングアート**を作ろう。

</SpeechBubble>

:: right ::

<ul class="check-list">
  <li>三角形・六角形で角度の決まりを見つける</li>
  <li>線を描く動きに合わせて音が鳴る</li>
  <li>回転させて幾何学模様を作り、旗で再開できる</li>
</ul>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="excited" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-observe
---

## 完成見本でアートのしかけを見つけよう

<div class="text-xl mt-6">「線と音はどう重なっている？」「どんな図形が重なっている？」を言葉にしてみよう。</div>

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

## アートを見つけるヒント

:: left ::

### 線と音の重なり

<StickyNote color="orange-light" width="100%" title="観察 1">

音が鳴るタイミングはいつ？

</StickyNote>

- 線が1本引かれるたびに、音が鳴っているよ。

:: right ::

### 模様の重なり

<StickyNote color="green-light" width="100%" title="観察 2">

どんな形が集まっている？

</StickyNote>

- 正方形が少しずつ回転して、花のような模様になっているよ。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

## 今日使う4つの考え方

:: content ::

<div class="idea-grid">
  <div class="idea-card idea-pen">
    <h3>1. ペン拡張</h3>
    <p>画面に線を描き、開始時に前の描画をすべて消去する。</p>
  </div>
  <div class="idea-card idea-angle">
    <h3>2. 角度と繰り返し</h3>
    <p>曲がる角度と繰り返す回数を変え、形を比べる。</p>
  </div>
  <div class="idea-card idea-music">
    <h3>3. 音楽拡張</h3>
    <p>1辺を描く動きに合わせて音階やリズムを鳴らす。</p>
  </div>
  <div class="idea-card idea-pattern">
    <h3>4. 画面初期化と幾何学模様</h3>
    <p>外側の回転で模様を作り、旗で最初から再現する。</p>
  </div>
</div>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-pen
---

## 1. ペンで正方形を描こう

画面左下の「拡張機能」からペンを追加して、線で正方形を描いてみよう。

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

## ペン拡張を追加して1辺を描こう

:: left ::

- 左下の「**拡張機能**」からペンを追加する
- 「全部消す」と「ペンを下ろす」を置く
- 「100歩動かす」「90度回す」で1辺を描く

**試してみよう：** 100歩を50歩や150歩に変えると？

:: right ::

<ScratchBlocks label="ペン役のスプライト：1辺を描く" :scale="0.75">

```text
緑の旗が押されたとき
全部消す
ペンを下ろす
(100) 歩動かす
右に (90) 度回す
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を押して、画面に1本の直線が引かれてスプライトが下を向くか確かめよう。</p>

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

## 「4回繰り返す」で正方形を作ろう

:: left ::

- 1辺の動きを「4回繰り返す」で囲む
- 4回曲がると元の向きに戻る（90度×4＝360度）

**このあと変えて試す：** 三角形や六角形も作れるかな？

:: right ::

<ScratchBlocks label="正方形を描くコード" :scale="0.75">

```text
緑の旗が押されたとき
ペンを上げる
全部消す
x座標を (0) 、y座標を (0) にする
(90) 度に向ける
ペンを下ろす
(4) 回繰り返す
  (100) 歩動かす
  右に (90) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を押して、正方形が1つ描かれて元の位置に戻るか確かめよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: top-title
color: white
class: polygon-compare
---

:: title ::

## 変えて試す：三角形・六角形を作ろう

:: content ::

**全員で両方を描こう。** 回数と回す角度を予想して、旗で試そう。

| 図形     | 角数 | 回す角度 | 繰り返す回数 |
| -------- | ---- | -------- | ------------ |
| 正方形   | 4    | 90度     | 4回          |
| 正三角形 | ？   | ？度     | ？回         |
| 正六角形 | ？   | ？度     | ？回         |

回す角度と回数をかけると、何か決まりがあるかな？

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: top-title
color: white
class: polygon-compare
---

:: title ::

## 描いた結果を比べよう

:: content ::

| 図形     | 角数 | 回す角度 | 繰り返す回数 |
| -------- | ---- | -------- | ------------ |
| 正方形   | 4    | 90度     | 4回          |
| 正三角形 | 3    | 120度    | 3回          |
| 正六角形 | 6    | 60度     | 6回          |

1周すると360度。**回す角度＝360 ÷ 角数**、**回数＝角数**だね。

次は **4回・90度** に戻して音をつけよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-music
---

## 2. 線を描く動きに音を合わせよう

音楽拡張を追加して、辺を描くたびに音が鳴るようにしよう。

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

## 音符ブロックで描画と音を同期させよう

:: left ::

- 拡張機能から「**音楽**」を追加する
- 繰り返しの内側に「音符を鳴らす」を入れる
- 1辺描くたびに音が鳴り、線と音が合体！

**注意：** 音の長さは「0.25拍」などの短い音にしよう。

:: right ::

<ScratchBlocks label="線を描きながら音を鳴らす" :scale="0.72">

```text
緑の旗が押されたとき
ペンを上げる
全部消す
x座標を (0) 、y座標を (0) にする
(90) 度に向ける
ペンを下ろす
(4) 回繰り返す
  (100) 歩動かす
  (60) の音符を (0.25) 拍鳴らす
  右に (90) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を押して、角を曲がるたびに「ポーン」と4回音が鳴るか確かめよう。</p>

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

## 楽器や音色を変えてみよう

:: left ::

- 旗の直後に「楽器を〜にする」を置く
- ピアノやフルートなど好きな楽器を選ぼう
- ドラムのブロックでリズムにしてもOK！

**改造：** 音符の数字（60＝ド、62＝レ…）で高さが変わるよ。

:: right ::

<ScratchBlocks label="楽器を設定したコード" :scale="0.68">

```text
緑の旗が押されたとき
楽器を (1 v) にする
ペンを上げる
全部消す
x座標を (0) 、y座標を (0) にする
(90) 度に向ける
ペンを下ろす
(4) 回繰り返す
  (100) 歩動かす
  (60) の音符を (0.25) 拍鳴らす
  右に (90) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>楽器を変えて旗を押し、音色がどう変わるか聴き比べてみよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-pattern
---

## 3. 回転させて幾何学模様を作ろう

正方形全体を少しずつ回して、万華鏡のようなアート模様に発展させよう。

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

## 2重ループで回転させて模様にしよう

:: left ::

- 「4回繰り返す」を「10回繰り返す」で囲む
- 正方形を描いた後に「36度回す」を入れる
- 36度×10回＝360度で、花のように並ぶ！

**発見：** 内側で「正方形」、外側で「模様」を作るよ。

:: right ::

<ScratchBlocks label="回転して幾何学模様を作るコード" :scale="0.68">

```text
(10) 回繰り返す
  (4) 回繰り返す
    (100) 歩動かす
    (60) の音符を (0.25) 拍鳴らす
    右に (90) 度回す
  end
  右に (36) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗を押して、10個の正方形が回転しながら描かれて模様になるか確かめよう。</p>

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

## 旗を押したらリセットして最初から描く

:: left ::

- 旗の直後に「**初期化**」を置く
  - ペン上げ → 全部消す
  - 中央（x:0, y:0）・90度に向ける
  - 色・太さ・楽器を決めてペンを下ろす
- 途中で止めても、何度でも最初から描ける！

:: right ::

<ScratchBlocks label="画面初期化のコード" :scale="0.65">

```text
緑の旗が押されたとき
ペンを上げる
全部消す
x座標を (0) 、y座標を (0) にする
(90) 度に向ける
ペンの色を [#1e88e5] にする
ペンの太さを (2) にする
楽器を (1 v) にする
ペンを下ろす
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>赤の停止ボタンを押した後に旗を押し、毎回同じ位置から綺麗に描き直せるか確かめよう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

## ここまでできたら標準完成！

:: content ::

<div class="completion-grid grid grid-cols-2 gap-5 text-2xl mt-5">
  <div class="p-4 rounded bg-teal-100">✓ ペン拡張で正多角形を描けた</div>
  <div class="p-4 rounded bg-orange-100">✓ 線を描く動きと音が同期して鳴る</div>
  <div class="p-4 rounded bg-purple-100">✓ 回転して重なる幾何学模様を描けた</div>
  <div class="p-4 rounded bg-blue-100">✓ 旗を押したらリセットして再開できる</div>
</div>

<SpeechBubble position="t" color="teal" shape="round" maxWidth="740px">

目で見える図形と耳で聴く音がひとつになった、素敵なアートが完成したね！

</SpeechBubble>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

## 発展15分：ミッションに挑戦！

:: content ::

<ul class="mission-list">
  <li>1. 変数「角数」で、形を1か所で変える</li>
  <li>2. 大きく回して星形を描く</li>
  <li>3. 1辺ずつ色を変えて虹色にする</li>
  <li>4. 音の高さを増やしてメロディにする</li>
</ul>

まず1から。全部終えなくてもOK！ まだの人は基本制作を仕上げよう。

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

## ミッション1：変数「角数」で形を変える

:: left ::

- 猫に「このスプライトのみ」の変数 **角数** を作る
- 旗の初期化に「角数を4にする」を足す
- 内側の回数と角度を右の式にする

**挑戦：** 旗の下の4だけを3、6に変えると？

:: right ::

<ScratchBlocks label="初期化に追加／内側を置き換える" :scale="0.72">

```text
[角数 v] を (4) にする

(角数) 回繰り返す
  (100) 歩動かす
  (60) の音符を (0.25) 拍鳴らす
  右に ((360) / (角数)) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>外側の10回・36度と初期化は残し、旗で形を比べよう。</p>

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

## ミッション2：星形を描こう

:: left ::

- 内側だけ **5回・144度** にする
- 五角形の72度と比べてみよう
- 星は5回で合計720度回るよ

試したら、内側をミッション1の変数の式に戻そう。

:: right ::

<ScratchBlocks label="星形：内側を固定値に変える" :scale="0.75">

```text
(5) 回繰り返す
  (100) 歩動かす
  (60) の音符を (0.25) 拍鳴らす
  右に (144) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗で星が閉じるか確認。星の角度は360 ÷ 5とは違うね。</p>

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

## ミッション3：虹色の模様にしよう

:: left ::

- 内側に「ペンの色を10ずつ変える」を足す
- 1辺ごとに色が変わるよ
- 旗の下で最初のペンの色を決めておこう

**挑戦：** 10を5や20にすると？

:: right ::

<ScratchBlocks label="内側：1辺描いたら色を変える" :scale="0.72">

```text
(角数) 回繰り返す
  (100) 歩動かす
  ペンの色を (10) ずつ変える
  (60) の音符を (0.25) 拍鳴らす
  右に ((360) / (角数)) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>旗で色の変化を見よう。始め直しても同じ色から描けるかな？</p>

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

## ミッション4：少しずつ高くなるメロディ

:: left ::

- 変数 **音の高さ** を「このスプライトのみ」で作る
- 図形の描き始めに60にする
- 音符に変数を入れ、鳴らしたら2増やす

虹色のブロックも残してOK！

:: right ::

<ScratchBlocks label="外側の先頭で60／内側で2ずつ増やす" :scale="0.68">

```text
(10) 回繰り返す
  [音の高さ v] を (60) にする
  (角数) 回繰り返す
    (100) 歩動かす
    (音の高さ) の音符を (0.25) 拍鳴らす
    [音の高さ v] を (2) ずつ変える
    右に ((360) / (角数)) 度回す
  end
  右に (36) 度回す
end
```

</ScratchBlocks>

<p class="device-check">⚑ <strong>Scratch 3で実機で確かめる：</strong>1辺ごとに音が上がり、次の図形で60に戻るか聴こう。</p>

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="happy" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

## うまくいかないときは

:: content ::

<Admonition title="デバッグの合言葉" color="rose-light" custom="text-xl">

**形や音が崩れたら、数字と順番を見直そう。**

ペンは下りている？　内側の回数と角度は合っている？

正多角形は「360 ÷ 角数」、星は5回・144度。音の高さは図形ごとに60に戻そう。

</Admonition>

困ったら、「どんな形や音にしたいか」を先生や友だちに伝えよう。

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="shocked" color="#8d99a6" />
</div>

---
layout: top-title
color: white
---

:: title ::

## 作品を保存して、友だちと見せ合おう

:: content ::

1. 左上の「**ファイル**」メニューをクリック
2. 「**コンピューターに保存する**」を選ぶ
3. ファイル（`.sb3`）が保存できたか確認しよう

ブラウザを閉じる前に、作品を保存しよう。<br/>
保存できたら、隣の友だちに画面を見せて「どんな形にしたか」「どんな音にしたか」伝え合おう！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="lovestruck" color="#8d99a6" />
</div>

---
layout: section
color: white
class: section-slide section-reflection
---

## ふりかえり

三角形・四角形・六角形で、回す角度にはどんな決まりがあったかな？

形・色・音のどこを変え、どんな作品になったか伝えよう。

次回（第4回）は、カメラを使ってAIに自分の手を学習させる<br/>
「AIにじゃんけんを覚えさせよう！」に挑戦します！

<div class="teacher-cat" role="img" aria-label="案内役のねこ先生">
  <Cat :size="112" mood="blissful" color="#8d99a6" />
</div>
