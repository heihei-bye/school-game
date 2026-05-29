"use strict";

const INITIAL_STATE = {
  study: 0,
  energy: 80,
  stress: 40,
  flags: {
    occupiedSportsField: false,
    occupiedActivityField: false,
    hadNegativeSpecial: false,
    choseLife: false,
  },
  stats: {
    events: 0,
    specialEvents: 0,
    negativeSpecialEvents: 0,
    chat: 0,
    social: 0,
    device: 0,
    game: 0,
    bsite: 0,
    romance: 0,
    phoneSafe: 0,
    sleep: 0,
    sing: 0,
    sport: 0,
    eat: 0,
    cards: 0,
    overnight: 0,
    overnightStudy: 0,
    overnightEntertainment: 0,
  },
  timeline: [],
};

const SCENES = {
  dorm: "scene-dorm",
  classroom: "scene-classroom",
  field: "scene-field",
  canteen: "scene-canteen",
  campus: "scene-campus",
  nightDorm: "scene-night-dorm",
  eveningClass: "scene-evening-class",
  ending: "scene-ending",
};

const SCENE_LABELS = {
  dorm: "宿舍",
  classroom: "教室",
  field: "操场",
  canteen: "食堂",
  campus: "校园",
  nightDorm: "夜晚宿舍",
  eveningClass: "晚自习教室",
  ending: "灰色校门",
};

const ENDINGS = {
  gameCaught: {
    title: "打游戏被坤哥抓到",
    desc: "屏幕还停在结算页，坤哥已经站在你身后。",
    scene: "nightDorm",
    special: true,
  },
  escapeBell: {
    title: "逃离早读铃",
    desc: "这不是一次普通的逃课。你在崩溃里选择结束自己的生命。游戏不会描写方式，只留下空座位、停住的钟，和再也不用响起的早读铃。",
    scene: "ending",
    special: true,
  },
  goodStudent: {
    title: "年级好学生",
    desc: "你成功在学习、压力与身体状态之间保持了平衡。江老师，芳姐，陈大师都觉得你是大才。",
    scene: "classroom",
  },
  superGrinder: {
    title: "超级卷王",
    desc: "你已经进入了一种超越正常人类的学习状态。没人知道你为什么还能活着。",
    scene: "eveningClass",
  },
  exhausted: {
    title: "苦逼高中生",
    desc: "你的灵魂已经提前参加高考了，但肉体还留在学校。",
    scene: "nightDorm",
  },
  pressureHero: {
    title: "扛压高手",
    desc: "你已经对压力完全麻木。老师提醒纪律时，你甚至还能笑出来。",
    scene: "field",
  },
  buddhist: {
    title: "佛系住校生",
    desc: "别人住校是渡劫，你住校像在养老。",
    scene: "campus",
  },
  idler: {
    title: "校园闲人",
    desc: "你几乎什么都没学，但一天莫名其妙就过去了。",
    scene: "canteen",
  },
  sane: {
    title: "精神状态良好",
    desc: "你可能是全校为数不多精神状态正常的住校生。",
    scene: "campus",
  },
  socialStar: {
    title: "宿舍交际花",
    desc: "聊八卦不比上课好听？",
    scene: "dorm",
  },
  netAddict: {
    title: "网瘾少年",
    desc: "你对校园生活最大的贡献，是提升了校园网使用率。",
    scene: "nightDorm",
  },
  midnightWarrior: {
    title: "半夜战神",
    desc: "白天属于学校，夜晚属于你。",
    scene: "nightDorm",
  },
  survivalMaster: {
    title: "住校生存大师",
    desc: "你精准地避开了所有风险，成功活过了这一天。",
    scene: "campus",
  },
  legend: {
    title: "传奇高中生",
    desc: "没人知道你是怎么做到的。你可能根本不是人类。",
    scene: "eveningClass",
  },
};

const HIDDEN_ENDINGS = [
  {
    id: "cherishLife",
    title: "珍惜生命",
    desc: "你曾经认真靠近那个最黑的念头，但最后选择停下来。你没有输给这一天；你开始相信，明天和明年都还有可能变好，也开始试着爱自己。",
    condition: (s, id) => s.flags.choseLife && id !== "escapeBell",
  },
  {
    id: "phoneNinja",
    title: "手机潜行大师",
    desc: "你至少三次玩手机都没被坤坤抓到。年级监控系统今晚可能刚好眨了眼。",
    condition: (s, id) => s.stats.phoneSafe >= 3 && id !== "gameCaught",
  },
  {
    id: "sportLover",
    title: "热爱运动",
    desc: "什么课？什么课都可以是体育课。",
    condition: (s) => s.stats.sport >= 2,
  },
  {
    id: "sleepGod",
    title: "睡神",
    desc: "你多次在学校里完成高难度补觉。课表困不住你，最多只能吵醒你。",
    condition: (s) => s.stats.sleep >= 4,
  },
  {
    id: "readingSinger",
    title: "早晚读歌王",
    desc: "两次读书都唱出了个人风格。你不是在早晚读，你是在开小型巡演。",
    condition: (s) => s.stats.sing >= 2,
  },
  {
    id: "canteenResident",
    title: "食堂常驻人口",
    desc: "你对食堂路线的熟悉程度，已经接近饭卡自带导航。",
    condition: (s) => s.stats.eat >= 2,
  },
  {
    id: "cardStrategist",
    title: "三国杀军师",
    desc: "弥补了理科生不能选历史的遗憾。",
    condition: (s) => s.stats.cards >= 2,
  },
];

const SAVE_KEY = "gzSchoolDay3206V1";

const SPECIAL_TITLES = [
  {
    id: "ganWatchList",
    title: "江老师重点观察对象",
    desc: "你触发了多次纪律相关风险。江老师路过你座位时，脚步会自动慢半拍。",
    condition: (s) => s.stats.negativeSpecialEvents >= 2 || s.stress >= 120,
  },
  {
    id: "wuMathFavorite",
    title: "陈大师得意门生",
    desc: "你这一天学习进度很高，尤其像是被陈大师的理科题激活了某种隐藏模式。",
    condition: (s, id) => s.study >= 80 && ["goodStudent", "superGrinder", "legend", "survivalMaster"].includes(id),
  },
  {
    id: "wuChineseBlacklist",
    title: "小邓文学黑名单",
    desc: "你在语文课和早晚读里过于有个人风格，小邓可能已经记住你了。",
    condition: (s) => s.stats.sing >= 2 || s.stats.chat >= 4,
  },
  {
    id: "zhongPingSurvivor",
    title: "甘组长雷达幸存者",
    desc: "你多次靠近年级组雷达范围，却没有被甘组长彻底锁定。",
    condition: (s, id) => s.stats.romance >= 2 && id !== "gameCaught",
  },
  {
    id: "room3301Legend",
    title: "3206宿舍战神",
    desc: "3206不犯小事，要干就干大的。",
    condition: (s) => s.stats.cards >= 2 || s.stats.sleep >= 4 || s.stats.overnight >= 3,
  },
  {
    id: "canteenScout",
    title: "食堂侦察兵",
    desc: "你对食堂、宵夜和吃饭路线的敏感程度，已经不像普通学生。",
    condition: (s) => s.stats.eat >= 2,
  },
  {
    id: "pressureWalker",
    title: "压力边缘行者",
    desc: "压力很高，但你仍然把这一天走完了。不是轻松，是你真的撑住了。",
    condition: (s, id) => s.stress >= 100 && id !== "escapeBell",
  },
];

const EVENT_PRESETS = {
  normalStudy: {
    kind: "ordinary",
    title: "普通学习事件",
    text: "你翻开书，知识像水一样灌进脑子。小邓、陈大师和芳姐的作业在脑内轮流闪现。",
    changes: { study: 10, stress: 10, energy: -10 },
  },
  scienceHomeworkInEnglish: {
    random: [
      {
        weight: 60,
        kind: "ordinary",
        title: "被阴阳",
        text: "芳姐发现你在写理科作业，阴阳怪气地说：'这么喜欢理科，英语一百五十分就不要了嚯'",
        changes: { stress: 10 },
      },
      {
        weight: 40,
        kind: "special",
        title: "作业被收走",
        text: "芳姐直接把你的理科作业收走了，还说：'下课也不要来找我拿'",
        changes: { stress: 20 },
        negative: true,
      },
    ],
  },
  eveningStudy: {
    kind: "ordinary",
    title: "晚自习学习事件",
    text: "晚自习的笔尖声像施工现场，老师巡到窗边时，你在卷面上继续修路。",
    changes: { study: 20, stress: 20, energy: -20 },
  },
  phone: {
    random: [
      {
        weight: 30,
        kind: "special",
        title: "屏幕亮得太明显",
        text: "江老师精准捕捉到你的手指动作，全班立刻安静到能听见心率。",
        changes: {},
        negative: true,
      },
      {
        weight: 70,
        kind: "ordinary",
        title: "短暂电子快乐",
        text: "你滑了几下手机，世界暂时变轻，眼皮也顺便变重。",
        changes: { stress: -10, energy: -10 },
      },
    ],
  },
  sleepClass: {
    random: [
      {
        weight: 50,
        kind: "special",
        title: "讲台雷达启动",
        text: "你刚进入梦乡，讲台上的任课老师发现了你；如果刚好甘民巡窗，那声音更像闹钟升级版。",
        changes: { stress: 10 },
        negative: true,
      },
      {
        weight: 50,
        kind: "ordinary",
        title: "成功睡过去",
        text: "你完成了一次精准的课堂潜伏，醒来时黑板已经换了一个宇宙。",
        changes: { energy: 10 },
      },
    ],
  },
  game: {
    random: [
      {
        weight: 50,
        kind: "ordinary",
        title: "游戏短暂胜利",
        text: "你赢了一局，但精力被悄悄扣款。",
        changes: { stress: -10, energy: -10 },
      },
      {
        weight: 50,
        kind: "special",
        title: "坤坤出现在战场外",
        text: "你的角色还在复活倒计时，坤坤已经站到你背后，你的人生进入办公室倒计时。",
        changes: {},
        ending: "gameCaught",
        negative: true,
      },
    ],
  },
  sanguosha: {
    random: [
      {
        weight: 50,
        kind: "ordinary",
        title: "三国杀局势胶着",
        text: "你没学到知识，但学会了如何用眼神质疑队友。",
        changes: { stress: -10, energy: -10 },
      },
      {
        weight: 50,
        kind: "special",
        title: "被学生会抓到",
        text: "学生会推门时，你手里那张“无懈可击”突然非常讽刺。",
        changes: { stress: 20, energy: -10 },
        negative: true,
      },
    ],
  },
  bsite: {
    kind: "ordinary",
    title: "B站精神补给",
    text: "你刷到了一个标题很离谱的视频，并认真地点了进去，同时用余光防老甘。",
    changes: { stress: -10 },
  },
};

const STORY = {
  wake: {
    chapter: "第一章：起床",
    scene: "dorm",
    text: "宿舍灯还没亮，早读铃的幽灵已经在脑内预演。你决定几点起床？",
    choices: [
      { label: "5:30 起床", next: "wake530", event: event("ordinary", "突然惊醒", "你猛地坐起来，发现天才蒙蒙亮。", { energy: -5 }) },
      { label: "6:00 起床", next: "wake600", event: event("ordinary", "极限早起", "你在舍友的震惊中坐起，像一个被作息表召唤的像素人。") },
      { label: "6:30 起床", next: "wake630", event: event("ordinary", "正常开机", "你踩着大多数人的节奏起床，宿舍里充满牙刷和人生怀疑。") },
      { label: "6:50 起床", next: "wake650", event: event("ordinary", "被武家坡唤醒", "你被武家坡的歌声吵醒，发现已经快迟到了。") },
      { label: "7:00 起床", next: "wake700", event: event("ordinary", "危险启动", "你看了一眼时间，身体比脑子先感到了校规的重量。") },
    ],
  },
  wake530: {
    chapter: "5:30 起床路线",
    scene: "dorm",
    text: "天还没亮，你已经醒了。舍友们还在梦乡里。",
    choices: [
      { label: "学习", preset: "normalStudy", next: "morningReading", tags: ["study"] },
      { label: "看小说", next: "morningReading", event: event("ordinary", "小说续命", "你看完一章，觉得主角至少比你自由。", { stress: -10 }) },
      { label: "散步", next: "morningReading", event: event("ordinary", "缓慢开机", "你在校园里走了一圈，呼吸着清晨的空气。", { stress: -10 }) },
      { label: "吹风", next: "morningReading", event: event("ordinary", "醒醒脑子", "你站在窗边，让冷风吹醒你的困意。", { energy: -5 }) },
    ],
  },
  wake600: {
    chapter: "6:00 起床路线",
    scene: "dorm",
    text: "天还没完全亮。你拥有一小段珍贵时间，当然也可能被自己浪费掉。",
    choices: [
      { label: "学习", preset: "normalStudy", next: "morningReading", tags: ["study"] },
      { label: "打游戏", preset: "game", next: "morningReading", tags: ["game", "device"] },
      { label: "看小说", next: "morningReading", event: event("ordinary", "小说续命", "你看完一章，觉得主角至少比你自由。", { stress: -10 }) },
      { label: "散步", next: "morningReading", event: event("ordinary", "缓慢开机", "你在校园里走了一圈，呼吸着清晨的空气。", { stress: -10 }) },
      { label: "吹风", next: "morningReading", event: event("ordinary", "醒醒脑子", "你站在窗边，让冷风吹醒你的困意。", { energy: -5 }) },
    ],
  },
  wake630: {
    chapter: "6:30 起床路线",
    scene: "dorm",
    text: "你挤进洗漱队伍，开始思考早饭和早读哪个更像人生大事。",
    choices: [
      { label: "去食堂", next: "morningReading", event: event("ordinary", "早餐回血", "你在食堂蒸汽里获得短暂安宁。", { stress: -10 }), scene: "canteen" },
      { label: "去教室", next: "wake630Class", event: event("ordinary", "提前进班", "教室还没完全醒来，讲台已经开始散发压迫感。"), scene: "classroom" },
    ],
  },
  wake630Class: {
    chapter: "早到教室",
    scene: "classroom",
    text: "你坐到座位上，离早读还有一点点时间。",
    choices: [
      { label: "聊天", next: "morningReading", event: event("ordinary", "晨间八卦", "你获得了三条班级新闻和一点点困意。", { stress: -10, energy: -10 }), tags: ["chat", "social"] },
      { label: "学习", preset: "normalStudy", next: "morningReading", tags: ["study"] },
      { label: "趴桌睡觉", next: "morningReading", event: event("ordinary", "桌面充电", "课桌硬得像校规，但你还是成功补了一点电。", { stress: -10, energy: 10 }) },
    ],
  },
  wake650: {
    chapter: "6:50 起床路线",
    scene: "dorm",
    text: "你被武家坡的歌声吵醒，发现已经快迟到了。",
    choices: [
      { label: "冲出宿舍", next: "morningReading", event: event("ordinary", "风驰电掣", "你一路狂奔，鞋带都在请求下班。", { energy: -10 }) },
      { label: "慢慢走出去", next: "morningReading", event: event("ordinary", "假装体育生成功", "你走得很自然，仿佛下一秒就要代表学校出征。", { stress: -10 }) },
    ],
  },
  wake700: {
    chapter: "7:00 起床路线",
    scene: "dorm",
    text: "时间已经很会做人了：它把你逼到了门口。",
    choices: [
      {
        label: "冲出宿舍",
        next: "morningReading",
        random: [
          event("ordinary", "风驰电掣", "你一路狂奔，鞋带都在请求下班。", { energy: -10 }),
          event("special", "被保安拦住", "保安看着你，像看一只迟到系统自动生成的样本。", { energy: -10, stress: 10 }, { negative: true }),
        ],
      },
      {
        label: "慢慢走出去",
        next: "morningReading",
        random: [
          event("ordinary", "假装体育生成功", "你走得很自然，仿佛下一秒就要代表学校出征。", { stress: -10 }),
          event("special", "被老甘抓到", "老甘一眼识破你的散步式迟到，还顺手把名字记进纪律本。", { stress: 10 }, { negative: true }),
        ],
      },
    ],
  },
  morningReading: readingNode("早读", "classroom", "早读开始，空气中漂浮着英语单词、古诗和没睡醒的灵魂。坤哥在走廊巡纪律，芳姐偶尔从后门飘过。", "chineseClass"),
  chineseClass: {
    chapter: "语文课",
    scene: "classroom",
    text: "小邓开始讲语文课，窗外的阳光看起来比课本更有叙事性。",
    choices: [
      { label: "认真听课", preset: "normalStudy", next: "runningExercise", tags: ["study"] },
      { label: "睡觉", preset: "sleepClass", next: "runningExercise" },
      { label: "玩手机", preset: "phone", next: "runningExercise", tags: ["device"] },
      {
        label: "偷偷刷理科题",
        next: "runningExercise",
        random: [
          event("special", "被小邓发现", "你在古诗词下面演算物理，小邓的沉默很有文学性。", { stress: 10, energy: -10 }, { negative: true }),
          event("ordinary", "没被发现", "你完成了理科题，也完成了一次跨学科潜伏。", { study: 20, stress: 10, energy: -10 }),
        ],
        tags: ["study"],
      },
    ],
  },
  runningExercise: {
    chapter: "跑操",
    scene: "field",
    text: "广播响起，操场集结。坤哥拿着哨子在队伍边巡，甘民站在主席台附近看队形。青春不一定热血，但一定会被安排跑圈。",
    choices: [
      {
        label: "正常跑操",
        next: "scienceClass",
        random: [
          { weight: 90, ...event("ordinary", "完成跑操", "你跟着队伍跑完，感觉自己的肺在申请调岗。", { energy: -10 }) },
          { weight: 10, ...event("special", "隐藏事件：跑操阵法觉醒", "队伍突然跑成了校徽形状，德育处激动得差点给每个人加操。", { stress: -10, energy: -10 }) },
        ],
      },
      {
        label: "提前占场地",
        next: "scienceClass",
        before: (s) => { s.flags.occupiedSportsField = true; },
        random: [
          event("ordinary", "成功占场地", "你提前站到了球场边，像守护水晶一样守住半片场地。", { stress: -10 }),
          event("special", "被江江抓到", "江江发现你跑操前就开始战略部署，直接把你从球场边拎回队伍。", { stress: 10, energy: -10 }, { negative: true }),
        ],
      },
      {
        label: "大骂跑操制度",
        next: "scienceClass",
        random: [
          event("special", "被甘民通报批评", "你的发言被甘民升级成了年级反面案例，老甘在旁边补了一句“纪律意识淡薄”。", { stress: 20, energy: -10 }, { negative: true }),
          event("ordinary", "集体反抗成功", "同学们短暂团结，学校竟然取消了今天跑操。历史写在操场边。", { stress: -20, energy: -10 }),
        ],
      },
      {
        label: "在教室磨蹭",
        next: "scienceClass",
        event: event("special", "坤坤来赶人了", "你在教室磨蹭了一会，坤哥突然出现，把你赶回了队伍。", { stress: 15 }, { negative: true }),
      },
    ],
  },
  peClass: {
    chapter: "体育课",
    scene: "field",
    text: "体育课到了。自由活动四个字，在高中校园里像传说中的宝箱。",
    choices: [
      {
        label: "和同学打球",
        next: "englishClass",
        disabled: (s) => !s.flags.occupiedSportsField,
        disabledHint: "因为没有提前占场地，所以没有位置打球。",
        event: event("ordinary", "球场快乐", "你在球场上短暂忘记了作业，直到体力提醒你作业还在。", { stress: -10, energy: -20 }),
        hiddenTrigger: {
          weight: 10,
          event: event("special", "体育连堂", "体育老师说今天连堂，但你已经玩累了。", { stress: 10, energy: -10 }),
          next: "peClassConsecutive",
        },
        tags: ["social"],
      },
      {
        label: "学习",
        preset: "normalStudy",
        next: "englishClass",
        hiddenTrigger: {
          weight: 10,
          event: event("special", "体育连堂", "体育老师说今天连堂，但你已经玩累了。", { stress: 10, energy: -10 }),
          next: "peClassConsecutive",
        },
        tags: ["study"],
      },
      {
        label: "闲聊",
        next: "englishClass",
        event: event("ordinary", "操场闲聊", "你们从篮球聊到食堂，再聊到人生为什么这么难。", { stress: -10 }),
        hiddenTrigger: {
          weight: 10,
          event: event("special", "体育连堂", "体育老师说今天连堂，但你已经玩累了。", { stress: 10, energy: -10 }),
          next: "peClassConsecutive",
        },
        tags: ["chat", "social"],
      },
      {
        label: "找地方睡觉",
        next: "englishClass",
        event: event("ordinary", "树荫补觉", "你在角落找到一块风水宝地，成功回血。", { energy: 10 }),
        hiddenTrigger: {
          weight: 10,
          event: event("special", "体育连堂", "体育老师说今天连堂，但你已经玩累了。", { stress: 10, energy: -10 }),
          next: "peClassConsecutive",
        },
      },
    ],
  },
  peClassConsecutive: {
    chapter: "体育连堂",
    scene: "field",
    text: "体育老师说今天连堂。你站在操场上，陷入了沉思。",
    choices: [
      {
        label: "下节课是语文课哎，不如再打一会...",
        next: "englishClass",
        event: event("ordinary", "再打一会", "你选择继续在操场上挥洒汗水，语文课的古诗暂时抛在脑后。", { stress: -10, energy: -15 }),
      },
      {
        label: "这节课手感不错，打的有点累了",
        next: "englishClass",
        event: event("ordinary", "玩累了", "虽然手感不错，但体力已经跟不上了，你决定回教室休息。", { energy: -5 }),
      },
    ],
  },
  scienceClass: {
    chapter: "理科课",
    scene: "classroom",
    text: "陈大师开始上理科课，黑板上的符号像一群训练有素的蚂蚁。",
    choices: [
      { label: "认真学习", preset: "normalStudy", next: "lunch", tags: ["study"] },
      { label: "玩手机", preset: "phone", next: "lunch", tags: ["device"] },
      {
        label: "和陈大师激烈讨论题目",
        next: "lunch",
        random: [
          event("ordinary", "讨论成功", "陈大师眼睛一亮，你也短暂觉得自己可以冲击竞赛。", { study: 20, energy: -10 }),
          event("special", "讨论失败", "陈大师说：'像这样的题你做他有什么意义'，你突然觉得人生失去了方向。", { study: 10, stress: 15, energy: -10 }, { negative: true }),
        ],
        tags: ["study"],
      },
      { label: "睡觉", preset: "sleepClass", next: "lunch" },
    ],
  },
  lunch: {
    chapter: "中午吃饭",
    scene: "canteen",
    text: "午饭时间，食堂、球场、宿舍和网络世界同时向你招手。",
    choices: [
      { label: "去食堂吃饭", next: "lunchCanteen", event: event("ordinary", "抵达食堂", "窗口前的队伍像一道需要排队作答的大题。") },
      { label: "不吃饭打球", next: "nap", event: event("ordinary", "饥饿篮球", "你用热血代替米饭，效果很青春，也很耗电。", { energy: -20, stress: -20 }), tags: ["social"] },
      { label: "回宿舍打三国杀", preset: "sanguosha", next: "nap", tags: ["game", "social"] },
      { label: "留教室刷B站", preset: "bsite", next: "nap", tags: ["bsite", "device"] },
      { label: "和对象出校吃饭喝奶茶", next: "englishClass", event: event("special", "观城奶茶事件", "你和对象在观城吃饭、喝奶茶、聊天很久，感情升温。", { energy: -20, stress: -30 }), tags: ["romance", "social"] },
    ],
  },
  lunchCanteen: {
    chapter: "食堂吃饭",
    scene: "canteen",
    text: "你端着餐盘，开始选择今天中午的社交难度。",
    choices: [
      { label: "一个人吃", next: "nap", event: event("ordinary", "安静吃饭", "你独自解决午饭，也解决了一点低电量。", { energy: 10 }) },
      { label: "和朋友吃", next: "nap", event: event("ordinary", "朋友饭局", "你们吐槽食堂，食堂保持沉默。", { energy: 10, stress: -10 }), tags: ["social", "chat"] },
    ],
  },
  nap: {
    chapter: "午休",
    scene: "dorm",
    text: "午休时间，校园短暂降噪。你决定怎么使用这块珍贵的空白。",
    choices: [
      { label: "学习", preset: "normalStudy", next: "peClass", tags: ["study"] },
      { label: "睡觉", next: "peClass", event: event("ordinary", "午休回血", "你闭上眼，宿舍风扇开始唱老歌。", { energy: 20, stress: -10 }) },
      {
        label: "小睡一会，醒来占场",
        next: "peClass",
        before: (s) => { s.flags.occupiedSportsField = true; },
        event: event("ordinary", "战略午休", "你眯了一觉，醒来直奔球场占位，像执行一场精密的战术部署。", { energy: 10, stress: -10 }),
      },
      { label: "继续打三国杀", preset: "sanguosha", next: "peClass", tags: ["game", "social"] },
      { label: "玩手机", preset: "phone", next: "peClass", tags: ["device"] },
    ],
  },
  englishClass: {
    chapter: "下午英语课",
    scene: "classroom",
    text: "下午是芳姐的英语课，好困好困，不想写一百题。",
    choices: [
      { label: "学习", preset: "normalStudy", next: "classMeeting", tags: ["study"] },
      { label: "睡觉", preset: "sleepClass", next: "classMeeting" },
      { label: "玩手机", preset: "phone", next: "classMeeting", tags: ["device"] },
      { label: "写理科作业", preset: "scienceHomeworkInEnglish", next: "classMeeting" },
    ],
  },
  classMeeting: {
    chapter: "班会课",
    scene: "classroom",
    text: "班会课开始，坤随便说几句，就开始安排大扫除和换位置了。",
    choices: [
      { label: "玩手机", preset: "phone", next: "activityClass", tags: ["device"] },
      { label: "睡觉", preset: "sleepClass", next: "activityClass" },
      { label: "听班会", next: "activityClass", event: event("ordinary", "认真听班会", "你听完了所有通知，坤讲得很快，你什么都没记住。") },
      {
        label: "倒垃圾",
        next: "activityClass",
        event: event("ordinary", "偷偷溜掉", "你拿着垃圾桶，趁坤不注意，溜去了体育馆。", { stress: -10 }),
      },
      {
        label: "写作业",
        next: "activityClass",
        event: event("ordinary", "两耳不闻破事", "你低头写作业，坤讲了什么你一个字都没听进去。", { study: 10 }),
      },
      {
        label: "三国杀招募",
        next: "activityClass",
        event: event("ordinary", "静待坤离开", "你假装在听，实际上在心里盘算下课后找谁组队。", { stress: -5 }),
      },
      {
        label: "偷偷跑下楼占球场",
        next: "activityClass",
        before: (s) => { s.flags.occupiedActivityField = true; },
        event: event("ordinary", "活动课战略部署", "你提前抵达球场，像战术大师一样占住了位置。", { stress: -10, energy: -10 }),
      },
    ],
  },
  activityClass: {
    chapter: "活动课",
    scene: "field",
    text: "活动课到了。",
    choices: [
      { label: "睡觉", next: "activitySleep", event: event("ordinary", "寻找睡觉地点", "你开始评估教室和寝室哪个更像临时避难所。") },
      { label: "学习", preset: "normalStudy", next: "eveningReading", tags: ["study"] },
      {
        label: "打球",
        next: "eveningReading",
        disabled: (s) => !s.flags.occupiedActivityField,
        disabledHint: "因为班会课没有提前占球场，所以现在没有位置打球。",
        event: event("ordinary", "不过又是一节体育课罢了", "你打到了球，也打掉了一点压力。", { stress: -20, energy: -10 }),
        tags: ["social"],
      },
      {
        label: "溜回宿舍",
        next: "eveningReading",
        event: event("ordinary", "战斗！爽！", "你以百米冲刺的速度溜回宿舍，招募成员已经到位，军八开战！！", { stress: -15, energy: -5 }),
      },
      { label: "回寝室打三国杀", preset: "sanguosha", next: "eveningReading", tags: ["game", "social"] },
      { label: "打游戏", preset: "game", next: "eveningReading", tags: ["game", "device"] },
      { label: "在班上看B站", preset: "bsite", next: "eveningReading", tags: ["bsite", "device"] },
    ],
  },
  activitySleep: {
    chapter: "活动课睡觉",
    scene: "dorm",
    text: "睡觉地点会影响玄学，但不会影响被吵醒的概率。",
    choices: [
      { label: "在教室睡觉", next: "eveningReading", random: activitySleepEvents() },
      { label: "回寝室睡觉", next: "eveningReading", random: activitySleepEvents() },
    ],
  },
  eveningReading: {
    chapter: "晚读",
    scene: "eveningClass",
    text: "晚读开始，白天的疲惫和晚上的作业正面相遇。坤哥从窗边经过时，整排声音会自动变大。",
    choices: [
      { label: "认真读书", preset: "normalStudy", next: "eveningStudy", tags: ["study"] },
      { label: "睡觉", preset: "sleepClass", next: "eveningStudy" },
      { label: "唱歌", next: "eveningStudy", event: event("ordinary", "放声朗读过头", "你读着读着开始像在唱歌，同桌表情复杂，坤哥从窗边看了一眼。", { stress: -10, energy: -10 }), tags: ["social"] },
      { label: "聊天", next: "eveningStudy", event: event("ordinary", "小声聊天", "你们小声交换情报，声音比坤哥的脚步更谨慎。", { stress: -10, energy: -10 }), tags: ["chat", "social"] },
      {
        label: "去吃晚饭",
        next: "eveningStudy",
        event: event("special", "被抓风险", "你趁晚读时间溜去食堂，结果被突袭的坤逮住。", { stress: 20 }, { negative: true }),
      },
    ],
  },
  eveningStudy: {
    chapter: "晚自习",
    scene: "eveningClass",
    text: "晚自习的空气里弥漫着焦虑和困意。",
    choices: [
      { label: "学习", preset: "eveningStudy", next: "campusWalk", tags: ["study"] },
      { label: "玩手机", preset: "phone", next: "campusWalk", tags: ["device"] },
      { label: "睡觉", preset: "sleepClass", next: "campusWalk" },
      { label: "偷偷溜出去", next: "campusWalk", event: event("ordinary", "溜出教室", "你趁老师不注意，溜出了教室。", { stress: -5 }) },
      {
        label: "下五子棋",
        next: "campusWalk",
        event: event("ordinary", "五子棋大战", "到处要来一张方格纸，一节晚自习就打发掉了。", { stress: -10 }),
      },
    ],
  },
  campusWalk: {
    chapter: "校园散步",
    scene: "field",
    text: "下第一节晚自习了。路灯下有人跑步，有人谈心，有人靠在走廊墙边，只是想吹吹风。",
    choices: [
      { label: "跑步", next: "eveningSelfStudy2", event: event("ordinary", "跑两圈", "你在操场上跑了几圈，风吹在脸上很舒服。", { stress: -10, energy: -5 }) },
      { label: "散步", next: "eveningSelfStudy2", event: event("ordinary", "散步", "你绕着操场走了一圈，压力被晚风吹走一小块。", { stress: -10 }) },
      { label: "吹风", next: "eveningSelfStudy2", event: event("ordinary", "吹风", "你站在操场边，让晚风把你吹清醒一点。", { stress: -5 }) },
      {
        label: "打球",
        next: "eveningSelfStudy2",
        event: event("ordinary", "十分钟", "十分钟，还不快走。", { stress: -10 }),
      },
    ],
  },
  eveningSelfStudy2: {
    chapter: "第二节晚自习",
    scene: "classroom",
    text: "第二节晚自习，教室里的气氛比第一节更沉闷。有人开始收拾东西，有人还在埋头苦干。",
    choices: [
      { label: "学习", preset: "eveningStudy", next: "afterEveningStudy", tags: ["study"] },
      { label: "玩手机", preset: "phone", next: "afterEveningStudy", tags: ["device"] },
      { label: "睡觉", preset: "sleepClass", next: "afterEveningStudy" },
    ],
  },
  afterEveningStudy: {
    chapter: "下晚自习后",
    scene: "classroom",
    text: "下晚自习了，走廊上挤满了回寝室的人流。你站在教室门口，今晚怎么过？",
    choices: [
      { label: "去食堂买夜宵", next: "canteenNightSnack", event: event("ordinary", "走向食堂", "你往食堂走去，希望能买到点吃的。") },
      { label: "留在教室再学一会", next: "studyLate", event: event("ordinary", "留在教室", "你决定再学一会，教室里还有几个同学也在。") },
      { label: "回寝室", next: "backToDorm", event: event("ordinary", "回寝室", "你往寝室走去，室友们都在。") },
      { label: "在教室玩一体机", next: "playWithSmartBoard", event: event("ordinary", "走向一体机", "你走向教室前面的一体机，准备玩一会。") },
    ],
  },
  canteenNightSnack: {
    chapter: "去食堂买夜宵",
    scene: "canteen",
    text: "你往食堂走去，希望能买到点吃的。",
    choices: [
      { label: "买到夜宵", next: "nightDorm", event: event("ordinary", "买到夜宵", "你买到一份热乎的夜宵，压力短暂下降。", { stress: -10, energy: 10 }) },
      { label: "食堂关门了", next: "nightDorm", event: event("ordinary", "食堂关门", "你到的时候食堂已经关门了，只好空手回去。", { stress: 5 }) },
    ],
  },
  studyLate: {
    chapter: "留在教室再学一会",
    scene: "classroom",
    text: "你决定再学一会，教室里还有几个同学也在。",
    choices: [
      { label: "认真学习", next: "nightDorm", event: event("ordinary", "认真学习", "你埋头学了一会，感觉今天没白过。", { study: 15, energy: -10 }) },
      { label: "和同学聊天", next: "nightDorm", event: event("ordinary", "和同学聊天", "你们聊了会天，时间过得很快。", { stress: -10 }) },
      { label: "学太晚了，寝室关门", next: "callSecurity", event: event("special", "寝室关门了", "你学得太投入，回过神来发现寝室已经锁门了。", { stress: 10 }) },
    ],
  },
  callSecurity: {
    chapter: "呼叫保安大爷",
    scene: "dorm",
    text: "你跑到寝室楼下，发现门已经锁了。只好呼叫保安大爷。",
    choices: [
      {
        label: "等保安大爷",
        next: "nightDorm",
        random: [
          {
            weight: 60,
            kind: "ordinary",
            title: "保安大爷马上出现",
            text: "保安大爷骂了你一顿，然后给你开门了。",
            changes: { stress: 10 },
          },
          {
            weight: 40,
            kind: "ordinary",
            title: "保安大爷去洗澡了",
            text: "保安大爷去洗澡了，你在寝室门口哭号大爷开门。",
            changes: { stress: 20 },
          },
        ],
      },
    ],
  },
  backToDorm: {
    chapter: "回寝室",
    scene: "dorm",
    text: "你回到寝室，室友们都在。",
    choices: [
      { label: "室友都在打三国杀", next: "nightDorm", event: event("ordinary", "三国杀时间", "室友们正在打三国杀，你加入了战斗。", { stress: -10 }) },
      { label: "室友已经睡了", next: "nightDorm", event: event("ordinary", "室友睡了", "室友们都已经睡了，你轻手轻脚地爬上床。") },
      { label: "宿管阿姨查寝", next: "nightDorm", event: event("ordinary", "查寝", "宿管阿姨过来查寝，你假装已经睡着了。") },
      { label: "开会聊天", next: "nightDorm", event: event("ordinary", "寝室聊天", "你们开了个卧谈会，聊到很晚。", { stress: -10 }) },
    ],
  },
  playWithSmartBoard: {
    chapter: "在教室玩一体机",
    scene: "classroom",
    text: "你走向教室前面的一体机，准备玩一会。",
    choices: [
      {
        label: "玩游戏",
        next: "nightDorm",
        random: [
          {
            weight: 90,
            kind: "special",
            title: "被抓",
            text: "玩得正嗨，坤突然出现在后门。",
            changes: { stress: 20 },
            negative: true,
          },
          {
            weight: 10,
            kind: "special",
            title: "通知家长",
            text: "坤打回头，再次被抓，通知家长。",
            changes: { stress: 40 },
            negative: true,
          },
        ],
      },
      { label: "看视频", next: "nightDorm", event: event("ordinary", "看视频", "你用一体机看了会视频，时间过得很快。", { stress: -10 }) },
      { label: "和同学一起玩", next: "nightDorm", event: event("ordinary", "一起玩", "你和同学一起玩一体机，笑得很开心。", { stress: -10 }) },
    ],
  },
  nightDorm: {
    chapter: "熄灯后",
    scene: "nightDorm",
    text: "熄灯了，宿舍的夜生活才刚刚开始。",
    choices: [
      { label: "睡觉", next: "lateNight", event: event("ordinary", "熄灯睡觉", "你躺下准备睡觉，但室友们好像还没困。") },
      { label: "玩手机", preset: "phone", next: "lateNight", tags: ["device"] },
      { label: "讲故事", next: "lateNight", event: event("ordinary", "讲故事", "你给大家讲了个故事，室友们听得很认真。", { stress: -10 }) },
      { label: "吃饭", next: "eatAtNight", event: event("ordinary", "吃点东西", "你决定先吃点东西垫垫肚子。") },
      { label: "三国杀", next: "playCardsAtNight", event: event("ordinary", "开打", "你拿出了三国杀，今晚的战斗开始了。") },
    ],
  },
  eatAtNight: {
    chapter: "吃饭",
    scene: "nightDorm",
    text: "你拿出了今晚的口粮。",
    choices: [
      { label: "泡面", next: "lateNight", event: event("ordinary", "泡面", "你泡了一碗面，香味飘满了整个寝室。", { energy: 10 }) },
      { label: "吃零食", next: "lateNight", event: event("ordinary", "吃零食", "你拿出零食，边吃边聊。", { energy: 5 }) },
      { label: "欧阳外带", next: "lateNight", event: event("ordinary", "欧阳外带", "欧阳从外面带了吃的回来，你们一起分享。", { energy: 10, stress: -10 }) },
    ],
  },
  playCardsAtNight: {
    chapter: "三国杀",
    scene: "nightDorm",
    text: "你拿出了三国杀，开始今晚的战斗。",
    choices: [
      { label: "玩到11点", next: "lateNight", event: event("ordinary", "三国杀", "你们玩到11点，时间过得很快。", { stress: -10, energy: -5 }) },
      { label: "玩到12点", next: "lateNight", event: event("ordinary", "三国杀", "你们玩到12点，有点困了。", { stress: -10, energy: -10 }) },
      { label: "玩到凌晨", next: "lateNight", event: event("ordinary", "三国杀", "你们玩到凌晨，明天肯定起不来了。", { stress: -15, energy: -20 }) },
      { label: "五楼 三点", next: "lateNight", event: event("ordinary", "三国杀", "你们玩到凌晨三点，直接通宵了。", { stress: -20, energy: -30 }) },
    ],
  },
  lateNight: {
    chapter: "深夜",
    scene: "nightDorm",
    text: "夜深了，你还要继续把这一天往后拖吗？",
    choices: [
      { label: "玩手机", next: "overnightTimePhone", event: event("ordinary", "决定熬夜玩手机", "你对自己说再看一会，手机对你说当然。"), tags: ["device"] },
      { label: "打游戏", next: "overnightTimeGame", event: event("ordinary", "决定熬夜打游戏", "你启动游戏，理智进入后台。"), tags: ["game", "device"] },
      { label: "打三国杀", next: "overnightTimeSanguosha", event: event("ordinary", "决定熬夜打三国杀", "深夜的牌局，往往比白天的数学题更消耗判断力。"), tags: ["game", "social"] },
      { label: "学习", next: "overnightTimeStudy", event: event("ordinary", "决定熬夜学习", "你拿起笔，准备和凌晨互相伤害。"), tags: ["study"] },
      { label: "直接睡觉结束一天", event: event("ordinary", "终于睡觉", "你把今天合上，像合上一张写满批注的试卷。"), final: true },
    ],
  },
  overnightTimePhone: overnightTimeNode("玩手机", "phone", ["device", "overnightEntertainment"]),
  overnightTimeGame: overnightTimeNode("打游戏", "game", ["game", "device", "overnightEntertainment"]),
  overnightTimeSanguosha: overnightTimeNode("打三国杀", "sanguosha", ["game", "social", "overnightEntertainment"]),
  overnightTimeStudy: overnightTimeNode("学习", "normalStudy", ["study", "overnightStudy"]),
};

let state = cloneInitialState();
let currentNodeId = "wake";
let pendingNext = null;
let audioContext = null;
let escapeAttemptClicks = 0;
let audioMaster = null;
let audioMusicGain = null;
let audioAmbienceGain = null;
let audioSfxGain = null;
let currentAudioScene = "";
let currentMusicMood = "";
let musicTimer = null;
let ambienceTimer = null;
let lastAudioCue = "";
let lastAudioCueAt = 0;

const audioSettings = {
  muted: false,
  music: 0.42,
  ambience: 0.36,
  sfx: 0.68,
};

const SCENE_AUDIO = {
  dorm: { mood: "morning", ambience: "dorm" },
  classroom: { mood: "class", ambience: "classroom" },
  field: { mood: "field", ambience: "field" },
  canteen: { mood: "canteen", ambience: "canteen" },
  campus: { mood: "campus", ambience: "campus" },
  nightDorm: { mood: "night", ambience: "night" },
  eveningClass: { mood: "evening", ambience: "eveningClass" },
  ending: { mood: "ending", ambience: "ending" },
};

const screen = document.getElementById("screen");
const statusBar = document.getElementById("statusBar");
const escapeButton = document.getElementById("escapeButton");
const confirmModal = document.getElementById("confirmModal");
const audioControls = document.getElementById("audioControls");
const audioToggle = document.getElementById("audioToggle");
const muteToggle = document.getElementById("muteToggle");
const musicVolume = document.getElementById("musicVolume");
const ambienceVolume = document.getElementById("ambienceVolume");
const sfxVolume = document.getElementById("sfxVolume");

audioToggle.addEventListener("click", () => {
  audioControls.classList.toggle("hidden");
  playSound("click");
});

muteToggle.addEventListener("click", () => {
  audioSettings.muted = !audioSettings.muted;
  muteToggle.textContent = audioSettings.muted ? "取消静音" : "静音";
  refreshAudioLevels();
  if (!audioSettings.muted) playSound("soft");
});

musicVolume.addEventListener("input", () => {
  audioSettings.music = Number(musicVolume.value) / 100;
  refreshAudioLevels();
});

ambienceVolume.addEventListener("input", () => {
  audioSettings.ambience = Number(ambienceVolume.value) / 100;
  refreshAudioLevels();
});

sfxVolume.addEventListener("input", () => {
  audioSettings.sfx = Number(sfxVolume.value) / 100;
  refreshAudioLevels();
});

document.getElementById("leaveDay").addEventListener("click", () => {
  confirmModal.classList.add("hidden");
  registerSpecial({ kind: "special", negative: false });
  showEnding("escapeBell");
});

document.getElementById("stayDay").addEventListener("click", () => {
  confirmModal.classList.add("hidden");
  state.flags.choseLife = true;
  escapeAttemptClicks = 0;
  resetEscapeButtonPosition();
  updateStatusBar();
  playSound("soft");
});

escapeButton.addEventListener("click", () => {
  escapeAttemptClicks += 1;
  if (escapeAttemptClicks < 4) {
    moveEscapeButton();
    playSound(escapeAttemptClicks % 2 ? "sneak" : "alert");
    return;
  }
  confirmModal.classList.remove("hidden");
  resetEscapeButtonPosition();
  playSound("alert");
});

renderMenu();

function cloneInitialState() {
  return JSON.parse(JSON.stringify(INITIAL_STATE));
}

function event(kind, title, text, changes = {}, extra = {}) {
  return { kind, title, text, changes, ...extra };
}

function readingNode(chapter, scene, text, next) {
  const isEvening = chapter.includes("晚");
  return {
    chapter,
    scene,
    text,
    choices: [
      { label: "认真读书", preset: "normalStudy", next, tags: ["study"] },
      { label: "睡觉", preset: "sleepClass", next },
      { label: "唱歌", next, event: event("ordinary", "放声朗读过头", `你读着读着开始像在唱歌，同桌表情复杂，${isEvening ? "甘民从窗边看了一眼。" : "小邓路过时停顿了一秒。"}`, { stress: -10, energy: -10 }), tags: ["social"] },
      { label: "聊天", next, event: event("ordinary", "小声聊天", `你们小声交换情报，声音比${isEvening ? "坤坤的脚步" : "纪律委员的眼神"}更谨慎。`, { stress: -10, energy: -10 }), tags: ["chat", "social"] },
    ],
  };
}

function activitySleepEvents() {
  return [
    event("ordinary", "睡觉成功", "你睡得很短，但质量像偷来的假期。", { energy: 20 }),
    event("special", "被同学吵醒", "你刚要进入深睡，同学一嗓子把你拉回现实，还差点把老甘引过来。", { stress: 10 }, { negative: true }),
  ];
}

function overnightTimeNode(actionLabel, preset, tags) {
  return {
    chapter: `熬夜${actionLabel}`,
    scene: "nightDorm",
    text: `你已经决定熬夜${actionLabel}。问题是：熬到几点？`,
    choices: [
      { label: "1:00", preset, final: true, extraChanges: { energy: -10 }, tags: ["overnight", ...tags] },
      { label: "2:00", preset, final: true, extraChanges: { energy: -20 }, tags: ["overnight", "overnight", ...tags] },
      { label: "3:00", preset, final: true, extraChanges: { energy: -30 }, tags: ["overnight", "overnight", "overnight", ...tags] },
      {
        label: "通宵",
        preset,
        final: true,
        extraChanges: { energy: -70 },
        extraText: "第二天早读时，你已经灵魂出窍。",
        extraTitle: "通宵特殊事件",
        forceSpecial: true,
        negative: true,
        tags: ["overnight", "overnight", "overnight", "overnight", ...tags],
      },
    ],
  };
}

function renderMenu() {
  statusBar.classList.add("hidden");
  escapeButton.classList.add("hidden");
  confirmModal.classList.add("hidden");
  setAudioScene("campus", "主菜单");
  const save = loadSaveData();
  const unlockedMain = Object.keys(save.endings).length;
  const unlockedHidden = Object.keys(save.hiddenEndings).length;
  const unlockedEvents = Object.keys(save.events).length;
  const unlockedTitles = Object.keys(save.titles).length;
  const totalMain = Object.keys(ENDINGS).length;
  const totalHidden = HIDDEN_ENDINGS.length;
  screen.innerHTML = `
    <section class="main-menu">
      <div>
        <h1 class="title">赣州中学住校高中生的一天</h1>
        <p class="subtitle">像素风剧情选择游戏。认真学习、偷偷摸鱼、熬夜续命，看看你会把这一天玩成什么结局。</p>
        <div class="save-summary">
          <span>游玩次数：${save.playCount}</span>
          <span>普通结局：${unlockedMain} / ${totalMain}</span>
          <span>隐藏结局：${unlockedHidden} / ${totalHidden}</span>
          <span>事件：${unlockedEvents}</span>
          <span>称号：${unlockedTitles} / ${SPECIAL_TITLES.length}</span>
        </div>
      </div>
      <div class="menu-art" aria-hidden="true"><span class="cover-school-name">赣州中学</span></div>
      <div class="menu-actions">
        <button class="pixel-button" type="button" data-action="start">开始游戏</button>
        <button class="pixel-button secondary" type="button" data-action="gallery">校园图鉴</button>
      </div>
    </section>
  `;
  screen.querySelector('[data-action="start"]').addEventListener("click", startGame);
  screen.querySelector('[data-action="gallery"]').addEventListener("click", renderGallery);
}

function startGame() {
  ensureAudio();
  state = cloneInitialState();
  currentNodeId = "wake";
  pendingNext = null;
  escapeAttemptClicks = 0;
  resetEscapeButtonPosition();
  statusBar.classList.remove("hidden");
  playSound("start");
  renderChoice();
}

function renderChoice() {
  const node = STORY[currentNodeId];
  updateStatusBar();
  setAudioScene(node.scene, node.chapter);
  playChapterCue(node.chapter);
  const disabledHints = [];
  const choices = node.choices.map((choice, index) => {
    const disabled = choice.disabled ? choice.disabled(state) : false;
    if (disabled && choice.disabledHint) disabledHints.push(choice.disabledHint);
    return `<button class="choice-button" type="button" data-choice="${index}" ${disabled ? "disabled" : ""}>${choice.label}</button>`;
  }).join("");
  screen.innerHTML = `
    <section class="scene-card">
      <div class="pixel-scene ${SCENES[node.scene]}">
        ${getSceneDecor(node.scene)}
        <div class="pixel-character" aria-hidden="true"></div>
      </div>
      <div class="dialogue">
        ${renderSpeakerAvatar(getSpeakerForText(`${node.chapter} ${node.text}`))}
        <p class="chapter-kicker">${node.chapter}</p>
        <p class="story-text">${node.text}</p>
        <div class="choices">${choices}</div>
        <div class="hint" id="choiceHint">${disabledHints.join(" ")}</div>
      </div>
    </section>
  `;

  const hint = document.getElementById("choiceHint");
  screen.querySelectorAll(".choice-button").forEach((button) => {
    const choice = node.choices[Number(button.dataset.choice)];
    if (button.disabled && choice.disabledHint) {
      button.addEventListener("mouseenter", () => { hint.textContent = choice.disabledHint; });
      button.addEventListener("focus", () => { hint.textContent = choice.disabledHint; });
    }
    button.addEventListener("click", () => chooseOption(Number(button.dataset.choice)));
  });
}

function chooseOption(index) {
  const node = STORY[currentNodeId];
  const choice = node.choices[index];
  if (!choice || (choice.disabled && choice.disabled(state))) return;

  playSound("click");
  applyTags(choice.tags || []);
  if (choice.before) choice.before(state);

  let outcome = resolveOutcome(choice);

  // Check for hidden trigger (e.g. 体育连堂 10% chance)
  let nextNodeId = choice.next;
  if (choice.hiddenTrigger && Math.random() * 100 < (choice.hiddenTrigger.weight || 10)) {
    outcome = { ...choice.hiddenTrigger.event };
    nextNodeId = choice.hiddenTrigger.next;
  }

  playChoiceFlavor(choice, outcome);
  if (choice.extraChanges) {
    outcome = mergeOutcome(outcome, {
      changes: choice.extraChanges,
      title: choice.extraTitle || outcome.title,
      text: choice.extraText ? `${outcome.text} ${choice.extraText}` : outcome.text,
      kind: choice.forceSpecial ? "special" : outcome.kind,
      negative: choice.negative || outcome.negative,
    });
  }

  if (choice.final && !outcome.ending) {
    outcome.final = true;
  }
  outcome.animation = getAnimationForChoice(choice, outcome, node);
  updateBehaviorStats(choice, outcome);
  addTimelineEntry(node, choice, outcome);

  pendingNext = outcome.ending
    ? { type: "ending", id: outcome.ending }
    : outcome.final
      ? { type: "final" }
      : { type: "choice", id: nextNodeId };

  applyChanges(outcome.changes || {});
  state.stats.events += 1;
  if (outcome.kind === "special") registerSpecial(outcome);
  updateStatusBar();
  renderEvent(outcome);
}

function resolveOutcome(choice) {
  if (choice.preset) return resolvePreset(choice.preset);
  if (choice.random) return weightedPick(normalizeRandom(choice.random));
  return { ...choice.event };
}

function resolvePreset(name) {
  const preset = EVENT_PRESETS[name];
  if (preset.random) return weightedPick(normalizeRandom(preset.random));
  return { ...preset };
}

function normalizeRandom(items) {
  return items.map((item) => ({ weight: item.weight || 50, ...item }));
}

function weightedPick(items) {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let roll = Math.random() * total;
  for (const item of items) {
    roll -= item.weight;
    if (roll <= 0) {
      const { weight, ...result } = item;
      return { ...result };
    }
  }
  const { weight, ...fallback } = items[items.length - 1];
  return { ...fallback };
}

function mergeOutcome(base, patch) {
  return {
    ...base,
    ...patch,
    changes: mergeChanges(base.changes || {}, patch.changes || {}),
  };
}

function mergeChanges(base, extra) {
  const merged = { ...base };
  Object.entries(extra).forEach(([key, value]) => {
    merged[key] = (merged[key] || 0) + value;
  });
  return merged;
}

function applyChanges(changes) {
  state.study += changes.study || 0;
  state.energy += changes.energy || 0;
  state.stress += changes.stress || 0;
}

function registerSpecial(outcome) {
  state.stats.specialEvents += 1;
  if (outcome.negative) {
    state.stats.negativeSpecialEvents += 1;
    state.flags.hadNegativeSpecial = true;
  }
}

function applyTags(tags) {
  tags.forEach((tag) => {
    if (tag in state.stats) state.stats[tag] += 1;
  });
}

function updateBehaviorStats(choice, outcome) {
  const label = `${choice.label || ""} ${outcome.title || ""} ${outcome.text || ""}`;
  if (choice.preset === "phone" && !outcome.ending) state.stats.phoneSafe += 1;
  if (outcome.animation === "sleep") state.stats.sleep += 1;
  if (outcome.animation === "basketball") state.stats.sport += 1;
  if (outcome.animation === "eat") state.stats.eat += 1;
  if (choice.preset === "sanguosha" || outcome.animation === "cards") state.stats.cards += 1;
  if (/唱歌/.test(label)) state.stats.sing += 1;
}

function addTimelineEntry(node, choice, outcome) {
  state.timeline.push({
    chapter: node.chapter,
    choice: choice.label,
    title: outcome.title,
    kind: outcome.kind,
    text: outcome.text,
  });
}

function getSpeakerForText(text) {
  if (/坤哥|江老师|坤坤/.test(text)) return "jiang";
  if (/芳姐|李芳/.test(text)) return "li";
  if (/老甘|甘老师|甘民|纪律|抓|停课|耳机|手机|跑操/.test(text)) return "gan";
  if (/小邓|语文|古诗|文学/.test(text)) return "wuChinese";
  if (/陈大师|理科|数学|题目|刷题/.test(text)) return "wuMath";
  if (/对象|恋爱|奶茶|告别|散步/.test(text)) return "partner";
  if (/室友|宿舍|寝室|三国杀|开黑|3206/.test(text)) return "roommate";
  return "student";
}

function renderSpeakerAvatar(role) {
  const names = {
    jiang: "坤哥",
    li: "芳姐",
    gan: "甘民",
    wuChinese: "小邓",
    wuMath: "陈大师",
    partner: "对象",
    roommate: "室友",
    student: "你",
  };
  return `
    <div class="speaker-card">
      <span class="speaker-avatar avatar-${role}" aria-hidden="true"></span>
      <strong>${names[role] || "你"}</strong>
    </div>
  `;
}

function renderTimeline() {
  if (!state.timeline.length) return "";
  return `
    <div class="day-log">
      <h3>今日大事记</h3>
      <ol>
        ${state.timeline.map((item) => `
          <li>
            <span>${item.chapter}</span>
            <strong>${item.choice}</strong>
            <em>${item.title}</em>
          </li>
        `).join("")}
      </ol>
    </div>
  `;
}

function renderNewUnlocks(items) {
  if (!items.length) return "";
  return `
    <div class="new-unlocks">
      <strong>NEW</strong>
      <p>${items.map((item) => item.title).join(" / ")}</p>
    </div>
  `;
}

function getSceneDecor(scene) {
  const props = {
    dorm: ["door", "bunk", "locker", "slippers", "fan"],
    classroom: ["boardText", "podium", "deskRows", "windowGrid", "classDoor", "flag"],
    field: ["track", "basketHoop", "goalPost", "bleachers", "ironFence", "fieldBall"],
    canteen: ["foodCounter", "menuBoard", "roundTables", "steamPot", "trayShelf"],
    campus: ["schoolGate", "mainBuilding", "noticeBoard", "treeLine", "stonePath"],
    nightDorm: ["moonWindow", "nightBunk", "phoneGlow", "sleepingDesk", "fan"],
    eveningClass: ["boardText", "lampRows", "deskRows", "clock", "windowNight", "podium"],
    ending: ["grayGate", "emptyRoad", "dimLamp", "cloudBlocks"],
  }[scene] || ["treeLine", "stonePath"];
  const label = `<span class="scene-title-label" aria-hidden="true">${SCENE_LABELS[scene] || "校园"}</span>`;
  return `${label}${props.map((name) => `<span class="scene-prop prop-${name}" aria-hidden="true"></span>`).join("")}`;
}

function getAnimationForChoice(choice, outcome, node) {
  const label = `${choice.label || ""} ${outcome.title || ""} ${outcome.text || ""}`;
  const tags = choice.tags || [];
  if (outcome.ending || outcome.kind === "special" && /老师|抓|停课|通报|学生会|宿管|发现/.test(label)) return "caught";
  if (/打球|篮球/.test(label)) return "basketball";
  if (/食堂|吃饭|宵夜|奶茶|餐/.test(label)) return "eat";
  if (/B站|视频/.test(label) || tags.includes("bsite")) return "bsite";
  if (/打游戏|开黑|游戏/.test(label) || choice.preset === "game") return "game";
  if (/三国杀|出牌/.test(label) || choice.preset === "sanguosha") return "cards";
  if (/手机/.test(label) || choice.preset === "phone") return "phone";
  if (/睡|午休|补觉|梦乡/.test(label)) return "sleep";
  if (/聊天|朋友|散步|对象|告别/.test(label) || tags.includes("social") || tags.includes("romance")) return "chat";
  if (/跑操|冲出|狂奔|体育生/.test(label) || node.scene === "field" && /正常跑操/.test(label)) return "run";
  if (/学习|听课|读书|刷题|晚自习|讨论题目/.test(label) || tags.includes("study")) return "study";
  if (/洗澡|冷水/.test(label)) return "shower";
  if (/电影/.test(label)) return "movie";
  if (/唱歌/.test(label)) return "sing";
  return "default";
}

function getEventAnimation(type) {
  const labels = {
    basketball: "打篮球中",
    eat: "吃饭中",
    bsite: "刷 B 站中",
    phone: "偷玩手机中",
    game: "打游戏中",
    cards: "打三国杀中",
    sleep: "睡觉中",
    chat: "聊天中",
    run: "跑操中",
    study: "学习中",
    caught: "被抓包",
    shower: "洗冷水澡",
    movie: "看电影中",
    sing: "唱歌中",
    default: "事件发生中",
  };
  return `
    <div class="event-animation anim-${type}" aria-hidden="true">
      <strong class="anim-action-label">${labels[type] || labels.default}</strong>
      <span class="anim-part part-a"></span>
      <span class="anim-part part-b"></span>
      <span class="anim-part part-c"></span>
      <span class="anim-part part-d"></span>
      <span class="anim-part part-e"></span>
    </div>
  `;
}

function renderEvent(outcome) {
  const changeItems = formatChanges(outcome.changes || {});
  const kindLabel = outcome.kind === "special" ? "特殊事件" : "普通事件";
  setAudioScene(outcome.kind === "special" ? "nightDorm" : (STORY[currentNodeId]?.scene || "campus"), outcome.kind);
  saveEventRecord(outcome);
  screen.innerHTML = `
    <section class="event-card ${outcome.kind}">
      <div class="event-stage">
        <div class="event-stage-inner">
          ${getEventAnimation(outcome.animation || "default")}
          <p>${kindLabel}</p>
        </div>
      </div>
      <div class="event-panel">
        ${renderSpeakerAvatar(getSpeakerForText(`${outcome.title} ${outcome.text}`))}
        <h2>${outcome.title}</h2>
        <p>${outcome.text}</p>
        <ul class="changes">${changeItems || "<li>状态不变</li>"}</ul>
        <button class="pixel-button" type="button" data-action="continue">Continue</button>
      </div>
    </section>
  `;
  playEventSound(outcome);
  screen.querySelector('[data-action="continue"]').addEventListener("click", continueAfterEvent);
}

function continueAfterEvent() {
  playSound("click");
  if (pendingNext.type === "ending") {
    showEnding(pendingNext.id);
    return;
  }
  if (pendingNext.type === "final") {
    showEnding(determineFinalEnding());
    return;
  }
  currentNodeId = pendingNext.id;
  renderChoice();
}

function determineFinalEnding() {
  const s = state;
  if (s.study >= 120 && s.stress <= 80 && s.energy >= 30 && !s.flags.hadNegativeSpecial) return "legend";
  if (!s.flags.hadNegativeSpecial && s.energy > 20 && s.stress < 100 && s.study > 50) return "survivalMaster";
  if (s.stats.overnight >= 2 && (s.stats.overnightStudy + s.stats.overnightEntertainment) >= 1 && s.energy > 0) return "midnightWarrior";
  if ((s.stats.device + s.stats.game + s.stats.bsite) >= 5 || s.stats.phoneSafe >= 3) return "netAddict";
  if ((s.stats.chat + s.stats.social) >= 5 && s.study < 60) return "socialStar";
  if (s.energy <= -50) return "exhausted";
  if (s.stress >= 150) return "pressureHero";
  if (s.study >= 100 && s.energy > 0) return "superGrinder";
  if (s.study >= 70 && s.stress < 100 && s.energy > 0) return "goodStudent";
  if (s.stress <= 20 && s.study < 50) return "buddhist";
  if (s.study <= 10) return "idler";
  if (s.stress <= 40 && s.energy >= 50 && s.study >= 40) return "sane";
  return "goodStudent";
}

function showEnding(id) {
  const ending = ENDINGS[id];
  const isEscapeEnding = id === "escapeBell";
  statusBar.classList.remove("hidden");
  escapeButton.classList.add("hidden");
  updateStatusBar();
  setAudioScene(ending.scene, "结局");
  const stats = state.stats;
  const hiddenEndings = getHiddenEndings(id);
  const specialTitles = getSpecialTitles(id);
  const newUnlocks = saveEndingRecord(id, hiddenEndings, specialTitles);
  const newUnlockHtml = renderNewUnlocks(newUnlocks);
  const timelineHtml = renderTimeline();
  const hiddenHtml = hiddenEndings.length
    ? `<div class="hidden-endings"><h3>额外触发的隐藏结局</h3>${hiddenEndings.map((item) => `<article><strong>《${item.title}》</strong><p>${item.desc}</p></article>`).join("")}</div>`
    : "";
  const titleHtml = specialTitles.length
    ? `<div class="hidden-endings"><h3>本次获得的特殊称号</h3>${specialTitles.map((item) => `<article><strong>${item.title}</strong><p>${item.desc}</p></article>`).join("")}</div>`
    : "";
  screen.innerHTML = `
    <section class="ending-card ${isEscapeEnding ? "escape-ending-card" : ""}">
      <div class="ending-art pixel-scene ${SCENES[ending.scene]} ${isEscapeEnding ? "escape-ending-art" : ""}">
        ${isEscapeEnding ? getEscapeEndingArt() : getSceneDecor(ending.scene)}
        ${isEscapeEnding ? "" : `<div class="pixel-character" aria-hidden="true"></div>`}
      </div>
      <div class="ending-panel">
        <p class="chapter-kicker">Ending Screen</p>
        <h2>《${ending.title}》</h2>
        <p>${ending.desc}</p>
        ${newUnlockHtml}
        <div class="final-grid">
          <div>学习进度：${state.study}</div>
          <div>压力：${state.stress}</div>
          <div>精力：${state.energy}</div>
          <div>今日事件：${stats.events}</div>
          <div>特殊事件：${stats.specialEvents}</div>
          <div>负面特殊：${stats.negativeSpecialEvents}</div>
        </div>
        <ul class="stats-list">
          <li>聊天/社交：${stats.chat + stats.social}</li>
          <li>手机/游戏/B站：${stats.device + stats.game + stats.bsite}</li>
          <li>恋爱相关：${stats.romance}</li>
          <li>玩手机未被抓：${stats.phoneSafe}</li>
          <li>运动/睡觉/唱歌：${stats.sport} / ${stats.sleep} / ${stats.sing}</li>
          <li>熬夜次数：${stats.overnight}</li>
          <li>熬夜学习：${stats.overnightStudy}</li>
          <li>熬夜娱乐：${stats.overnightEntertainment}</li>
        </ul>
        ${timelineHtml}
        ${hiddenHtml}
        ${titleHtml}
        <div class="ending-actions">
          <button class="pixel-button" type="button" data-action="restart">Restart</button>
          <button class="pixel-button secondary" type="button" data-action="menu">返回主菜单</button>
        </div>
      </div>
    </section>
  `;
  playEndingSound(id);
  screen.querySelector('[data-action="restart"]').addEventListener("click", startGame);
  screen.querySelector('[data-action="menu"]').addEventListener("click", renderMenu);
}

function getHiddenEndings(id) {
  return HIDDEN_ENDINGS.filter((ending) => ending.condition(state, id));
}

function getSpecialTitles(id) {
  return SPECIAL_TITLES.filter((title) => title.condition(state, id));
}

function createEmptySaveData() {
  return {
    version: 1,
    playCount: 0,
    endings: {},
    hiddenEndings: {},
    events: {},
    titles: {},
    lastPlayedAt: "",
  };
}

function loadSaveData() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createEmptySaveData();
    return { ...createEmptySaveData(), ...JSON.parse(raw) };
  } catch (error) {
    return createEmptySaveData();
  }
}

function writeSaveData(save) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch (error) {
    // Private browsing or full storage should not block gameplay.
  }
}

function saveEventRecord(outcome) {
  const save = loadSaveData();
  const id = makeArchiveId(outcome.title);
  const existing = save.events[id] || {};
  save.events[id] = {
    title: outcome.title,
    kind: outcome.kind,
    text: outcome.text,
    count: (existing.count || 0) + 1,
    lastSeenAt: new Date().toISOString(),
  };
  writeSaveData(save);
}

function saveEndingRecord(id, hiddenEndings, specialTitles) {
  const save = loadSaveData();
  const now = new Date().toISOString();
  const newUnlocks = [];
  save.playCount += 1;
  save.lastPlayedAt = now;
  if (!save.endings[id]) newUnlocks.push({ type: "ending", title: `《${ENDINGS[id].title}》` });
  save.endings[id] = {
    title: ENDINGS[id].title,
    desc: ENDINGS[id].desc,
    unlockedAt: save.endings[id]?.unlockedAt || now,
  };
  hiddenEndings.forEach((ending) => {
    if (!save.hiddenEndings[ending.id]) newUnlocks.push({ type: "hidden", title: `《${ending.title}》` });
    save.hiddenEndings[ending.id] = {
      title: ending.title,
      desc: ending.desc,
      unlockedAt: save.hiddenEndings[ending.id]?.unlockedAt || now,
    };
  });
  specialTitles.forEach((title) => {
    if (!save.titles[title.id]) newUnlocks.push({ type: "title", title: title.title });
    save.titles[title.id] = {
      title: title.title,
      desc: title.desc,
      unlockedAt: save.titles[title.id]?.unlockedAt || now,
    };
  });
  writeSaveData(save);
  return newUnlocks;
}

function makeArchiveId(text) {
  return String(text).replace(/\s+/g, "_");
}

function renderGallery() {
  statusBar.classList.add("hidden");
  escapeButton.classList.add("hidden");
  confirmModal.classList.add("hidden");
  setAudioScene("campus", "校园图鉴");
  const save = loadSaveData();
  const eventItems = Object.values(save.events)
    .sort((a, b) => String(b.lastSeenAt).localeCompare(String(a.lastSeenAt)));
  screen.innerHTML = `
    <section class="archive-screen pixel-panel">
      <div class="archive-header">
        <h2>校园图鉴</h2>
        <p>记录保存在这个浏览器里。同一个手机、同一个浏览器、同一个网址会继续保留。</p>
        <div class="save-summary">
          <span>游玩次数：${save.playCount}</span>
          <span>结局：${Object.keys(save.endings).length} / ${Object.keys(ENDINGS).length}</span>
          <span>隐藏：${Object.keys(save.hiddenEndings).length} / ${HIDDEN_ENDINGS.length}</span>
          <span>事件：${eventItems.length}</span>
          <span>称号：${Object.keys(save.titles).length} / ${SPECIAL_TITLES.length}</span>
        </div>
      </div>
      ${renderArchiveSection("结局图鉴", Object.entries(ENDINGS).map(([id, ending]) => ({
        id,
        title: `《${ending.title}》`,
        desc: ending.desc,
        unlocked: Boolean(save.endings[id]),
      })))}
      ${renderArchiveSection("隐藏结局", HIDDEN_ENDINGS.map((ending) => ({
        id: ending.id,
        title: `《${ending.title}》`,
        desc: ending.desc,
        unlocked: Boolean(save.hiddenEndings[ending.id]),
      })))}
      ${renderArchiveSection("特殊称号", SPECIAL_TITLES.map((title) => ({
        id: title.id,
        title: title.title,
        desc: title.desc,
        unlocked: Boolean(save.titles[title.id]),
      })))}
      <section class="archive-section">
        <h3>事件图鉴</h3>
        <div class="archive-grid">
          ${eventItems.length ? eventItems.map((item) => `
            <article class="archive-card unlocked">
              <span>${item.kind === "special" ? "特殊事件" : "普通事件"} · ${item.count || 1}次</span>
              <strong>${item.title}</strong>
              <p>${item.text}</p>
            </article>
          `).join("") : `<article class="archive-card locked"><span>未收集</span><strong>还没有事件记录</strong><p>开始游戏后，每次事件都会自动加入这里。</p></article>`}
        </div>
      </section>
      <div class="menu-actions archive-actions">
        <button class="pixel-button" type="button" data-action="start">开始游戏</button>
        <button class="pixel-button secondary" type="button" data-action="menu">返回主菜单</button>
      </div>
    </section>
  `;
  screen.querySelector('[data-action="start"]').addEventListener("click", startGame);
  screen.querySelector('[data-action="menu"]').addEventListener("click", renderMenu);
}

function renderArchiveSection(title, items) {
  return `
    <section class="archive-section">
      <h3>${title}</h3>
      <div class="archive-grid">
        ${items.map((item) => `
          <article class="archive-card ${item.unlocked ? "unlocked" : "locked"}">
            <span>${item.unlocked ? "已解锁" : "未解锁"}</span>
            <strong>${item.unlocked ? item.title : "???"}</strong>
            <p>${item.unlocked ? item.desc : "继续体验不同路线后会揭晓。"}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function getEscapeEndingArt() {
  return `
    <span class="escape-art-label">隐藏结局：结束这一切</span>
    <span class="escape-clock" aria-hidden="true"></span>
    <span class="escape-empty-desk" aria-hidden="true"></span>
    <span class="escape-chair" aria-hidden="true"></span>
    <span class="escape-bell" aria-hidden="true"></span>
    <span class="escape-gate" aria-hidden="true"></span>
    <span class="escape-rain" aria-hidden="true"></span>
    <span class="escape-note" aria-hidden="true">座位空了</span>
  `;
}

function formatChanges(changes) {
  const map = [
    ["study", "学习进度"],
    ["energy", "精力"],
    ["stress", "压力"],
  ];
  return map
    .filter(([key]) => changes[key])
    .map(([key, label]) => {
      const value = changes[key];
      const klass = value > 0 ? "positive" : "negative";
      return `<li class="${klass}">${label} ${value > 0 ? "+" : ""}${value}</li>`;
    })
    .join("");
}

function updateStatusBar() {
  document.getElementById("studyValue").textContent = state.study;
  document.getElementById("energyValue").textContent = `${state.energy} / 100`;
  document.getElementById("stressValue").textContent = `${state.stress} / 100`;
  document.getElementById("studyFill").style.width = `${clamp(state.study, 0, 100)}%`;
  document.getElementById("energyFill").style.width = `${clamp(state.energy, 0, 100)}%`;
  document.getElementById("stressFill").style.width = `${clamp(state.stress, 0, 100)}%`;
  const shouldHideEscape = state.stress < 100 || isMenuVisible() || state.flags.choseLife;
  escapeButton.classList.toggle("hidden", shouldHideEscape);
  if (shouldHideEscape) resetEscapeButtonPosition();
}

function isMenuVisible() {
  return Boolean(screen.querySelector(".main-menu"));
}

function moveEscapeButton() {
  const margin = 18;
  const width = escapeButton.offsetWidth || 150;
  const height = escapeButton.offsetHeight || 48;
  const maxX = Math.max(margin, window.innerWidth - width - margin);
  const bottomSafeArea = window.innerWidth <= 720 ? 112 : 24;
  const maxY = Math.max(margin, window.innerHeight - height - bottomSafeArea);
  const x = margin + Math.random() * (maxX - margin);
  const y = margin + Math.random() * (maxY - margin);
  escapeButton.style.left = `${Math.round(x)}px`;
  escapeButton.style.top = `${Math.round(y)}px`;
  escapeButton.style.right = "auto";
  escapeButton.style.bottom = "auto";
  escapeButton.textContent = escapeAttemptClicks === 3 ? "最后确认一次" : "我想结束这一切";
  escapeButton.classList.add("escape-button-fleeing");
}

function resetEscapeButtonPosition() {
  escapeButton.style.left = "";
  escapeButton.style.top = "";
  escapeButton.style.right = "";
  escapeButton.style.bottom = "";
  escapeButton.textContent = "我想结束这一切";
  escapeButton.classList.remove("escape-button-fleeing");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function ensureAudio() {
  try {
    if (audioContext) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    audioContext = new AudioCtx();
    audioMaster = audioContext.createGain();
    audioMusicGain = audioContext.createGain();
    audioAmbienceGain = audioContext.createGain();
    audioSfxGain = audioContext.createGain();
    audioMusicGain.connect(audioMaster);
    audioAmbienceGain.connect(audioMaster);
    audioSfxGain.connect(audioMaster);
    audioMaster.connect(audioContext.destination);
    refreshAudioLevels();
    return true;
  } catch (error) {
    return false;
  }
}

function refreshAudioLevels() {
  if (!audioMaster) return;
  const now = audioContext.currentTime;
  audioMaster.gain.setTargetAtTime(audioSettings.muted ? 0 : 1, now, 0.03);
  audioMusicGain.gain.setTargetAtTime(audioSettings.music * 0.18, now, 0.05);
  audioAmbienceGain.gain.setTargetAtTime(audioSettings.ambience * 0.22, now, 0.05);
  audioSfxGain.gain.setTargetAtTime(audioSettings.sfx * 0.42, now, 0.02);
}

function setAudioScene(scene, label = "") {
  const config = SCENE_AUDIO[scene] || SCENE_AUDIO.campus;
  const nextScene = `${config.mood}:${config.ambience}:${label.includes("结局") ? "end" : "play"}`;
  if (currentAudioScene === nextScene) return;
  currentAudioScene = nextScene;
  if (!ensureAudio()) return;
  startMusicLoop(config.mood);
  startAmbienceLoop(config.ambience);
}

function startMusicLoop(mood) {
  if (currentMusicMood === mood) return;
  currentMusicMood = mood;
  if (musicTimer) clearInterval(musicTimer);
  const pattern = getMusicPattern(mood);
  let step = 0;
  const tick = () => {
    if (!audioContext || audioSettings.muted || pattern.rest) return;
    const notes = pattern.notes[step % pattern.notes.length];
    notes.forEach((freq, i) => {
      playTone(freq, 0.09, 0.026, "square", audioMusicGain, i * 0.045);
    });
    step += 1;
  };
  tick();
  musicTimer = setInterval(tick, pattern.speed);
}

function startAmbienceLoop(ambience) {
  if (ambienceTimer) clearInterval(ambienceTimer);
  const tick = () => {
    if (!audioContext || audioSettings.muted) return;
    playAmbience(ambience);
  };
  tick();
  ambienceTimer = setInterval(tick, getAmbienceDelay(ambience));
}

function getMusicPattern(mood) {
  const patterns = {
    morning: { speed: 520, notes: [[262], [330], [392], [330], [294], [349], [392], [440]] },
    class: { speed: 610, notes: [[196], [247], [294], [247], [220], [262], [330], [262]] },
    field: { speed: 430, notes: [[262, 392], [330], [392, 523], [330], [294], [349], [440], [392]] },
    canteen: { speed: 470, notes: [[220], [277], [330], [370], [330], [277], [247], [294]] },
    campus: { speed: 560, notes: [[247], [294], [370], [330], [294], [247], [220], [294]] },
    evening: { speed: 720, notes: [[165], [196], [247], [220], [196], [165], [147], [196]] },
    night: { speed: 850, notes: [[131], [165], [196], [165], [147], [175], [196], [220]] },
    ending: { speed: 900, notes: [[196, 262], [220], [247, 330], [294], [262], [220], [196], [165]] },
  };
  return patterns[mood] || patterns.campus;
}

function getAmbienceDelay(ambience) {
  return {
    classroom: 1800,
    eveningClass: 2300,
    field: 1600,
    canteen: 1200,
    night: 2100,
    dorm: 2000,
    campus: 2600,
    ending: 3000,
  }[ambience] || 2400;
}

function playAmbience(ambience) {
  const pick = Math.random();
  if (ambience === "classroom" || ambience === "eveningClass") {
    playNoise(0.12, 0.018, audioAmbienceGain, 900, 0.02);
    if (pick > 0.55) playTone(760, 0.035, 0.02, "triangle", audioAmbienceGain, 0.08);
    if (pick > 0.75) playSound("whisper");
    if (pick > 0.86) playSound("pageTurn");
    if (ambience === "eveningClass" && pick > 0.66) playTone(120, 0.22, 0.012, "triangle", audioAmbienceGain, 0.12);
    return;
  }
  if (ambience === "field") {
    playTone(1250, 0.08, 0.03, "square", audioAmbienceGain, 0);
    if (pick > 0.45) playNoise(0.08, 0.02, audioAmbienceGain, 1200, 0.18);
    if (pick > 0.72) playSound("ball");
    if (pick > 0.88) playSound("whistle");
    return;
  }
  if (ambience === "canteen") {
    playTone(680, 0.035, 0.035, "square", audioAmbienceGain, 0);
    playTone(910, 0.026, 0.022, "square", audioAmbienceGain, 0.05);
    if (pick > 0.5) playNoise(0.09, 0.024, audioAmbienceGain, 1800, 0.1);
    if (pick > 0.58) playSound("canteenClink");
    if (pick > 0.82) playSound("canteenCrowd");
    return;
  }
  if (ambience === "night" || ambience === "dorm") {
    playTone(180 + pick * 90, 0.18, 0.02, "triangle", audioAmbienceGain, 0);
    if (pick > 0.6) playTone(1300, 0.06, 0.012, "sine", audioAmbienceGain, 0.2);
    if (ambience === "night" && pick > 0.78) playSound("tinyNotification");
    if (ambience === "dorm" && pick > 0.82) playSound("doorOpen");
    return;
  }
  if (ambience === "ending") {
    playTone(110, 0.4, 0.018, "triangle", audioAmbienceGain, 0);
    return;
  }
  playNoise(0.08, 0.012, audioAmbienceGain, 1000, 0);
}

function playChapterCue(chapter) {
  const cueKey = `${currentNodeId}:${chapter}`;
  if (lastAudioCue === cueKey) return;
  lastAudioCue = cueKey;
  if (/早读|语文课|理科课|英语课|班会课|体育课|晚读|晚自习/.test(chapter)) {
    playSound(chapter.includes("晚") ? "eveningBell" : "classBell");
  } else if (/起床/.test(chapter)) {
    playSound("wakeBell");
  } else if (/熄灯/.test(chapter)) {
    playSound("lightsOut");
  } else if (/熬夜/.test(chapter)) {
    playSound("midnight");
  }
}

function playChoiceFlavor(choice, outcome) {
  const tags = choice.tags || [];
  if (choice.preset === "phone" || tags.includes("device")) playSound("sneak");
  if (choice.preset === "game" || tags.includes("game")) playSound("gameStart");
  if (choice.preset === "sanguosha") playSound("card");
  if (choice.preset === "bsite" || tags.includes("bsite")) playSound("video");
  if (tags.includes("chat") || choice.label.includes("聊天")) playSound("whisper");
  if (tags.includes("romance") || choice.label.includes("对象")) playSound("sparkle");
  if (tags.includes("study") || choice.label.includes("学习")) playSound("pencil");
  if (choice.label.includes("睡")) playSound("sleepy");
  if (choice.label.includes("冷水澡")) playSound("cold");
  if (outcome.animation === "basketball") playSound("ball");
  if (outcome.animation === "eat") playSound("canteenClink");
  if (outcome.animation === "run") playSound("whistle");
  if (outcome.animation === "study") playSound("pageTurn");
  if (outcome.animation === "caught") playSound("doorOpen");
  if (outcome.ending) playSound("badLuck");
}

function playEventSound(outcome) {
  if (outcome.kind === "special") {
    playSound(outcome.ending ? "caught" : "alert");
  } else {
    playSound("soft");
  }
  if (outcome.title.includes("老师") || outcome.title.includes("抓") || outcome.title.includes("停课")) playSound("caught");
  if ((outcome.changes?.stress || 0) < 0) playSound("relief");
  if ((outcome.changes?.study || 0) > 0) playSound("pencil");
  if (outcome.title.includes("通宵") || outcome.text.includes("灵魂出窍")) playSound("dawn");
  if (outcome.animation === "basketball") playSound("ballNet");
  if (outcome.animation === "eat") playSound("canteenCrowd");
  if (outcome.animation === "run") playSound("footsteps");
  if (outcome.animation === "sleep") playSound("snore");
  if (outcome.animation === "bsite" || outcome.animation === "phone") playSound("tinyNotification");
  if (outcome.animation === "cards") playSound("cardCombo");
}

function playEndingSound(id) {
  if (id === "legend") {
    playSound("victory");
  } else if (id === "escapeBell") {
    playSound("grayEnd");
  } else if (ENDINGS[id]?.special) {
    playSound("badEnding");
  } else {
    playSound("ending");
  }
}

function playSound(type) {
  try {
    if (!ensureAudio() || audioSettings.muted) return;
    const now = audioContext.currentTime;
    if (type !== "click" && lastAudioCueAt && now - lastAudioCueAt < 0.018) return;
    lastAudioCueAt = now;
    const sequence = {
      start: [[220, 0, 0.08], [330, 0.08, 0.08], [440, 0.16, 0.12]],
      click: [[520, 0, 0.045], [260, 0.035, 0.035]],
      soft: [[330, 0, 0.07], [440, 0.06, 0.08]],
      alert: [[120, 0, 0.08], [80, 0.08, 0.1], [160, 0.17, 0.08]],
      ending: [[260, 0, 0.14], [330, 0.13, 0.14], [392, 0.28, 0.22]],
      victory: [[262, 0, 0.1], [330, 0.1, 0.1], [392, 0.2, 0.1], [523, 0.32, 0.24]],
      badEnding: [[196, 0, 0.16], [147, 0.15, 0.18], [98, 0.32, 0.28]],
      grayEnd: [[165, 0, 0.22], [147, 0.2, 0.22], [110, 0.42, 0.35]],
      classBell: [[988, 0, 0.12], [988, 0.16, 0.12], [740, 0.35, 0.16]],
      eveningBell: [[740, 0, 0.16], [622, 0.2, 0.16], [523, 0.42, 0.2]],
      wakeBell: [[880, 0, 0.08], [880, 0.11, 0.08], [880, 0.22, 0.08], [660, 0.34, 0.1]],
      lightsOut: [[330, 0, 0.12], [247, 0.14, 0.16], [165, 0.34, 0.24]],
      midnight: [[131, 0, 0.12], [196, 0.2, 0.08], [131, 0.38, 0.12]],
      sneak: [[620, 0, 0.03], [780, 0.05, 0.03], [620, 0.1, 0.03]],
      whisper: [[240, 0, 0.035], [270, 0.04, 0.035], [220, 0.08, 0.035]],
      pencil: [[900, 0, 0.025], [760, 0.04, 0.025], [980, 0.08, 0.025]],
      gameStart: [[196, 0, 0.05], [294, 0.05, 0.05], [392, 0.1, 0.06]],
      card: [[480, 0, 0.04], [360, 0.055, 0.04]],
      video: [[523, 0, 0.04], [659, 0.06, 0.04], [784, 0.12, 0.05]],
      sparkle: [[660, 0, 0.06], [880, 0.09, 0.06], [1320, 0.18, 0.08]],
      sleepy: [[220, 0, 0.16], [196, 0.16, 0.18]],
      cold: [[1100, 0, 0.035], [880, 0.05, 0.035], [660, 0.1, 0.06]],
      caught: [[98, 0, 0.08], [98, 0.1, 0.08], [740, 0.18, 0.08]],
      badLuck: [[147, 0, 0.1], [123, 0.12, 0.12]],
      relief: [[392, 0, 0.08], [523, 0.08, 0.12]],
      dawn: [[196, 0, 0.12], [247, 0.16, 0.12], [330, 0.34, 0.18]],
      ball: [[180, 0, 0.04], [180, 0.12, 0.035], [260, 0.24, 0.05]],
      ballNet: [[660, 0, 0.035], [880, 0.04, 0.04], [440, 0.11, 0.05]],
      canteenClink: [[980, 0, 0.025], [1220, 0.05, 0.025], [760, 0.1, 0.035]],
      canteenCrowd: [[240, 0, 0.05], [260, 0.04, 0.05], [300, 0.1, 0.05], [280, 0.15, 0.05]],
      whistle: [[1600, 0, 0.09], [1600, 0.14, 0.08]],
      footsteps: [[120, 0, 0.035], [130, 0.09, 0.035], [118, 0.18, 0.035], [135, 0.27, 0.035]],
      pageTurn: [[700, 0, 0.028], [520, 0.05, 0.04]],
      doorOpen: [[90, 0, 0.08], [220, 0.07, 0.05], [700, 0.13, 0.03]],
      snore: [[170, 0, 0.18], [135, 0.2, 0.18]],
      tinyNotification: [[1047, 0, 0.035], [1319, 0.06, 0.04]],
      cardCombo: [[420, 0, 0.035], [500, 0.05, 0.035], [360, 0.1, 0.04], [560, 0.16, 0.05]],
    }[type] || [[320, 0, 0.08]];
    sequence.forEach(([freq, delay, duration], index) => {
      playTone(freq, duration, 0.08, index % 2 ? "triangle" : "square", audioSfxGain, delay);
    });
  } catch (error) {
    // Browsers may block audio until a click; the game remains playable without sound.
  }
}

function playTone(freq, duration, volume, wave, output, delay = 0) {
  if (!audioContext || !output) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const start = audioContext.currentTime + delay;
  const end = start + duration;
  osc.type = wave;
  osc.frequency.setValueAtTime(Math.max(40, freq), start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);
  osc.connect(gain);
  gain.connect(output);
  osc.start(start);
  osc.stop(end + 0.02);
}

function playNoise(duration, volume, output, tone = 900, delay = 0) {
  if (!audioContext || !output) return;
  const bufferSize = Math.max(1, Math.floor(audioContext.sampleRate * duration));
  const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  const start = audioContext.currentTime + delay;
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(tone, start);
  filter.Q.setValueAtTime(6, start);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(output);
  source.start(start);
  source.stop(start + duration);
}
