---
layout: default
title: TG禿
description: 1103環境 TG禿のデッキ紹介(2026/12/01 構築)
deck: tg-hage
---
{% assign deck = site.data.decks[page.deck] %}

# TG禿

<p class="meta">1103環境 ／ <span class="nw">構築日 2026-12-01</span> ／ <span class="nw">最終更新 2026-12-15</span></p>

みなさんこんにちはtngです。

今日は私がよく使っているTGハゲを紹介します。<strong class="hl">大前提として、このデッキはすべての対面に対して微不利の紙束なので、まったくおすすめはしません</strong>。ただ、対面によって多彩な攻め味を使い分けて戦うことができ、攻め手や小テクがとにかくたくさんあるので、相手のデッキに合わせて狙うプランを変えて眼鏡クイクイできるし、意☆味☆不☆明なカードを使って嵌め倒したいというニーズには非常にマッチしているので、そういった好事家にはぜひ触って研究していただきたい。

## デッキレシピ

<img class="recipe-img" src="{{ '/assets/img/tg-hage-20261201.jpg' | relative_url }}" alt="TG禿 デッキレシピ(メイン40・EX15・サイド15)">

## デッキコンセプト

元ネタは古の時代に某王国の動画で使われていたアレ。

### メインプラン：幻想召喚師を絡めた展開

王道は幻想召喚師（通称ハゲ）を絡めた展開で、基本的な勝ち筋はガイアドレイクによるビートダウン、ヴァルバロイドやサイバーツインを絡めたワンキル、ナチュルエクストリオ＋ゼンマイスターによる封殺の3パターンに大別される。

特にガイアドレイクは代行天使やジャンド、暗黒界みたいな展開系のデッキに強く、基本的に出てさえしまえばメインギミックで越えられないのが強い。（トリシューラとミラフォ激流にだけ気を付けよう）

逆にハイビート系の罠が厚いデッキに対しては、偵察者で粘りながらナチュルパルキオンやナチュルエクストリオ＋ゼンマイスターで罠の封殺を狙うことになる。

<strong class="hl">このガイアドレイクと大型ナチュルの相性補完がこのデッキの肝になっている。</strong>
前者に対応するために攻撃反応を入れるとパルキオンが重くなり、後者に対応するためにスノーマンなどを入れるとガイアドレイクが重たくなるという関係になっているため、安易な対策を許さず、その偏りをうまく突いて噛み合わせることによって相手の札を腐らせて勝つというのがコンセプトになっている。

### サブプラン：TG・偵察者からの展開

サブプランとしてTG展開によるトリシューラや、偵察者を使ったショックルーラー展開等でも攻められる。
召喚権を使うモンスターばかりで速度の出にくいこのデッキにとっては、クイックや暗黒界に対して序盤でこれらの成立を目指すことが勝ちに直結し得るため、非常に重要なプランになる。

### ハゲとTGの役割分担

召喚権を使うモンスターばかりなため、TGがいないとシンプルに手数が足りないことが多い。一般に裏守備は殴ってもいいことがなく、除去の的になりやすいという側面があるが、TGが入っていることで裏守備を効果破壊するのを躊躇わせるというところが大きな利点になっている。

一方でカオスポッドの存在がTGが苦手とするメロウガイストに裏目を発生させられるようになっていて、相互に補完する関係にある。こういった<strong class="hl">裏守備の読みを相手に強要して思考リソースを削ぐことも、このデッキの魅力の一つ</strong>になっている。

## 採用カード

### メインデッキ(40枚)

#### このデッキの核となる3枚

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/gensou-shoukanshi.jpg' | relative_url }}" alt="幻想召喚師">

#### 幻想召喚師（3枚）

デッキの主役。すべての元凶。通称ハゲ。

相手ターンにめくれるとガイアドレイクしか選択肢がなくなってしまうので、自分ターンに開けることを心掛けたほうがいい。ガイアドレイクが奈落を踏んでほしくないときはうまく殴って貰うことも大事。

融合体を出した後の本体を有効活用できないと簡単にアド損してしまうので、ランク3やレベル5シンクロが出せるようにワーウルフやストライカーを残してめくることを意識したい。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/chaos-pod.jpg' | relative_url }}" alt="カオスポッド">

#### カオスポッド（2枚）

第二の主役。後述するカオスインフィニティと組み合わせると<strong class="hl">“フリーチェーンの全体デッキバウンス（通称：カオポインフィニティ）”</strong>という、現代でもあり得ないほどの妨害能力を持つ。このカードのおかげでカラクリや六武衆の先行展開を返せることがままある。また、TGやクリッターがもらうと重たいメロウガイストに裏目を発生させるカードでもあるので、デッキに入っていることで価値がある側面もある。

謙虚を打ったターンには何も出ないので注意（逆に相手が謙虚を打ったらチャンス）。

強いんだけど攻めるときに手札にあると荷物になるし、カオスポッドからカオスポッドがめくれるといつまでたっても攻められなくなってしまうので、2枚の採用。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/chaos-infinity.jpg' | relative_url }}" alt="カオス・インフィニティ">

#### カオス・インフィニティ（3枚）

このデッキで一番大事なカード。さまざまなカードとシナジーする。このカードの使い方が勝敗を左右すると言っても過言ではない。

偵察者と併せるとショックルーラー、カオスポッドと併せると除去＋多面展開、ハゲと併せるとそのまま融合体が出せる。先伏せしておくと何もない場からいきなり融合体やショックルーラーを叩き込むことができるが、仕事をせずに割られてしまうとさまざまなカードがパワーダウンするので、伏せるタイミングが難しいカードでもある。

相手のモンスターも攻撃表示にするため、ライフ押し込みにも使える。ガチガチガンテツをヴァルバロイドで2回殴っていきなり勝ったりする。

チェーン2以降に打つことでグランエルアインへの奈落を避けるのはもちろんのこと、リバースモンスターを同時発動させてチェーンを組むことで、奈落や警告を避けながら各種融合体を着地させられたり、バトルフェイズに打つことでエフェクト・ヴェーラー避けをしたり、ミラーフォースがあるかどうかお伺いを立てられたり、そういった細かい技が光るカードでもある。

場に守備表示モンスターがいないと打てないので注意。
</div>

#### その他の採用カード

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/hakamori-teisatsusha.jpg' | relative_url }}" alt="">

#### 墓守の偵察者（3枚）

準レギュラー。守備2000でハイビートに強い。

このデッキではジャンドや暗黒界相手にショックルーラーを立てる役割と、ハイビート相手にスキを見てナチュルエクストリオ＋ゼンマイスターを決めに行く役割の2つを担っている。3枚採用。だぶついても一応カオスポッドでデッキに返すという技がある。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/kikouhei-granel-a.jpg' | relative_url }}" alt="機皇兵グランエル・アイン">

#### 機皇兵グランエル・アイン（2枚）

召喚時に相手モンスターの攻撃力を半減する能力を持つので、単体で攻撃力3200までのモンスター（シエンやクリスティアなど）を超えることができる。素引きしてもそこそこやれるのがいいところ。

地属性なのでストライカーと一緒にパルキオンになることができる。奈落に落ちるとカオスインフィニティが腐るので2枚の採用。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/critter.jpg' | relative_url }}" alt="">

#### クリッター（1枚）

リバースモンスターとの相性が良く、そのすべてをサーチ可能なので採用。ハゲやカオポ、サイド後はサイドカードを持ってくるのが主な役割。ハゲでサクると地味にアドが取れる。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/destructotron.jpg' | relative_url }}" alt="">

#### ディストラクター（1枚）

対ビートの破壊神。突然飛んできて泡を吹いて倒れるデュエリスト多数。

謙虚等で一度でも見えると相手にブラフを許さないので、罠が重たいこのデッキにとっては存在そのものが価値。ブレイカーと違い、カオスポッドから捲れても仕事をするところが偉い。一方でサイド後の永続プランに無力というお茶目な一面もある。

エンドフェイズに自壊するためパルキオンにしたり、ランク4にしたり、ハゲの餌にしたりとなにかしら処理する必要がある。
</div>

<div class="card-feature multi" markdown="1">
<img src="{{ '/assets/cards/tg-hage/tg-striker.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/tg-warwolf.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/tg-rush-rhino.jpg' | relative_url }}" alt="">

#### TG3種（ストライカー3枚・ワーウルフ2枚・ラッシュライノ1枚）

カオスインフィニティのグランエルアイン着地に合わせてワーウルフが展開できるので、ハゲと併せてランク3＋融合体に行けたり、グランエルアインへの奈落を誘ってからハゲのリリース先を確保できたり、カオポの弾を増やせたりするということは覚えておきたい。

ラッシュライノがいないと上級を展開するまでハイビートに殴られ続けるため、殴り返しのために一枚は入れておきたい。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/pot-of-duality.jpg' | relative_url }}" alt="">

#### 強欲で謙虚な壺（3枚）

モンスターを伏せて戦うコンボデッキなので3投。

謙虚でTGを拾ってリバモンを伏せたり、リバモンを拾ってTGを伏せるとアドが取れたりすることもある。特にカオスポッドやディストラクターなどを見せて加えるとかなりの圧がある。このデッキだと謙虚で拾って無難なカードはモンスター全般とカオスインフィニティ、かかしあたり。
</div>

<div class="card-feature multi" markdown="1">
<img src="{{ '/assets/cards/tg-hage/cyclone.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/monster-reborn.jpg' | relative_url }}" alt="">

#### サイクロン（2枚）と死者蘇生（1枚）

永続に弱いので義務。手数がないため蘇生は必須。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/creature-swap.jpg' | relative_url }}" alt="">

#### 強制転移（2枚）

TGやクリッターとのシナジーは言わずもがな。

それだけではなく、ディストラクターを送り付けると相手の場で自害したり、ハゲを送り付けるとなぜかリリースまでは処理するため2面取れたりする。（対面によってはメカザウルスやアドレイションが出てきてびっくりすることもある。）
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/solemn-warning.jpg' | relative_url }}" alt="">

#### 神の警告（2枚）

対ガイアドレイクの最終兵器こと氷結界の龍トリシューラさえ許さなければ勝てるため2枚。

でもライフきついのでデモチェのほうがいいかもしれない。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/scrap-iron-scarecrow.jpg' | relative_url }}" alt="">

#### くず鉄のかかし（2枚）

このデッキは1枚で機能しないカードが多い紙束なので、とにかく時間を稼いでパーツを集める必要がある。という意味で最適のカード。

ハゲを生き残らせるためだけにミラーフォースや奈落を切るのは馬鹿らしいため、かかしがあると非常に安心できる。多面展開を強要するので、カオスポッドやヴァルバロイド、つり天井との相性も良い。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/tsuritenjou.jpg' | relative_url }}" alt="">

#### つり天井（1枚）

裏守備を置いたまま全体除去がしたいので、激流葬ではなくこちらが入っています。
</div>

<div class="card-feature multi" markdown="1">
<img src="{{ '/assets/cards/tg-hage/bottomless-trap-hole.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/dimensional-prison.jpg' | relative_url }}" alt="">

#### 奈落の落とし穴（1枚）と次元幽閉（1枚）

なんとなく散らしている。自由枠。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/seven-tools.jpg' | relative_url }}" alt="">

#### 盗賊の七つ道具（2枚）

カオスインフィニティに飛んでくる警告や七つ道具に当てたい。
</div>

<div class="card-feature multi" markdown="1">
<img src="{{ '/assets/cards/tg-hage/mirror-force.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/dark-hole.jpg' | relative_url }}" alt="">

#### 聖なるバリア －ミラーフォース－（1枚）とブラック・ホール（1枚）

自由枠。デッキが弱いのでこういうカードがないとアドが取れない。

かかしとは相性〇。
</div>


### エクストラデッキ(15枚)

#### 融合体

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/gaia-drake.jpg' | relative_url }}" alt="地天の騎士ガイアドレイク">

#### 地天の騎士ガイアドレイク（2枚）

ハゲから出して安牌なモンスター代表。自身の破壊耐性によりハゲのずさんな召喚からも身を守ることができるため、相手ターンにカオスインフィニティハゲをした場合の唯一の選択肢。トリシューラ以外のモンスターの効果を受けない、と言っても過言ではない。

<strong class="hl">代行やジャンド、暗黒界あたりはメインギミックでこのカードに対する回答がほとんどない</strong>ため、通せば大体勝てる。（代行は聖槍＋ヒュペやオネストなど。暗黒界はスキルドレイン＋グラファなど。）

逆に罠が厚くグランモールや女アサイなどが入っているラギアに対しては防御がペラペラなので、そういった対面ではそもそも別の融合体を使うことを意識したほうが良い。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/barbaroid.jpg' | relative_url }}" alt="極戦機王ヴァルバロイド">

#### 極戦機王ヴァルバロイド（1枚）

<strong class="hl">相手の場にモンスターが2体いれば勝つと書いてあります。</strong>

カオスインフィニティから出す場合には相手のモンスターはすべて攻撃表示なので、2回殴るとライフをかなりがっつり持っていける。ジャンドが伏せているライコウ等はハゲと同時にめくった場合はターンプレイヤーチェーン順の関係でヴァルバロイドには当たらないので、ハゲのリリース対象がなくならないよう気を付けて出せばカモれる。

地味に破壊したモンスターの永久効果無効がついているので、水シンクロの黄泉ガンナーを殴ればそのまま墓地で永久に効果が無効になって帰らぬ人になったりする。チェーンの関係でリバース効果は当たってしまうので注意。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/cyber-twin-dragon.jpg' | relative_url }}" alt="サイバー・ツイン・ドラゴン">

#### サイバー・ツイン・ドラゴン（1枚）

<strong class="hl">相手の場にモンスターがいなければ勝つと書いてあります。</strong>

サイバーツイン＋ハゲ＋グランエルアインでちょうど8000。ハゲをアシッドやライブラリアンに変換していてもワンキルできるので、なめている相手はこれで突然破壊しよう。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/naturia-exterio.jpg' | relative_url }}" alt="ナチュル・エクストリオ">

#### ナチュル・エクストリオ（1枚）

出た瞬間から魔法罠を封殺できます。ガイアドレイクが出てくると思って罠をがめているとこいつが出てきて泡を吹いて倒れることになる。

主な使い道は、ヴァルバロイドやサイバーツインを着地させてワンキルするときに攻撃・召喚反応罠を封殺する使い道と、ゼンマイスターで一度裏側守備表示にすることで定着を狙う場合との2つがあって、対ハイビートでは後者を狙っていくことになる。スノーマンをはじめとするリバモンに強いガイアドレイクとは相性補完が取れており、この2体を真面目に対応するのは難しい。
</div>

#### エクシーズ

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/no16-shock-ruler.jpg' | relative_url }}" alt="">

#### No.16 色の支配者ショック・ルーラー（1枚）

暗黒界やジャンド相手のフィニッシャー。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/zenmaister.jpg' | relative_url }}" alt="発条機甲ゼンマイスター">

#### 発条機甲ゼンマイスター（1枚）

巷ではガジェットにおいて、割拠御前が貼られていても出せるというステータス面だけが見出されているが、このデッキにおいては<strong class="hl">エクストリオを定着させたり、ハゲを無理やり使いまわしたりする唯一無二の役割</strong>がある。

これによってメインデッキに亜空間物質転送装置のようなハゲ前提のカードを積まずに済むため、このアーキタイプを一段引き上げている立役者と言える。ハゲのためのオリカと言っても過言ではない。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/no30-acid-golem.jpg' | relative_url }}" alt="">

#### No.30 破滅のアシッド・ゴーレム（1枚）

デッキ全体がスキルドレインに弱いので、HEROや暗黒界などスキドレプランをとってくる相手全般に重宝する。

<strong class="hl">「2ターン後に強制転移で送り付けると勝つ」と書いてある。</strong>
</div>

#### シンクロ

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/naturia-barkion.jpg' | relative_url }}" alt="">

#### ナチュル・パルキオン（1枚）

対ビートの攻め手その２。

こいつが各種罠への圧力をかけるので、ガイアドレイクを通しやすくなるという関係にある。
</div>

<div class="card-feature" markdown="1">
<img src="{{ '/assets/cards/tg-hage/trishula.jpg' | relative_url }}" alt="">

#### 氷結界の龍 トリシューラ（1枚）

昨日の敵は今日の味方。

ストライカーワーウルフ＋レベル4で出すフィニッシャー。

ディストラクターが絡まった時は凶悪この上ない。
</div>

<div class="card-feature multi" markdown="1">
<img src="{{ '/assets/cards/tg-hage/brionac.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/aoj-catastor.jpg' | relative_url }}" alt="">

#### 氷結界の龍 ブリューナク（1枚）とA・O・J カタストル（1枚）

あんまり出さないけどそれぞれ役割があるので。
</div>

#### そのほか自由枠

<div class="card-feature multi" markdown="1">
<img src="{{ '/assets/cards/tg-hage/naturia-beast.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/tg-wonder-magician.jpg' | relative_url }}" alt="">
<img src="{{ '/assets/cards/tg-hage/tg-hyper-librarian.jpg' | relative_url }}" alt="">

#### ナチュル・ビースト・TGワンダー・マジシャン・TGハイパー・ライブラリアン（各1枚）

ランク4のホープやメロウガイスト、パルキオン2枚目が欲しい時があるので入れ替えるという手もある。

<img class="neuron" src="{{ '/assets/neuron/hope.jpg' | relative_url }}" alt="No.39 希望皇ホープ">
<img class="neuron" src="{{ '/assets/neuron/mellow-gaist.jpg' | relative_url }}" alt="イビリチュア・メロウガイスト">
</div>

## 採用を検討したカード

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/black-garden.jpg' | relative_url }}" alt="ブラック・ガーデン">

#### ブラック・ガーデン

ハゲ、カオポ、ストライカーが攻撃力800、ディストラクター・グランエルアインが攻撃力1600のため、運命かと思った。

弱くはないけど、二枚目の蘇生みたいな使い心地のためOut。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/psychic-witch.jpg' | relative_url }}" alt="静寂のサイコウィッチ">

#### 静寂のサイコウィッチ

ディストラクターを呼べる地属性★３。

効果破壊されたときの誘発がリバモンと相性いいなと思ったけど、簡単にタイミングを逃すため解雇。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/solemn-judgment.jpg' | relative_url }}" alt="神の宣告">

#### 神の宣告

ライフが重たく、攻めに使うという観点では七つで十分なこともあり解雇。
</div>

<div class="card-feature has-neuron" markdown="1">
<img class="neuron" src="{{ '/assets/neuron/book-of-moon.jpg' | relative_url }}" alt="月の書">

#### 月の書

理論上はハゲの融合体を定着させたりリバース使いまわしたり弱くはないはずなんだけど、妨害としてみた時にあまりにも下級に打点がなく、殴り返しが難しいゆえによくアド損するため解雇。
</div>

## 対面の有利不利

全体的にガイアドレイクの通りに依存しているところが大きい。

カオスポッドがメインから入っている都合、メイン戦で不利なデッキはそんなにいない。（デッキが弱いので全体的に微不利ではあるが、戦いやすいかどうかという観点でみてます）

◎有利 〇やや有利 □五分 ▲やや不利 ×不利

### ラギア

<p class="rating"><span class="nw">メイン戦 <b>□</b></span> ／ <span class="nw">サイド後 <b>▲</b></span></p>

かかしや偵察者、TGを使って粘りながらモンスターを並べさせ、豊富な全体除去を当てていくようなたたかい方になる。

とにかくゆっくり戦うことが大事で、大ぶりな動きをするとすぐに返されてアドを失ってしまう。

全除去をケアしてくる相手に対してはもらった時間を使ってカードをそろえることで、エクストリオやパルキオン、ディストラクターを通せる確率が上がる。ライオウやブレイカーを上手に使われると辛いので、小型はグランエルアインやラッシュライノのようなカードでちょっとずつ戦闘破壊していく（罠を踏んでいく）意識が大事。

スキドレや弾圧にサイクロンを合わせないと簡単に負けられる。

サイド後は聖杯が入って罠が薄くなりがちなので、かえってガイアドレイクが通しやすかったりする、が、リバモン対策がもろにあたってきつい。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：警告、カオポ

**サイド後入れたいカード**：聖槍、砂塵、グレイブスクワーマー、ゴーズ等

</div>

### 代行天使

<p class="rating"><span class="nw">メイン戦 <b>〇</b></span> ／ <span class="nw">サイド後 <b>〇</b></span></p>

カオスポッドもガイアドレイクも通りがいいので、戦いやすく、ヒュペクリスの返しに強制転移が刺さることも多いため基本的には有利と考えていい。トリシューラとオネスト、突然のワンキルに気を付けておけば問題はない。

トリシューラを出されないよう、ヒュペやエクシーズ体は無視して小型をつぶしていく意識が大事。ガチガチに時間稼ぎをされると負けにつながるため、ガイアドレイクをだしたら早めにたたみたい。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：攻撃反応、偵察者

**サイド後入れたいカード**：ダストシュート、昇天、聖槍など

</div>

### HERO

<p class="rating"><span class="nw">メイン戦 <b>×</b></span> ／ <span class="nw">サイド後 <b>×</b></span></p>

絶望的。かかしや七つがRやエアーマンに弱いというところと、サイド後のスキドレ割拠が絶望的に重たいというのが原因。超融合やオネストがあるためにエクストリオで簡単に止まらないため、本当に勝ち目がない。

相手が絶望的に事故っていることに期待して、ショック魔法宣言やワンキルで突っ込むほうが分がいいのかもしれない。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：警告、カオポ、強制転移、つり天井

**サイド後入れたいカード**：聖槍、砂塵、グレイブスクワーマー、ゴーズ、DDクロウ、ライオウ等

</div>

### 六武衆

<p class="rating"><span class="nw">メイン戦 <b>〇</b></span> ／ <span class="nw">サイド後 <b>□</b></span></p>

突然のワンキルとサイド後の割拠とヤイチに気を付ければ戦いやすい部類。

罠はHEROよりは薄いので、ガイアドレイクでも戦えることがある。中途半端に展開させてカオスポッドやつり天井で嵌めることが大事。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：強制転移、攻撃反応

**サイド後入れたいカード**：砂塵、聖槍

</div>

### ジャンド

<p class="rating"><span class="nw">メイン戦 <b>□</b></span> ／ <span class="nw">サイド後 <b>□</b></span></p>

クイック相手は不利。デブリ相手は有利と思われる。

クイック相手にする際は、後手はカオポ＋カオスインフィニティをうまく当てることが大事。ゴーズがいないとみてさっさとワンキルしてしまったほうが良いことも多い。

デブリ相手にはガイアドレイクにライコウやソーサラーが当たらないこともあってかなり有利に戦える。

両対面ともショックルーラーの刺さりがいいので、積極的に狙っていくといいことがある。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：奈落、ミラーフォース、転移、七つサイク（対クイック）

**サイド後入れたいカード**：DDクロウ、ダストシュート、昇天、連鎖除外、ライオウなど

</div>

### TGガジェット

<p class="rating"><span class="nw">メイン戦 <b>▲</b></span> ／ <span class="nw">サイド後 <b>×</b></span></p>

戦闘破壊でアドが取れず、手札から突然トリシューラが飛んできて、罠も永続もうるさいので結構面倒。

かかしがあるとガジェに除去を吐かずにモンスターを守れるので大事。隙を見てヴァルバロイドで粉砕するのが吉。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：奈落、ミラフォ幽閉、転移、カオスポッド

**サイド後入れたいカード**：砂塵、聖槍、ライオウ、畳返しなど

</div>

### カラクリ

<p class="rating"><span class="nw">メイン戦 <b>〇</b></span> ／ <span class="nw">サイド後 <b>〇</b></span></p>

カオスポッドでアドを取りやすいうえ、ガイアドレイクに対する回答も少なく有利に戦える。

ランドオルスで詰む場面が多いので、早めにガイアドレイクを立てることを意識したい。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：ディストラクター、転移、偵察者

**サイド後入れたいカード**：砂塵、聖槍、ダストシュート、ライオウなど

</div>

### 暗黒界

<p class="rating"><span class="nw">メイン戦 <b>□</b></span> ／ <span class="nw">サイド後 <b>□</b></span></p>

回り始める前にガイアドレイクやショックルーラーにアクセスするか、ワンキルしてしまわないと厳しい。

転移でグラファを奪えると相手側が攻め手不足になることもある。

特にサイド後は魔デッキでも破壊されてしまうので注意が必要。

<div class="side-plan" markdown="1">

**サイド後抜きたいカード**：かかし、ミラフォ、つり天井、ブラホ

**サイド後入れたいカード**：砂塵、DDクロウ、ダストシュートなど

</div>

## 改善点・今後

みんなもハゲを使おう！
