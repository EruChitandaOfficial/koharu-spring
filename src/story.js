"use strict";
// 原创文字按 CC BY 4.0 授权。日文对应各录音的朗读稿，音频授权另见 VOICE.md。
const dialogue = {
  meet: {
    zh: "早上好，我叫朝仓小春。请多关照。",
    ja: "おはよう。わたし、あさくら、こはる。よろしくね。",
    file: "assets/voice/meet.wav",
  },
  entrance: {
    zh: "水野同学，今天开学典礼，体育馆从哪边进呀？",
    ja: "水野さん、今日の始業式、体育館ってどっちから入るの？",
    file: "assets/voice/entrance.wav",
  },
  yes: {
    zh: "嗯，那就拜托你带路啦。",
    ja: "うん、じゃあ、道案内、お願いね。",
    file: "assets/voice/yes.wav",
  },
  lost: {
    zh: "太好了。这样就算迷了路，也有伴了。",
    ja: "よかった。これで、迷子になっても二人だね。",
    file: "assets/voice/lost.wav",
  },
  left: {
    zh: "等一下，往左走。啊……怎么变成我带路了？",
    ja: "待って、左だよ。あれ、私が案内してるね。",
    file: "assets/voice/left.wav",
  },
  rescue: {
    zh: "那边是音乐教室哦。……看来咱们迷不了路了。",
    ja: "そっちは音楽室だよ。これじゃ、迷子になれないね。",
    file: "assets/voice/rescue.wav",
  },
  equipment: {
    zh: "昨天帮摄影部搬东西，来回走了两趟。",
    ja: "昨日、写真部の荷物を運ぶのに、ここ、二往復したの。",
    file: "assets/voice/equipment.wav",
  },
  shadow: {
    zh: "你看。这扇窗的影子，跟你画的一模一样。",
    ja: "ほら、この窓の影。水野さんが描いたのと、そっくり。",
    file: "assets/voice/shadow.wav",
  },
  mapmaker: {
    zh: "我头一回见有人画地图，连影子也画。就想跟你聊两句。",
    ja: "地図に影まで描く子、初めて見たから。ちょっと、話してみたくて。",
    file: "assets/voice/mapmaker.wav",
  },
  turn: {
    zh: "诶？那我要是一直没回头呢？",
    ja: "えっ、じゃあ、私がずっと振り向かなかったら？",
    file: "assets/voice/turn.wav",
  },
  signal: {
    zh: "那就说好了。敲两下，就是想找我说话。",
    ja: "じゃあ、二回トントンってしたら、おしゃべりしたいって合図ね。",
    file: "assets/voice/signal.wav",
  },
  quiz: {
    zh: "好啊。那我也装作不知道。",
    ja: "いいよ。じゃあ、私も知らないふりするね。",
    file: "assets/voice/quiz.wav",
  },
  nickname: {
    zh: "我叫朝仓小春。都第二遍了，叫小春就行啦。",
    ja: "朝倉こはるです。二回目だから、こはるでいいよ。",
    file: "assets/voice/nickname.wav",
  },
  early: {
    zh: "咦，九点半才集合？现在才九点呀。",
    ja: "あれ、九時半に集合？まだ九時だよ。",
    file: "assets/voice/early.wav",
  },
  sleeve: {
    zh: "早知道，刚才就晚点儿再拉你袖子了。",
    ja: "もうちょっと、袖を引っ張るの、待てばよかったな。",
    file: "assets/voice/sleeve.wav",
  },
  detour: {
    zh: "早知道就再陪你迷一会儿路了。",
    ja: "もうちょっと、一緒に迷ってもよかったね。",
    file: "assets/voice/detour.wav",
  },
  flower: {
    zh: "你看，窗台上那朵樱花。走近了才发现是纸折的。",
    ja: "見て、窓辺の桜。近くで見たら、折り紙だったんだね。",
    file: "assets/voice/flower.wav",
  },
  teach: {
    zh: "我也会折哦。午休的时候，教你折一朵吧？",
    ja: "私も折れるよ。お昼休みに、折り方、教えてあげようか？",
    file: "assets/voice/teach.wav",
  },
  dont: {
    zh: "等一下。刚才那块影子，你也要擦掉吗？",
    ja: "待って。さっきの影も、消しちゃうの？",
    file: "assets/voice/dont.wav",
  },
  copy: {
    zh: "那……我这份就留着吧。入口我已经记住了。",
    ja: "じゃあ、私のは、このままでいいよ。入り口はもう覚えたし。",
    file: "assets/voice/copy.wav",
  },
  heard: {
    zh: "听见啦，两下。怎么了？",
    ja: "聞こえたよ。トントンって。どうしたの？",
    file: "assets/voice/heard.wav",
  },
  called: {
    zh: "嗯？……你真的叫我小春了呀。",
    ja: "なあに？ちゃんと、小春って呼んでくれたね。",
    file: "assets/voice/called.wav",
  },
  first: {
    zh: "给。第一朵先送你。第二朵嘛……你自己试试？",
    ja: "はい。一つ目はあげる。二つ目は、自分で折ってみる？",
    file: "assets/voice/first.wav",
  },
  pencil: {
    zh: "行啊。不过，这回换我来画。",
    ja: "いいよ。でも、今度は私が描くね。",
    file: "assets/voice/pencil.wav",
  },

  rightroom: {
    zh: "咦，水野同学？今天往右拐就对啦。",
    ja: "あれ、水野さん？　今日は右で正解だよ。",
    file: "assets/voice/rightroom.wav",
  },
  door: {
    zh: "啊，门先别关，能帮我扶一下吗？",
    ja: "あっ、ドア、そのまま、ちょっと押さえててくれる？",
    file: "assets/voice/door.wav",
  },
  lower: {
    zh: "来，从这儿看。再蹲低一点点。",
    ja: "ほら、ここから見て。もうちょっとだけ、しゃがんで。",
    file: "assets/voice/lower.wav",
  },
  assignment: {
    zh: "摄影部今天的题目是「春天」。有个条件。",
    ja: "今日の写真部のお題は、春。条件が、一つあってね。",
    file: "assets/voice/assignment.wav",
  },
  except: {
    zh: "不许拍樱花。",
    ja: "桜は、撮っちゃだめなんだって。",
    file: "assets/voice/except.wav",
  },
  piano: {
    zh: "钢琴呀。题目都想好了，叫《三角钢琴》。",
    ja: "ピアノだよ。タイトルだって決めてあるもん。グランドピアノ。",
    file: "assets/voice/piano.wav",
  },
  count: {
    zh: "别数啦。好歹先听我解释一下嘛。",
    ja: "数えないでよ。ちょっとぐらい、言い訳させて。",
    file: "assets/voice/count.wav",
  },
  senior: {
    zh: "……你说，学姐会信吗？",
    ja: "これ、先輩に通じるかなあ。",
    file: "assets/voice/senior.wav",
  },
  defense: {
    zh: "我拍的是钢琴。樱花是自己跑进来的。",
    ja: "私が撮ったのはピアノ。桜は勝手に写り込んだの。",
    file: "assets/voice/defense.wav",
  },
  idea: {
    zh: "那，换作水野同学，你会拍什么？樱花除外哦。",
    ja: "じゃあ、水野さんなら何撮る？　桜は、なしね。",
    file: "assets/voice/idea.wav",
  },
  book: {
    zh: "借我看看。哇，一松手就合上了。",
    ja: "ちょっと貸して。わっ、手を離すと閉じちゃう。",
    file: "assets/voice/book.wav",
  },
  cue: {
    zh: "我数到三你就松手哦。一、二……啊，等一下！",
    ja: "三つ数えたら、手を離してね。いち、に、あっ、待って！",
    file: "assets/voice/cue.wav",
  },
  pages: {
    zh: "拍到了。两边的书页都还浮在半空呢。",
    ja: "撮れた。両方のページが、まだ浮いてる。",
    file: "assets/voice/pages.wav",
  },
  shoes: {
    zh: "我的室内鞋？你看这儿，都蹭黑了。",
    ja: "私の上履き？　ほら、ここ、真っ黒だよ。",
    file: "assets/voice/shoes.wav",
  },
  grade: {
    zh: "等一下！我鞋后跟上还写着一年三班呢。",
    ja: "あっ、待って！　かかとのとこ、まだ一年三組のままだ。",
    file: "assets/voice/grade.wav",
  },
  promoted: {
    zh: "嗯。这样我的鞋也升上二年级了。",
    ja: "うん。これで、私の上履きも二年生。",
    file: "assets/voice/promoted.wav",
  },
  favorite: {
    zh: "这两张，水野同学更喜欢哪张？",
    ja: "この二枚、水野さんはどっちが好き？",
    file: "assets/voice/favorite.wav",
  },
  knew: {
    zh: "看吧！……咦，你刚才可没这么说。",
    ja: "でしょ？　あれ、さっきと話が違わない？",
    file: "assets/voice/knew.wav",
  },
  april: {
    zh: "嗯。说到四月，确实是这张更像。",
    ja: "うん。四月っぽいのは、確かにこっちだね。",
    file: "assets/voice/april.wav",
  },
  space: {
    zh: "那……你们校刊上，有地方放这架钢琴吗？",
    ja: "じゃあ、校内誌に、このピアノを載せる場所、ないかな？",
    file: "assets/voice/space.wav",
  },
  again: {
    zh: "不过，钢琴那张……你能再看一眼吗？",
    ja: "でも、ピアノのほう、もう一回だけ見てくれる？",
    file: "assets/voice/again.wav",
  },
  keys: {
    zh: "这么小呀？那你可得把琴键画上哦。",
    ja: "そんなに小さいの？　じゃあ、鍵盤はちゃんと描いてね。",
    file: "assets/voice/keys.wav",
  },
};
// 对话以玩家「水野澪」的第一人称展开。前三次选择分别影响带路、称呼和午休。
const options = [
  ["东门吧。我带你去。", "糟了，我没标入口。一起找找？"],
  ["我也想跟你打招呼，就等你回头了。", "换我问一个知道答案的问题，行吗？"],
  ["回去看看窗台上那朵樱花？", "能帮我看看，地图还有哪儿要改吗？"],
  ["所以，你拍的是什么？", "我数数啊。一朵，两朵……"],
  ["拍我这本老是合上的新课本。", "拍咱俩的室内鞋，摆在一起。"],
  ["我喜欢钢琴那张。", "我喜欢后拍的这张。"],
];

const recapLabels = [
  ["带路去东门", "一起找入口"],
  ["敲两下椅背", "叫她小春"],
  ["折一朵樱花", "补一段路线"],
];
const endings = [
  ["三角钢琴", "我画完最后一根黑键。她接过铅笔，在琴盖上点了三朵小花。"],
  ["七毫米的春天", "格子里挤不下整棵树。我留了一枝，伸到格子外头。她说这次不用擦。"],
];
const lunchTails = [
  "第二朵怎么也折不平。我把它夹进速写本，想借着书的分量压一压。",
  "她画到岔路口，特意往右拐了一小截，又掉了个头。",
];

// 只生成已经可以阅读的段落。每次做选择或读档时，都能用已有选项还原同一份记录。
function makeRoute(picks) {
  const pages = [];
  let room = "class",
    date = "04.08";
  function me(text, sprite = "", sound = "", photo = "") {
    pages.push({ date, room, sprite, text, sound, photo });
  }
  function say(voice, sprite, photo = "") {
    pages.push({ date, room, sprite, text: dialogue[voice].zh, voice, photo });
  }
  function ask(n) {
    pages.push({ ...pages.at(-1), decision: n });
    return picks.length > n;
  }
  const [way, hello, plan, count, shoes, second] = picks;
  me("新学期换了班。高二三班，靠窗，倒数第二排。前座也是个女生，正低头翻校刊。");
  me("她用指尖在校园导览图上蹭了好几下。那里有一块灰。");
  me("那张图是我画的。等我想起印上去的东西擦不掉，手里已经捏了块橡皮。");
  say("meet", "wave");
  me("“啊，早上好。我叫水野澪。”\n我把橡皮藏进手心。“你看的那张图，是我画的。”", "wave");
  say("entrance", "map");
  if (!ask(0)) return pages;
  say(way ? "lost" : "yes", "smile");

  room = "hall";
  me(
    way
      ? "连廊尽头的窗台上落了朵樱花。再往前，就是岔路口。\n“我猜是右边。”"
      : "窗台上落了朵樱花。我多看了一眼，脚下习惯性地往右拐。衣袖被轻轻拉住了。",
  );
  say(way ? "rescue" : "left", "map");
  me(way ? "“这下只剩左边了。你对这儿挺熟嘛。”" : "“咦，怎么你比我还熟？”", "map");
  say("equipment", "shy");
  me("她把校刊转了半圈，挪到窗下。我凑过去，顺着她的手指往地上看。", "map");
  say("shadow", "map");
  me("窗闩的影子像个小逗号。她刚才一直在蹭的，原来是它。", "map");
  me("“画得那么小，你也认得出来啊。……咦，那你干吗还问我路？”", "map");
  say("mapmaker", "shy");
  if (!ask(1)) return pages;
  if (hello) {
    say("quiz", "smile");
    me("“请问，坐在我前面的那位同学，叫什么名字？”", "smile");
    say("nickname", "laugh");
  } else {
    say("turn", "map");
    me("“那我就敲敲你的椅背。像这样。”\n我屈起手指，在窗台上敲了两下。", "map", "knock");
    say("signal", "laugh");
  }

  room = "gym";
  me("一排排椅子，整整齐齐，没坐一个人。她踮起脚，去看门口贴的通知。");
  say("early", "map");
  say(way ? "detour" : "sleeve", "laugh");
  if (!ask(2)) return pages;
  if (plan) {
    me("我从速写本里抽出夹着的铅笔稿，标上东门。橡皮刚挨到连廊，她就探过头来。", "map");
    say("dont", "map");
    me("“嗯。印得这么小，看着就像蹭脏了。”", "map");
    say("copy", "smile");
  } else {
    room = "hall";
    me("刚走回连廊，她就快了我两步。我还没跟上，她已经弯下腰，正对着窗台瞧。");
    say("flower", "map");
    me("“怪不得。刚才风那么大，它动都没动。”", "map");
    say("teach", "laugh");
  }
  room = "class";
  me(
    hello
      ? "午休铃响了。我清了清嗓子，声音还是比平时小了一点。\n“小春？”"
      : "到了午休，我伸出手，在前座的椅背上敲了两下。\n笃、笃。",
    "",
    hello ? "" : "knock",
  );
  say(hello ? "called" : "heard", "wave");
  me(
    plan
      ? "“再帮我认一次路吧？我想把早上走的那一段也画上去。”\n我把铅笔稿推到她桌上。"
      : "“教我折花的事，还算数吗？”\n我从笔袋里翻出一沓粉色的便签。",
    "wave",
  );
  if (!plan) me("她挑了一张，指甲沿着折痕轻轻一刮。没几下，手心里就多了朵花。", "smile");
  say(plan ? "pencil" : "first", "smile");
  // 午休的小插曲从上一版片尾移到正文。此前所有页码保持不变。
  me(lunchTails[plan], "smile");
  date = "04.09";
  room = "hall";
  me("第二天放学，校刊部托我给导览图添几个小图标。音乐教室那个格子只有七毫米宽。");
  me(
    way
      ? "昨天我猜错的那条路，今天正好用得上。我抱着速写本，往右拐了。"
      : "这次走到岔路口，我特意往右拐。身旁没人拉我的袖子。",
  );
  me(
    hello
      ? "音乐教室里有人蹲在琴凳边。那根翘起来的头发我认得。\n“小春？你在这儿啊。”"
      : "音乐教室里有人蹲在琴凳边。我认出那根翘起来的头发，在门框上敲了两下。",
    "",
    hello ? "" : "knock",
  );
  room = "music";
  say("rightroom", "camera");
  say("door", "camera");
  me("我抵住门。风一下子穿过教室，窗帘在琴盖上轻轻扫了一下。她等它飘起来，才按下快门。", "", "shutter");
  say("lower", "camera");
  me("从她蹲着的高度看，整棵樱花树都倒映在琴盖上。照片底下，只露出一小截琴键。", "", "", "piano");
  say("assignment", "camera");
  say("except", "glance");
  if (!ask(3)) return pages;
  if (count) {
    say("count", "glance");
    me("“好。请朝仓同学为自己辩护。”\n她把照片放大，郑重地指给我看最底下那一排。", "camera");
    say("defense", "camera");
    me("“那还真是……来了好大一群不速之客。”\n她噗地笑了一声，又往窗外看了看。", "glance");
  } else {
    say("piano", "camera");
    me("“哦，原来是钢琴。难怪这么多花瓣。”\n她试着用拇指遮住一片花，又挪了挪。", "glance");
    say("senior", "glance");
    me("“学姐的手要是比你的大，大概就行。”\n我们比了一下。得再来三只手。", "glance");
  }
  say("idea", "camera");
  if (!ask(4)) return pages;
  if (shoes) {
    say("shoes", "glance");
    me("“就是要这点黑。搁在旁边一比，才看得出我这双是昨天刚拆的。”\n我把两双鞋的后跟对齐。");
    say("grade", "glance");
    me("“你去年也在三班？”\n她点点头，借了我的蓝笔。两个褪了色的「1」，转眼就改成了「2」。");
    me("她趴低了一点。快门响过，笔帽才咔哒一声扣回去。", "", "shutter");
    say("promoted", "camera", "shoes");
  } else {
    say("book", "camera");
    me("“等到期末，翻到哪页就能停在哪页。想拍这个，得趁现在。”\n我把新发的音乐课本摊在椅子上。");
    say("cue", "glance");
    me("啪。书合上了。\n“下次能不能在我松手之前喊停？”");
    me("第二回她没数到三。我刚一抬手，快门就响了。", "", "shutter");
    say("pages", "camera", "book");
  }
  me("她挨着我坐下，把两张照片来回切了几遍。每次翻到钢琴那张，总会多停一小会儿。", "camera");
  say("favorite", "camera");
  if (!ask(5)) return pages;
  if (second) {
    say("april", "camera");
    me(
      shoes
        ? "“我喜欢刚改过的那个「2」。你看，墨水还亮着呢。”"
        : "“我喜欢这张。光看着就能听见啪的那一声。”",
      "camera",
    );
    say("again", "glance");
    me("她悄悄把屏幕调亮了一格。\n“正好，能借我照着画吗？导览图上还缺一个音乐教室。”", "camera");
  } else {
    say("knew", "camera");
    me("“你问我喜欢哪张。又没问我哪张交得上去。”", "camera");
    say("space", "glance");
    me("“照片得问编辑。不过，借我照着画一个，倒有这么大。”\n我拿两根手指比出了一点点距离。", "camera");
  }
  me(
    plan
      ? "我摊开速写本。她昨天帮我画的那条折返线，正指着音乐教室的小方格。"
      : "我翻开速写本，昨天午休折的那朵纸樱花掉了出来。摊开一个花瓣，就把格子盖严了。",
    "camera",
  );
  say("keys", "camera");
  return pages;
}
