import type { CourseDefinition } from '../engine/types';

/**
 * 第 2 关 · 进阶：四大厂商最新模型选型、生图与 MCP 连接（30 页新手友好图文交互课件）
 */
export const course2: CourseDefinition = {
  id: 'c2',
  stageBadge: '02 · 选模与连接',
  shortTitle: '前沿模型选型、生图与 MCP',
  fullTitle: '02 · 选模与连接：前沿模型选型、生图与 MCP',
  summary:
    '从日常任务挑模型，练习思考档位和模型交接。制作表情包、明信片和海报，保存可复用的 Skill，再用 DeepWiki 验证一次只读 MCP 调用。',
  tags: ['GPT-6.3 Astra / Sol / Terra / Luna', 'Claude Opus 5.6', 'Antigravity Neon/Carbon', 'GPT Image生图', '图形化连接MCP'],
  accentHue: '#DC2626',
  themeSkin: 'terminal',
  slides: [
    // 01 封面
    {
      id: 'c2-01',
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '第2关：前沿模型选型、生图与 MCP',
      template: 'ink-cover',
      stageTag: 'AI搭子展帆 · 第 02 阶',
      stageNum: '02',
      sealText: '进阶',
      coverImage: 'assets/cover-day2.webp',
      coverMotif: 'codex',
      bgTone: 'crimson',
      eyebrow: '不碰枯燥代码管理 · 直接在真实界面里用起来',
      headline: '按任务选模型，练习生图与 MCP',
      accentWord: '按任务选模型',
      subtitle: '用一份报价练习选择 Codex、Claude、Antigravity 或 Grok 的模型，再完成海报和只读 MCP 练习。',
      highlights: [
        '选型对照：OpenAI 的 Astra、Sol、Terra、Luna，Claude，Gemini，以及 Grok 4.7',
        '视觉出片：观察两种生图原理，再用 GPT Image 完成三版海报，保存复用规则',
        '与时俱进：在 Codex 接入 DeepWiki，核对只读调用记录，练习权限判断与模型交接',
      ],
      ctaText: '开启第 2 关学习',
    },

    // 02 桌面工作台直观图文开场（告别黑框命令行恐吓）
    {
      id: 'c2-02',
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '第一次打开桌面工作台',
      template: 'statement-hero',
      headline: '用一个空目录试写文件',
      bigStatement: '先在电脑上建 AI练习 目录，再从 Codex 或 Antigravity 打开。',
      footnotes: [
        { label: '打开目录', text: '用项目选择器打开该目录，新建对话。' },
        { label: '确认写入', text: '让 Agent 创建 notes.md，再通过系统文件管理器打开，核对文件与内容。' },
      ],
    },

    // 03 四大前沿大模型厂商 2026 最新全景
    {
      id: 'c2-03',
      sources: [
        { label: 'OpenAI 选模指南', url: 'https://developers.openai.com/api/docs/guides/model-selection' },
        { label: 'Anthropic 模型目录', url: 'https://platform.claude.com/docs/en/models/overview' },
        { label: 'Google 模型定位', url: 'https://blog.google/innovation-and-ai/technology/developers-tools/google-antigravity-varun-mohan/' },
        { label: 'Grok 4.7 官方说明', url: 'https://docs.grok.com/build/agents-window/models/grok-4-7' },
      ],
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '四家工具的任务分工',
      template: 'company-grid',
      eyebrow: '四家工具 · 以一份报价为例',
      headline: '同一个任务，四家工具怎么选？',
      accentWord: '怎么选',
      subtitle: '先选你已安装的工具。以整理报价为例，先提取数字，再比较方案，最后核实限制条件。',
      companies: [
        {
          name: 'OpenAI（ChatGPT / Codex）',
          brandKey: 'openai',
          founded: 'GPT-6 系列',
          flagship: 'GPT-6.3 Astra · Sol · Terra · Luna + GPT Image',
          trait: 'Luna 批量提取价格，Terra 读截图，Sol 做对照表，Astra 核算预算和交期。',
          stance: '根据应用和权限选择对话、编程或生图入口。',
        },
        {
          name: 'Anthropic（Claude）',
          brandKey: 'claude',
          founded: 'Claude API 模型举例',
          flagship: 'Claude Opus 5.6 · Sonnet 5.6 · Haiku 5.5',
          trait: 'Haiku 提取条目，Sonnet 整理报告，Opus 复核合同中的例外条款。',
          stance: 'Anthropic 发布了 MCP。可用模型因 Claude 套餐或 API 权限而异。',
        },
        {
          name: 'Google & Antigravity',
          brandKey: 'antigravity',
          founded: 'Antigravity 模型举例',
          flagship: 'Gemini Carbon · Neon · Helium · Hydrogen',
          trait: 'Helium 和 Hydrogen 可处理轻量任务，Neon 用于日常编码，Carbon 用于复杂推理和复核。',
          stance: 'Orchestrator 按可用预设协调规划与执行。模型、档位和套餐以菜单为准。',
        },
        {
          name: 'xAI（Grok）',
          brandKey: 'grok',
          founded: '实时智能 · Grok 4.7 世代',
          flagship: 'Grok 4.7',
          trait: 'Grok 4.7 是官方通用旗舰之一。若界面提供档位，可用 Low 处理简单文本，复杂任务按需加档。',
          stance: '需要查新信息时启用可用的搜索工具，并打开来源核对日期和原文。',
        },
      ],
      tipBar: '先试一小份。数字和交期都准确，再处理整批。实际可用模型以客户端为准。',
    },

    // 04 大模型发展时间轴
    {
      id: 'c2-04',
      sources: [
        { label: 'Transformer 论文', url: 'https://arxiv.org/abs/1706.03762' },
        { label: 'ChatGPT 研究预览', url: 'https://openai.com/index/chatgpt/' },
        { label: 'GPT-4o 发布', url: 'https://openai.com/index/hello-gpt-4o/' },
        { label: 'o1-preview 发布', url: 'https://openai.com/index/introducing-openai-o1-preview/' },
      ],
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '从“只会接话”到“自己干活”的 5 次跃迁',
      template: 'horizontal-timeline',
      eyebrow: '来龙去脉 · 1 分钟看懂时代变化',
      headline: 'AI 走过的路：从陪聊工具，进化成能选档思考的数字搭子',
      accentWord: '选档思考的数字搭子',
      subtitle: '看懂这根时间线，你就能理解为什么两三年前的老套路（比如死背提示词模板）今天已经不够用了。',
      events: [
        {
          year: '2017',
          tag: '底层基石',
          title: 'Transformer 架构出现',
          summary: '研究团队提出以注意力为核心的 Transformer 架构，在机器翻译任务上进行了验证。',
        },
        {
          year: '2022.11',
          tag: '全民破圈',
          title: 'ChatGPT 研究预览发布',
          summary: 'OpenAI 发布 ChatGPT 研究预览，用户可以通过自然语言连续提问。',
          highlight: true,
        },
        {
          year: '2024',
          tag: '睁眼看世界',
          title: '多模态交互扩展',
          summary: 'GPT-4o 展示了处理文字、图像和语音的多模态能力。文件大小和支持形式依产品而异。',
        },
        {
          year: '2024.09',
          tag: '推理模型',
          title: 'OpenAI 发布 o1 预览',
          summary: '推理模型可以在回答前投入更多计算。复杂任务的结果仍需用测试或原始材料查证。',
          highlight: true,
        },
        {
          year: '2026',
          tag: '当下实战',
          title: '客户端提供模型与工具设置',
          summary: '支持调档的模型可以按任务选择思考强度。客户端通过可用工具和授权来执行操作。',
        },
      ],
    },

    // 05 行业关键人物
    {
      id: 'c2-05',
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '刷到 AI 新闻时必认的 5 张面孔',
      template: 'founding-team',
      eyebrow: '人物常识 · 看懂大厂动态背后的推手',
      headline: '认清这 5 位核心人物，日常看科技热点不再一头雾水',
      accentWord: '5 位核心人物',
      subtitle: '他们在 OpenAI、Anthropic、xAI 或 SSI 创办、领导或参与了不同团队。',
      members: [
        {
          name: 'Sam Altman',
          role: 'OpenAI 联合创始人兼 CEO',
          photo: 'assets/portrait-altman.webp',
          tagline: 'ChatGPT 与星体模型掌舵人',
          trajectory: '担任 OpenAI CEO，团队推出 ChatGPT 和 Codex 等产品。',
        },
        {
          name: 'Elon Musk',
          role: 'xAI 创始人',
          photo: 'assets/portrait-musk.webp',
          tagline: 'Grok 与实时算力狂人',
          trajectory: '创办 xAI，团队开发 Grok 系列。',
        },
        {
          name: 'Dario Amodei',
          role: 'Anthropic CEO',
          photo: 'assets/portrait-dario.webp',
          tagline: 'Claude 与 MCP 协议掌门人',
          trajectory: '联合创办 Anthropic。团队开发 Claude，并于 2024 年发布 MCP。',
        },
        {
          name: 'Ilya Sutskever',
          role: 'SSI 联合创始人',
          photo: 'assets/portrait-ilya.webp',
          tagline: '早期深度学习灵魂科学家',
          trajectory: '联合创办 OpenAI，并曾担任首席科学家，后联合创办 SSI。',
        },
        {
          name: 'Greg Brockman',
          role: 'OpenAI 总裁',
          photo: 'assets/portrait-greg.webp',
          tagline: '前沿产品工程化总指挥',
          trajectory: '联合创办 OpenAI，并被任命为总裁。',
        },
      ],
    },

    // 06 路线分化带来的用户红利
    {
      id: 'c2-06',
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '从 OpenAI 团队到模型选择',
      template: 'relationship-graph',
      eyebrow: '选工具心态 · 不当单一品牌死忠粉',
      headline: '从团队分工看工具选择',
      accentWord: '工具选择',
      subtitle: '以同一份报价为例，先整理原始数据，再查公开资料，最后验证复杂条件。',
      rootNode: {
        name: 'Sam Altman · OpenAI',
        photo: 'assets/portrait-altman.webp',
        title: 'OpenAI 联合创始人',
        note: '用 Sol 整理三份报价，遇到交期和预算冲突时，再用 Astra 复核。',
      },
      branches: [
        {
          name: 'Elon Musk',
          photo: 'assets/portrait-musk.webp',
          company: 'xAI · Grok 4.7',
          brandKey: 'grok',
          philosophy: 'OpenAI 早期联合创始人，后来创办 xAI。查公开报价时核对来源与发布日期。',
        },
        {
          name: 'Dario Amodei',
          photo: 'assets/portrait-dario.webp',
          company: 'Anthropic · Claude 5.6',
          brandKey: 'claude',
          philosophy: '曾在 OpenAI 负责研究，后来联合创办 Anthropic。用 Sonnet 起草对比报告。',
        },
        {
          name: 'Ilya Sutskever',
          photo: 'assets/portrait-ilya.webp',
          company: 'OpenAI 联合创始人 · SSI',
          brandKey: 'openai',
          philosophy: '曾任 OpenAI 首席科学家，后来联合创办 SSI。复杂推理任务要逐条复核前提。',
        },
      ],
    },

    // 07 Codex 模型分工与标准 API 价格
    {
      id: 'c2-07',
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: 'Codex 的四个模型，怎么挑',
      template: 'codex-models',
      eyebrow: 'Codex · 模型选择',
      headline: 'Codex 的四个模型，怎么挑',
      models: [
        {
          name: 'Astra', version: 'GPT-6.3', symbol: '星河 / 群星', ratio: 80, badge: 'Sol 的 4 倍',
          use: '复杂项目、深度研究', example: '排查跨文件故障，修好后跑测试，核对改动是否生效。',
        },
        {
          name: 'Sol', version: 'GPT-6.2', symbol: '太阳', ratio: 20, badge: '日常主力',
          use: '日常编程、写作', example: '写脚本、改网页，把几份会议记录整理成一份周报。',
        },
        {
          name: 'Terra', version: 'GPT-6.1', symbol: '地球', ratio: 10, badge: 'Sol 的一半',
          use: '中文写作、看图、操作网页', example: '润色中文文案，读截图里的报错，找出要点的按钮。',
        },
        {
          name: 'Luna', version: 'GPT-6', symbol: '月亮', ratio: 1, badge: '价格基准',
          use: '提取、分类、批量整理', example: '按固定规则给素材打标签，把名单整理成统一格式。',
        },
      ],
      tipBar: '标准 API 短上下文档，按未缓存输入和输出的每百万 token 单价对比。以 Luna 为 1 倍，Terra 10 倍、Sol 20 倍、Astra 80 倍。',
    },

    // 08 真实官网界面图文实操：在哪里切模型与调思考档位
    {
      id: 'c2-08',
      sources: [
        { label: 'Antigravity 模型、档位与套餐', url: 'https://antigravity.google/docs/models/' },
        { label: 'Antigravity 手机端说明', url: 'https://antigravity.google/docs/mobile/getting-started/' },
      ],
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '界面实操：在对话框下方切模型与思考强度',
      template: 'statement-hero',
      headline: '固定模型，再比较思考强度',
      bigStatement: '用同一份报价比较两次结果。Neon 提供 Low、Medium、High、Extra，Carbon 提供 Low、Medium、High。',
      footnotes: [
        { label: 'Codex', text: '在模型控件或 CLI 的 /model 中确认型号，再按可见档位调节。' },
        { label: 'Antigravity', text: 'Neon 适合日常任务。复杂推理和复核可选 Carbon；能否选择取决于套餐和客户端。' },
      ],
    },

    // 09 四大厂商选模与思考档位日常场景对照表
    {
      id: 'c2-09',
      sources: [
        { label: 'Codex 选模与档位', url: 'https://developers.openai.com/api/docs/guides/model-selection' },
        { label: 'Anthropic 模型目录', url: 'https://platform.claude.com/docs/en/models/overview' },
        { label: 'Antigravity 模型与套餐', url: 'https://antigravity.google/docs/models/' },
        { label: 'Grok 4.7 档位', url: 'https://docs.grok.com/build/agents-window/models/grok-4-7' },
      ],
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '按任务选模型与思考档位',
      template: 'comparison-table',
      eyebrow: '好钢用在刀刃上 · 省时省额度',
      headline: '手头什么活，就点哪一档：新手零纠结对照表',
      accentWord: '零纠结对照表',
      subtitle: 'Antigravity 的 Carbon 定位高于 Neon，适合复杂推理和复核。Neon 用于日常工作，轻量任务可用 Helium 或 Hydrogen。表中的档位以各客户端实际选项为准。',
      columns: [
        { key: 'scene', label: '你手头的日常任务' },
        { key: 'pick', label: '四家工具的模型选择', highlight: true },
        { key: 'effort', label: 'Codex 档位示例' },
        { key: 'feel', label: '怎么判断选对了' },
      ],
      rows: [
        {
          brandKey: 'openai',
          cells: {
            scene: '随手翻译、润色短句、批量整理几百条素材标签',
            pick: 'OpenAI Luna / Claude Haiku 5.5 / Gemini Helium 或 Hydrogen / Grok 4.7（可调时用 Low）',
            effort: 'Luna · 默认档',
            feel: '先试 5 条。格式一致、标签准确，再处理整批。',
          },
        },
        {
          brandKey: 'claude',
          recommended: true,
          cells: {
            scene: '写公众号与脚本、看截图读 PDF、做日常网页与汇报',
            pick: 'OpenAI Sol（看图可选 Terra）/ Claude Sonnet 5.6 / Gemini Neon / Grok 4.7',
            effort: 'Sol · 默认档',
            feel: '先出一版，检查文案和图表是否符合要求。',
          },
        },
        {
          brandKey: 'antigravity',
          cells: {
            scene: '从零做一个互动小工具、高审美页面、深度行业拆解',
            pick: 'GPT-6.3 Astra / Claude Opus 5.6 / Gemini Carbon / Grok 4.7',
            effort: 'Astra · Light 起步，按需加档',
            feel: '让它列出方案，完成后逐项验证功能和关键结论。',
          },
        },
        {
          brandKey: 'antigravity',
          cells: {
            scene: '既有整体策划又有大量琐碎执行的综合项目',
            pick: 'Google Antigravity Orchestrator',
            effort: '按工具分工',
            feel: '按菜单选规划模型与可用执行方式，最后核对各部分能否合并交付。',
          },
        },
      ],
      verdict: '先在同一模型调档。换模型前保存目标、材料、已完成项与待核实项，把摘要和原题一并交给新会话。',
    },

    // 10 使用层面的清爽素材准备（彻底替代生硬的代码仓库管理页）
    {
      id: 'c2-10',
      chapterId: 'c2-world',
      chapterTitle: '四家工具与模型选型',
      slideTitle: '在练习目录里建海报项目',
      template: 'statement-hero',
      headline: '先确认 Agent 能打开练习材料',
      bigStatement: '在 AI练习 里建「海报实验」目录，把下载的海报练习.md 放到里面。',
      footnotes: [
        { label: '选择项目', text: '从桌面工作台的项目选择器打开「海报实验」。' },
        { label: '检查读取', text: '让 Agent 列出文件名，核对它是否读取了正确的海报要求。' },
      ],
    },

    // 11 章节过场：AI 生图进阶
    {
      id: 'c2-11',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '章节过场：AI 生图进阶',
      template: 'section-divider',
      sectionIndex: 'PART 02',
      sectionTag: 'AI 视觉生图实战',
      motif: 'wireframe',
      headline: '为什么别人用 AI 出的图高级耐看，你的却像廉价拼贴？',
      accentWord: '高级耐看',
      subtitle: '先看两种生图原理的示意，再做表情包、明信片和三版海报，最后把流程保存为 Skill。',
      summaryPoints: [
        '互动实验室：对照逐步预测和逐步去噪两种原理',
        '零门槛上手作品：九宫格打工猫表情包 & 极简留白明信片直接照做',
        '制作初稿、改标题、调色，再用茶饮复测 Skill',
      ],
    },

    // 12 交互实验室：自回归 vs 扩散模型
    {
      id: 'c2-12',
      sources: [
        { label: '自回归图像研究', url: 'https://arxiv.org/abs/2012.09841' },
        { label: '扩散模型研究', url: 'https://arxiv.org/abs/2006.11239' },
        { label: 'OpenAI 生图与编辑指南', url: 'https://developers.openai.com/api/docs/guides/image-generation' },
      ],
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '互动实验：自回归与扩散生图原理',
      template: 'model-gen-compare-lab',
      eyebrow: '互动实验室 · 点一下亲眼看懂两种画图方式',
      headline: '自回归与扩散生图：逐步预测与逐步去噪',
      accentWord: '逐步预测与逐步去噪',
      subtitle: '两个画布用同一张图演示不同原理。观察到 30% 时有哪些信息，再对照成图。原理示意与具体产品的实际出图过程请分别理解。',
      tipBar: '点「播放对比」或拖动进度条。实际选生图工具时，可以用同一份提示词比较文字、构图和局部修改效果。',
    },

    // 13 趣味表情包与极简明信片配方
    {
      id: 'c2-13',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '10 分钟出成就感：表情包与明信片实战搭配',
      template: 'card-grid',
      eyebrow: 'GPT Image 练习 · 检查文字和角色',
      headline: '先从 2 个最讨喜的日常小作品玩起，立刻找到出图手感',
      accentWord: '找到出图手感',
      subtitle: '生图支持文字和参考图。逐张检查中文、格子数量和角色特征，把错误部位交给下一轮修改。',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '微信表情包 · 九宫格',
          title: '圆滚滚橘猫打工人 9 连拍一次生成',
          body: '直接告诉它：画一只戴黑框眼镜的圆润橘猫，纯白干净底色，排成 3×3 九宫格，分别做出“收到、马上改、准点下班、喝杯奶茶”等 9 个表情并配上对应中文圆体小字，粗线条手绘贴纸感。',
          brandKey: 'openai',
        },
        {
          num: '02',
          tag: '节气日签 · 极简海报',
          title: '带呼吸感留白的文艺明信片',
          body: '直接告诉它：画面下方只放一只装着热茶的粗陶杯与一片落叶，上方留出 40% 温暖米白空白区，写上细宋体标题「立秋 · 宜慢饮」，柔和清晨自然侧光，细腻纸张纹理。',
          brandKey: 'openai',
        },
        {
          num: '03',
          tag: '系列图不换脸技巧',
          title: '直接把第一张满意图拖回对话框当参照',
          body: '不用费劲用文字反复形容长相！第一张角色画满意后，下一轮直接把这张图拖进去说：“保持这只猫的眼镜和画风完全不变，帮我换一个抱着电脑睡着的动作。”',
        },
        {
          num: '04',
          tag: '新手第一大避坑',
          title: '千万别把十几种元素全塞进一张图',
          body: '既要霓虹灯又要水墨风、既要大促销红字又要高级极简，神仙设计师也画不出来，只会出杂乱网图。',
          caution: '审美铁律：一张图只留 1 个视觉主角 + 最多 2 种主色 + 留够干净呼吸空间。',
        },
      ],
    },

    // 14 三版商业海报迭代画廊
    {
      id: 'c2-14',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '商业海报 3 轮进化画廊：好图是看着画面改出来的',
      template: 'visual-showcase',
      mode: 'posters',
      eyebrow: '真实做图节奏 · 先出样再做减法',
      headline: '从“元素堆满”到“高级海报”：三句话看图微调全过程',
      accentWord: '三句话看图微调',
      subtitle: '高手也从不指望第一张就完美！先让 AI 画个初稿看一眼，再像跟设计师面对面看稿一样，用大白话做减法、调光线。',
      caption: '第 1 版东西太多太挤 → 第 2 句让它“删掉背景杂物、上方留白” → 第 3 句让它“改成暖金侧逆光、统一标题主次”，轻松达到商用标准。',
    },

    // 15 在 Codex 项目中创建并复测 Skill
    {
      id: 'c2-15',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '保存海报 Skill，确认新会话能调用',
      template: 'statement-hero',
      headline: '保存规则，再验证 Skill 复用',
      bigStatement: '在当前 Codex 项目中创建 .agents/skills/drink-poster/SKILL.md。新开会话验证调用和三版规则。',
      footnotes: [
        { label: '确认文件位置', text: '打开项目内的 SKILL.md，检查名称、描述和三版验收条件。' },
        { label: '验证新会话', text: '显式选中 Skill。查看是否读取了对应路径，并能复述三版规则。' },
      ],
    },

    // 16 章节过场：MCP 万物互联
    {
      id: 'c2-16',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '章节过场：MCP 万物互联',
      template: 'section-divider',
      sectionIndex: 'PART 03',
      sectionTag: '图形化连接 MCP',
      motif: 'circuit',
      headline: '给 AI 插上“通用 USB-C 接口”，直接连通日常软件与服务',
      accentWord: '通用 USB-C 接口',
      subtitle: '用 DeepWiki 查公开仓库，学习如何添加服务器和核对工具回执。滴滴案例用来演练权限判断。',
      summaryPoints: [
        '看懂 MCP 如何连接客户端与外部工具',
        '模拟叫车，练习确认或拒绝有风险的操作',
        '在 Codex 添加 DeepWiki 的 HTTP 地址，验证只读调用。没有 MCP 时直接读取网页',
      ],
    },

    // 17 从同一个公开仓库理解 MCP
    {
      id: 'c2-17',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '用 DeepWiki 理解 MCP',
      template: 'gear-feature',
      brandKey: 'mcp',
      eyebrow: 'MCP · 公开文档查询',
      headline: '一句话查仓库目录，背后发生了什么？',
      accentWord: '查仓库目录',
      subtitle: 'MCP 是客户端与外部工具沟通的协议。以公开仓库 reactjs/react.dev 为例，先看清工具负责哪一步。',
      rightQuote: 'P20 会用同一仓库核对实际调用。P21 可以直接用浏览器完成查询。',
      features: [
        { badge: '提出需求', title: '在对话中指定仓库', description: '请列出 reactjs/react.dev 的文档目录，标出每个章节的用途。' },
        { badge: '查询', title: '客户端调用 DeepWiki', description: '通过 MCP 把仓库名传给 read_wiki_structure，工具返回目录。' },
        { badge: '验证', title: '展开工具调用记录', description: '核对服务名、仓库名和返回内容。再打开仓库主页检查一项。' },
      ],
    },

    // 17b 滴滴打车 MCP 多步模拟调用交互实演台
    {
      id: 'c2-17b',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '模拟滴滴叫车与权限确认',
      template: 'mcp-pet-lab',
      mode: 'didi-mcp',
      eyebrow: '互动演练台 · 点点按钮看清完整过程',
      headline: '模拟滴滴叫车：查价后，谁决定是否下单？',
      accentWord: '是否下单',
      subtitle: '模拟叫车流程。定位和报价均为示例，第四步由你决定是否继续。',
      tipBar: '实际权限由客户端、服务和授权设置决定。先检查授权范围，涉及付款、外发或删除时主动要求确认。',
    },

    // 18 有权限令牌 vs 无令牌边界对比
    {
      id: 'c2-18',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '安全常识：哪些插件放心开，哪些操作必须留人工确认？',
      template: 'comparison-table',
      eyebrow: '放心用不踩坑 · 3 层安全边界',
      headline: '让 AI 帮忙查资料可以全自动，涉及钱包和外发必须你拍板',
      accentWord: '必须你拍板',
      subtitle: '连接外部插件前，只要花 5 秒钟分清它属于下面哪一类，就能既享受自动化便利、又守住账号与资金安全：',
      columns: [
        { key: 'type', label: '插件权限类型' },
        { key: 'examples', label: '日常真实例子' },
        { key: 'risk', label: '安全风险' },
        { key: 'rule', label: '新手安心用法', highlight: true },
      ],
      rows: [
        {
          recommended: true,
          cells: {
            type: '公开只读类（无需绑私人号）',
            examples: '查天气航班、搜公开网页资料、读你专门建的练习文件夹',
            risk: '几乎为零，不碰私人账号也不改外部数据',
            rule: '新手第一次体验首选这类，放心开启感受丝滑自动查询',
          },
        },
        {
          cells: {
            type: '账号查询与草稿类',
            examples: '滴滴打车查预估车费、读取个人笔记库、在设计软件里生成初稿',
            risk: '低风险，仅读取信息或生成未公开发布的草稿',
            rule: '只连接官方认证插件，优先让 AI 存为“草稿”供你过目',
          },
        },
        {
          cells: {
            type: '真金白银下单 / 正式外发 / 删除',
            examples: '正式呼叫网约车扣款、替你往工作群发消息、删除云盘旧文件',
            risk: '高！一旦地址或收件人听岔，撤回麻烦',
            rule: '保持软件默认的“每次询问我（Ask Every Time）”，看清卡片再点批准',
          },
        },
      ],
      verdict: '安全底线一句话：只从软件内置的官方插件市场点选安装，来历不明的陌生安装链接一律不碰，个人账号密码与密钥绝不截图发群。',
    },

    // 19 在 Codex 添加 DeepWiki 并核对工具回执
    {
      id: 'c2-19',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '添加 DeepWiki 并核对工具回执',
      template: 'statement-hero',
      headline: '用同一个公开仓库验证 MCP',
      bigStatement: '在 Codex 客户端添加 DeepWiki 的 Streamable HTTP 地址，然后发起一次只读调用。',
      footnotes: [
        { label: '服务器地址', text: 'https://mcp.deepwiki.com/mcp' },
        { label: '成功标志', text: '展开工具调用，核对 reactjs/react.dev、read_wiki_structure 和返回的目录。' },
      ],
    },

    // 20 使用公开文档完成同一练习
    {
      id: 'c2-20',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '没有 MCP 时，直接读公开文档',
      template: 'statement-hero',
      headline: '用浏览器打开同一个公开仓库',
      bigStatement: '打开 reactjs/react.dev，复制 README 开头的公开内容并保留网址。',
      footnotes: [
        { label: '把原文交给 AI', text: '要求只依据贴出的原文说明用途，至少引用一句，并列出还需核对的信息。' },
        { label: '自己核验', text: '对照网址和原文，确认引用及结论。' },
      ],
    },

    // 21 章节过场：淘汰过时的“提示词工程”，跟上 2026 现代协作法
    {
      id: 'c2-21',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '章节过场：告别过时的“提示词工程”',
      template: 'section-divider',
      sectionIndex: 'PART 04',
      sectionTag: '与时俱进 · 现代 AI 协作法',
      motif: 'halo',
      headline: '别再死背“提示词工程”老模板了！模型早就进化了',
      accentWord: '模型早就进化了',
      subtitle: '给模型实际材料、明确验收标准，并根据任务选择模型和工具。',
      summaryPoints: [
        '看清时代代差：为什么生搬硬套旧版“提示词八股文”，反而会限制新一代推理模型发挥',
        '4 个练习习惯：提供真实材料、选择模型档位、看样修改、保存可复用规则',
        '从参考图提炼留白与构图，使用自己的素材做一张新图',
      ],
    },

    // 22 新旧方法正面对照：过时的提示词工程 vs 2026 现代高效协作
    {
      id: 'c2-22',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '旧时代“提示词工程” vs 2026 现代高效协作法',
      template: 'comparison-table',
      eyebrow: '认知刷新 · 扔掉落后包袱轻装上阵',
      headline: '为什么说死磕“万能提示词公式”已经落伍了？一表看清代差',
      accentWord: '一表看清代差',
      subtitle: '当模型本身已经具备极强的推理与工具行动能力，决定产出质量的不再是“咒语写得多花哨”，而是你给它的真实材料与选模眼光：',
      columns: [
        { key: 'dim', label: '对比维度' },
        { key: 'old', label: '过时的“提示词工程”老套路（费力不讨好）' },
        { key: 'modern', label: '2026 现代高效用法（简单且效果碾压）', highlight: true },
      ],
      rows: [
        {
          cells: {
            dim: '开场方式',
            old: '先编一段虚构人设：“你是拥有 20 年哈佛背景的世界顶级大师，请深呼吸…”',
            modern: '省掉空洞客套，直接给真实上下文（把原文档、参考截图、真实受众拖进去）',
          },
        },
        {
          recommended: true,
          cells: {
            dim: '遇到难活怎么破',
            old: '在弱模型里憋 800 字严苛步骤八股文，生怕漏写一步 AI 就变笨',
            modern: '先补齐材料与验收条件，需要时再提高思考强度，或试 GPT-6.3 Astra、Claude Opus 5.6、Gemini Carbon。',
          },
        },
        {
          cells: {
            dim: '结果差一点意思时',
            old: '删掉重改整段长提示词，像买彩票一样反复重新抽盲盒',
            modern: '看着眼前的半成品画面直接指哪打哪：“第二段太官方了换成聊天语气，按钮改暖金色”',
          },
        },
        {
          cells: {
            dim: '长期高频重复任务',
            old: '存几十条长长的“神级提示词”在备忘录里，每天到处复制粘贴改括号',
            modern: '跑通一次后，在支持 Skills 的客户端存成 `SKILL.md`。新会话主动调用，再按标准验收。',
          },
        },
      ],
      verdict: '核心结论：今天最好的沟通方式不是“背咒语”，而是「选对模型档位 + 喂真实参考材料 + 说清验收底线」。',
    },

    // 23 2026 跟上时代的 4 个高效协作习惯
    {
      id: 'c2-23',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '真正跟上时代的 4 个高效 AI 协作习惯',
      template: 'card-grid',
      eyebrow: '大道至简 · 新手今天就能直接用上',
      headline: '不用背任何八股口诀，记住这 4 个自然动作就够了',
      accentWord: '4 个自然动作',
      subtitle: '把 AI 当作一位刚坐到你旁边、眼明手快但还不了解你业务背景的聪明搭档：',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '给材料胜过编形容词',
          title: '直接喂真实上下文（Context）：1 张参考图顶 500 字描述',
          body: '想要什么文风，就贴一篇你最认可的范文；想要什么排版，就截一张你心动的网页图拖进去。真实样本能让模型瞬间对齐你的品味，彻底告别鸡同鸭讲。',
          brandKey: 'claude',
        },
        {
          num: '02',
          tag: '抓两头放中间',
          title: '只定“给谁用 + 验收底线”，把中间推理交给高档模型',
          body: '先交代受众、条件和验收标准。流程有约束时也要写清步骤。复杂任务可以用 Astra、Opus 或 Carbon 做第二遍复核。',
          brandKey: 'antigravity',
        },
        {
          num: '03',
          tag: '复杂事先对齐再开工',
          title: '拿不准的时候加一句：“先给我 3 个方向挑一下，别急着写全篇”',
          body: '做大方案或做整套页面前，先让它用 100 字列 3 个思路或先画一张草图，你点点头选定一个再让它铺开做，减少方向未定时的返工。',
          brandKey: 'openai',
        },
        {
          num: '04',
          tag: '好成果立刻变资产',
          title: '聊满意了顺手存成 Skill，换新话题果断开新对话',
          body: '把成功经验写入项目 Skills 支持的路径。新话题可以另开会话，需要沿用的条件和材料主动带过去。',
          brandKey: 'grok',
        },
      ],
    },

    // 24 创意延展与设计参考灵感库
    {
      id: 'c2-24',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '说不出专业设计词？拖张好图让 AI 替你“拆审美”',
      template: 'gear-feature',
      eyebrow: '小白审美捷径 · 用视觉上下文代替死背术语',
      headline: '知道哪张好看、却讲不出为什么？直接拖进去让 AI 提取视觉配方',
      accentWord: '提取视觉配方',
      subtitle: '你完全不需要背“伦勃朗光、莫兰迪色、瑞士网格”这些专业名词——把你平时刷到觉得高级的海报或网页截图喂给多模态模型，让它描述版式、颜色和光线，再对照原图核对。',
      brandKey: 'openai',
      rightQuote: '高审美产出 = 平时顺手截好图攒灵感 + 让 AI 提取版式配色骨架 + 换上你自己的原创内容。',
      features: [
        {
          badge: '第 1 步',
          title: '平时刷到好看的海报或干净网页，顺手截进灵感夹',
          description: '不用刻意找教程，刷社交平台或品牌官网看到舒服的留白与配色，用 PixPin 一截存起来就是最好的上下文素材。',
        },
        {
          badge: '第 2 步',
          title: '把参考图拖进对话框，只提炼“版式与光影骨架”',
          description: '用支持图像输入的模型分析留白、主辅色和字重。记录可以用自己素材实现的版式规则。',
        },
        {
          badge: '第 3 步',
          title: '无缝换上你的原创产品与文案，一步生成同级质感新作',
          description: '换成自己的产品、文案和获授权的素材，检查成图里的元素和整体表现。',
        },
      ],
      promptExample: {
        label: '直接复制：拖入参考图后发送这句话',
        content: '请帮我看看这张参考图为什么视觉上很舒服：提取它的留白比例、主辅配色倾向、光线质感与标题字重对比（不要保留原图的品牌、人物与具体物品），然后借用这套排版呼吸感，为我的「桂花乌龙冷萃茶」设计一张 3:4 竖版新品海报。',
      },
    },

    // 24b 设计参考（Design Reference）四步拆解法
    {
      id: 'c2-24b',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '看图练眼力：4 眼看穿一张好作品的“设计骨架”',
      template: 'card-grid',
      eyebrow: '审美养成 · 学骨架不抄皮囊',
      headline: '对照灯塔明信片，观察这 4 个地方',
      accentWord: '4 个地方',
      subtitle: '打开上一页的灯塔图，先观察天空留白、红蓝配色、主体位置和光线。再对照茶饮成品看标题层级。',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '看留白与位置',
          title: '主角占多大地方？空白留在哪儿？',
          body: '高级的画面从不塞满：看看主角是稳稳居中还是偏在一侧，找一块能放标题的留白，观察换标题后是否仍然清楚。',
        },
        {
          num: '02',
          tag: '看三色比例',
          title: '底色、衬托色与点睛色是怎么配的？',
          body: '试着分出底色、辅助色和点睛色，并观察这三类颜色在示例里的面积和对比。',
        },
        {
          num: '03',
          tag: '看大字与小字反差',
          title: '第一眼先看到哪句话？',
          body: '大标题要足够醒目干脆，辅助说明小字要克制拉开间距——大字够大、小字够精，高级感立刻出来一半。',
        },
        {
          num: '04',
          tag: '看光线与材质',
          title: '是清晨暖阳光，还是干净棚拍柔光？',
          body: '观察画面用了什么光线和材质。用自己的素材试做相近的光线，再检查主体和文字是否清楚。',
          caution: '原创底线：只借鉴构图留白与色彩冷暖规律，绝不复刻他人的原创插画形象、商标或独创画面。',
        },
      ],
    },

    // 24c REA 实战迭代心法（Reference → Extract → Apply）
    {
      id: 'c2-24c',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '从参考图到个人品牌规则',
      template: 'gear-feature',
      eyebrow: '个人品牌视觉 · 参考、提炼、应用',
      headline: '做自媒体或做产品，如何让每次出的图和页面都像同一家出品？',
      accentWord: '像同一家出品',
      subtitle: '先找参考图，再提炼规则，最后套用到新作品。按同一套检查项核对两张作品。',
      brandKey: 'claude',
      rightQuote: '不用背设计理论：找 2 张最对味的标杆图 → 让 AI 提炼成你的专属色卡与留白红线 → 存进 Skill 长期复用。',
      features: [
        {
          badge: '第 1 步 · 找标杆',
          title: '挑 1~2 张你最想达到的视觉标杆图（Reference）',
          description: '动手前先把参考图摆出来，比空口跟 AI 说一百遍“帮我做得高端大气一点”管用一万倍。',
        },
        {
          badge: '第 2 步 · 提红线',
          title: '让旗舰模型提炼成直白的“要什么”与“禁什么”（Extract）',
          description: '用支持图像输入的模型把标杆提炼为可检查的标准（例如：暖米白底、深墨黑字、金色点缀、严禁五颜六色渐变字）。',
        },
        {
          badge: '第 3 步 · 存技能',
          title: '一键存进专属 `SKILL.md`，以后每期作品自动对齐（Apply）',
          description: '把这套视觉标准保存下来，之后不管做新一期封面、海报还是互动网页，一句话调用就能保持高度统一的个人品牌质感。',
        },
      ],
      promptExample: {
        label: '一键把满意作品固化成个人品牌规范',
        content: '我们刚刚定稿的这版视觉我很满意！请帮我提炼出它的主辅色号、留白习惯、字体大小层级以及“绝对不用的土味元素”，帮我保存成一份个人品牌视觉 Skill，方便我以后每期做图和做页面都保持统一风格。',
      },
    },

    // 24d AI 桌宠（Desktop Pet）状态机互动实验室
    {
      id: 'c2-24d',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '趣味互动实验：把画出来的角色变成桌面小宠物',
      template: 'mcp-pet-lab',
      mode: 'desktop-pet',
      eyebrow: '好玩又能懂逻辑 · 生图角色 + 桌面互动小应用',
      headline: '给同一个角色画 5 个状态，就能让 AI 拼出陪你工作的桌面小宠物',
      accentWord: '桌面小宠物',
      subtitle: '先准备同一角色的不同状态图，检查外观是否一致，再用 Sol、Sonnet 5.6 或 Neon 编写状态切换网页。下方实验可以直接体验状态切换。',
      tipBar: '点击下方不同互动按钮，体验小宠物如何在「待机、结对编程、欢呼、专注、休眠」5 种状态之间切换。',
    },

    // 25 融会贯通：3 套即学即用的现代实战组合
    {
      id: 'c2-25',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '融会贯通：今天学完立刻能用的 3 套黄金组合',
      template: 'card-grid',
      eyebrow: '组合拳实战 · 选对模型 + 给对上下文 + 连对工具',
      headline: '把选模型、做视觉与连插件串起来，一个人活成一支小团队',
      accentWord: '一个人活成一支小团队',
      columns: 3,
      cards: [
        {
          num: 'A',
          tag: '日常快准狠选模流',
          title: '主力档打底 + 旗舰档攻坚',
          body: '日常任务先用 Sol、Sonnet 5.6、Neon 或 Grok 4.7。跨文件排错和复杂复核可试 Astra、Opus 5.6 或 Carbon。需要分工时再考虑 Orchestrator。',
          brandKey: 'antigravity',
        },
        {
          num: 'B',
          tag: '高级感视觉复产流',
          title: '参考图喂上下文 + 三版迭代 + 存 Skill',
          body: '不再瞎编冗长生图咒语：拖入标杆参考图提取骨架 → 用 GPT Image 出初稿 → 看着画面说人话做减法 → 满意后存成专属生图 `SKILL.md`。',
          brandKey: 'openai',
        },
        {
          num: 'C',
          tag: '跨软件省心连接流',
          title: '添加 MCP 服务并核对回执',
          body: '在 Codex 的 MCP 设置添加 DeepWiki 的 HTTP 地址，核对工具名和返回内容。没有 MCP 时，复制公开文档并附上来源。',
          brandKey: 'claude',
        },
      ],
    },

    // 26 收尾清单与作业
    {
      id: 'c2-26',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 连接与现代高效协作',
      slideTitle: '第2关通关清单与轻松小练习',
      template: 'checklist-finish',
      eyebrow: '第2关 · 进阶通关验收',
      headline: '第 2 阶练习验收',
      accentWord: '练习验收',
      subtitle: '按下方任务逐项检查。模型对比请用相同输入，记录每次的得分和用时。',
      items: [
        {
          category: '最新模型选型',
          title: '能按任务选模型，并核对本客户端支持的档位',
          detail: '熟知 OpenAI（`Astra/Sol/Terra/Luna`）、Claude（`Opus 5.6/Sonnet 5.6/Haiku 5.5`）、Antigravity（`Neon/Carbon/Helium/Hydrogen/Orchestrator`）与 xAI（`Grok 4.7`）的分工与思考档位。',
        },
        {
          category: '视觉出片与沉淀',
          title: '掌握参考图反推 + 三版海报微调，并会存成专属 Skill',
          detail: '能解释逐步预测与逐步去噪的不同，并在新会话验证项目中的 SKILL.md 可以复用。',
        },
        {
          category: '无代码连工具',
          title: '会添加 DeepWiki 并验证只读调用',
          detail: '分清只读查询与下单外发权限边界，也懂得用拖文件、贴截图等零配置轻动作快速解决日常小事。',
        },
        {
          category: '现代协作习惯',
          title: '淘汰过时的“提示词工程八股”，养成“真实上下文 + 看样微调”习惯',
          detail: '一个任务建一个清爽素材夹，给真实参考材料、说清验收底线，把繁琐过程交给高阶推理模型。',
        },
      ],
      homework: {
        title: '今日 15 分钟轻松小练习',
        tasks: [
          '对照 P14 的三版海报，检查每轮只改一项。用 P15 的 Skill 换成茶饮，核对产品和标题。',
          '按 P20 添加 DeepWiki 的 HTTP 地址，验证 read_wiki_structure 的调用记录。没有 MCP 时用 P21 的公开文档核对结果。',
        ],
      },
      nextCourseId: 'c3a',
      nextCourseLabel: '进入第 03 阶 · AI 音乐工坊 →',
    },
  ],
};
