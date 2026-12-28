import type { CourseDefinition } from '../engine/types';

/**
 * 第 3 关 上 · 搭台：Suno 音乐创作全流程（25 页原创交互课件）
 */
export const course3a: CourseDefinition = {
  id: 'c3a',
  stageBadge: '第3关 上 · 搭台',
  shortTitle: 'Suno 音乐创作全流程',
  fullTitle: '第3关 上 · 零乐理玩转 Suno 写歌、音色克隆与分轨精修',
  summary:
    '不懂五线谱、不会弹吉他也能玩转 Suno！从音乐制作四时代试听实验室起步，系统掌握 Suno 简单模式、高级模式结构标签与曲风配方、音色 Persona 克隆、编辑器局部改词、五大进阶招式与 4 轨分轨混音，挑出你的黄金 30 秒高潮段直通下午 MV 拍摄。',
  tags: ['Suno全流程', '简单与高级模式', '音色Persona克隆', '编辑器与分轨', '语音音效视觉延展'],
  accentHue: '#4F46E5',
  themeSkin: 'vinyl',
  slides: [
    // 01 封面
    {
      id: 'c3a-01',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: '第3关 上：Suno 音乐创作全流程',
      template: 'ink-cover',
      stageTag: 'AI 实战工坊 · 第3关 上',
      stageNum: '03A',
      sealText: '搭台',
      coverMotif: 'vinyl',
      bgTone: 'indigo',
      eyebrow: '音画双绝上半场 · 先用 Suno 把好歌唱响',
      headline: '不懂乐理五线谱，用 Suno 写出你的第一首原创单曲',
      accentWord: '用 Suno 写出',
      subtitle: '从简单模式一句话生成 BGM，到高级模式控曲风、音色克隆、编辑器单句修音与 4 轨分轨混音，零基础全程听得懂、改得动。',
      highlights: [
        '现场试听实验：4 代音乐工具演变合成器 + 4 轨真实 Web Audio 分轨混音台',
        '吃透 Suno 全家桶：简单模式、高级模式、Persona 音色克隆、编辑器与五大进阶招',
        '完美衔接下午课：精准挑出“黄金 30 秒”高潮段并延展语音/音效/封面，直通电影感 MV',
      ],
      ctaText: '走进 Suno 录音棚',
    },

    // 01b 核心观念宣言：AI 写歌 ≈ 搭乐高积木
    {
      id: 'c3a-01b',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: '核心观念：AI 写歌 ≈ 搭乐高积木',
      template: 'statement-hero',
      eyebrow: '先建立一个反直觉的创作观',
      headline: '你不需要会五线谱，也能像制作人一样搭出完整单曲',
      accentWord: '搭乐高积木',
      bigStatement: 'AI 写歌 ≈ 搭乐高积木',
      highlightToken: '搭乐高积木',
      formula: '结构标签 + 曲风配方 + 局部精修 = 发行级成品',
      footnotes: [
        {
          label: '01 · 控结构',
          text: '用 [Intro] [Verse] [Chorus] [Outro] 六个方括号，把整首歌的情绪起伏排兵布阵。',
        },
        {
          label: '02 · 配曲风',
          text: '用 5–8 个精准英文流派、乐器与人声词定调，告别“随便写首好听的歌”盲盒抽卡。',
        },
        {
          label: '03 · 局部修',
          text: '唱歪一句绝不整首重抽，用编辑器框选 4 秒局部替换，再导出分轨精调音质。',
        },
      ],
    },

    // 02 章节过场：听懂 AI 音乐
    {
      id: 'c3a-02',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: '章节过场：听懂 AI 音乐与 Suno',
      template: 'section-divider',
      sectionIndex: 'PART 01',
      sectionTag: '听懂 AI 音乐',
      motif: 'wave',
      headline: '写歌曾经是百万录音棚的专利，现在在 Suno 里人人都能开口成曲',
      accentWord: '人人都能开口成曲',
      subtitle: '我们先用 2 分钟听懂音乐制作走过的四个时代，再摸清 Suno 的四大创作模式，写出你的第一段旋律。',
      summaryPoints: [
        '亲手点开音频实验室，听见四代音乐制作工具的音色变迁',
        '一张表看清 Suno 四大核心创作模式与 Free / Pro / Premier 商用版权边界',
        '30 秒跑通 Suno 简单模式，先让脑海里的画面响起第一段声音',
      ],
    },

    // 03 音乐制作四时代演进与合成器试听实验室
    {
      id: 'c3a-03',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: '交互实验：音乐制作四时代演进与试听',
      template: 'music-studio-lab',
      mode: 'history',
      eyebrow: '交互实验室 · 打开音量点击试听',
      headline: '从木吉他到 Suno 生成式 AI：音乐创作门槛是如何一步步归零的',
      accentWord: '门槛一步步归零',
      subtitle: '依次点击 4 个时代的波形卡片，直观听见从原声乐器、模拟磁带、电脑编曲到 AI 作曲的进化。',
      tipBar: '浏览器内置 Web Audio 实时合成发声，无需联网下载音频，点击卡片即可现场试听！',
    },

    // 04 Suno 四大创作模式与权益实战对比
    {
      id: 'c3a-04',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: 'Suno 四大核心模式与权益商用对比',
      template: 'comparison-table',
      eyebrow: 'Suno 全景地图 · 什么时候该切哪种模式',
      headline: '一张表看懂 Suno 四大创作模式与版权权益',
      accentWord: 'Suno 四大模式',
      subtitle: '别只停在首页输入框盲抽！从简单模式到高级模式、音色克隆与编辑器分轨，每一步都有明确分工。',
      columns: [
        { key: 'mode', label: 'Suno 核心模式' },
        { key: 'power', label: '核心控制能力', highlight: true },
        { key: 'tier', label: 'Free / Pro / Premier 权益' },
        { key: 'scene', label: '最佳实战场景' },
      ],
      rows: [
        {
          brandKey: 'suno',
          cells: {
            mode: '简单模式（Simple）',
            power: '一句话包办作词、作曲与编曲，支持勾选 Instrumental 纯音乐',
            tier: 'Free 每日免费积分即可畅玩（仅限非商用）',
            scene: '快速找灵感、30 秒出咖啡馆/Vlog 纯音乐氛围 BGM',
          },
        },
        {
          brandKey: 'suno',
          recommended: true,
          cells: {
            mode: '高级模式（Custom）',
            power: '自由掌控结构化歌词、Style 曲风配方与 Exclude 排除风格',
            tier: '全档位开放；Pro / Premier 期间生成的作品享商用归属',
            scene: '创作完整原创歌曲、精准安排前奏/主歌/副歌起伏',
          },
        },
        {
          brandKey: 'suno',
          cells: {
            mode: '音色克隆（Persona）',
            power: '从满意单曲提取固定主唱声线与唱腔，跨曲目复用同一歌手',
            tier: 'Pro / Premier 订阅核心进阶能力',
            scene: '打造个人虚拟歌手 IP、连续专辑与系列品牌主题曲',
          },
        },
        {
          brandKey: 'suno',
          cells: {
            mode: '编辑器 / Studio 精修',
            power: '波形级单句改词、裁切淡出、续写、重制（Remaster）与分轨（Stems）',
            tier: 'Pro / Premier 开放完整精修工具与 WAV 无损/分轨导出',
            scene: '把 85 分半成品修到 98 分，导出干净音频衔接 MV 剪辑',
          },
        },
      ],
      verdict: '实战建议：先用 Suno Free 每天免费积分把简单与高级模式练熟；要做单句修音、分轨下载或商用发行时再升级 Pro / Premier。',
    },

    // 05 简单模式：一句话从灵感到完整单曲
    {
      id: 'c3a-05',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: 'Suno 简单模式：一句话先让灵感发声',
      template: 'gear-feature',
      eyebrow: '零基础起手式 · Suno Simple Mode',
      headline: '还没写好歌词？先用“一句话公式”试出你想要的氛围',
      accentWord: '一句话公式',
      subtitle: 'Suno 简单模式（Simple）会自动帮你包办作词、作曲、编曲和演唱，最适合找灵感与快速出纯音乐 BGM。',
      brandKey: 'suno',
      rightQuote: '记住：只写“一首好听的歌”等于瞎蒙；把场景、风格和情绪说清，第一把就能惊艳。',
      features: [
        {
          badge: '要素 01 · 场景',
          title: '这首歌在什么画面里响起？',
          description: '例如“下班后的海边公路”“周末午后雨声中的老旧书店”，画面感越强旋律越贴合。',
        },
        {
          badge: '要素 02 · 曲风',
          title: '选定 1–2 个音乐流派与主乐器',
          description: '例如“温暖原声民谣，木吉他指弹搭配轻柔大提琴”或“轻松复古 City Pop”。',
        },
        {
          badge: '要素 03 · 人声',
          title: '决定要唱出来，还是只要纯伴奏',
          description: '做播客/探店垫乐请务必勾选「Instrumental（纯音乐）」，避免人声和你的解说打架。',
        },
      ],
      promptExample: {
        label: 'Suno 简单模式高分示例（直接可用）',
        content: 'Warm lo-fi acoustic jazz for a sunny weekend coffee shop afternoon, soft electric piano and brushed drums, cozy and relaxing',
      },
      chinaNote: 'Suno 实操技巧：在简单模式下写英文场景与乐器描述，编曲还原度更稳；中文打完直接用「沉浸式翻译」连按 3 次空格即可秒翻。',
    },

    // 06 简单模式实操带练
    {
      id: 'c3a-06',
      chapterId: 'c3a-basics',
      chapterTitle: '听懂 AI 音乐与 Suno 入门',
      slideTitle: '手把手试水：30 秒用 Suno 生成第一首咖啡馆 BGM',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/suno.webp',
      screenshotCaption: 'Suno 官方创作界面：一句话输入即可开启 Simple / Advanced 写歌',
      annotations: [
        {
          stepIndex: 0,
          num: '1',
          label: '一句话灵感输入框',
          detail: '填入“场景 + 乐器 + 情绪”英文配方，轻松跑出首段氛围 BGM 或歌曲',
          x: 23,
          y: 56,
          w: 53,
          h: 12,
          tone: 'cyan',
        },
        {
          stepIndex: 1,
          num: '2',
          label: '切换 Advanced 高级模式',
          detail: '切进高级模式即可自主掌控结构化歌词、曲风配方与排除风格',
          x: 28,
          y: 62,
          w: 9,
          h: 5,
          tone: 'red',
        },
        {
          stepIndex: 2,
          num: '3',
          label: 'Create 一键生成',
          detail: '点击一次默认产出 A/B 两首候选版本，戴耳机盲听前 30 秒择优收藏',
          x: 67,
          y: 62,
          w: 8,
          h: 5,
          tone: 'gold',
        },
      ],
      eyebrow: '动手实操 · 听见你的第一段 Suno 旋律',
      headline: '3 步用 Suno 简单模式跑出 2 个备选版本',
      accentWord: '2 个备选版本',
      brandKey: 'suno',
      mockupKind: 'suno-simple',
      mockupCaption: '勾选纯音乐开关 → 填好场景风格一句话 → 一次生成 A/B 两版挑更好听的',
      steps: [
        {
          title: '打开 Suno Create 页，保持“简单模式（Simple）”',
          detail: '无需展开复杂输入框，只需找到主描述框和「Instrumental 纯音乐」开关。',
          focusLabel: '模式与纯音乐开关',
        },
        {
          title: '填入“场景 + 乐器 + 情绪”一句话',
          detail: '复制下方示例粘贴进去；如果想做带人声的歌，把纯音乐开关关掉并补充“gentle female vocal”。',
          focusLabel: '灵感描述框',
          copyText: 'Warm lo-fi acoustic coffee shop morning, soft fingerstyle guitar, gentle piano, cozy sunlight vibe',
          tip: 'Suno 写英文风格与乐器词对编曲还原最精准，写完中文可直接用沉浸式翻译连按 3 次空格一键转换。',
        },
        {
          title: '点击 Create，盲测对比生成的 A / B 两版',
          detail: 'Suno 每次默认给你出两首不同旋律的候选，戴上耳机各听前 30 秒，给更抓耳的那首点亮大拇指收藏！',
          focusLabel: 'A/B 候选双版本',
        },
      ],
    },

    // 07 章节过场：高级模式掌控曲风
    {
      id: 'c3a-07',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '章节过场：高级模式掌控曲风',
      template: 'section-divider',
      sectionIndex: 'PART 02',
      sectionTag: '掌控曲风',
      motif: 'wave',
      headline: '从“随便听听”到“全盘掌控”：切进高级模式（Custom）',
      accentWord: '全盘掌控',
      subtitle: '自己定歌词、定前奏、定副歌爆发点、定主唱声线——这才是 AI 音乐最迷人的地方。',
      summaryPoints: [
        '记住 6 个方括号“结构标签密码”，像指挥家一样排布整首歌的起伏',
        '带走一张万能曲风、乐器与情绪配方对照表',
        '手把手创作一首完整原创华语民谣《晚风邮局》',
      ],
    },

    // 08 结构标签密码
    {
      id: 'c3a-08',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '结构标签密码：6 个方括号指挥整首歌',
      template: 'card-grid',
      variant: 'editorial-columns',
      eyebrow: '编曲指挥棒 · Meta Tags',
      headline: '在歌词里加上这 6 个方括号，AI 立刻知道哪里轻唱、哪里爆发',
      accentWord: '6 个方括号',
      subtitle: '方括号里的英文标签不会被唱出来，它们是写给 AI 乐队看的“现场指示牌”。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '开场铺垫',
          title: '[Intro] 前奏',
          body: '先让乐器响 8–12 秒定下氛围，不要一上来就干巴巴开口唱。可写成 `[Intro: soft acoustic guitar]`。',
        },
        {
          num: '02',
          tag: '娓娓道来',
          title: '[Verse] 主歌',
          body: '像聊天一样交代故事和画面细节，声线偏克制轻柔，每段 4 行最稳妥。',
        },
        {
          num: '03',
          tag: '情绪爬坡',
          title: '[Pre-Chorus] 预副歌',
          body: '2–4 句短句蓄力推高情绪，鼓点渐强，为紧接着的高潮做好铺垫。',
        },
        {
          num: '04',
          tag: '全场高潮',
          title: '[Chorus] 副歌',
          body: '整首歌最洗脑、最容易让人记住的黄金段落！歌词要凝练好记，重复出现 2 次记忆点拉满。',
        },
        {
          num: '05',
          tag: '转折惊喜',
          title: '[Bridge] 桥段',
          body: '放在第二遍副歌后，换一下节奏或和声打破单调，常用来写出全曲最戳心的一句独白。',
        },
        {
          num: '06',
          tag: '余韵收尾',
          title: '[Outro] 尾奏',
          body: '明确告诉 AI 慢慢渐弱结束，可加 `[Fade Out][End]`，彻底告别歌曲唱到一半突然被掐断的尴尬。',
        },
      ],
    },

    // 09 曲风、乐器与情绪配方表
    {
      id: 'c3a-09',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '5 大高频曲风、乐器与情绪配方表',
      template: 'comparison-table',
      eyebrow: '直接抄走 · Style Prompt 词库',
      headline: '别只会填“Pop 流行”，换上这 5 组配方质感直接翻倍',
      accentWord: '5 组配方',
      subtitle: 'Style 框里用英文逗号串联“流派 + 速度感 + 核心乐器 + 人声质感”，控制在 5–8 个精准词最出彩。',
      columns: [
        { key: 'vibe', label: '想做的风格' },
        { key: 'style', label: 'Style 配方词（可直接复制）', highlight: true },
        { key: 'vocal', label: '人声搭配建议' },
        { key: 'scene', label: '最适配场景' },
      ],
      rows: [
        {
          recommended: true,
          cells: {
            vibe: '治愈城市民谣',
            style: 'Chinese Indie Folk, acoustic guitar, warm cello, 82 BPM, nostalgic',
            vocal: '清澈温暖男/女声，带轻微气声',
            scene: '故事感 MV、旅行 Vlog、个人原创单曲',
          },
        },
        {
          cells: {
            vibe: '复古都市律动',
            style: 'City Pop, funky bassline, warm synth pads, 112 BPM, neon night',
            vocal: '慵懒丝滑女声，轻快抓耳',
            scene: '夜景探店、穿搭展示、时尚开箱',
          },
        },
        {
          cells: {
            vibe: '新国风流行',
            style: 'Guofeng Pop, guzheng, bamboo flute, modern hip-hop beat, cinematic',
            vocal: '戏腔点缀或清亮少年音',
            scene: '文旅宣传片、节气海报配乐、汉服短片',
          },
        },
        {
          cells: {
            vibe: '热血摇滚燃曲',
            style: 'Pop Rock, electric guitar riff, punchy drums, 132 BPM, anthemic',
            vocal: '爆发力摇滚嗓、副歌大合唱',
            scene: '运动剪辑、产品发布会、励志成长记录',
          },
        },
        {
          cells: {
            vibe: '高级氛围纯音乐',
            style: 'Ambient Piano, lush strings, soft rain texture, slow, emotional',
            vocal: '开启 Instrumental 纯伴奏',
            scene: '播客铺底、冥想助眠、纪录片旁白垫乐',
          },
        },
      ],
      verdict: '小窍门：Style 词贪多必烂！宁可写 6 个精准词，也不要一股脑塞 20 个互相打架的流派。',
    },

    // 10 让大模型帮你写“唱得顺口”的歌词
    {
      id: 'c3a-10',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '先用 AI 写对歌词：3 条让曲子自然好唱的铁律',
      template: 'card-grid',
      eyebrow: '词曲配合 · 歌词顺口，旋律就成功了一半',
      headline: '为什么 Suno 经常把你的歌词唱得像“念经”？',
      accentWord: '唱得像念经',
      subtitle: '不是 Suno 跑调，而是散文式长句子根本塞不进乐句节拍里！先按这 3 条铁律写好词再喂给 Suno。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '字数对称',
          title: '每行控制在 6–12 个汉字',
          body: '主歌两两句字数尽量接近（比如都是 8 字或 10 字），AI 作曲时自然就会给出整齐上口的旋律线。',
        },
        {
          num: '02',
          tag: '句尾押韵',
          title: '副歌押同一个响亮韵脚',
          body: '开口音韵脚（如 ang / ao / ai / ou）唱起来最敞亮；避免塞满生僻字和拗口书面语。',
        },
        {
          num: '03',
          tag: '画面代替口号',
          title: '写“路灯与热豆浆”，不写“追逐梦想”',
          body: '具体的生活意象不仅更戳人，下午拿这首歌做 MV 分镜时，每一句词都能直接对应一个电影镜头！',
        },
      ],
    },

    // 11 高级模式实战：原创民谣《晚风邮局》
    {
      id: 'c3a-11',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '实战：手把手创作原创民谣《晚风邮局》',
      template: 'guided-walkthrough',
      eyebrow: '核心带练 · 完整原创单曲出炉',
      headline: '照着填进这 3 个框，唱响原创民谣《晚风邮局》',
      accentWord: '《晚风邮局》',
      brandKey: 'suno',
      mockupKind: 'suno-custom',
      mockupCaption: '切换到 Custom 高级模式：填结构化歌词 + 填 Style 曲风词 + 写歌名即可生成',
      steps: [
        {
          title: '打开“高级模式（Custom Mode）”',
          detail: '点亮 Custom 开关后，界面会展开「Lyrics 歌词」「Style of Music 曲风」「Title 歌名」三个独立区域。',
          focusLabel: 'Custom 高级开关',
        },
        {
          title: '贴入带结构标签的《晚风邮局》歌词',
          detail: '直接复制下方原创片段放进 Lyrics 框，观察每段前面的方括号结构牌。',
          focusLabel: '结构化歌词区',
          copyText:
            '[Intro: warm fingerstyle acoustic guitar]\n[Verse 1]\n街角旧邮筒沾着橘色夕阳\n耳机里循环那首没寄出的歌\n你把没说完的心事折进纸箱\n说等晚风吹过就不再慌张\n[Chorus]\n如果晚风也开了一家小邮局\n请帮我寄一封给明天的回信\n把跌撞的脚印都折成纸飞机\n飞过灯火长街落进温柔夜里\n[Outro: gentle guitar fade out][End]',
        },
        {
          title: '填入风格配方词与歌名，生成并试听',
          detail: 'Style 框填入 `Chinese Indie Folk, acoustic guitar, soft cello, warm male vocal, 84 BPM, healing`，Title 填 `晚风邮局`，点击生成听双版本对比！',
          focusLabel: '曲风与歌名区',
          tip: '如果第一轮人声偏硬，在 Style 里加上 `intimate, gentle breathy vocal` 再出一版，质感立变温柔。',
        },
      ],
    },

    // 12 音色克隆与人声 Persona 一致性
    {
      id: 'c3a-12',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '锁住“专属歌手”：人声 Persona 一致性',
      template: 'gear-feature',
      screenshot: 'assets/official/suno-pricing.webp',
      screenshotCaption: 'Suno 官方深色工作台导航与 Free / Pro / Premier / Platinum 权益及分轨权限一览',
      eyebrow: '从单曲到专辑 · 打造虚拟歌手 IP',
      headline: '好不容易抽到一个绝美嗓音，怎么让它继续唱你的下一首歌？',
      accentWord: '继续唱下一首',
      subtitle: '做系列短视频或品牌主题曲时，如果每首歌主唱声音都变，观众很难记住你——用 Persona 功能就能一键锁音色。',
      brandKey: 'suno',
      rightQuote: '挑出你最满意的一段人声，保存成专属“虚拟主唱档案”，以后写 10 首歌都是同一个好声音。',
      features: [
        {
          badge: '创建 Persona',
          title: '把满意单曲的人声存成固定声线卡片',
          description: '在 Suno 里点击满意作品的「… → Create Persona」，给你的虚拟主唱起个艺名并写句人设简介。',
        },
        {
          badge: '跨曲复用',
          title: '写新歌时勾选同一位 Persona',
          description: '无论下一首换轻摇滚还是慢民谣，都能保持高度一致的音色辨识度与演唱气质。',
        },
        {
          badge: '音频参考',
          title: '用 Audio Upload 上传清唱哼唱定基调',
          description: '除了从已有 Suno 作品提取 Persona，还能上传一段自己的授权清唱作为音频参考，让 Suno 顺着你的旋律与感觉编曲。',
        },
      ],
    },

    // 13 人声与版权避坑 4 条底线
    {
      id: 'c3a-13',
      chapterId: 'c3a-custom',
      chapterTitle: '高级模式掌控曲风与人声',
      slideTitle: '创作者必看：声音与版权 4 条红线',
      template: 'card-grid',
      eyebrow: '合法合规 · 安心发作品',
      headline: '玩 AI 音乐很开心，这 4 条版权底线千万别踩',
      accentWord: '4 条版权底线',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '拒绝碰瓷明星',
          title: '不要在风格框里写具体真名歌手',
          body: '既会被平台拦截，也存在肖像与声音权益风险。正确做法是拆解风格词（如“清亮抒情女高音 + 钢琴弦乐”）。',
        },
        {
          num: '02',
          tag: '商用看协议',
          title: '免费版多限非商用，商用请查当期条款',
          body: '如 Suno 免费档通常归属平台且限非商业用途；若要给甲方做商单或上架发行，务必使用对应付费商用授权档位。',
        },
        {
          num: '03',
          tag: '歌词原创度',
          title: '不要照搬受版权保护的现成名曲歌词',
          body: '坚持自己写或用 AI 共创原创词，留存你的聊天提示词与生成时间戳记录作为创作凭证。',
        },
        {
          num: '04',
          tag: '声音授权',
          title: '克隆声线仅限本人或已书面授权者',
          body: '想把自己的声音做成播客片头或旁白完全没问题，严禁未经允许采集他人语音进行克隆伪造。',
        },
      ],
    },

    // 14 章节过场：编辑器与 Studio 精修
    {
      id: 'c3a-14',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '章节过场：编辑器与 Studio 精修',
      template: 'section-divider',
      sectionIndex: 'PART 03',
      sectionTag: '精修与混音',
      motif: 'film',
      headline: '95 分神曲里偏偏有一句唱破音？千万别整首扔掉！',
      accentWord: '千万别整首扔掉',
      subtitle: '学会局部替换、五大进阶编辑招式和 4 轨分轨混音，你就能像专业制作人一样把半成品雕成神作。',
      summaryPoints: [
        '精准“外科手术”：只框选唱歪的那 4 秒，局部重写重唱',
        '掌握编辑器之外的 5 大进阶招：翻唱、裁切、续写、重制、分轨',
        '亲手操作 4 轨真实 Web Audio 混音台，把控人声与伴奏层次',
      ],
    },

    // 15 编辑器能改什么
    {
      id: 'c3a-15',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '编辑器（Editor）：哪里不满意就只改哪里',
      template: 'gear-feature',
      screenshot: 'assets/official/suno-docs.webp',
      screenshotCaption: 'Suno 官方文档中心：Making Music 与 Studio Essentials 精修指南',
      eyebrow: '告别“抽卡重来” · Replace Section',
      headline: '整首歌旋律都爱不释手，只有一句吐字含糊？局部重绘救场',
      accentWord: '局部重绘救场',
      subtitle: '传统 AI 写歌最痛的点是“改一个字得重抽十次”；用好编辑器选区替换，不动好段落，只修瑕疵处。',
      brandKey: 'suno',
      rightQuote: '把整首歌当成一段积木：好听的副歌原封不动锁死，只换掉那一块歪掉的小积木。',
      features: [
        {
          badge: '单句改词',
          title: '框选 4–10 秒区间，改字重唱无缝衔接',
          description: '在波形条上拖出出错那一句的起止时间，修改对应文字后重新生成补丁，前后伴奏自动对齐。',
        },
        {
          badge: '换情绪/换乐器',
          title: '局部加一段吉他 Solo 或切清唱',
          description: '不仅能修错字，还能把单调的过门改成 `[Guitar Solo]`，让整首歌立刻多一个记忆亮点。',
        },
        {
          badge: '选区黄金法则',
          title: '选区宁可多包前后半秒气口，不要卡死在字头上',
          description: '给 AI 留出半拍换气缓冲，拼接出来的接缝几乎听不出任何痕迹。',
        },
      ],
    },

    // 16 编辑器之外五大进阶招
    {
      id: 'c3a-16',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '编辑器之外的五大进阶神招',
      template: 'card-grid',
      eyebrow: '进阶制作箱 · 5 招把歌玩出花',
      headline: '除了局部改词，这 5 个按钮才是音乐高手的秘密武器',
      accentWord: '5 个秘密武器',
      subtitle: '无论你是想给手机哼唱做编曲、给半截神曲加结尾，还是把老歌提画质，下面五招全覆盖。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '重混翻唱 · Cover / Remix',
          title: '保留原旋律，一键换风格',
          body: '把一首木吉他民谣一键改成“热血摇滚”或“复古爵士”；甚至能上传你用手机清唱的 30 秒哼唱，让 AI 给你配全套乐队！',
        },
        {
          num: '02',
          tag: '裁切淡出 · Crop & Fade',
          title: '剪掉拖沓尾巴，优雅渐弱',
          body: '发现前奏太长或尾奏多出 15 秒奇怪杂音？直接拉动滑块裁掉多余段落，顺手加一个自然淡出。',
        },
        {
          num: '03',
          tag: '续写加长 · Extend',
          title: '从任意秒数接着往下写',
          body: '觉得副歌还没听过瘾，或者在 2 分钟处意犹未尽？定好续写时间点，新加一段高燃桥段与完整大结局。',
        },
        {
          num: '04',
          tag: '高清重制 · Remaster',
          title: '给老歌一键“洗耳朵”提音质',
          body: '用早期版本做出过很爱的旋律但音质偏糊？点一下 Remaster，在不改曲调的前提下大幅提升高频通透度与立体声场。',
        },
        {
          num: '05',
          tag: '分轨下载 · Get Stems',
          title: '把人声、鼓、贝斯、乐器拆开导出',
          body: '想把人声拿去剪映配自己的画面、或单独抽掉人声做 KTV 伴奏/播客纯音乐？分轨导出直接解锁后期无限可能。',
        },
      ],
    },

    // 17 4 轨真实 Web Audio 分轨混音实验室
    {
      id: 'c3a-17',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '交互实验：4 轨真实 Web Audio 分轨混音台',
      template: 'music-studio-lab',
      mode: 'stems',
      eyebrow: '交互实验室 · 亲手推拉 4 轨音量滑块',
      headline: '为什么高手都要“分轨”？现场混一次你就彻底懂了',
      accentWord: '现场混一次',
      subtitle: '点击播放，试着单独静音人声（Vocals）秒变纯伴奏，或者独奏鼓组（Drums）感受节奏骨架！',
      tipBar: '支持实时 Mute（静音）、Solo（独奏）与各轨音量推子调节，感受把一首歌拆成 4 层精细打磨的掌控感。',
    },

    // 18 带练：只改副歌里唱歪的那一句
    {
      id: 'c3a-18',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '带练精修：只修《晚风邮局》副歌里的瑕疵句',
      template: 'guided-walkthrough',
      eyebrow: '实战微调 · 从 85 分修到 98 分',
      headline: '4 步给副歌做“无痕补丁”，不再忍受一粒老鼠屎',
      accentWord: '无痕补丁',
      brandKey: 'suno',
      mockupKind: 'suno-custom',
      mockupCaption: '定位出错时间段 → 微调拗口字词 → 生成两版补丁试听 → 替换并导出高清音频',
      steps: [
        {
          title: '听出瑕疵秒数并打开编辑器',
          detail: '假设《晚风邮局》在 `0:46–0:52` 把“纸飞机”唱得发飘，点击作品菜单进入「Edit / Replace Section」。',
          focusLabel: '波形定位区间',
        },
        {
          title: '框选区间并优化更容易唱响的字词',
          detail: '把选区微调至 `0:45–0:53`（多留半秒过渡），如果原词拗口，把“跌撞的脚印”改成更顺口的“迷路的脚印”。',
          focusLabel: '选区与单句改词',
          copyText: '把迷路的脚印都折成纸飞机',
          tip: '中文歌里连续出现多个翘舌音或闭口音时最容易发飘，换成开口响亮字立刻清晰！',
        },
        {
          title: '盲听 2 版局部补丁，选中过渡最丝滑的一版',
          detail: '不要只听选区本身，务必从前 5 秒开始连贯播放，确认气口、音色和音量衔接自然无跳变。',
          focusLabel: '连贯试听验收',
        },
        {
          title: '合并保存，并导出音频备用',
          detail: '点击「Apply」生成修整后的最终成品，顺手下载 MP3 / WAV（视频剪辑首选 WAV 无损），存进项目 `output` 目录。',
          focusLabel: '导出定稿成品',
        },
      ],
    },

    // 19 语音、环境音效与黑胶视觉封面延展
    {
      id: 'c3a-19',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '不止一首歌：旁白、环境音与黑胶封面全套打包',
      template: 'card-grid',
      eyebrow: '作品感升级 · 打造视听完整度',
      headline: '加上这 3 样点缀，你的作品瞬间像网易云发行单曲',
      accentWord: '发行级单曲感',
      subtitle: '好音乐配上氛围音效和专属封面，发小红书、B 站或朋友圈的完播率与点赞量会成倍提升。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '语音开场独白',
          title: '给 Suno 单曲加一段 5 秒人声念白前奏',
          body: '配合 AI 语音工具生成温柔读白：“嘿，今天晚风很轻，这首歌送给还在赶路的你”，紧接 Suno 吉他前奏响起，氛围感瞬间拉满。',
          brandKey: 'suno',
        },
        {
          num: '02',
          tag: '环境音效层',
          title: '铺一层极轻的雨声、海浪或黑胶底噪',
          body: '把 Suno 导出的音频放进剪辑轨，叠一层 -18dB 的轻雨声或黑胶底噪作为空气感底色，听感立刻温润立体。',
          brandKey: 'jianying',
        },
        {
          num: '03',
          tag: '视觉专辑封面',
          title: '用 AI 生图生成 1:1 复古黑胶唱片封面',
          body: '结合第 2 关学过的生图心法，生成“黄昏街角旧邮筒、胶片颗粒、方形专辑封面、顶部留白写《晚风邮局》”，图文音三合一。',
          brandKey: 'openai',
        },
      ],
    },

    // 20 还能怎么玩：播客片头/探店BGM/生日定制歌
    {
      id: 'c3a-20',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '落地场景：Suno 音乐的 4 个高价值日常与商业玩法',
      template: 'gear-feature',
      eyebrow: '学以致用 · 让技能产生真实回响',
      headline: '用 Suno 写完歌不只是自己听，这 4 个场景最容易出彩',
      accentWord: '4 个高光场景',
      subtitle: '无论是提升个人内容辨识度，还是给亲友和客户制造惊喜，Suno 都是极低成本的“情绪核武器”。',
      brandKey: 'suno',
      rightQuote: '一份写进真实姓名与共同回忆的定制歌曲，比任何标准化礼物都让人红了眼眶。',
      features: [
        {
          badge: '自媒体必备',
          title: '10 秒播客片头（Jingle）与片尾曲',
          description: '再也不用全网翻找烂大街的免费音乐，也不用担心侵权下架，拥有听众一听就认出的专属片头。',
        },
        {
          badge: '探店与 Vlog',
          title: '按视频节奏定制无版权 BGM',
          description: '轻快咖啡店、深夜烧烤摊、雪山自驾——想要什么情绪和节奏速度，30 秒现点现做。',
        },
        {
          badge: '情感定制礼',
          title: '生日、婚礼、毕业与宝宝成长定制歌',
          description: '把朋友的口头禅、相识地点和祝福写进歌词，配上黑胶视频发过去，情绪价值直接拉满。',
        },
        {
          badge: '商业小单',
          title: '线下门店背景歌与品牌魔性洗脑短曲',
          description: '为烘焙店、宠物馆或茶饮品牌做专属主题旋律，把品牌名自然唱进副歌里。',
        },
      ],
    },

    // 21 挑选黄金 30 秒高潮片段衔接下午 MV
    {
      id: 'c3a-21',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '交接棒：挑出“黄金 30 秒”直通下午 MV 课',
      template: 'card-grid',
      eyebrow: '上下午联动 · 为电影感 MV 做准备',
      headline: '拍第一支 AI MV，别贪多做 4 分钟——先死磕最炸的 30 秒！',
      accentWord: '最炸的 30 秒',
      subtitle: '短视频时代观众前 3 秒决定去留。现在就从你的《晚风邮局》里锁定黄金副歌段，做好 3 件事。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '锁定时间戳',
          title: '找出情绪起飞的 25–35 秒',
          body: '通常是「预副歌最后一句 + 完整第一遍副歌」，记下精准起止秒数（例如 `0:38 – 1:08`）。',
        },
        {
          num: '02',
          tag: '圈出画面词',
          title: '把这 30 秒歌词拆成 5–6 个视觉意象',
          body: '比如“旧邮筒夕阳 → 折纸飞机 → 霓虹长街 → 晚风吹起发丝”，这就是下午 MV 的分镜草稿！',
        },
        {
          num: '03',
          tag: '备好音频文件',
          title: '导出干净音频存进项目目录',
          body: '把从 Suno 导出的完整版和裁切好的 30 秒高潮段一起放进 `output/music/`，下午直接用来对齐 MV 画面节拍。',
        },
      ],
    },

    // 22 成品单曲听感质检表
    {
      id: 'c3a-22',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '发布前 60 秒自查：成品单曲听感质检表',
      template: 'comparison-table',
      eyebrow: '质量兜底 · 像制作人一样验收',
      headline: '导出发朋友圈前，对着这 4 项快速听一遍',
      accentWord: '对着这 4 项听',
      columns: [
        { key: 'check', label: '质检维度' },
        { key: 'pass', label: '合格标准', highlight: true },
        { key: 'fix', label: '不达标时的修理招式' },
      ],
      rows: [
        {
          cells: {
            check: '01 吐字清晰度',
            pass: '不看字幕也能听懂 90% 以上中文歌词，无明显电音咬字失真',
            fix: '用 Editor 框选糊掉的单句，把拗口词换成响亮开口字重唱',
          },
        },
        {
          recommended: true,
          cells: {
            check: '02 副歌记忆点',
            pass: '进副歌时情绪和配器有明显推升，听完一遍嘴里能哼出两句',
            fix: '检查是否漏写 `[Pre-Chorus]` 与 `[Chorus]` 标签，适当精简副歌字数',
          },
        },
        {
          cells: {
            check: '03 结尾自然度',
            pass: '乐器自然收尾或柔和淡出，没有唱到半句突然戛然而止',
            fix: '使用 Crop & Fade 加淡出，或用 Extend 补一段 `[Outro][End]`',
          },
        },
        {
          cells: {
            check: '04 音质与层次',
            pass: '人声不过度刺耳、鼓点清晰不发闷、没有刺啦电流杂音',
            fix: '对早期版本执行 Suno Remaster 重制，或用 Get Stems 导出分轨单独微调人声与鼓组比例',
          },
        },
      ],
      verdict: '合格就果断发布！第一首作品追求的是“完整跑通并收获反馈”，而不是在草稿箱里永远打磨。',
    },

    // 23 新手高频 4 问快答
    {
      id: 'c3a-23',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '新手最常卡壳的 4 个问题快答',
      template: 'card-grid',
      eyebrow: '答疑锦囊 · 扫清最后障碍',
      headline: '遇到这些小状况别慌，30 秒就能对症解决',
      accentWord: '对症解决',
      columns: 2,
      cards: [
        {
          num: 'Q1',
          tag: '中文吐字',
          title: '偶尔有一两个字唱成怪腔怎么办？',
          body: '尽量少用生僻字和多音字；遇到多音字（如“长大/长街”）可在歌词里临时用同音常见字替代，再靠字幕显示正确汉字。',
        },
        {
          num: 'Q2',
          tag: '时长截断',
          title: '歌刚唱到高潮就停在 2 分钟了？',
          body: '把光标定在截断前 5 秒位置点「Extend 续写」，填入剩余歌词和 `[Outro][End]` 就能完美接出后半段。',
        },
        {
          num: 'Q3',
          tag: '格式选择',
          title: '下载选 MP3 还是 WAV？',
          body: '发微信群分享听选 MP3（体积小）；打算放进剪映剪 MV、加混响或做后期混音，优先选 WAV 保真度更高。',
        },
        {
          num: 'Q4',
          tag: '排除跑偏',
          title: '不想出现重金属或电音跑偏怎么拦？',
          body: '在 Suno 高级模式的「Exclude Styles（排除风格）」框里填上不想要的元素（如 `heavy metal, auto-tune, screaming`），就能有效防止曲风跑偏或电音味过重。',
        },
      ],
    },

    // 23b 《晚风邮局》实时视听成品试听与 30 秒高潮段选片
    {
      id: 'c3a-23b',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '《晚风邮局》实时视听成品试听与 30 秒高潮段选片',
      template: 'video-package-lab',
      mode: 'mv-player',
      audioSrc: 'assets/videos/folk-demo.mp3',
      eyebrow: '成品视听剧场 · 直通下午 MV 拍摄',
      headline: '按下播放键试听《晚风邮局》原声木吉他成品，锁定黄金 30 秒',
      accentWord: '黄金 30 秒选片',
      subtitle: '边听真实原声民谣吉他旋律、边看同步滚动歌词与分镜画面提示，感受每一句词如何在第 3 关（下）变成电影感 MV 镜头。',
      tipBar: '点击播放/暂停或直接点选下方分镜段落，提前确认 30 秒高潮段的声画起承转合！',
    },

    // 24 收尾清单与作业
    {
      id: 'c3a-24',
      chapterId: 'c3a-studio',
      chapterTitle: '编辑器精修、分轨与延展',
      slideTitle: '第3关（上）通关清单与作业',
      template: 'checklist-finish',
      eyebrow: '第3关 上 · 搭台验收',
      headline: '你的第一首 Suno 原创单曲已经杀青！',
      accentWord: '原创单曲杀青',
      subtitle: '把挑好的黄金 30 秒高潮音频和封面放进项目文件夹，下一节我们就用 AI 把它拍成电影感 MV。',
      items: [
        {
          category: '简单模式',
          title: '用 Suno 简单模式跑通 1 首纯音乐氛围 BGM',
          detail: '掌握“场景 + 乐器 + 情绪 + Instrumental 纯音乐开关”一句话出曲套路。',
        },
        {
          category: '高级精控',
          title: '用结构标签 + 曲风配方创作完整原创歌曲并体验 Persona',
          detail: '熟悉 `[Intro]` 到 `[Outro]` 的编排逻辑，完成《晚风邮局》或自选主题作品，并保存专属人声 Persona。',
        },
        {
          category: '局部精修',
          title: '掌握 Suno 编辑器改词与五大进阶招式',
          detail: '会用局部替换、重混、裁切、续写、重制与分轨，并亲手体验了 4 轨分轨混音台。',
        },
        {
          category: '视听延展',
          title: '导出“黄金 30 秒”高潮音频并配好专辑封面',
          detail: '记下高潮起止时间戳与 5–6 个核心画面词，延展好语音独白/环境音效与封面，随时开拍 MV。',
        },
      ],
      homework: {
        title: '课间 / 课后 15 分钟创作任务',
        tasks: [
          '以一个你真实的生活片段为主题，用 Suno 高级模式写出一首带完整副歌的原创歌，并用编辑器精修至少 1 处瑕疵句。',
          '找出整首歌最动听的 30 秒副歌片段，写下 5 句你脑海里浮现的画面描述。',
          '为这首歌生成一张 1:1 复古黑胶封面图（可尝试叠加 5 秒语音独白与环境音效），准备迎接下半场的电影感 MV 实战！',
        ],
      },
      nextCourseId: 'c3b',
      nextCourseLabel: '进入第3关 下：把你的原创歌拍成电影感 MV',
    },
  ],
};
