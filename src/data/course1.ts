import type { CourseDefinition } from '../engine/types';

/**
 * 第 1 关 · 开炉：搭建 AI 工作台（29 页原创交互课件）
 */
export const course1: CourseDefinition = {
  id: 'c1',
  stageBadge: '第1关 · 开炉',
  shortTitle: '搭建 AI 工作台',
  fullTitle: '第1关 · 搭建顺手的 AI 工作台与首个定时早报 Bot',
  summary:
    '零基础先搭底座：配齐 Chrome、Gmail、沉浸式翻译、微信输入法、PixPin、通义听悟与 Grok 7 大核心装备，并亲手在 Grok 里跑通一个每天自动推送的 AI 定时资讯 Bot。',
  tags: ['零基础起步', '7大效率装备', 'Grok定时Bot', '模板市场实战'],
  accentHue: '#D97706',
  themeSkin: 'ink',
  slides: [
    // 01 封面
    {
      id: 'c1-01',
      chapterId: 'c1-intro',
      chapterTitle: '开场与总览',
      slideTitle: '第1关：搭建 AI 工作台',
      template: 'ink-cover',
      stageTag: 'AI 实战工坊 · 第1关',
      stageNum: '01',
      sealText: '开炉',
      coverImage: 'assets/cover-day1.webp',
      bgTone: 'obsidian',
      eyebrow: '零基础入门第一课',
      headline: '先把工作台搭顺手，AI 才会替你干活',
      accentWord: '搭顺手',
      subtitle: '不背枯燥概念，30 分钟配齐 7 件趁手装备，再亲手跑通你的第一个每日自动早报 Bot。',
      highlights: [
        '7 大高频效率底座：Chrome、Gmail、沉浸式翻译、微信输入法、PixPin、通义听悟与 Grok 一步配齐',
        '告别繁琐手动操作：打通双语阅读、语音口述、截图贴图与音视频转写全链路',
        '当天就能用起来：在 Grok 里搭好一个每天早上自动给你推情报的定时 Bot',
      ],
      ctaText: '开始第 1 关学习',
    },

    // 02 章节过场：装备篇
    {
      id: 'c1-02',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '章节过场：先配装备',
      template: 'section-divider',
      sectionIndex: 'PART 01',
      sectionTag: '装备篇',
      motif: 'halo',
      headline: '同样用 AI，为什么高手效率高出 5 倍？',
      accentWord: '高出 5 倍',
      subtitle: '差距往往不在大模型本身，而在输入、阅读、截图和账号管理这些日常小动作里。',
      summaryPoints: [
        '少切换窗口、少手动打字、少被英文文档劝退',
        '用独立配置档把 AI 工作区和生活娱乐彻底隔开',
        '下面 7 件工具全都有免费版，小白今天就能全部装好',
      ],
    },

    // 03 7大核心装备互动轮盘
    {
      id: 'c1-03',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '7大核心装备总览轮盘',
      template: 'bagua-gear-wheel',
      eyebrow: '交互装备盘 · 点击任意节点可直达详解',
      headline: 'AI 实战工坊 · 7 大核心装备图谱',
      accentWord: '7 大核心装备',
      subtitle: '从左到右覆盖“上网入口 → 账号登录 → 双语阅读 → 极速输入 → 视觉喂图 → 音视频吸收 → 自动值班”。',
      centerLabel: 'AI 效率底座',
      tipBar: '点击轮盘上任意装备卡片即可预览说明，并一键跳转到对应教学页。',
      items: [
        {
          id: 'gear-chrome',
          indexLabel: '01',
          brandKey: 'chrome',
          name: 'Chrome 浏览器',
          tagline: 'AI 工具最稳的主战场',
          detail: '插件生态最全、网页应用兼容性最高，支持一键隔离多个独立工作身份。',
          targetSlideId: 'c1-04',
        },
        {
          id: 'gear-gmail',
          indexLabel: '02',
          brandKey: 'gmail',
          name: 'Gmail 邮箱',
          tagline: 'AI 平台通用通行证',
          detail: '几乎所有前沿 AI 网站都支持 Google 一键登录，自带 `+` 号别名轻松分流邮件。',
          targetSlideId: 'c1-09',
        },
        {
          id: 'gear-immersive',
          indexLabel: '03',
          brandKey: 'immersive',
          name: '沉浸式翻译',
          tagline: '看懂一手英文资料的神器',
          detail: '网页、PDF 文档、外语视频字幕一键双语对照，不破坏排版也不丢原文语境。',
          targetSlideId: 'c1-07',
        },
        {
          id: 'gear-wetype',
          indexLabel: '04',
          brandKey: 'wetype',
          name: '微信输入法',
          tagline: '说话比打字快 3 倍',
          detail: '写长提示词不再手酸，手机电脑跨端同步语音转文字与常用 Prompt 短语。',
          targetSlideId: 'c1-11',
        },
        {
          id: 'gear-pixpin',
          indexLabel: '05',
          brandKey: 'pixpin',
          name: 'PixPin 截图贴图',
          tagline: '把屏幕画面随时喂给 AI',
          detail: '截图后直接钉在屏幕最上层对照操作，支持长截图、一键 OCR 提字与录屏动图。',
          targetSlideId: 'c1-13',
        },
        {
          id: 'gear-tingwu',
          indexLabel: '06',
          brandKey: 'tingwu',
          name: '通义听悟',
          tagline: '音视频 3 分钟变笔记',
          detail: '上传会议录音、播客或课程视频，自动区分发言人并提炼章节总结与待办清单。',
          targetSlideId: 'c1-15',
        },
        {
          id: 'gear-bot',
          indexLabel: '07',
          brandKey: 'grok',
          name: 'Grok 定时 Bot',
          tagline: '每天准点上班的情报员',
          detail: '用 Grok Tasks 定时任务与模板市场，每天准点自动搜集最新动态、整理摘要并推送给你。',
          targetSlideId: 'c1-20',
        },
      ],
    },

    // 04 Chrome 为什么是 AI 时代首选（对比表）
    {
      id: 'c1-04',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '浏览器横评：为什么首选 Chrome',
      template: 'comparison-table',
      eyebrow: '装备 01 · 上网主入口',
      headline: '为什么 90% 的 AI 教程都推荐先装 Chrome？',
      accentWord: '先装 Chrome',
      subtitle: '不是偏心，而是绝大多数前沿 AI 网页和插件，开发者第一时间都在 Chrome 上测试。',
      columns: [
        { key: 'browser', label: '浏览器' },
        { key: 'plugins', label: 'AI 插件生态', highlight: true },
        { key: 'profile', label: '多账号隔离体验' },
        { key: 'advice', label: '小白选用建议' },
      ],
      rows: [
        {
          brandKey: 'chrome',
          recommended: true,
          cells: {
            browser: 'Google Chrome',
            plugins: '最全，首发适配所有主流插件',
            profile: '极佳，独立头像窗口互不串号',
            advice: '强烈首选，作为专属“AI 工作台浏览器”',
          },
        },
        {
          brandKey: 'edge',
          cells: {
            browser: 'Microsoft Edge',
            plugins: '同为 Chromium 内核，兼容绝大部分插件',
            profile: '良好，支持多配置档切换',
            advice: 'Windows 系统自带，可作为常规日常办公备用浏览器',
          },
        },
        {
          brandKey: 'safari',
          cells: {
            browser: 'Apple Safari',
            plugins: '插件较少，部分免费插件需付费绕路',
            profile: '基础可用，隔离粒度略弱',
            advice: '适合日常轻度刷网页，不建议做 AI 主力环境',
          },
        },
        {
          brandKey: '360',
          cells: {
            browser: '360 等传统套壳浏览器',
            plugins: '商店审核慢，弹窗与兼容冲突偏多',
            profile: '容易混用缓存导致登录报错',
            advice: '建议留给网银/政务旧系统，AI 学习尽量避开',
          },
        },
      ],
      verdict: '一句话结论：日常刷剧用什么都行，但学 AI 请专门给 Chrome 留一个干净独立的工作窗口。',
    },

    // 05 Chrome 多账号隔离思维
    {
      id: 'c1-05',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '多账号隔离与工作区思维',
      template: 'gear-feature',
      eyebrow: '装备 01 · 干净的工作台',
      headline: '把“工作学习”和“生活娱乐”拆成两个独立抽屉',
      accentWord: '独立抽屉',
      subtitle: 'Chrome 的“配置文件（Profile）”就像在一台电脑上分出多台互不干扰的浏览器。',
      brandKey: 'chrome',
      rightQuote: '不混号、不丢书签、不弹窗干扰，打开专属配置档就立刻进入专注状态。',
      features: [
        {
          badge: '互不串号',
          title: '公司账号与个人 AI 账号彻底分家',
          description: '每个配置档有独立的 Cookie 和登录态，不用每天退出再重登。',
        },
        {
          badge: '插件减负',
          title: '只在 AI 工作区装效率插件',
          description: '比价插件、娱乐脚本留在生活区，避免拖慢网页或干扰 AI 页面按钮。',
        },
        {
          badge: '书签导航',
          title: '把高频工具按流程排在书签栏',
          description: '按“对话 / 生图 / 音乐 / 自动化”建 4 个书签文件夹，1 秒直达。',
        },
      ],
      chinaNote: 'Chrome 快捷键 Ctrl+Shift+M（Mac 为 Cmd+Shift+M）可一键呼出配置档菜单，在工作台和日常窗口间秒速切换。',
    },

    // 06 Chrome 多账号实操带练
    {
      id: 'c1-06',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '手把手建专属 AI 浏览器配置档',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/chrome.webp',
      screenshotCaption: 'Google Chrome 官方页面：多配置档与 AI 插件生态底座',
      eyebrow: '动手实操 · 2 分钟搞定',
      headline: '3 步建好你的“AI 实战工坊”专属窗口',
      accentWord: '专属窗口',
      brandKey: 'chrome',
      mockupKind: 'browser-profile',
      mockupCaption: '独立配置档拥有专属主题色与书签栏，一眼区分当前身份',
      steps: [
        {
          title: '点击右上角头像，选择“添加”',
          detail: '在 Chrome 右上角找到圆头像图标，点击底部的「+ 添加」新建一个空白配置档。',
          focusLabel: '右上角头像菜单',
          tip: '没登录谷歌账号也能选「在不登录账号的情况下继续」，照样享受完整隔离。',
        },
        {
          title: '命名并选一个醒目的主题色',
          detail: '命名为「AI 工作台」，挑一个和日常浏览器不同的颜色（如深蓝或琥珀色），顺手勾选创建桌面快捷方式。',
          focusLabel: '主题色与命名',
        },
        {
          title: '整理 4 个固定书签文件夹',
          detail: '按 Ctrl/Cmd+Shift+B 显示书签栏，新建「对话问答」「图像视频」「音频创作」「自动化」四个文件夹备用。',
          focusLabel: '顶部书签栏',
          copyText: '对话问答 | 图像视频 | 音频创作 | 自动化',
        },
      ],
    },

    // 06b Chrome 必背 5 个提效快捷键与多窗口分屏
    {
      id: 'c1-06b',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: 'Chrome 必背 5 个提效快捷键与多窗口分屏',
      template: 'card-grid',
      eyebrow: '装备 01 · 肌肉记忆提速',
      headline: '少点 100 次鼠标：背熟这 5 个快捷键再配左右分屏',
      accentWord: '5 个快捷键与分屏',
      subtitle: '学 AI 时最耗神的是在资料页、提示词文档和 AI 对话框之间来回找标签页，养成这 6 个动作立刻丝滑。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '秒回地址栏',
          title: 'Ctrl / Cmd + L',
          body: '手不用离开键盘，光标瞬间跳到地址栏，直接输入网址或关键词回车直达，查资料快一倍。',
          brandKey: 'chrome',
        },
        {
          num: '02',
          tag: '手滑救命键',
          title: 'Ctrl / Cmd + Shift + T',
          body: '不小心关掉了正在生成的 AI 对话标签页？连按这组快捷键，刚才关掉的页面按顺序原样复活。',
        },
        {
          num: '03',
          tag: '快开快关',
          title: 'Ctrl / Cmd + T 与 + W',
          body: '`+ T` 新开标签页，`+ W` 关闭当前标签页，不用拿鼠标去瞄准那颗小小的叉号。',
        },
        {
          num: '04',
          tag: '数字直切标签',
          title: 'Ctrl / Cmd + 1 ~ 8',
          body: '把最常用的 3 个 AI 工具固定在最左侧标签，按 `1/2/3` 像切游戏技能一样瞬间切换。',
        },
        {
          num: '05',
          tag: '秒换配置档',
          title: 'Ctrl / Cmd + Shift + M',
          body: '一键呼出 Chrome 头像菜单，在「AI 工作台」与「日常娱乐」两个独立配置档之间自由横跳。',
        },
        {
          num: '06',
          tag: '黄金双屏布局',
          title: '左右分屏：左看资料，右问 AI',
          body: 'Windows 按 `Win + ←/→`，Mac 将鼠标悬停在窗口左上角绿点选「拼贴至左侧/右侧」，边看教程边实操不丢焦点。',
        },
      ],
    },

    // 07 沉浸式翻译特性
    {
      id: 'c1-07',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '沉浸式翻译：破除英文信息差',
      template: 'gear-feature',
      screenshot: 'assets/official/chrome-store.webp',
      screenshotCaption: 'Chrome 应用商店真实界面：一键搜索安装沉浸式翻译等高频 AI 效率插件',
      eyebrow: '装备 02 · 双语阅读外挂',
      headline: '不用英文六级，也能轻松啃下全球一手 AI 文档',
      accentWord: '一手 AI 文档',
      subtitle: '传统整页机翻经常把专业词翻成“天书”，双语对照才是学习 AI 的正确打开方式。',
      brandKey: 'immersive',
      rightQuote: '保留英文原文 + 下方紧跟中文译文，既看懂意思，又顺手记住关键英文术语。',
      features: [
        {
          badge: '双语对照',
          title: '智能识别正文区，不破坏网页版面',
          description: '只翻译核心段落，菜单、代码框和按钮保持原样，看官方文档不再眼花。',
        },
        {
          badge: '输入框妙用',
          title: '中文打字连按 3 次空格，秒变地道英文',
          description: '在海外生图或写歌网站的输入框里直接写中文，连敲 3 下空格自动翻成英文提示词。',
        },
        {
          badge: '字幕与文档',
          title: '支持 PDF 论文与外语视频双语字幕',
          description: '拖进英文白皮书或打开海外教程视频，一键挂载中英双语对照。',
        },
      ],
      chinaNote: '安装沉浸式翻译后，可在扩展设置里顺手开启「PDF 双语阅读」和「外语视频双语字幕」，一套插件全覆盖。',
    },

    // 08 沉浸式翻译实操带练
    {
      id: 'c1-08',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '实操：开启双语阅读与输入框快翻',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/immersive.webp',
      screenshotCaption: '沉浸式翻译官方页面：支持网页双语对照、PDF 翻译与视频双语字幕',
      eyebrow: '动手实操 · 装完立即可用',
      headline: '3 步把“沉浸式翻译”调教成最顺手的样子',
      accentWord: '最顺手',
      brandKey: 'immersive',
      mockupKind: 'translate-bilingual',
      mockupCaption: '原文在上、译文在下，阅读技术博客和提示词指南毫无压力',
      steps: [
        {
          title: '安装并固定在浏览器右上角',
          detail: '在扩展商店搜索「沉浸式翻译」安装，点击拼图图标把插件“图钉”固定到工具栏。',
          focusLabel: '插件固定栏',
        },
        {
          title: '把默认译文样式设为“下划线或弱化灰”',
          detail: '打开插件设置 → 译文样式，选择柔和对比色，让视线更容易区分原文和中文。',
          focusLabel: '双语对比区',
          tip: '快捷键 Alt+A 一键开关整页双语，看累了随时切回纯英文。',
        },
        {
          title: '开启“输入框增强”功能',
          detail: '在设置里打开输入框翻译，以后写英文 Prompt 只需输中文再连按 3 次空格即可自动替换。',
          focusLabel: '输入框快翻',
          copyText: '温馨的秋日咖啡馆，阳光斜射在拿铁拉花上，胶片质感',
        },
      ],
    },

    // 09 Gmail 国际通行证与防踩坑
    {
      id: 'c1-09',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: 'Gmail 国际通行证与账号策略',
      template: 'gear-feature',
      eyebrow: '装备 03 · 账号通行证',
      headline: '注册 AI 工具总收不到验证码？先备好你的 Gmail 邮箱',
      accentWord: 'Gmail 邮箱',
      subtitle: '绝大多数前沿 AI 平台都把 Google 登录放在第一位，一个干净的 Gmail 能帮你省去 80% 的注册麻烦。',
      brandKey: 'gmail',
      rightQuote: '重要原则：一个主 Gmail 管核心订阅，用别名机制自动分类，绝不把密码全设成同一个。',
      features: [
        {
          badge: '一键免填表',
          title: '支持“Continue with Google”直接登录',
          description: '绝大多数主流 AI 平台原生信任 Gmail，省去反复填表和苦等拦截验证码的煎熬。',
        },
        {
          badge: '避坑要点',
          title: '注册验证时的 3 个常见注意点',
          description: '手机号验证时把语言调为简体中文更易通过；绑定备用邮箱；开启两步验证防盗号。',
        },
        {
          badge: '资产保护',
          title: '留好备用恢复码，换设备也不怕丢号',
          description: '把 Gmail 作为 AI 工具统一通行证后，下载保存 8 位备用安全码，重装系统或换手机也能稳妥找回。',
        },
      ],
      chinaNote: '建议专门在 Chrome 的「AI 工作台」配置档里登录 Gmail，让所有 AI 站点的登录态与账单邮件保持干净独立。',
    },

    // 10 Gmail 别名与标签带练
    {
      id: 'c1-10',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '实操：用 + 号别名优雅管理 AI 通知',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/gmail.webp',
      screenshotCaption: 'Gmail 官方页面：AI 辅助邮件与海外 AI 工具统一通行证',
      eyebrow: '进阶小技巧 · 收件箱永不爆炸',
      headline: '一个 Gmail 变出无数个“分身邮箱”',
      accentWord: '分身邮箱',
      brandKey: 'gmail',
      mockupKind: 'gmail-inbox',
      mockupCaption: '利用 + 号后缀自动贴标签，账单、验证码与产品周报各归其位',
      steps: [
        {
          title: '学会神奇的 `+` 号后缀规则',
          detail: '假设你的邮箱是 `name@gmail.com`，注册工具时填 `name+ai@gmail.com`，邮件依然会精准送到你的原收件箱。',
          focusLabel: '收件地址规则',
          copyText: 'yourname+ai@gmail.com',
        },
        {
          title: '为 `+ai` 设置自动分类标签',
          detail: '点击 Gmail 搜索栏右侧筛选按钮，在“收件人”填 `+ai`，创建过滤器并勾选自动打上「AI 工具」彩色标签。',
          focusLabel: '左侧彩色标签',
          tip: '这样促销广告和重要账单自动分流，再也不会淹没工作邮件。',
        },
        {
          title: '用密码管理器统一保存账号',
          detail: '顺手开启 Chrome 内置密码保存或 Bitwarden，告别“我到底用哪个邮箱注册的”灵魂拷问。',
          focusLabel: '安全归档',
        },
      ],
    },

    // 11 微信输入法：说话比打字快 3 倍
    {
      id: 'c1-11',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '微信输入法：用说话写长提示词',
      template: 'gear-feature',
      eyebrow: '装备 04 · 表达加速器',
      headline: 'AI 时代最被低估的效率神器：直接开口说话',
      accentWord: '直接开口说话',
      subtitle: '普通人打字每分钟约 50 字，开口说话轻松超过 180 字——把背景讲透，AI 给的答案瞬间上一个档次。',
      brandKey: 'wetype',
      rightQuote: '以前嫌打字累，只给 AI 丢 10 个字；改用语音后，随口说清前因后果，一次就出好结果。',
      features: [
        {
          badge: '高准确率',
          title: '自动加标点、去“嗯啊”口头禅',
          description: '中英混说（比如“帮我用 Python 写个表格脚本”）识别极其顺滑，几乎不用二次改字。',
        },
        {
          badge: '跨端同步',
          title: '手机电脑共用剪贴板与常用语',
          description: '在手机上复制的灵感素材，切到电脑直接粘贴；常用长 Prompt 也能存成缩写短语。',
        },
        {
          badge: '纯净无广',
          title: '零弹窗广告，专注输入体验',
          description: 'Mac、Windows、iOS、Android 全平台免费，装完就能成为长期主力输入法。',
        },
      ],
      chinaNote: '在微信输入法「设置 → 跨设备复制」中开启同步，手机端随手记的提示词灵感切到电脑即可直接粘贴。',
    },

    // 12 语音输入实操带练
    {
      id: 'c1-12',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '实操：配好语音热键与提示词短语库',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/wetype.webp',
      screenshotCaption: '微信输入法官方界面：跨端同步、长语音转写与 AI 录音笔总结',
      eyebrow: '动手实操 · 解放双手',
      headline: '30 秒配好“按住说话”+“缩写秒出长提示词”',
      accentWord: '缩写秒出',
      brandKey: 'wetype',
      mockupKind: 'voice-input',
      mockupCaption: '长按热键口述背景需求，输入短语码秒出固定排版指令',
      steps: [
        {
          title: '开启电脑端语音输入快捷键',
          detail: '打开微信输入法设置 → 语音输入，绑定一个顺手的快捷键（如长按右 Command / Alt 或自定义热键）。',
          focusLabel: '语音波形状态条',
        },
        {
          title: '试着口述一段 100 字的完整需求',
          detail: '不用纠结书面语，就像给同事布置任务一样自然说出：你是谁、给谁看、要达成什么效果。',
          focusLabel: '实时转写预览',
          tip: '哪怕说得有点乱也没关系，末尾补一句“先帮我整理成清晰要点”即可。',
        },
        {
          title: '录入 3 条高频“常用语”缩写',
          detail: '在「常用语」里新增缩写 `zj` 对应总结指令、`gy` 对应改写润色指令，打两个字母直接上屏。',
          focusLabel: '常用语短语库',
          copyText: '请用零基础小白能听懂的大白话，分 3 点总结上面内容，并给出 1 个马上能用的行动建议：',
        },
      ],
    },

    // 13 PixPin 截图贴图与 OCR
    {
      id: 'c1-13',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: 'PixPin：把任何画面秒喂给 AI',
      template: 'gear-feature',
      screenshot: 'assets/official/pixpin-docs.webp',
      screenshotCaption: 'PixPin 官方中文使用手册：截图、贴图、标注与文字识别翻译一览',
      eyebrow: '装备 05 · 视觉搬运工',
      headline: '截图 + 贴图 + 识字三合一，让 AI 看懂你眼前的一切',
      accentWord: '看懂你眼前的一切',
      subtitle: '报错弹窗、复杂报表、设计参考图、微信聊天记录——截一张图直接 Ctrl+V 粘进对话框，比打字解释快十倍。',
      brandKey: 'pixpin',
      rightQuote: '最上瘾的功能是“贴图”：把教程步骤或配色参考钉在屏幕边上，再也不用反复切窗口！',
      features: [
        {
          badge: '屏幕贴图',
          title: '截图后一键置顶，边看边跟着操作',
          description: '看视频学软件或对照报错信息时，把关键画面钉在右上角，滚轮还能随时缩放透明度。',
        },
        {
          badge: '离线 OCR',
          title: '图片、视频暂停画面里的文字一键复制',
          description: '遇到不让复制的网页或 PDF 扫描件，框选一下直接提取纯文本扔给 AI 整理。',
        },
        {
          badge: '长截图/动图',
          title: '整页长文一张截完，操作录屏秒出 GIF',
          description: '做复盘笔记、给客户演示操作步骤或给 AI 发完整长图上下文都极其趁手。',
        },
      ],
      chinaNote: '建议在 PixPin 设置里打开「开机自启」与「贴图自动文字识别」，截完图即可直接划选复制画面中的文字。',
    },

    // 14 PixPin 实操带练
    {
      id: 'c1-14',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '实操：截图贴图对照与 OCR 提字',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/pixpin.webp',
      screenshotCaption: 'PixPin 官方界面：截图、贴图置顶、OCR 提取与录屏 GIF',
      eyebrow: '动手实操 · 顺手到离不开',
      headline: '记住这 3 个快捷键，屏幕信息随意调遣',
      accentWord: '3 个快捷键',
      brandKey: 'pixpin',
      mockupKind: 'screenshot-pin',
      mockupCaption: '框选即贴图、划词即识别，直接粘贴进任何 AI 对话框',
      steps: [
        {
          title: '设置不冲突的截图热键',
          detail: '把截图设为顺手组合（如 `Ctrl+1` 或 `Option+A`），避开微信默认的截图快捷键冲突。',
          focusLabel: '自定义热键',
        },
        {
          title: '框选区域后点“图钉”贴在屏幕上',
          detail: '截完一张教学图或数据表后按贴图键，它就会悬浮在所有窗口之上；双击即可随时关闭。',
          focusLabel: '悬浮贴图窗口',
          tip: '把鼠标悬停在贴图上滚动滚轮可放大缩小，按住 Shift 滚轮可调半透明。',
        },
        {
          title: '直接选中贴图里的文字复制，或 Ctrl+V 喂给 AI',
          detail: '开启自动文字识别后，贴图里的文字像网页一样能直接划选复制；或者复制整图直接发给 Grok 等多模态 AI 识图解读。',
          focusLabel: 'OCR 文字选区',
        },
      ],
    },

    // 15 通义听悟：音视频转文字与 AI 纪要
    {
      id: 'c1-15',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '通义听悟：音视频秒变结构化知识',
      template: 'gear-feature',
      eyebrow: '装备 06 · 听觉吸收器',
      headline: '2 小时干货播客或冗长会议，3 分钟抓出全部精华',
      accentWord: '3 分钟抓出精华',
      subtitle: '信息不只藏在文字里。有了音视频转写，你可以把录屏、语音备忘和线上讲座全部变成 AI 可读取的素材。',
      brandKey: 'tingwu',
      rightQuote: '先转文字再喂给 AI 做二次加工，这是把“听过就忘”变成“个人知识库”的关键跳板。',
      features: [
        {
          badge: '高精准转写',
          title: '自动区分发言人，支持中英双语混合',
          description: '开多人复盘会或访谈客户时，不再手忙脚乱记笔记，谁说了什么清清楚楚。',
        },
        {
          badge: '自动章节',
          title: '一键生成全文摘要、金句与待办事项',
          description: '长视频直接按议题切成章节，点击任意一句逐字稿就能跳回原音频对应秒数复听。',
        },
        {
          badge: '网页即用',
          title: '免安装复杂客户端，还能挂载浏览器音视频插件',
          description: '手机录音、电脑会议、B 站/播客长内容都能一键导入转写，导出 Markdown 极方便。',
        },
      ],
      chinaNote: '通义听悟网页端直接登录即可使用，每日签到与新手礼包自带充足免费转写时长，还能搭配浏览器插件一键采集网页音频。',
    },

    // 16 通义听悟实操带练
    {
      id: 'c1-16',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '实操：上传一段录音一键出纪要',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/tingwu.webp',
      screenshotCaption: '通义听悟真实工作台：开启实时记录、上传音视频与播客转写',
      eyebrow: '动手实操 · 告别手写会议纪要',
      headline: '4 步把一段语音变成可直接发群的精炼纪要',
      accentWord: '精炼纪要',
      brandKey: 'tingwu',
      mockupKind: 'tingwu-panel',
      mockupCaption: '左侧逐字稿定位音频，右侧自动提炼章节导览与待办行动项',
      steps: [
        {
          title: '打开通义听悟，点击“上传音视频”或“实时记录”',
          detail: '支持 MP3、M4A、MP4 等常见格式，也可在开腾讯会议时直接点实时记录同步收音。',
          focusLabel: '上传与实时录制',
        },
        {
          title: '勾选“区分发言人”与语言类型',
          detail: '如果是多人讨论，勾选按 2 人或多人区分发言人，生成后可一键把“发言人1”改成真实姓名。',
          focusLabel: '发言人标记',
        },
        {
          title: '查看右侧 AI 摘要并导出 Markdown / Word',
          detail: '先扫一遍“全文概要 + 关键词 + 待办清单”，需要深度整理时，直接复制全文逐字稿发给大模型定制模板。',
          focusLabel: 'AI 摘要与导出',
          tip: '把转写逐字稿导出 Markdown 发给 AI，让它按“结论-依据-风险-下一步”重写，信息密度立升。',
        },
      ],
    },

    // 16b 通义听悟导出 Markdown 纪要 + 二次喂给 AI 追问实操
    {
      id: 'c1-16b',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '进阶实操：听悟导出 Markdown + 二次喂给 AI 追问',
      template: 'gear-feature',
      screenshot: 'assets/official/tingwu.webp',
      screenshotCaption: '通义听悟工作台：转写后一键导出 Markdown 纪要与逐字稿，直接投喂 AI 二次深挖',
      eyebrow: '装备 06 · 榨干音视频价值',
      headline: '别停在“看一眼摘要”：导出 Markdown 再喂 AI 追问才是精髓',
      accentWord: '二次喂给 AI 追问',
      subtitle: '自动摘要只是第一层粗加工；把完整逐字稿导出 Markdown 丢给大模型，你就能随时“拷问”这场 2 小时的会议或课程。',
      brandKey: 'tingwu',
      rightQuote: '转写解决“听不见、记不全”，二次追问解决“抓不住重点、落不到行动”。',
      features: [
        {
          badge: '第 1 步 · 导出',
          title: '优先导出 Markdown（.md）而非截图或 PDF',
          description: '在通义听悟详情页点击「导出」勾选 Markdown（含发言人与时间戳），纯文本结构最干净，大模型读起来零误差。',
        },
        {
          badge: '第 2 步 · 提纯',
          title: '按你的真实身份定制二次结构化重写',
          description: '同一场会议，老板关心决策风险，执行者关心截止日期——把 `.md` 喂给 AI 按你的角色重排成表格与待办。',
        },
        {
          badge: '第 3 步 · 追问',
          title: '像查数据库一样反复追问隐含细节',
          description: '继续追问“对方在哪一分钟对预算表达了犹豫？”或“帮我起草一封发给参会人的确认邮件”，把录音彻底用透。',
        },
      ],
      promptExample: {
        label: '听悟 Markdown 二次追问高分模板（直接复制）',
        content: '以下是我从通义听悟导出的会议逐字稿（Markdown）。请帮我做 3 件事：1）用表格列出所有已拍板结论、负责人与时间节点；2）挑出讨论中存在分歧或尚未敲定的 3 个风险点（附原话时间戳）；3）起草一段 150 字内、可直接发工作群的清爽同步纪要。',
      },
      chinaNote: '如果录音超过 2 小时逐字稿偏长，直接将导出的 `.md` 文件作为附件上传给大模型，避免复制粘贴被字数框截断。',
    },

    // 17 装备篇环境自检清单
    {
      id: 'c1-17',
      chapterId: 'c1-gear',
      chapterTitle: '装备篇：7大核心底座',
      slideTitle: '3 分钟工作台环境自检',
      template: 'card-grid',
      eyebrow: '阶段检查点 · 确认装备已就位',
      headline: '开练实战前，快速勾掉这 6 项底座检查',
      accentWord: '6 项底座检查',
      subtitle: '不求一步到位全精通，只要下面 6 项都能顺利打开，你就已经跑赢 80% 的观望者。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '浏览器',
          title: '独立 Chrome 配置档已建好',
          body: 'Chrome 里有了专属“AI 工作台”窗口，书签栏已建好 4 个分类文件夹。',
          brandKey: 'chrome',
        },
        {
          num: '02',
          tag: '双语插件',
          title: '沉浸式翻译能一键切换',
          body: '打开任意英文网页按 `Alt+A` 能出现中英对照，输入框连敲 3 下空格可翻译。',
          brandKey: 'immersive',
        },
        {
          num: '03',
          tag: '通行证',
          title: 'Gmail 主邮箱与别名已就绪',
          body: '已在 Chrome AI 工作台登录 Gmail，熟悉 `+ai` 别名分流与自动标签归类。',
          brandKey: 'gmail',
        },
        {
          num: '04',
          tag: '语音输入',
          title: '能张口说出一段百字需求',
          body: '微信输入法语音快捷键顺手不卡壳，已存入至少 1 条常用提示词短语。',
          brandKey: 'wetype',
        },
        {
          num: '05',
          tag: '截图贴图',
          title: '截图、贴图、OCR 都能秒呼出',
          body: 'PixPin 热键不和微信冲突，能把图片钉在屏幕上并直接复制图里文字。',
          brandKey: 'pixpin',
        },
        {
          num: '06',
          tag: '音视频转写',
          title: '通义听悟已收藏并完成首测',
          body: '试传过一段 1 分钟语音测试转写与章节摘要，知道如何一键导出全文逐字稿。',
          brandKey: 'tingwu',
        },
      ],
    },

    // 18 章节过场：开始练功
    {
      id: 'c1-18',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '章节过场：搭建第一个定时 Bot',
      template: 'section-divider',
      sectionIndex: 'PART 02',
      sectionTag: '开始练功',
      motif: 'circuit',
      headline: '从“你主动问 AI”升级到“AI 每天主动汇报给你”',
      accentWord: '每天主动汇报',
      subtitle: '不需要写一行代码，我们马上用 10 分钟在 Grok 里搭建一个每天早 8 点准时推送的《每日资讯 Bot》。',
      summaryPoints: [
        '理解定时 Bot 的 4 个积木块：时间表 + 实时检索 + 固定提示词 + 推送通知',
        '客观对比 Grok Tasks、ChatGPT Tasks 与传统手动刷资讯，选准用法',
        '亲手配置定时任务并用模板市场扩展更多自动化助手',
      ],
    },

    // 19 什么是 AI 定时 Bot
    {
      id: 'c1-19',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '拆解：定时 Bot 是怎么自动上班的',
      template: 'card-grid',
      eyebrow: '核心原理 · 4 块乐高积木',
      headline: '别被“自动化”吓到，拆开就这 4 个简单零件',
      accentWord: '4 个简单零件',
      subtitle: '只要把平时手动问 AI 的步骤写进“定时任务”，Grok 就会按点自己起床干活。',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '触发器 Schedule',
          title: '给它定一个上班闹钟',
          body: '例如“每天早上 08:00 自动执行”，或者“每周五下午 17:30 汇总一次行业周报”。',
        },
        {
          num: '02',
          tag: '信息源 Search',
          title: '告诉它去哪儿抓一手新消息',
          body: '依托实时网页与 X 平台动态检索，限定只看“过去 24 小时”内的最新进展，防止翻出旧闻。',
        },
        {
          num: '03',
          tag: '大脑 Prompt',
          title: '给它一份固定的编辑部规范',
          body: '明确挑选几条、按什么格式输出、用什么口吻写，保证每天收到的早报排版一样清爽。',
        },
        {
          num: '04',
          tag: '推送口 Notify',
          title: '把成品准点送到你面前',
          body: '任务跑完自动通过 Grok App 通知栏或 Gmail 邮件送达，早上洗漱时扫一眼就能看完。',
        },
      ],
    },

    // 20 方案对比：Grok Tasks vs ChatGPT Tasks vs 传统手动刷资讯
    {
      id: 'c1-20',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '效率对比：Grok Tasks vs ChatGPT Tasks vs 手动刷资讯',
      template: 'comparison-table',
      eyebrow: '定时任务选型 · 为什么用 Grok Tasks',
      headline: '同样每天追行业动态，自动定时 Bot 比手动刷省下多少精力？',
      accentWord: '自动定时 Bot',
      subtitle: '客观对比 Grok Tasks、ChatGPT Tasks 与传统手动刷信息流，一眼看清各自强项。',
      columns: [
        { key: 'tool', label: '情报获取方式' },
        { key: 'search', label: '信源时效与覆盖', highlight: true },
        { key: 'auto', label: '定时与推送机制' },
        { key: 'bestFor', label: '最适合的场景' },
      ],
      rows: [
        {
          brandKey: 'grok',
          recommended: true,
          cells: {
            tool: 'Grok Tasks（本课实战主力）',
            search: '全网实时检索 + X 平台一手科技与创作者动态，更新速度极快',
            auto: '支持按日/周/月定时执行，支持 App 通知与邮件推送，自带模板市场',
            bestFor: '每日 AI 行业早报、前沿热点追踪、新品动态监控',
          },
        },
        {
          brandKey: 'openai',
          cells: {
            tool: 'ChatGPT Tasks',
            search: '依托联网搜索获取主流网页资讯，长文归纳与条理表达稳健',
            auto: '支持周期提醒与定时检索，结果通过桌面通知和邮件送达',
            bestFor: '常规新闻摘要、固定学习打卡与个人事务提醒',
          },
        },
        {
          cells: {
            tool: '传统手动刷信息流',
            search: '靠人眼逐个打开新闻站、社媒与收藏夹，极易遗漏或看重',
            auto: '无自动化，每天耗费 40–60 分钟且容易被算法推荐带偏刷走神',
            bestFor: '仅适合对单篇深度长文精读，不适合每日广撒网扫情报',
          },
        },
      ],
      verdict: '一句话结论：把每天重复“全网扫重点”的脏活交给 Grok Tasks 定时值班，把你的注意力留给真正值得深读的 3 条信息。',
    },

    // 21 手把手建第一个 Grok 每日资讯 Bot
    {
      id: 'c1-21',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '手把手用 Grok 搭第一个《每日资讯 Bot》',
      template: 'guided-walkthrough',
      screenshot: 'assets/official/grok.webp',
      screenshotCaption: 'xAI Grok 官方开发与 Bot 平台文档（含 Grok Bot / API）',
      eyebrow: '核心实操 · Grok Tasks 5 分钟上线',
      headline: '零代码在 Grok 里搭建你的《每日资讯主编》',
      accentWord: '每日资讯主编',
      brandKey: 'grok',
      mockupKind: 'bot-schedule',
      mockupCaption: '打开 Grok 侧边栏 Tasks → 设好执行周期 → 粘入结构化提示词 → 开启推送提醒',
      steps: [
        {
          title: '用 Gmail 登录 Grok，找到侧边栏的「Tasks（定时任务）」',
          detail: '在 Chrome 的「AI 工作台」中打开 grok.com 登录账号，点击左侧导航栏中的 Tasks 面板进入定时任务管理页。',
          focusLabel: 'Grok Tasks 入口',
        },
        {
          title: '点击新建任务，粘贴“结构化早报提示词”',
          detail: '把“AI 效率工具与内容创作”替换成你真正关心的领域，在任务指令框中粘入下方固定模板。',
          focusLabel: '定时任务指令框',
          copyText:
            '你是我的行业情报主编。请检索过去 24 小时内全网与 X 平台上关于「AI 效率工具与内容创作」的 5 条高价值动态。每条严格按以下格式用简体中文输出：\n1. 【一句话标题】\n2. 发生了什么（不超过 50 字大白话）\n3. 对我的启发（1 条可执行动作）\n文末附 1 句今日行动金句，总字数控制在 500 字以内。',
        },
        {
          title: '设定触发频率为“每天早上 08:00”并开启通知推送',
          detail: '将重复周期选为 Daily、时间设为 08:00（注意核对本地时区），勾选 App 通知与 Gmail 邮件送达。',
          focusLabel: '时间与推送开关',
          tip: '配合前面配置好的 Gmail 标签过滤器，每天收到的 Grok 早报会自动归档到「AI 工具」彩色标签下，清清爽爽。',
        },
        {
          title: '先在主对话框手动试跑 1 遍，确认版式后保存上线',
          detail: '把同一段指令先发给 Grok 实时试跑，检查信源是不是近 24 小时、字数是否清爽，满意后点击保存开启自动值班！',
          focusLabel: '试跑与上线保存',
        },
      ],
    },

    // 22 Grok 订阅/界面详解与模板市场玩法
    {
      id: 'c1-22',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '玩转 Grok 界面开关、订阅档位与模板市场',
      template: 'gear-feature',
      eyebrow: 'Grok 进阶上手 · 模板市场加速',
      headline: '认清 Grok 界面功能，再用模板市场一键克隆新助手',
      accentWord: '界面与模板市场',
      subtitle: '搞懂主界面的搜索与思考开关，再直接从 Tasks 模板市场挑现成案例改词，效率瞬间翻倍。',
      brandKey: 'grok',
      rightQuote: '不必每次从空白框开始憋指令：先抄模板市场里跑通的结构，再换成你的领域关键词。',
      features: [
        {
          badge: '界面开关',
          title: '分清标准对话、DeepSearch 与 Think 模式',
          description: '常规速查用标准对话秒回；做早报与竞品调研时启用 DeepSearch 交叉查证多方信源，复杂推理再点 Think。',
        },
        {
          badge: '订阅选择',
          title: '按需评估 Free 免费版与 SuperGrok 订阅',
          description: '先用免费额度熟悉界面、体验对话与基础功能；当需要高频深度检索、更高调用额度与多条定时任务时再按需升级。',
        },
        {
          badge: '模板市场',
          title: '善用 Grok Tasks 模板市场快速复制玩法',
          description: '市场里内置了科技早报、财报速览、论文追踪、每日英语等现成模板，点选后改掉关键词与触发时间即可直接启用。',
        },
      ],
      promptExample: {
        label: '周日复盘定时指令（可新建为第 2 条每周任务）',
        content: '请结合过去 7 天「AI 效率工具与内容创作」领域的重要变化，合并重复话题，按「新工具发布 / 玩法趋势 / 值得实操」三栏输出 Top 5 本周精华，并用中文给出下周 3 个选题方向。',
      },
      chinaNote: '逛 Grok 英文模板市场时，按 Alt+A 打开「沉浸式翻译」双语对照挑模板，选用后再在指令末尾补一句「请全部用简体中文输出」。',
    },

    // 23 模板市场与 Prompt 复用
    {
      id: 'c1-23',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '模板市场复用：6 个拿来就用的定时 Bot 灵感',
      template: 'card-grid',
      eyebrow: '举一反三 · 一套架子换词就复用',
      headline: '跑通第一条 Grok 早报后，这 6 个定时助手 5 分钟就能复制出来',
      accentWord: '5 分钟复制',
      subtitle: '在 Grok Tasks 模板市场选好相近骨架，只替换主题词与推送频率，马上拥有一整支情报小队。',
      columns: 3,
      cards: [
        {
          num: '01',
          tag: '职场提效',
          title: '竞品动态周报官',
          body: '每周一追踪 3 个同行品牌的新品发布、活动促销与用户评论风向，自动出对比摘要。',
        },
        {
          num: '02',
          tag: '语言学习',
          title: '每日 3 分钟通勤英语',
          body: '每天早 8:30 推 1 段真实新闻短句 + 3 个地道表达 + 1 道情景造句题，碎片时间悄悄提升。',
        },
        {
          num: '03',
          tag: '内容创作',
          title: '爆款选题雷达',
          body: '按你所在赛道（如烘焙/育儿/家居）每天抓取热门讨论话题，附带 3 个开篇钩子。',
        },
        {
          num: '04',
          tag: '生活管家',
          title: '天气穿搭与通勤提醒',
          body: '早上 7 点自动查本地降雨与温差，提醒带伞、增减衣物及晚间跑步适宜度。',
        },
        {
          num: '05',
          tag: '投资研究',
          title: '财报与宏观速览员',
          body: '只看公告核心数据与研报要点，用大白话翻译专业财务指标，绝不代替做买卖决策。',
        },
        {
          num: '06',
          tag: '学术阅读',
          title: '前沿论文速递员',
          body: '每周筛选 3 篇高赞新论文，按“解决什么痛点 + 核心方法 + 局限性”出中文导读。',
        },
      ],
    },

    // 24 新手搭 Bot 最容易踩的 4 个坑
    {
      id: 'c1-24',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '避坑指南：为什么你的早报不好看',
      template: 'card-grid',
      eyebrow: '实战排雷 · 4 个高频翻车点',
      headline: '同样搭定时 Bot，避开这 4 个坑质量立涨一倍',
      accentWord: '质量立涨一倍',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '指令太虚',
          title: '只写“帮我搜点新闻”',
          body: '范围太宽会导致每天推一堆娱乐八卦或重复旧闻。',
          caution: '解药：明确限定行业词 + 排除词 + “仅限近 24 小时”。',
        },
        {
          num: '02',
          tag: '没给版式',
          title: '每次输出字数忽长忽短',
          body: '今天写 2000 字小作文，明天只给三行链接，看着特别累。',
          caution: '解药：直接贴一段你最喜欢的示例格式，让它严格照抄排版。',
        },
        {
          num: '03',
          tag: '推送太密',
          title: '一口气建了 10 条高频定时任务',
          body: '每天狂弹十几次通知和邮件，三天后根本看不过来直接全关掉。',
          caution: '解药：克制数量！先只保留 1 个高价值早报，坚持看满一周再加第二个。',
        },
        {
          num: '04',
          tag: '不做试跑',
          title: '设好定时直接关网页',
          body: '时区选错或搜索关键词写得太泛，第二天早上收到的内容完全跑偏。',
          caution: '解药：务必先在主对话框手动试跑 2 遍，看到满意成品再保存定时任务。',
        },
      ],
    },

    // 24b Grok Tasks 定时任务常见 4 大翻车排错
    {
      id: 'c1-24b',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '排错急救箱：Grok Tasks 常见 4 大翻车现场',
      template: 'card-grid',
      eyebrow: '实战排错 · 对号入座 1 分钟修好',
      headline: '任务配好了却不按预期响？对照这 4 个高频故障快速排查',
      accentWord: '4 大翻车排错',
      subtitle: '定时任务跑起来后，95% 的“不好用”都逃不出时区、时效、通知和格式这四个小开关。',
      columns: 2,
      cards: [
        {
          num: '01',
          tag: '故障：半夜推送',
          title: '明明设了早 8 点，结果凌晨 2 点叮咚响',
          body: '原因通常是任务时区默认停在 UTC 或美西时间，没有同步成你本地的东八区（UTC+8）。',
          caution: '修复：编辑该 Task 检查 Timezone 设置，改为本地时区并重新保存。',
          brandKey: 'grok',
        },
        {
          num: '02',
          tag: '故障：推回旧闻',
          title: '早报里混进半年前甚至去年的老新闻',
          body: '只写“搜最新动态”过于模糊，搜索结果权重高时模型会优先抓取经典旧爆文充数。',
          caution: '修复：在指令里写死「仅检索过去 24 小时内发布的一手内容，每条必须附发布日期，无新动态请如实说明」。',
        },
        {
          num: '03',
          tag: '故障：收不到提醒',
          title: '后台其实跑完了，但手机和邮箱静悄悄',
          body: '浏览器或手机 App 未开启通知权限，或者 Gmail 把任务邮件折进了“推广/社交”分类里。',
          caution: '修复：在 Tasks 面板确认开启通知开关，并回到 Gmail 为发件人设置星标或专属「AI 工具」过滤标签。',
          brandKey: 'gmail',
        },
        {
          num: '04',
          tag: '故障：飙英文 / 话痨',
          title: '套用英文模板后，隔天推来两千字英文长文',
          body: '直接复用英文模板市场里的骨架时，忘了锁定输出语种与篇幅红线，模型就会默认按英文详细展开。',
          caution: '修复：在提示词最后单独加一行强约束：「强制要求：全文使用简体中文，严格控制在 450 字以内」。',
        },
      ],
    },

    // 25 万能提示词公式
    {
      id: 'c1-25',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '带走 1 个万能早报 Prompt 公式',
      template: 'gear-feature',
      eyebrow: '可直接抄走的模板资产',
      headline: '记住这 4 段结构，任何主题都能 1 分钟写出好指令',
      accentWord: '4 段结构',
      subtitle: '好指令不需要华丽辞藻，只需要把“谁来写、搜什么、怎么筛、长啥样”四件事说清楚。',
      brandKey: 'grok',
      rightQuote: '把这套公式存进微信输入法的常用语里，以后在 Grok 新建任何定时任务都能秒级复用。',
      features: [
        {
          badge: '01 角色',
          title: '定身份与说话口吻',
          description: '比如“资深行业编辑，擅长用大白话给忙碌的创业者提炼重点”。',
        },
        {
          badge: '02 范围',
          title: '划定时间与主题边界',
          description: '比如“仅限近 24 小时、聚焦 AI 效率工具与内容创作，排除纯股票行情”。',
        },
        {
          badge: '03 筛选',
          title: '给出入选标准与数量',
          description: '比如“宁缺毋滥，最多挑 5 条对实操有直接帮助的新变化”。',
        },
        {
          badge: '04 版式',
          title: '固定输出样板与字数上限',
          description: '限定每条不超过 60 字，并用编号分段，手机一屏就能扫完。',
        },
      ],
      promptExample: {
        label: '万能填空公式（复制改括号即可）',
        content: '你是【某领域】一线主编。请实时检索过去【24小时】关于【核心关键词】的最新动态，筛选【5】条最具实操价值的消息，排除【广告软文】。每条按「标题 / 30字速览 / 可借鉴动作」用简体中文输出，全文不超过 450 字。',
      },
    },

    // 26 收尾清单与作业
    {
      id: 'c1-26',
      chapterId: 'c1-bot',
      chapterTitle: '实战篇：Grok 定时资讯 Bot',
      slideTitle: '第1关通关清单与微作业',
      template: 'checklist-finish',
      eyebrow: '第1关 · 开炉验收',
      headline: '恭喜完成开炉！你的 AI 工作台已经正式通电',
      accentWord: '正式通电',
      subtitle: '先打勾验收今天落地的成果，明天早上 8 点记得查收 Grok 发来的第一份自动早报。',
      items: [
        {
          category: '工作台',
          title: 'Chrome 独立配置档 + Gmail + 沉浸式翻译已就位',
          detail: '专属 AI 窗口、4 大分类书签、双语翻译快捷键与 Gmail `+` 号别名全部配通。',
        },
        {
          category: '高效输入',
          title: '语音输入 + 截图贴图顺手可用',
          detail: '微信输入法可随时语音口述长提示词，PixPin 可一键贴图和 OCR 识字。',
        },
        {
          category: '信息吸收',
          title: '通义听悟已跑通 1 次音视频转写',
          detail: '知道如何把长语音、播客或线上课快速转成结构化笔记。',
        },
        {
          category: '首个自动化',
          title: 'Grok 每日定时资讯 Bot 已测试通过并上线',
          detail: '已在 Grok Tasks 设定好每日定时触发、完成试跑，并开启通知或 Gmail 推送。',
        },
      ],
      homework: {
        title: '今日 15 分钟微作业',
        tasks: [
          '用微信输入法语音口述 150 字，向 Grok 描述你的日常工作痛点，让它反推 3 个适合做成定时任务的场景。',
          '在 Grok Tasks 里跑通你的《每日资讯 Bot》并确认推送送达，用 PixPin 截一张首期早报效果图留念。',
          '准备一个空文件夹命名为 `ai-forge-day2`，下一关我们正式上手 OpenAI Codex、AI 生图与 MCP！',
        ],
      },
      nextCourseId: 'c2',
      nextCourseLabel: '进入第2关：Codex 实战、生图与 MCP',
    },
  ],
};
