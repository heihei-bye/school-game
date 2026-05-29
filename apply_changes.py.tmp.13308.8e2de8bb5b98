import re

with open('script.js', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update save key
content = content.replace('ganzhouSchoolDaySaveV1', 'gzSchoolDay3206V1')

# 2. Update teacher names
content = content.replace('伍老师', '小邓')
content = content.replace('吴老师', '陈大师')
content = content.replace('甘平', '甘民')
content = content.replace('钟平', '甘民')

# 3. Update getSpeakerForText function
old_speaker = '''function getSpeakerForText(text) {
  if (/老甘|甘老师|甘民|纪律|抓|停课|耳机|手机|跑操/.test(text)) return "gan";
  if (/小邓|语文|古诗|文学/.test(text)) return "wuChinese";
  if (/陈大师|理科|数学|题目|刷题/.test(text)) return "wuMath";
  if (/对象|恋爱|奶茶|告别|散步/.test(text)) return "partner";
  if (/室友|宿舍|寝室|三国杀|开黑|3301/.test(text)) return "roommate";
  return "student";
}'''

new_speaker = '''function getSpeakerForText(text) {
  if (/坤哥|江老师|坤坤/.test(text)) return "jiang";
  if (/芳姐|李芳/.test(text)) return "li";
  if (/老甘|甘老师|甘民|纪律|抓|停课|耳机|手机|跑操/.test(text)) return "gan";
  if (/小邓|语文|古诗|文学/.test(text)) return "wuChinese";
  if (/陈大师|理科|数学|题目|刷题/.test(text)) return "wuMath";
  if (/对象|恋爱|奶茶|告别|散步/.test(text)) return "partner";
  if (/室友|宿舍|寝室|三国杀|开黑|3206/.test(text)) return "roommate";
  return "student";
}'''

content = content.replace(old_speaker, new_speaker)

# 4. Update renderSpeakerAvatar function
old_names = '''function renderSpeakerAvatar(role) {
  const names = {
    gan: "老甘",
    wuChinese: "小邓",
    wuMath: "陈大师",
    partner: "对象",
    roommate: "室友",
    student: "你",
  };'''

new_names = '''function renderSpeakerAvatar(role) {
  const names = {
    jiang: "坤哥",
    li: "芳姐",
    gan: "甘民",
    wuChinese: "小邓",
    wuMath: "陈大师",
    partner: "对象",
    roommate: "室友",
    student: "你",
  };'''

content = content.replace(old_names, new_names)

# 5. Update morningReading scene
content = content.replace(
    '早读开始，空气中漂浮着英语单词、古诗和没睡醒的灵魂。甘民在走廊巡纪律，甘民偶尔从后门飘过。',
    '早读开始，空气中漂浮着英语单词、古诗和没睡醒的灵魂。甘民在走廊巡纪律，坤哥偶尔从后门飘过。'
)

# 6. Update eveningStudy scene (晚自习)
old_evening = '''  eveningStudy: {
    chapter: "晚自习",
    scene: "eveningClass",
    text: "晚自习的灯亮得很稳定，像一台专门生产压力的机器。甘民和甘民轮流巡楼，脚步声比铃声还有效。",
    choices: [
      { label: "睡觉", next: "afterEveningStudy", event: event("ordinary", "晚自习补觉", "你低头睡了一会，笔还握在手里，姿势十分学术。", { energy: 20 }) },
      { label: "学习", preset: "eveningStudy", next: "afterEveningStudy", tags: ["study"] },
      { label: "玩手机", preset: "phone", next: "afterEveningStudy", tags: ["device"] },
      {
        label: "边学习边听歌",
        next: "afterEveningStudy",
        random: [
          event("ordinary", "没有被甘民发现", "音乐和题目奇妙同步，你像在给作业打节拍。", { study: 20, energy: -10 }),
          event("special", "被甘民发现耳机", "甘民拔出耳机的瞬间，你的歌单也社死了。", { study: 10, energy: -10, stress: 10 }, { negative: true }),
        ],
        tags: ["study", "device"],
      },
      { label: "去校园散步", next: "eveningWalk", event: event("ordinary", "离开教室", "你走出教室，晚风比讲义更容易理解。"), scene: "campus" },
    ],
  },'''

new_evening = '''  eveningStudy: {
    chapter: "晚自习",
    scene: "eveningClass",
    text: "晚自习的空气里弥漫着焦虑和困意。",
    choices: [
      { label: "学习", preset: "eveningStudy", next: "campusWalk", tags: ["study"] },
      { label: "玩手机", preset: "phone", next: "campusWalk", tags: ["device"] },
      { label: "睡觉", preset: "sleepClass", next: "campusWalk" },
      { label: "偷偷溜出去", next: "campusWalk" },
      {
        label: "下五子棋",
        next: "campusWalk",
        event: event("ordinary", "五子棋大战", "到处要来一张方格纸，一节晚自习就打发掉了。", { stress: -10 }),
      },
    ],
  },'''

content = content.replace(old_evening, new_evening)

# 7. Add campusWalk node
campus_walk = '''  campusWalk: {
    chapter: "校园散步",
    scene: "field",
    text: "下第一节晚自习了。路灯下有人跑步，有人谈心，有人靠在走廊墙边，只是想吹吹风。",
    choices: [
      { label: "跑步", next: "eveningSelfStudy2" },
      { label: "散步", next: "eveningSelfStudy2" },
      { label: "吹风", next: "eveningSelfStudy2" },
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
  },'''

content = content.replace('  afterEveningStudy: {', campus_walk + '\n  afterEveningStudy: {')

# 8. Update afterEveningStudy scene
old_after = '''  afterEveningStudy: {
    chapter: "晚自习结束后",
    scene: "campus",
    text: "晚自习结束，人流从教学楼涌出。一天还没结束，住校生活懂得加戏。",
    choices: [
      { label: "去食堂买宵夜", next: "lightsOut", event: event("ordinary", "宵夜安慰", "你买到一份热乎的宵夜，压力短暂下降。", { stress: -10 }), scene: "canteen" },
      { label: "看B站", preset: "bsite", next: "lightsOut", tags: ["bsite", "device"] },
      { label: "回去洗澡", next: "lightsOut", event: event("ordinary", "洗澡重置", "热水让你短暂相信明天会更好。"), scene: "nightDorm" },
      { label: "学习", preset: "normalStudy", next: "lightsOut", tags: ["study"] },
      {
        label: "偷偷送对象出校门",
        next: "lightsOut",
        random: [
          event("special", "室友开始紧张找人", "室友非常着急并报告甘民，甘民也被惊动，大家都开始紧张找人。你和对象告别聊天了一会。", { stress: -10 }),
          event("ordinary", "校门口告别", "你和对象在校门口亲密告别了一会。", { stress: -10 }),
        ],
        tags: ["romance", "social"],
      },
    ],
  },'''

new_after = '''  afterEveningStudy: {
    chapter: "下晚自习后",
    scene: "classroom",
    text: "下晚自习了，走廊上挤满了回寝室的人流。你站在教室门口，今晚怎么过？",
    choices: [
      { label: "去食堂买夜宵", next: "canteenNightSnack" },
      { label: "留在教室再学一会", next: "studyLate" },
      { label: "回寝室", next: "backToDorm" },
      { label: "在教室玩一体机", next: "playWithSmartBoard" },
    ],
  },
  canteenNightSnack: {
    chapter: "去食堂买夜宵",
    scene: "canteen",
    text: "你往食堂走去，希望能买到点吃的。",
    choices: [
      { label: "买到夜宵", next: "nightDorm" },
      { label: "食堂关门了", next: "nightDorm" },
    ],
  },
  studyLate: {
    chapter: "留在教室再学一会",
    scene: "classroom",
    text: "你决定再学一会，教室里还有几个同学也在。",
    choices: [
      { label: "认真学习", next: "nightDorm" },
      { label: "和同学聊天", next: "nightDorm" },
      { label: "学太晚了，寝室关门", next: "callSecurity" },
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
      { label: "室友都在打三国杀", next: "nightDorm" },
      { label: "室友已经睡了", next: "nightDorm" },
      { label: "宿管阿姨查寝", next: "nightDorm" },
      { label: "开会聊天", next: "nightDorm" },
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
      { label: "看视频", next: "nightDorm" },
      { label: "和同学一起玩", next: "nightDorm" },
    ],
  },'''

content = content.replace(old_after, new_after)

# 9. Update lightsOut scene to nightDorm
old_lights = '''  lightsOut: {
    chapter: "熄灯后",
    scene: "nightDorm",
    text: "宿舍熄灯，真正的住校副本才刚刚加载。",
    choices: [
      { label: "打三国杀", preset: "sanguosha", next: "overnightStage", tags: ["game", "social"] },
      { label: "玩手机", next: "phoneAfterLights", event: event("ordinary", "被窝发光", "你把亮度调到最低，像在进行某种秘密仪式。"), tags: ["device"] },
      { label: "学习", preset: "normalStudy", next: "overnightStage", tags: ["study"] },
      { label: "熄灯后洗冷水澡", next: "overnightStage", event: event("ordinary", "冷水澡怀疑人生", "你在冰冷的水里怀疑人生。", { energy: -20, stress: 10 }) },
    ],
  },'''

new_lights = '''  nightDorm: {
    chapter: "熄灯后",
    scene: "dorm",
    text: "熄灯了，宿舍的夜生活才刚刚开始。",
    choices: [
      { label: "睡觉", next: "lateNight" },
      { label: "玩手机", preset: "phone", next: "lateNight", tags: ["device"] },
      { label: "讲故事", next: "lateNight" },
      { label: "吃饭", next: "eatAtNight" },
      { label: "三国杀", next: "playCardsAtNight" },
    ],
  },
  eatAtNight: {
    chapter: "吃饭",
    scene: "dorm",
    text: "你拿出了今晚的口粮。",
    choices: [
      { label: "泡面", next: "lateNight" },
      { label: "吃零食", next: "lateNight" },
      { label: "欧阳外带", next: "lateNight" },
    ],
  },
  playCardsAtNight: {
    chapter: "三国杀",
    scene: "dorm",
    text: "你拿出了三国杀，开始今晚的战斗。",
    choices: [
      { label: "玩到11点", next: "lateNight" },
      { label: "玩到12点", next: "lateNight" },
      { label: "玩到凌晨", next: "lateNight" },
      { label: "五楼 三点", next: "lateNight" },
    ],
  },'''

content = content.replace(old_lights, new_lights)

# 10. Add lateNight node before overnightStage
late_night = '''  lateNight: {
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
  },'''

content = content.replace('  overnightStage: {', late_night + '\n  overnightStage: {')

# 11. Add scienceHomeworkInEnglish preset
new_preset = '''  scienceHomeworkInEnglish: {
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
  },'''

content = content.replace('  eveningStudy: {', new_preset + '\n  eveningStudy: {')

# 12. Update englishClass scene
old_english = '''  englishClass: {
    chapter: "下午英语课",
    scene: "classroom",
    text: "下午英语课由甘老师上。大家私下叫他老甘，但他管纪律的时候一点也不甜。",
    choices: [
      { label: "学习", preset: "normalStudy", next: "classMeeting", tags: ["study"] },
      { label: "睡觉", preset: "sleepClass", next: "classMeeting" },
      { label: "玩手机", preset: "phone", next: "classMeeting", tags: ["device"] },
    ],
  },'''

new_english = '''  englishClass: {
    chapter: "下午英语课",
    scene: "classroom",
    text: "下午是芳姐的英语课，好困好困，不想写一百题。",
    choices: [
      { label: "学习", preset: "normalStudy", next: "classMeeting", tags: ["study"] },
      { label: "睡觉", preset: "sleepClass", next: "classMeeting" },
      { label: "玩手机", preset: "phone", next: "classMeeting", tags: ["device"] },
      { label: "写理科作业", preset: "scienceHomeworkInEnglish", next: "classMeeting" },
    ],
  },'''

content = content.replace(old_english, new_english)

# 13. Update classMeeting scene
old_class = '''  classMeeting: {
    chapter: "班会课",
    scene: "classroom",
    text: "班会课开始，主题永远严肃，学生永远想放电影。甘民强调年级纪律，甘民负责盯后排。",
    choices: [
      { label: "玩手机", preset: "phone", next: "activityClass", tags: ["device"] },
      { label: "睡觉", preset: "sleepClass", next: "activityClass" },
      { label: "听班会", next: "activityClass", event: event("ordinary", "认真听班会", "你听完了所有通知，状态没有变化，人生也是。") },
      {
        label: "起哄让甘民放电影",
        next: "activityClass",
        random: [
          event("ordinary", "成功看到电影", "甘民真的打开了电影，全班像获得临时赦免。", { stress: -10 }),
          event("special", "被甘民批评起哄", "你的提议被甘民定义为扰乱班会秩序，甘民的名字也出现在警告里。", { stress: 10 }, { negative: true }),
        ],
        tags: ["social"],
      },
      {
        label: "偷偷跑下楼占球场",
        next: "activityClass",
        before: (s) => { s.flags.occupiedActivityField = true; },
        event: event("ordinary", "活动课战略部署", "你提前抵达球场，像战术大师一样占住了位置。", { stress: -10, energy: -10 }),
      },
    ],
  },'''

new_class = '''  classMeeting: {
    chapter: "班会课",
    scene: "classroom",
    text: "班会课开始，坤随便说几句，就开始安排大扫除和换位置了。",
    choices: [
      { label: "玩手机", preset: "phone", next: "activityClass", tags: ["device"] },
      { label: "睡觉", preset: "sleepClass", next: "activityClass" },
      { label: "听班会", next: "activityClass" },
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
    ],
  },'''

content = content.replace(old_class, new_class)

# 14. Update activityClass scene
old_activity = '''  activityClass: {
    chapter: "活动课",
    scene: "field",
    text: "活动课终于来了。自由度上升，风险也跟着上升。",
    choices: [
      { label: "睡觉", next: "activitySleep", event: event("ordinary", "寻找睡觉地点", "你开始评估教室和寝室哪个更像临时避难所。") },
      { label: "学习", preset: "normalStudy", next: "eveningReading", tags: ["study"] },
      {
        label: "打球",
        next: "eveningReading",
        disabled: (s) => !s.flags.occupiedActivityField,
        disabledHint: "因为班会课没有提前占球场，所以现在没有位置打球。",
        event: event("ordinary", "活动课打球", "你打到了球，也打掉了一点压力。", { stress: -20, energy: -10 }),
        tags: ["social"],
      },
      { label: "回寝室打三国杀", preset: "sanguosha", next: "eveningReading", tags: ["game", "social"] },
      { label: "打游戏", preset: "game", next: "eveningReading", tags: ["game", "device"] },
      { label: "在班上看B站", preset: "bsite", next: "eveningReading", tags: ["bsite", "device"] },
    ],
  },'''

new_activity = '''  activityClass: {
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
  },'''

content = content.replace(old_activity, new_activity)

# 15. Update ENDINGS
content = content.replace('title: "打游戏被老甘抓到",', 'title: "打游戏被坤哥抓到",')
content = content.replace(
    'desc: "屏幕还停在结算页，甘老师已经站在你身后。同学私下叫他老甘，但此刻没人敢笑。",',
    'desc: "屏幕还停在结算页，坤哥已经站在你身后。",'
)

# Delete phoneSuspended and romanceCaught
content = content.replace(
    '''  phoneSuspended: {
    title: "上课玩手机被停课一周",
    desc: "你本想短暂逃离课堂，结果被甘民精准抓包，获得了为期一周的“深度反思套餐”。",
    scene: "classroom",
    special: true,
  },
  romanceCaught: {
    title: "谈恋爱被发现，请家长，被迫分手",
    desc: "甘民和甘民的眼神像年级监控，家长的电话像早读铃一样准时响起。",
    scene: "campus",
    special: true,
  },
  nightTeamCaught: {''',
    '''  nightTeamCaught: {'''
)

content = content.replace(
    'desc: "你成功在学习、压力与身体状态之间保持了平衡。小邓、陈大师和甘民都觉得你还算正常。",',
    'desc: "你成功在学习、压力与身体状态之间保持了平衡。江老师，芳姐，陈大师都觉得你是大才。",'
)

content = content.replace(
    'desc: "你已经对压力完全麻木。甘民提醒纪律时，你甚至还能笑出来。",',
    'desc: "你已经对压力完全麻木。老师提醒纪律时，你甚至还能笑出来。",'
)

content = content.replace(
    'desc: "你可能是全校唯一一个精神状态正常的住校生。",',
    'desc: "你可能是全校为数不多精神状态正常的住校生。",'
)

content = content.replace(
    'desc: "你可能记不住公式，但你记得每个人的八卦。",',
    'desc: "聊八卦不比上课好听？",'
)

# Delete campusCouple
content = content.replace(
    '''  campusCouple: {
    title: "校园情侣",
    desc: "在高压校园里，你至少还拥有一点青春偶像剧。",
    scene: "campus",
  },
  survivalMaster: {''',
    '''  survivalMaster: {'''
)

# 16. Update HIDDEN_ENDINGS
content = content.replace(
    'desc: "你至少三次玩手机都没被甘民抓到。年级监控系统今晚可能刚好眨了眼。",',
    'desc: "你至少三次玩手机都没被坤坤抓到。年级监控系统今晚可能刚好眨了眼。",'
)

content = content.replace(
    '''  {
    id: "romanceBranch",
    title: "青春偶像剧支线",
    desc: "你多次选择和对象相关行动，还没有被甘民和甘民请家长。校园高压锅里冒出了一点甜味。",
    condition: (s, id) => s.stats.romance >= 2 && id !== "romanceCaught",
  },
  {
    id: "sportLover",''',
    '''  {
    id: "sportLover",'''
)

content = content.replace(
    'desc: "你把体育课和活动课都变成了球场时间。学习进度不一定涨，投篮手感确实涨了。",',
    'desc: "什么课？什么课都可以是体育课。",'
)

content = content.replace(
    'desc: "你多次发动牌局，把宿舍生活玩成了低配赤壁之战。",',
    'desc: "弥补了理科生不能选历史的遗憾。",'
)

# 17. Update SPECIAL_TITLES
content = content.replace('title: "甘民重点观察对象",', 'title: "江老师重点观察对象",')
content = content.replace(
    'desc: "你触发了多次纪律相关风险。甘民路过你座位时，脚步会自动慢半拍。",',
    'desc: "你触发了多次纪律相关风险。江老师路过你座位时，脚步会自动慢半拍。",'
)

content = content.replace('title: "甘民雷达幸存者",', 'title: "甘组长雷达幸存者",')
content = content.replace(
    'desc: "你多次靠近年级组雷达范围，却没有被甘民彻底锁定。",',
    'desc: "你多次靠近年级组雷达范围，却没有被甘组长彻底锁定。",'
)

content = content.replace('title: "3301宿舍战神",', 'title: "3206宿舍战神",')
content = content.replace(
    'desc: "你把宿舍生活玩出了战术深度，睡觉、牌局和熄灯后的操作都很有3301风格。",',
    'desc: "3206不犯小事，要干就干大的。",'
)

# 18. Fix romanceCaught references
content = content.replace('id !== "romanceCaught"', 'id !== "gameCaught"')
content = content.replace('id !== "phoneSuspended"', 'id !== "gameCaught"')

# 19. Remove ending references from events
content = content.replace(
    'ending: "romanceCaught",',
    ''
)
content = content.replace(
    'ending: "phoneSuspended",',
    ''
)

# 20. Update determineFinalEnding
content = content.replace(
    'if (s.stats.romance >= 2) return "campusCouple";',
    ''
)

with open('script.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("All modifications applied successfully!")
