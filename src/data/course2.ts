import type { CourseDefinition } from '../engine/types';

/**
 * 第 2 关 · 塑形：Codex 实战、AI 生图与 MCP（30 页原创交互课件）
 */
export const course2: CourseDefinition = {
  id: 'c2',
  stageBadge: '第2关 · 塑形',
  shortTitle: 'Codex 实战、生图与 MCP',
  fullTitle: '第2关 · 摸清四大 AI 格局、驾驭 Codex、GPT Image 生图与 MCP',
  summary:
    '一课打通全局视野与硬核实操：看懂 OpenAI / Anthropic / Google / xAI 四大格局并上手 OpenAI Codex，亲手对比 GPT Image 自回归与扩散生图原理、迭代商业海报并自建生图 Skill，再用 MCP 把 AI 接到滴滴打车与本地工具链里。',
  tags: ['OpenAI Codex', '四大AI实验室', 'GPT Image生图', '自建生图Skill', 'MCP与提示词10法'],
  accentHue: '#DC2626',
  themeSkin: 'terminal',
  slides: [
    // 01 封面
    {
      id: 'c2-01',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: '第2关：Codex 实战、生图与 MCP',
      template: 'ink-cover',
      stageTag: 'AI 实战工坊 · 第2关',
      stageNum: '02',
      sealText: '塑形',
      coverImage: 'assets/cover-day2.webp',
      coverMotif: 'codex',
      bgTone: 'crimson',
      eyebrow: '从“会聊天”到“会指挥 AI 干实事”',
      headline: '看懂大模型江湖，驾驭 Codex、生图与 MCP',
      accentWord: 'Codex、生图与 MCP',
      subtitle: '不写一行复杂代码，也能摸清四大实验室、切准 Codex 思考强度、自建生图 Skill 并接上 MCP。',
      highlights: [
        '全局认知：OpenAI / Anthropic / Google / xAI 格局与 OpenAI Codex 界面/思考强度一次看透',
        '视觉实战：交互对比 GPT Image 自回归与扩散生图，拆解 3 版海报并自建生图 Skill',
        '能力放大：用 MCP（如滴滴打车/本地文件）给 AI 接上外部工具，并掌握提示词 10 条规则',
      ],
      ctaText: '进入第 2 关塑形',
    },

    // 02 终端开场
    {
      id: 'c2-02',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: '别怕黑框：Codex 其实就是能直接干活的聊天框',
      template: 'terminal-intro',
      eyebrow: '破除畏难情绪 · 30 秒看懂 Codex',
      headline: '网页版 AI 只能动嘴，Codex 能直接替你动手',
      accentWord: '直接替你动手',
      subtitle: '以前黑漆漆的终端是程序员专属；现在你在 OpenAI Codex 里直接打中文，它就能帮你建文档、改网页、调生图 Skill。',
      command: 'codex "整理当前目录的 20 张产品图并生成画廊页"',
      lines: [
        { prefix: 'USER', text: '帮我把这个文件夹里的 20 张产品图按尺寸重命名，再生成一份网页画廊。', tone: 'paper' },
        { prefix: 'PLAN', text: '收到！正在扫描目录图片分辨率 → 批量规范命名 → 生成 index.html 预览页...', tone: 'gold' },
        { prefix: 'DONE', text: '已完成 20 张图片归档，本地预览已就绪，整个过程耗时 14 秒。', tone: 'green' },
        { prefix: 'TIP ', text: '小白只需确认“允许执行”，全程不用背任何编程语法。', tone: 'mute' },
      ],
      callouts: [
        {
          label: '网页对话 AI',
          value: '参谋模式',
          note: '你复制进去、它写完建议、你再手动粘回电脑文件。',
        },
        {
          label: 'OpenAI Codex',
          value: '实干模式',
          note: '直接读写你授权的文件夹，自动改代码、查报错、跑验证。',
        },
        {
          label: '零基础门槛',
          value: '会打字就行',
          note: '在 Codex 桌面端或终端里直接说中文需求即可驱动。',
        },
      ],
    },

    // 03 四家头部 AI 实验室全景
    {
      id: 'c2-03',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: '四家头部 AI 公司全景',
      template: 'company-grid',
      eyebrow: '行业地图 · 谁在定义前沿',
      headline: '先认清牌桌上的 4 家头部 AI 公司，选工具不再迷路',
      accentWord: '4 家头部 AI 公司',
      subtitle: '每天都有新模型刷屏，但真正牵引全球前沿技术方向的，核心看这四家实验室的路线之争。',
      companies: [
        {
          name: 'OpenAI',
          brandKey: 'openai',
          founded: '2015 · 旧金山',
          flagship: 'GPT 系列 / Codex / GPT Image',
          trait: '产品化与多模态领跑者，最早把大模型推向全球普通用户，覆盖对话、编码与原生生图。',
          stance: '路线：大算力规模化 + 全能超级助手与 Agent 生态',
        },
        {
          name: 'Anthropic',
          brandKey: 'claude',
          founded: '2021 · 旧金山',
          flagship: 'Claude 系列 / MCP 协议',
          trait: '文风自然克制、代码与长文理解口碑极佳，并开源发布了 MCP 连接标准。',
          stance: '路线：安全对齐优先 + 开发者与办公深度生产力',
        },
        {
          name: 'Google DeepMind',
          brandKey: 'gemini',
          founded: '2010 / 2023 合并',
          flagship: 'Gemini 系列 / Imagen & Veo',
          trait: '坐拥自研 TPU 算力与原生超长上下文，视频、音频、图文全模态理解优势明显。',
          stance: '路线：原生全模态 + 深度融入搜索与云生态',
        },
        {
          name: 'xAI',
          brandKey: 'grok',
          founded: '2023 · 旧金山',
          flagship: 'Grok 系列 / Grok Tasks',
          trait: '以极快工程迭代著称，深度结合实时信息流与超大规模自建算力集群。',
          stance: '路线：实时世界理解 + 高速算力扩张与第一性原理',
        },
      ],
    },

    // 04 大模型发展时间轴
    {
      id: 'c2-04',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与编程终端',
      slideTitle: '大模型 8 年关键跃迁时间轴',
      template: 'horizontal-timeline',
      eyebrow: '来龙去脉 · 1 分钟读懂进化史',
      headline: '从“学会接龙”到“自主用工具”，只用了短短几年',
      accentWord: '自主用工具',
      subtitle: '看懂这 5 个转折点，你就明白为什么今天学 AI 正是最好的窗口期。',
      events: [
        {
          year: '2017',
          tag: '架构基石',
          title: 'Transformer 论文诞生',
          summary: 'Google 团队提出“注意力机制”，让机器终于能并行读懂整段话的前后联系。',
        },
        {
          year: '2022.11',
          tag: '破圈时刻',
          title: 'ChatGPT 引爆全民对话',
          summary: 'AI 第一次走出实验室，普通人用自然语言聊天就能写文章、改简历、编程序。',
          highlight: true,
        },
        {
          year: '2024',
          tag: '感官补齐',
          title: '原生多模态与长上下文普及',
          summary: 'AI 不再只能读文字，开始看得懂图、听得懂语音，一次吞下整本书不再遗忘。',
        },
        {
          year: '2025',
          tag: '推理平权',
          title: '深度思考模型与开源爆发',
          summary: 'DeepSeek-R1 等推理模型把“先打草稿再作答”带给所有人，国内外差距大幅拉平。',
          highlight: true,
        },
        {
          year: '2026',
          tag: '智能体时代',
          title: 'Skill + MCP 让 AI 真正上岗',
          summary: '大模型不再困在对话框里，而是按标准协议操作文件、软件与硬件，变成数字员工。',
        },
      ],
    },

    // 05 行业关键人物
    {
      id: 'c2-05',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与编程终端',
      slideTitle: '推动大模型浪潮的 5 位关键人物',
      template: 'founding-team',
      eyebrow: '人物图谱 · 看懂新闻背后的名字',
      headline: '刷到 AI 圈热点新闻时，先认清这 5 张面孔',
      accentWord: '5 张面孔',
      subtitle: '他们曾同在一家早期实验室共事，后来因为理念分歧各自开宗立派，塑造了今天的 AI 格局。',
      members: [
        {
          name: 'Sam Altman',
          role: 'OpenAI CEO',
          photo: 'assets/portrait-altman.webp',
          tagline: '顶级融资与商业化推手',
          trajectory: '把前沿科研转化为全球数亿人日常使用的超级产品与算力联盟。',
        },
        {
          name: 'Elon Musk',
          role: 'xAI 创始人',
          photo: 'assets/portrait-musk.webp',
          tagline: '早期联合出资人 → 另起炉灶',
          trajectory: '强调第一性原理与实时世界信息，打造 Grok 与超大规模算力集群。',
        },
        {
          name: 'Ilya Sutskever',
          role: 'SSI 联合创始人',
          photo: 'assets/portrait-ilya.webp',
          tagline: '深度学习灵魂科学家',
          trajectory: '坚定相信“大力出奇迹”的规模法则，离开后专注超级智能安全研究。',
        },
        {
          name: 'Dario Amodei',
          role: 'Anthropic CEO',
          photo: 'assets/portrait-dario.webp',
          tagline: '安全对齐与实用派代表',
          trajectory: '带队创立 Anthropic 推出 Claude，用扎实工程与 MCP 协议赢得开发者口碑。',
        },
        {
          name: 'Greg Brockman',
          role: 'OpenAI 总裁',
          photo: 'assets/portrait-greg.webp',
          tagline: '硬核工程架构总指挥',
          trajectory: '从零搭起早期训练与推理工程体系，是把论文变成稳定产品的幕后支柱。',
        },
      ],
    },

    // 06 派系与理念演进图
    {
      id: 'c2-06',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与编程终端',
      slideTitle: '从同一间办公室长出的 4 条技术路线',
      template: 'relationship-graph',
      eyebrow: '思想分岔 · 为什么百花齐放',
      headline: '核心分歧只有一句话：先狂奔商业化，还是先筑安全堤坝？',
      accentWord: '先狂奔还是先筑堤',
      subtitle: '不同的理念分化并非坏事——正是激烈竞争，把原本昂贵的 AI 能力打成了今天的白菜价。',
      rootNode: {
        name: 'Sam Altman · OpenAI',
        photo: 'assets/portrait-altman.webp',
        title: '产品与商业加速派',
        note: '主张快速把模型推向真实世界，在海量用户反馈中边跑边迭代，抢占入口与算力规模。',
      },
      branches: [
        {
          name: 'Elon Musk',
          photo: 'assets/portrait-musk.webp',
          company: 'xAI · Grok',
          brandKey: 'grok',
          philosophy: '反对过度审查与封闭垄断，结合实时社媒信息流与自建超算中心全速追赶。',
        },
        {
          name: 'Ilya Sutskever',
          photo: 'assets/portrait-ilya.webp',
          company: 'Safe Superintelligence',
          brandKey: 'openai',
          philosophy: '回归纯粹基础科研，不做短期花哨应用，把全部精力押注在安全可控的下一代突破。',
        },
        {
          name: 'Dario Amodei',
          photo: 'assets/portrait-dario.webp',
          company: 'Anthropic · Claude',
          brandKey: 'claude',
          philosophy: '提出“宪法 AI”可控框架，深耕代码、长文本与开放工具生态，赢得企业级信任。',
        },
      ],
    },

    // 07 全球主流模型实战天梯对照
    {
      id: 'c2-07',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: '全球主流大模型实战梯队与专长',
      template: 'cultivation-ranking',
      eyebrow: '选型速查 · 不盲目迷信单一模型',
      headline: '没有唯一的“最强模型”，只有最趁手的任务搭档',
      accentWord: '最趁手的搭档',
      subtitle: '把不同实验室的旗舰模型当成不同工种的专家，按任务属性精准选模，效率与质量才能双赢。',
      tiers: [
        {
          rank: 'T0 · 全能与执行',
          name: 'OpenAI GPT / Codex 系列',
          brandKey: 'openai',
          realm: '综合全能旗舰',
          strength: '端到端编码、指令遵循、GPT Image 原生生图与多步骤 Agent 执行表现全面领先。',
          chinaAccess: '旗舰：Codex / GPT-5',
        },
        {
          rank: 'T0 · 精写与架构',
          name: 'Anthropic Claude 系列',
          brandKey: 'claude',
          realm: '细腻实干派',
          strength: '复杂代码重构、自然细腻写作、长上下文约束遵循极稳，也是 MCP 协议的发起者。',
          chinaAccess: '旗舰：Claude Opus / Sonnet',
        },
        {
          rank: 'T0 · 长文与全模态',
          name: 'Google Gemini 系列',
          brandKey: 'gemini',
          realm: '原生全模态巨头',
          strength: '超长上下文吞吐与音视频、PDF 原生理解优势突出，适合直接消化海量多模态素材。',
          chinaAccess: '旗舰：Gemini Pro / Flash',
        },
        {
          rank: 'T0 · 实时情报',
          name: 'xAI Grok 系列',
          brandKey: 'grok',
          realm: '实时洞察先锋',
          strength: '深度结合实时网络与公开信息流，配合 Tasks 定时任务与深度检索追热点速度极快。',
          chinaAccess: '旗舰：Grok / DeepSearch',
        },
        {
          rank: 'T1 · 开源推理标杆',
          name: 'DeepSeek-R1 / V3',
          brandKey: 'deepseek',
          realm: '全球开源代表',
          strength: '以高性价比开源权重著称，深度推理思维链透明，推动全球开源模型生态跃升。',
          chinaAccess: '开放权重 · 开源生态',
        },
      ],
    },

    // 08 OpenAI Codex 基础界面拆解
    {
      id: 'c2-08',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: '解剖 OpenAI Codex：看懂 4 个核心区域',
      template: 'codex-showcase',
      eyebrow: '上手 OpenAI Codex · 界面全解析',
      headline: '打开 OpenAI Codex，认准这 4 块区域就能指挥它干活',
      accentWord: 'OpenAI Codex',
      subtitle: '你不需要看懂每一行英文代码，只要知道在哪里提要求、调思考强度、看红绿改动和点“确认”。',
      leftTitle: 'Codex 必认的 4 个核心区',
      leftItems: [
        {
          label: '01 项目工作区与文件树',
          detail: '绑定你电脑里的专属项目目录，方便随时核对 Codex 读了哪些素材、改了哪几个文件。',
        },
        {
          label: '02 对话指挥舱与模型强度栏',
          detail: '用大白话下达需求的地方，可 `@文件名` 精准指定上下文，并在底部切换模型与思考强度。',
        },
        {
          label: '03 红绿改动预览（Diff）',
          detail: '红色是删除的旧内容，绿色是新加的内容；不满意随时一键撤销，绝不会把项目改坏。',
        },
        {
          label: '04 执行日志与权限确认',
          detail: '当 Codex 要运行终端命令、调用生图 Skill 或连接 MCP 工具时会列出动作清单，由你把关确认。',
        },
      ],
      rightTitle: 'Codex 真实对话样例：一句话改造个人主页',
      codeBlock: `# 你在 Codex 对话框里直接用中文说：
@index.html 请把页面背景改成温暖的米白色，
标题字号放大到 42px，再加一个“联系我”按钮，
点击后弹出我的联系方式并支持一键复制。

# Codex 自动规划并展示红绿改动：
- background: #ffffff;
+ background: #FAF7F2;
+ <button onclick="copyContact()">一键复制联系方式</button>`,
      outputHint: '点「Accept 接受」后刷新网页，零基础也能 30 秒在 Codex 里改好一个精致页面。',
    },

    // 09 模型选择与思考强度（含 Ultra）
    {
      id: 'c2-09',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: 'Codex 模型选择与思考强度：何时切高档与 Ultra？',
      template: 'comparison-table',
      eyebrow: '提速省额度 · 模型与思考强度切换',
      headline: '不同任务配不同“思考强度”，别杀鸡用牛刀',
      accentWord: '思考强度',
      subtitle: '就像人做题一样：改个文案颜色直接秒回；复杂架构设计、多文件排错才需要拉高思考强度或启用 Ultra 档位。',
      columns: [
        { key: 'mode', label: '思考强度档位' },
        { key: 'models', label: '典型配置选择' },
        { key: 'scenes', label: '最佳适用场景', highlight: true },
        { key: 'avoid', label: '常见误区' },
      ],
      rows: [
        {
          brandKey: 'openai',
          cells: {
            mode: '低强度 · 快思考（Low）',
            models: 'Codex 轻量档 / 低推理强度',
            scenes: '改字改色、批量重命名文件、格式转换、快速查文档问答',
            avoid: '拿来硬解多文件复杂逻辑或诡异 Bug，容易漏掉边界情况',
          },
        },
        {
          brandKey: 'openai',
          recommended: true,
          cells: {
            mode: '中高强度 · 主力档（Medium / High）',
            models: 'Codex 主力模型 + 中/高思考强度',
            scenes: '新建网页页面、调试生图 Skill、编写自动化脚本、配置 MCP 联调',
            avoid: '日常 80% 实战任务用这档最均衡，无需每句话都拉满最高耗时档',
          },
        },
        {
          brandKey: 'openai',
          cells: {
            mode: '满血攻坚 · Ultra / 极高强度',
            models: '最高推理强度 / 高配算力档位（Ultra）',
            scenes: '跨模块系统重构、棘手并发排错、长链路复杂规划与严谨方案推演',
            avoid: '连“把标题字号加大 2px”也开满血档，白白多等几十秒还消耗高配额度',
          },
        },
      ],
      verdict: '黄金口诀：小修小改用低强度求快，日常建项目用中高强度求稳，遇上真正卡壳的硬骨头再切满血推理 / Ultra 档。',
    },

    // 10 项目文件夹管理规范
    {
      id: 'c2-10',
      chapterId: 'c2-world',
      chapterTitle: '大模型格局与 Codex 上手',
      slideTitle: '给 Codex 一个整洁的“项目工位”',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/github-codex.webp',
      screenshotCaption: 'OpenAI Codex 官方开源项目仓库（github.com/openai/codex）',
      eyebrow: '防翻车第一铁律 · 文件夹规范',
      headline: '千万别在电脑“桌面”直接喊 Codex 干活！',
      accentWord: '千万别在桌面',
      brandKey: 'openai',
      mockupKind: 'folder-tree',
      mockupCaption: '每个独立任务建一个清晰英文/拼音目录，素材、指令和成品分仓存放',
      steps: [
        {
          title: '建一个总根目录，再按项目建子文件夹',
          detail: '在文档区新建 `AI-Projects` 总目录，做海报就建 `01-coffee-poster`，做网页就建 `02-portfolio`，互不干扰。',
          focusLabel: '项目根目录',
          tip: '文件夹名尽量用英文或小写拼音加短横线，避免特殊符号导致脚本报错。',
        },
        {
          title: '固定 3 个标准抽屉：`assets` / `prompts` / `output`',
          detail: '参考图和原始数据丢进 `assets`，好用的提示词和规范存进 `prompts`，生成的最终成品全放 `output`。',
          focusLabel: '三层标准目录',
        },
        {
          title: '放一份 `README.md` 当“项目交接单”',
          detail: '用 3 句话写清这个文件夹是干嘛的、目标受众是谁，下次新开 Codex 对话它一读就秒懂前情。',
          focusLabel: 'README 交接说明',
          copyText: '# 项目说明\n- 目标：为社区精品咖啡馆制作秋季新品海报\n- 风格：温暖胶片感、大量留白、禁止杂乱促销红底\n- 交付尺寸：3:4 竖版海报',
        },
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
      sectionTag: 'AI 生图进阶',
      motif: 'wireframe',
      headline: '为什么别人出的图能直接印成海报，你的像廉价网图？',
      accentWord: '直接印成海报',
      subtitle: '先搞懂 GPT Image 自回归与扩散生图的底层差异，再用“构图 + 光影 + 三轮迭代”把盲盒抽卡变成稳定出片。',
      summaryPoints: [
        '动手玩实验室：直观对比“GPT Image 自回归生图”与“传统扩散模型生图”的本质差异',
        '拿走 2 套秒出片的实战配方：九宫格表情包 & 极简旅行明信片',
        '拆解三版商业海报的升级路径，再把好流程做成自建生图 Skill 永久复用',
      ],
    },

    // 12 交互实验室：自回归 vs 扩散模型
    {
      id: 'c2-12',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '交互实验：GPT Image 自回归 vs 扩散模型生图对比',
      template: 'model-gen-compare-lab',
      eyebrow: '交互实验室 · 点击下方按钮亲眼看懂原理',
      headline: 'GPT Image 自回归 vs 扩散生图：逐块“画出来”还是从雾里“雕出来”？',
      accentWord: '自回归 vs 扩散',
      subtitle: '左边以 GPT Image 为代表的自回归生图，像画家按区块顺序精绘，极懂长指令与精准文字排版；右边扩散模型从满屏噪点里逐步去噪雕出光影。',
      tipBar: '点击「同时生成」或切换提示词，观察自回归与扩散模型在生成过程、文字准确度与艺术质感上的差异。',
    },

    // 13 趣味表情包与极简明信片配方
    {
      id: 'c2-13',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '先玩起来：表情包与明信片万能配方',
      template: 'card-grid',
      eyebrow: 'GPT Image 实战 · 精准文字与角色一致',
      headline: '从 2 个最好玩的小作品开始，10 分钟建立出图手感',
      accentWord: '建立出图手感',
      subtitle: 'GPT Image 对长指令、九宫格排版与中文字体渲染遵循极佳，照着下面公式就能一次出成品。',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '趣味表情包 · 九宫格',
          title: '一只圆滚滚的橘猫打工人 9 连拍',
          body: '配方公式：【固定主角外观】+【统一纯白背景】+【3×3 九宫格布局】+【9 个具体情绪与中文短配文：收到、在改了、下班、摸鱼中…】+【扁平手绘贴纸风，粗线条】。',
          brandKey: 'openai',
        },
        {
          num: '02',
          tag: '极简明信片 · 质感风',
          title: '城市地标与二十四节气氛围卡片',
          body: '配方公式：【单一核心景物】+【顶部 40% 大面积留白】+【柔和胶片低饱和配色】+【极细衬线体中文标题“立秋 · 晚风来信”】+【细腻纸张纹理质感】。',
          brandKey: 'openai',
        },
        {
          num: '03',
          tag: '出图稳态秘诀',
          title: '想让连续多张图“长得像同一套”？',
          body: '把主角特征（如“戴圆框眼镜、穿焦糖色针织衫”）和画风词锁定成固定模板，每张图只替换动作和背景两句话。',
        },
        {
          num: '04',
          tag: '常见丑图元凶',
          title: '别把 10 个元素硬塞进一张画布',
          body: '既要赛博朋克又要国风极简、还要满屏飘金光，AI 只会拼出一张杂乱无章的“大杂烩”。',
          caution: '原则：一张图只留 1 个绝对视觉主角 + 最多 2 种主色调。',
        },
      ],
    },

    // 14 三版商业海报迭代画廊
    {
      id: 'c2-14',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '商业海报 3 版迭代画廊：审美是怎么改出来的',
      template: 'visual-showcase',
      mode: 'posters',
      eyebrow: '视觉演进对比 · 好图都是聊出来的',
      headline: '从“堆砌元素”到“品牌大片”：三轮对话的蜕变全过程',
      accentWord: '三轮对话蜕变',
      subtitle: '别指望第一句话就抽到完美海报！学会像设计总监一样逐轮做减法、调光影、定层级。',
      caption: 'V1 信息拥挤无主次 → V2 砍掉杂物聚焦单品并留出呼吸感 → V3 统一暖金侧光与品牌排版层级，达到商用交付标准。',
    },

    // 15 把一次做对的步骤写成自建生图 Skill
    {
      id: 'c2-15',
      chapterId: 'c2-image',
      chapterTitle: 'GPT Image 生图与自建 Skill',
      slideTitle: '自建生图 Skill：把一次做对的经验永久复用',
      template: 'guided-walkthrough',
      eyebrow: '能力沉淀 · 一次打磨，终身复用',
      headline: '好不容易调教出满意画风，把它写进自建生图 Skill！',
      accentWord: '自建生图 Skill',
      brandKey: 'openai',
      mockupKind: 'skill-file',
      mockupCaption: '生图 Skill 本质是一份写给 Codex 看的“标准作业说明书（SKILL.md）”+ 调用脚本',
      steps: [
        {
          title: '理解什么是自建生图 Skill（技能说明书）',
          detail: '它核心是一个结构化的 `SKILL.md` 文件（可附带调用 GPT Image API 的脚本），记录你的触发条件、审美标准与禁忌清单。',
          focusLabel: 'SKILL.md 文件结构',
        },
        {
          title: '把刚才总结的 3 版海报心法写进去',
          detail: '分成 4 段：适用场景（何时触发）、视觉硬规范（留白/色系）、禁止事项（绝不出现廉价特效）、标准交付与保存路径。',
          focusLabel: '核心规则段落',
          copyText:
            '# 品牌海报生图 Skill\n1. 先问清产品卖点、受众与投放比例（3:4 或 9:16）。\n2. 画面强制保留 35% 以上干净留白区用于放主标题。\n3. 严禁同时使用超过 2 种高饱和撞色，默认采用自然侧光与纸质微颗粒感。\n4. 调用 GPT Image 输出 2 套构图存入 ./output 并展示给我挑选。',
        },
        {
          title: '放进 Codex 技能目录，以后一句“按海报 Skill 出图”',
          detail: '把文件夹放进项目或全局 skills 目录后，在 Codex 里只需一句话呼出，它就能自动按你的最高审美标准出图并归档。',
          focusLabel: '一键调用复用',
          tip: '把你每关学会的好套路都沉淀成 Skill，半年后你就有了一整支按你审美干活的“数字设计团队”。',
        },
      ],
    },

    // 16 章节过场：MCP 万物互联
    {
      id: 'c2-16',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '章节过场：MCP 万物互联',
      template: 'section-divider',
      sectionIndex: 'PART 03',
      sectionTag: 'MCP 万物互联',
      motif: 'circuit',
      headline: '告别复制粘贴搬运工：给 AI 接上“通用 USB-C 接口”',
      accentWord: '通用 USB-C 接口',
      subtitle: '认识 AI 圈统一的连接标准 MCP（Model Context Protocol），从滴滴打车到读写本地文件，把 AI 真正连进现实工具链。',
      summaryPoints: [
        '1 分钟听懂 MCP：从滴滴打车 MCP 到本地文档读取，看懂它如何打破软件孤岛',
        '安全底线必看：分清无令牌只读与有权限令牌的边界红线',
        '手把手在 Codex 接上第一根 MCP 线，再附 4 个不走 MCP 的实用小技巧',
      ],
    },

    // 17 MCP 是什么（包含滴滴打车 MCP 等真实调用场景）
    {
      id: 'c2-17',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '一句话听懂 MCP：让 AI 直接调用滴滴打车与真实工具',
      template: 'card-grid',
      variant: 'editorial-columns',
      eyebrow: '极简科普 · Model Context Protocol',
      headline: '以前每接一个软件要重焊一根线，现在全统一成 USB-C',
      accentWord: '统一成 USB-C',
      subtitle: 'MCP（模型上下文协议）是一套公开通用的连接规则，让支持它的 AI 能即插即用外部服务与真实 App 能力。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '过去的痛点',
          title: '只能动嘴给建议，落地全靠人手点',
          body: '以前问 AI“怎么去机场最快”，它只能给你文字路线，查车价、填起终点、叫车、查文件还得你自己切来切去。',
        },
        {
          num: '02',
          tag: '真实场景 · 滴滴打车 MCP',
          title: '对话里直接询价、选车型、发起叫车',
          body: '接上「滴滴打车 MCP」后，你直接说“帮我查现在从公司去高铁站的快车预估价”，AI 通过标准 MCP 工具实时查路线报价并准备叫车订单。',
          brandKey: 'mcp',
        },
        {
          num: '03',
          tag: '生态红利',
          title: '一套协议，全客户端通用',
          body: '只要服务商按 MCP 标准开放工具接口（出行、地图、文件、数据库、浏览器），在 Codex 等客户端里配好就能直接调用。',
          brandKey: 'github',
        },
      ],
    },

    // 17b 滴滴打车 MCP 多步真实调用交互实演台
    {
      id: 'c2-17b',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '交互实演：滴滴打车 MCP 多步真实调用台',
      template: 'mcp-pet-lab',
      mode: 'didi-mcp',
      eyebrow: '交互实验室 · 亲手体验 MCP 多步工具编排',
      headline: '滴滴打车 MCP 实战演练：一句话如何自动拆成多步工具调用？',
      accentWord: '滴滴打车 MCP',
      subtitle: '点击下方真实调用链路，直观观察 AI 如何通过标准 MCP 依次完成坐标解析、车型实时询价、行程预览与人工安全闸门确认。',
      tipBar: '重点观察最后一步：凡涉及真实下单与资金扣款的高危操作，系统必须触发人工确认闸门，绝不越权自动发单。',
    },

    // 18 有权限令牌 vs 无令牌边界对比
    {
      id: 'c2-18',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '安全红线：无令牌只读 vs 有令牌权限边界',
      template: 'comparison-table',
      eyebrow: '安全第一 · 授权前必须搞清的边界',
      headline: '给 AI 开门可以，但绝不能把家里保险箱钥匙随便交出去',
      accentWord: '有令牌与无令牌边界',
      subtitle: '接入任何 MCP 前先分清它属于“无令牌公开只读”还是“需要个人账号/API 令牌（Token）的读写与下单操作”。',
      columns: [
        { key: 'type', label: '权限层级' },
        { key: 'examples', label: '典型 MCP 场景' },
        { key: 'risk', label: '潜在风险' },
        { key: 'rule', label: '安全守则', highlight: true },
      ],
      rows: [
        {
          recommended: true,
          cells: {
            type: '无令牌 · 公开只读',
            examples: '查公开技术文档、查天气汇率、读公开网页、读本地指定练习目录',
            risk: '极低，不绑定个人敏感账号，也不会改动外部数据',
            rule: '新手练手首选，放心开启体验 AI 自主调用工具的丝滑感',
          },
        },
        {
          cells: {
            type: '受限令牌 · 查询与草稿',
            examples: '地图路线查询、滴滴打车 MCP 预估车费与车型、读写个人测试笔记库',
            risk: '中等，涉及个人账号上下文或可能改写草稿内容',
            rule: '只给最小必要权限，优先在测试目录或只读查询场景下跑通验证',
          },
        },
        {
          cells: {
            type: '高危令牌 · 资金/下单/外发/删除',
            examples: '打车最终确认发单与扣款、代发正式邮件、操作支付、批量删云端文件',
            risk: '高！一旦 AI 听错目的地、金额或收件人，后果难以撤回',
            rule: '严禁全自动跳过审核！必须保留“先汇报参数、由我人工确认”的闸门',
          },
        },
      ],
      verdict: '铁律：永远不要把含 Token 密钥的配置文件截图发群，也不要把来历不明的第三方脚本装到主力电脑上。',
    },

    // 19 接上第一根 MCP 线实操
    {
      id: 'c2-19',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '实操：在 Codex 里接上你的第一根 MCP 线',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/mcp.webp',
      screenshotCaption: 'Model Context Protocol（MCP）官方文档与 USB-C 标准化连接架构',
      annotations: [
        {
          stepIndex: 0,
          num: '1',
          label: 'AI 宿主客户端',
          detail: '如 OpenAI Codex 或桌面助手，负责理解你的自然语言意图并发起工具请求',
          x: 28,
          y: 73,
          w: 18,
          h: 22,
          tone: 'gold',
        },
        {
          stepIndex: 1,
          num: '2',
          label: 'MCP 标准协议层',
          detail: '像 USB-C 一样的统一接口标准，写好配置即可让模型自动发现所有可用工具',
          x: 46,
          y: 73,
          w: 14,
          h: 22,
          tone: 'red',
        },
        {
          stepIndex: 2,
          num: '3',
          label: '外部工具与数据源',
          detail: '本地目录、滴滴打车 MCP、地图与数据库等服务端，亮绿灯后即可对话直调',
          x: 60,
          y: 73,
          w: 17,
          h: 22,
          tone: 'cyan',
        },
      ],
      eyebrow: '动手连线 · 从零到跑通',
      headline: '4 步给 Codex 接上第一根 MCP 工具线',
      accentWord: '4 步接上',
      brandKey: 'mcp',
      mockupKind: 'mcp-bridge',
      mockupCaption: '选官方可信 MCP Server → 写入配置 → 确认工具亮绿灯 → 对话里直接调用',
      steps: [
        {
          title: '挑一个零风险的官方入门 MCP Server',
          detail: '新手首选官方 `filesystem`（只授权你刚建的 `AI-Projects` 练习目录），跑通后再尝试地图、滴滴打车等带令牌服务。',
          focusLabel: '选择可信插件',
        },
        {
          title: '在 Codex 配置文件中填入 MCP 服务器信息',
          detail: '打开 Codex 的 MCP 配置文件（如 `~/.codex/config.toml` 或客户端 MCP 设置页），添加服务名、启动命令与白名单路径。',
          focusLabel: 'MCP 配置框',
          copyText: '[mcp_servers.my_notes]\ncommand = "npx"\nargs = ["-y", "@modelcontextprotocol/server-filesystem", "./AI-Projects"]',
        },
        {
          title: '刷新连接，确认工具列表成功亮起绿灯',
          detail: '重启或刷新 Codex 会话，查看已注册工具中出现 `read_file`、`list_directory` 等能力，说明通道已经稳稳接通。',
          focusLabel: '绿灯连通状态',
          tip: '接入需要 API Key 或用户令牌的 MCP 时，优先通过环境变量传入密钥，切忌把明文 Token 提交到公开仓库。',
        },
        {
          title: '在对话框里直接用自然语言验收',
          detail: '输入：“帮我看看练习目录里有哪些文件，并帮我总结 README.md 里的项目目标”，亲眼见证 Codex 自主调用 MCP 工具。',
          focusLabel: '对话实测调用',
        },
      ],
    },

    // 20 不走 MCP 的 4 个实用小技巧
    {
      id: 'c2-20',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '不走 MCP 也能高效干活的 4 个实用小技巧',
      template: 'gear-feature',
      eyebrow: '实用主义 · 不为配 MCP 而配 MCP',
      headline: '不是所有场景都要配 MCP，这 4 个实用小技巧 0 配置秒用',
      accentWord: '0 配置秒用',
      subtitle: '高频重复的跨软件流程才值得配 MCP；偶尔做一次的任务，用下面 4 个轻动作反而更快更省心。',
      brandKey: 'openai',
      rightQuote: '工具是为人服务的：3 秒拖文件或截张图就能解决的事，没必要花 30 分钟折腾接口鉴权。',
      features: [
        {
          badge: '技巧 01',
          title: '直接把素材放进项目文件夹或拖进对话框',
          description: '临时分析几份 PDF、Excel 或产品图，直接放到 Codex 工作目录里读取，免去接入外部网盘 MCP 的繁琐步骤。',
        },
        {
          badge: '技巧 02',
          title: '选中网页表格直接复制成 Markdown 粘贴',
          description: '复制结构化表格或正文直接粘给 AI，行列关系天然清晰，无需申请只读令牌也能精准分析。',
        },
        {
          badge: '技巧 03',
          title: '用 PixPin 截长图 + OCR 直接喂给多模态模型',
          description: '遇到不开放 API 的封闭软件界面或报错弹窗，直接截图 Ctrl+V 粘贴，比写连接器快十倍。',
        },
        {
          badge: '技巧 04',
          title: '让 Codex 现场写 20 行本地小脚本跑完即走',
          description: '针对一次性的批量改名、数据清洗或公开接口查询，直接让 Codex 写个 Python/Node 脚本执行，轻量又可控。',
        },
      ],
    },

    // 21 章节过场：提示词与审美心法
    {
      id: 'c2-21',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '章节过场：提示词 10 条黄金法则',
      template: 'section-divider',
      sectionIndex: 'PART 04',
      sectionTag: '沟通心法',
      motif: 'halo',
      headline: '为什么同一个顶级模型，有人用出神效、有人觉得很蠢？',
      accentWord: '沟通的清晰度',
      subtitle: '大模型没有读心术。把下面 10 条讲人话的沟通法则刻进习惯，你的每次提问都能稳稳接住。',
    },

    // 22 写好提示词的 10 条黄金法则（上 1-6）
    {
      id: 'c2-22',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '提示词 10 条黄金法则（1–6）',
      template: 'card-grid',
      eyebrow: '提示词内功 · 上半场',
      headline: '先把任务说清的 6 条硬功夫',
      accentWord: '6 条硬功夫',
      subtitle: '写提示词不是背玄学咒语，而是像给一位聪明的新同事清晰交办工作。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '定角色',
          title: '告诉它站什么视角',
          body: '比起“写段文案”，说“你是做了 10 年社区烘焙店的老板娘”，语气和抓手立刻接地气。',
        },
        {
          num: '02',
          tag: '说受众',
          title: '点明给谁看、在哪看',
          body: '给“老板看的 3 分钟汇报”和“发朋友圈给宝妈看的种草文”，词汇与节奏天差地别。',
        },
        {
          num: '03',
          tag: '给样板',
          title: '贴 1 个好例子胜过说 100 句',
          body: '直接贴一段你喜欢的爆款段落或表格格式，说“学习它的结构与节奏，不要照抄内容”。',
        },
        {
          num: '04',
          tag: '划边界',
          title: '明确说出“不要什么”',
          body: '加上“禁止假大空官话、不要用‘赋能/抓手’等黑话、每段不超过 3 行”，瞬间清爽。',
        },
        {
          num: '05',
          tag: '拆步骤',
          title: '复杂活儿分两步走',
          body: '先让它出 3 个方向的大纲，你挑中一个再让它展开写正文，返工率直接砍半。',
        },
        {
          num: '06',
          tag: '定格式',
          title: '提前指定交付形态',
          body: '明确要“对比表格 / 清单要点 / 可直接复制的 JSON / 带标题的 Markdown”，拿来就能用。',
        },
      ],
    },

    // 23 写好提示词的 10 条黄金法则（下 7-10）
    {
      id: 'c2-23',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '提示词 10 条黄金法则（7–10）',
      template: 'card-grid',
      eyebrow: '提示词内功 · 下半场',
      headline: '让输出从 70 分飙到 95 分的 4 个高手习惯',
      accentWord: '飙到 95 分',
      subtitle: '普通人把 AI 当一次性的许愿池，高手把 AI 当成能来回打磨的搭档。',
      columns: 2,
      cards: [
        {
          num: '07',
          tag: '允许反问',
          title: '让 AI 先把缺的信息问出来',
          body: '在复杂需求末尾加一句：“动笔前如果还缺关键信息，请先问我 3 个最核心的问题再开始。”',
        },
        {
          num: '08',
          tag: '角色自检',
          title: '让它自己挑刺再改一版',
          body: '初稿出来后追问：“现在请你化身挑剔的甲方，找出 3 处最弱的地方并给我升级版。”',
        },
        {
          num: '09',
          tag: '切新对话',
          title: '换任务就开新窗口，别污染上下文',
          body: '聊了 50 轮后 AI 容易走神记混，聊完一个项目果断新开对话，脑子立刻清醒。',
        },
        {
          num: '10',
          tag: '攒资产库',
          title: '把跑出神效的指令存成 Skill',
          body: '每次试出惊艳效果，花 1 分钟把提示词抽象成填空模板，攒得越多你越轻松。',
        },
      ],
    },

    // 24 创意延展与设计参考灵感库
    {
      id: 'c2-24',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '不会描述审美？用“反推灵感法”抄作业不侵权',
      template: 'gear-feature',
      eyebrow: '小白审美救星 · 视觉词库养成',
      headline: '看得懂好不好看，却说不出专业词？让 AI 替你翻译审美',
      accentWord: '替你翻译审美',
      subtitle: '你不需要背几百个摄影灯光术语，只要会找一张你喜欢的参考图，AI 就能帮你反推出整套视觉密码。',
      brandKey: 'openai',
      rightQuote: '好审美 = 多看优秀原作 + 用 AI 反推构图/光影/配色关键词 + 换上自己的原创主体。',
      features: [
        {
          badge: '第 1 步',
          title: '建一个“心动海报收藏夹”',
          description: '平时在设计网站或画廊刷到高级配色和版式，顺手用 PixPin 截进项目里的 `assets/refs`。',
        },
        {
          badge: '第 2 步',
          title: '把参考图喂给 AI 反推“视觉配方”',
          description: '明确只要它提取构图比例、光线方向、色彩搭配和材质词，绝不照搬原图里的具体人物或品牌。',
        },
        {
          badge: '第 3 步',
          title: '换成你的原创主题，用 GPT Image 或生图 Skill 出新图',
          description: '既保留了高级设计骨架，又产出 100% 属于你的原创商业视觉，还能写进 `SKILL.md` 长期复用。',
        },
      ],
      promptExample: {
        label: '审美反推万能提示词',
        content: '请分析这张参考图的构图比例、主辅配色（给出色号倾向）、光线质感与字体气质，帮我提炼成一段 80 字的通用视觉风格描述词（不要包含原图的具体品牌与人物），方便我用来生成「抹茶拿铁新品」海报。',
      },
    },

    // 24b 设计参考（Design Reference）四步拆解法
    {
      id: 'c2-24b',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '设计参考（Design Reference）四步拆解法',
      template: 'card-grid',
      eyebrow: '审美结构化 · 拆骨架绝不抄皮囊',
      headline: '如何从优秀作品里提取网格、配色与字体层级而不抄袭？',
      accentWord: '四步拆解法',
      subtitle: '看优秀设计不能只说“高级好看”。按下面四步把一张参考图拆成结构化设计参数，你就能合法借鉴它的骨架。',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '拆网格与比例',
          title: '先量清版面骨架与视觉动线',
          body: '眯起眼睛看大色块：主体占画面几分之几？是对称居中还是三分构图？留白区是放在顶部还是左右侧？把空间比例记下来。',
        },
        {
          num: '02',
          tag: '拆配色体系',
          title: '用 60 / 30 / 10 法则提炼色温关系',
          body: '提取背景主色（60%）、承托辅助色（30%）与高光点缀色（10%）的冷暖明度关系，再微调色相换成你自己的品牌气质。',
        },
        {
          num: '03',
          tag: '拆字体层级',
          title: '区分主标气势、副标承托与正文呼吸感',
          body: '观察主标题是极细衬线体还是粗黑无衬线体、字号相差几倍、行距有多松；同一画面严守不超过 2 种字族。',
        },
        {
          num: '04',
          tag: '拆光线与材质',
          title: '提炼氛围词，100% 替换原创主体',
          body: '保留“清晨侧逆光、哑光纸张微颗粒、柔和暗部”这类通用材质语言，彻底换掉原图的人物、商品与文案，守住原创底线。',
          caution: '红线：只学设计语法与排版结构，绝不直接复刻受版权保护的插画主体、Logo 或专属排版成品。',
        },
      ],
    },

    // 24c REA 实战迭代心法（Reference → Extract → Apply）
    {
      id: 'c2-24c',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: 'REA 实战迭代心法：把漂亮输出固化成团队规范',
      template: 'gear-feature',
      eyebrow: '从偶然惊艳到稳定复产 · REA 闭环',
      headline: 'Reference → Extract → Apply：三步把一次好输出变成团队规范',
      accentWord: 'REA 实战心法',
      subtitle: '单次抽到惊艳的页面或海报只是运气；用 REA 三步闭环，把有效审美沉淀为 Codex 与团队随时可复用的标准规范。',
      brandKey: 'openai',
      rightQuote: '个人灵感会遗忘，写进 `DESIGN_SPEC.md` 和 `SKILL.md` 的 REA 规范，能让每次交付稳稳站在 90 分起跑线。',
      features: [
        {
          badge: 'R · Reference',
          title: '严选 1–2 张高分参考，锚定沟通基线',
          description: '动工前先把客户、团队和 AI 对齐到同一张视觉/版式参考图上，彻底消灭“高端大气上档次”这类各想各的玄学沟通。',
        },
        {
          badge: 'E · Extract',
          title: '抽取可量化规则，写清“要什么”与“禁什么”',
          description: '用四步拆解法把参考图翻译成具体色号、间距、字体层级与禁忌清单（如禁止渐变彩虹字、留白不低于 35%）。',
        },
        {
          badge: 'A · Apply',
          title: '换题实测并反写进团队 `SKILL.md` 规范库',
          description: '在新需求里套用这组规则跑出 2–3 版成品，把人工修过最满意的参数反写回项目规范，以后全团队一句话就能复现。',
        },
      ],
      promptExample: {
        label: 'REA 规范固化指令（交给 Codex 自动归档）',
        content: '请复盘我们刚才最终定稿的海报/页面方案，按 REA 方法论提取其中的网格比例、配色 Token、字体层级与避坑禁忌，帮我生成一份 `prompts/DESIGN_SPEC.md` 团队设计规范，并同步更新到生图 `SKILL.md` 中。',
      },
    },

    // 24d AI 桌宠（Desktop Pet）状态机互动实验室
    {
      id: 'c2-24d',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '互动实验室：AI 桌宠（Desktop Pet）状态机演练',
      template: 'mcp-pet-lab',
      mode: 'desktop-pet',
      eyebrow: '下午趣味延展 · Codex + 角色生图 + 状态机',
      headline: '把生图角色变成会互动的 AI 桌宠：亲手拨动状态机',
      accentWord: 'AI 桌宠状态机',
      subtitle: '学完 GPT Image 角色一致性与 Codex 写代码，你完全可以给同一只角色画 4 种情绪动作图，再让 Codex 用轻量状态机拼出专属桌面小宠物！',
      tipBar: '点击不同状态与互动触发器，观察桌宠如何在待机、专注、欢呼与定时提醒之间丝滑切换。',
    },

    // 25 融会贯通：3 套 Codex + 生图 + MCP 实战工作流
    {
      id: 'c2-25',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '融会贯通：3 套 Codex + 生图 + MCP 实战组合',
      template: 'card-grid',
      eyebrow: '组合拳打法 · 把本关能力串成流水线',
      headline: '单个工具提速 2 倍，三者串联效率直接起飞',
      accentWord: '三者串联',
      columns: 3,
      cards: [
        {
          num: 'A',
          tag: '视觉设计流 · 稳态出片',
          title: '参考图反推 + 生图 Skill + GPT Image',
          body: '先让 AI 反推优秀参考图的构图与光影，沉淀进海报 `SKILL.md`，再批量产出统一调性的商业海报与表情包。',
          brandKey: 'openai',
        },
        {
          num: 'B',
          tag: '高效执行流 · 档位切换',
          title: '规范项目目录 + Codex 思考强度配档',
          body: '用 `assets / prompts / output` 管好文件，改字调色用低强度秒跑，搭页面写脚本切中高强度或 Ultra 稳稳交付。',
          brandKey: 'claude',
        },
        {
          num: 'C',
          tag: '万物互联流 · 安全边界',
          title: 'Codex + MCP 工具链 + 人工闸门',
          body: '把本地文件读取、出行询价（如滴滴打车 MCP）等能力接入对话，只读放行、涉及外发与付费保留人工二次确认。',
          brandKey: 'mcp',
        },
      ],
    },

    // 26 收尾清单与作业
    {
      id: 'c2-26',
      chapterId: 'c2-mcp',
      chapterTitle: 'MCP 万物互联与提示词心法',
      slideTitle: '第2关通关清单与实战作业',
      template: 'checklist-finish',
      eyebrow: '第2关 · 塑形验收',
      headline: 'Codex、生图 Skill 与 MCP 全线贯通！',
      accentWord: '全线贯通',
      subtitle: '你已经不再是只会跟 AI 闲聊的路人，而是懂得看格局、切档位、建 Skill 并接上 MCP 的实战玩家。',
      items: [
        {
          category: '格局与 Codex',
          title: '认清四大 AI 公司并掌握 Codex 思考强度切换',
          detail: '熟悉 OpenAI / Anthropic / Google / xAI 格局，能按任务难度切换 Codex 低/中/高及 Ultra 推理档。',
        },
        {
          category: '视觉出片',
          title: '理解 GPT Image 自回归与扩散差异，完成海报迭代',
          detail: '学会用“做减法 + 留白 + 审美反推”把初稿改成商业级海报。',
        },
        {
          category: '规范沉淀',
          title: '在标准项目目录里自建第一份生图 `SKILL.md`',
          detail: '把一次跑通的生图规范固定成可复用 Skill，不再每次从零教 AI。',
        },
        {
          category: '工具互联',
          title: '清楚 MCP 令牌边界并跑通首次连接',
          detail: '分清无令牌只读与有令牌高危操作，在 Codex 中完成 1 次真实 MCP 调用，也掌握不走 MCP 的 4 个技巧。',
        },
      ],
      homework: {
        title: '今日 20 分钟实战作业',
        tasks: [
          '用 GPT Image 按本关配方完成 1 套“9 宫格趣味表情包”或 1 张“三轮迭代升级后的商业海报”。',
          '在你的规范项目目录里，把最满意的出图流程写成一份 10 行以内的生图 `SKILL.md`，并在 Codex 中实际调用复测。',
          '给 Codex 接上一根只读安全 MCP（如本地目录读取）完成实测，下一关我们进录音棚——用 Suno 亲手写一首属于自己的歌！',
        ],
      },
      nextCourseId: 'c3a',
      nextCourseLabel: '进入第3关 上：Suno 音乐创作全流程',
    },
  ],
};
