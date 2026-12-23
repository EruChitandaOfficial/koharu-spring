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
};
// 对话以玩家「水野澪」的第一人称展开。前三次选择分别影响带路、称呼和午休。
const options = [
  ["东门吧。我带你去。", "糟了，我没标入口。一起找找？"],
  ["我也想跟你打招呼，就等你回头了。", "换我问一个知道答案的问题，行吗？"],
  ["回去看看窗台上那朵樱花？", "能帮我看看，地图还有哪儿要改吗？"],
];

const endings = [
  ["第二朵樱花", "第二朵怎么也折不平。我把它夹进校刊，刚好压在连廊那一页。"],
  ["去东门的路", "她画到岔路口，特意往右拐了一小截，又掉了个头。"],
];

// 只生成已经可以阅读的段落。每次做选择或读档时，都能用已有选项还原同一份记录。
function makeRoute(picks) {
  const pages = [];
  let room = "class";
  function me(text, sprite = "", sound = "") {
    pages.push({ room, sprite, text, sound });
  }
  function say(voice, sprite) {
    pages.push({ room, sprite, text: dialogue[voice].zh, voice });
  }
  function ask(n) {
    pages.push({ ...pages.at(-1), decision: n });
    return picks.length > n;
  }
  const [way, hello, plan] = picks;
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
  return pages;
}
