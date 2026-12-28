import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Layers, Monitor, X, ZoomIn } from 'lucide-react';
import type {
  GuidedWalkthroughSlideData,
  MockupKind,
  ScreenshotAnnotation,
} from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';
import { BrandLogo } from '../visuals/BrandLogo';

export interface GuidedWalkthroughSlideProps {
  data: GuidedWalkthroughSlideData;
}

interface MockupZone {
  title: string;
  meta: string;
  badge?: string;
}

interface MockupPreset {
  windowTitle: string;
  subtitle: string;
  zones: MockupZone[];
  footerCode?: string;
}

/**
 * 为全部 20 种 MockupKind 提供高保真中文界面布局蓝图
 * 激活步骤时会高亮对应区块并附带动画金框 .mk
 */
const MOCKUP_PRESETS: Record<MockupKind, MockupPreset> = {
  'browser-profile': {
    windowTitle: 'Chrome · 多配置文件隔离空间',
    subtitle: 'AI 工作专用分身 vs 日常浏览分身',
    zones: [
      { title: '右上角头像 → 添加新配置文件', meta: '独立 Cookie、独立代理与独立插件，互不污染', badge: '隔离入口' },
      { title: '命名「AI 实战专用」并选定深金主题色', meta: '一键视觉区分工作账号与生活账号', badge: '主题标识' },
      { title: '固定书签栏：常用 AI 官网直达', meta: 'ChatGPT / Claude / Gemini / DeepSeek / 通义千问', badge: '效率起飞' },
      { title: '开启跨设备同步与密码托管', meta: '换电脑登录 Google 账号秒同步全套插件', badge: '云端同步' },
    ],
  },
  'gmail-inbox': {
    windowTitle: 'Gmail · 全球 AI 账号核心通行证',
    subtitle: '收件箱 · 验证码与订阅管理',
    zones: [
      { title: '海外服务统一使用专属 Gmail 注册', meta: '避免国内邮箱收不到验证链接或触发风控', badge: '主账号' },
      { title: '利用「+后缀」别名分流：name+ai@gmail.com', meta: '同一收件箱自动打标签，清晰追踪各平台邮件', badge: '别名技巧' },
      { title: '绑定双重验证器（2FA）与备用邮箱', meta: '保障付费订阅与 API 密钥账号长期安全', badge: '安全加固' },
      { title: '自动过滤规则归档账单与更新日志', meta: '重要验证码置顶，营销邮件自动跳过收件箱', badge: '整洁收件' },
    ],
  },
  'translate-bilingual': {
    windowTitle: '沉浸式翻译 · 双语对照阅读器',
    subtitle: '英文原版文档 / 论文 / YouTube 实时对照',
    zones: [
      { title: '一键悬浮球或快捷键 Alt+A 开启双语', meta: '保留原文排版，下方紧贴中文译文方便核对术语', badge: '即时对照' },
      { title: '引擎切换：DeepSeek / OpenAI / 免费引擎', meta: '技术文档选用大模型引擎，语义更地道准确', badge: '模型引擎' },
      { title: 'PDF 论文双语对照导出', meta: 'ArXiv 论文原文公式零破坏，左英右中极速精读', badge: '学术利器' },
      { title: '视频双语字幕实时叠加', meta: '自动挂接 YouTube / Coursera 双语字幕流', badge: '视频学习' },
    ],
  },
  'voice-input': {
    windowTitle: 'AI 语音输入 · 说话即成文工作条',
    subtitle: '口述 180 字/分钟 → AI 自动去口癖加标点',
    zones: [
      { title: '设置顺手热键（如长按 Fn / 右 Option）', meta: '任意文本框随时按下即说，松开自动上屏', badge: '热键唤醒' },
      { title: '自然口述想法，无需刻意停顿', meta: '“呃、那个、就是说”会被模型自动过滤清洗', badge: '去口癖' },
      { title: '开启「Prompt 结构化润色」模式', meta: '把口语碎片自动整理成带背景与约束的提示词', badge: '智能润色' },
      { title: '中英混说专有名词精准识别', meta: 'Claude、MCP、Prompt、JSON 等术语零错别字', badge: '术语词库' },
    ],
  },
  'screenshot-pin': {
    windowTitle: '贴图置顶工具 · PixPin / Snipaste 画布',
    subtitle: '截图 → 标注 → 贴在桌面最顶层 → 直接喂给 AI',
    zones: [
      { title: '快捷键截选关键区域（报错/图表/网页）', meta: '像素级自动吸附窗口边缘，支持长截图滚动', badge: '精准截取' },
      { title: '红框高亮 + 箭头序号标注问题点', meta: '让多模态 AI 一眼看懂你想修哪里', badge: '视觉标注' },
      { title: '按 F3 / 贴图键悬浮置顶在屏幕一角', meta: '边看参考图边写提示词，告别来回切窗口', badge: '悬浮置顶' },
      { title: '一键 OCR 提字或 Ctrl+V 直贴进对话框', meta: '无需保存本地垃圾图片，剪贴板流转最快', badge: '秒级流转' },
    ],
  },
  'tingwu-panel': {
    windowTitle: '通义听悟 · 音视频智能转写与纪要台',
    subtitle: '会议录音 / 长视频链接 → 逐字稿 + 思维导图',
    zones: [
      { title: '上传本地音视频或直接开启实时录音', meta: '支持区分多位发言人，自动标出时间戳', badge: '多轨转写' },
      { title: '一键提取「全文摘要 + 章节速览」', meta: '2 小时课程 3 分钟抓出核心框架与金句', badge: '章节拆解' },
      { title: '自动沉淀「待办事项与关键结论」', meta: '会后无需人工整理，直接复制发团队群', badge: '待办提取' },
      { title: '导出 Markdown 喂给大模型二次深加工', meta: '转为公众号文章、学习卡片或复盘报告', badge: '知识沉淀' },
    ],
  },
  'bot-schedule': {
    windowTitle: '自动化机器人 · 定时巡检与推送工作台',
    subtitle: 'Cron 定时触发 → 抓热点 → AI 摘要 → 飞书/微信推送',
    zones: [
      { title: '设定定时触发器（如每日 08:30 Cron）', meta: '无人值守准点启动，彻底告别手动刷资讯', badge: '定时触发' },
      { title: '接入 RSS / 网页抓取 / API 数据源', meta: '定向拉取行业前沿动态与竞品更新', badge: '信息采集' },
      { title: '调用大模型按固定模板提炼 3 条核心洞察', meta: '过滤水文广告，仅保留高价值行动建议', badge: 'AI 提纯' },
      { title: '通过 Webhook 推送至飞书 / 钉钉 / 邮件', meta: '每天睁眼直接查收专属 AI 行业晨报', badge: '自动触达' },
    ],
  },
  'folder-tree': {
    windowTitle: 'AI 项目标准目录树 · Workspace',
    subtitle: '让 Agent 瞬间看懂你的项目结构',
    zones: [
      { title: '00_Inbox/ — 原始素材与语音备忘录', meta: '一切灵感先丢进收件箱，不打断思考心流', badge: '素材入口' },
      { title: '01_Context/ — 背景资料、风格规范与人设卡', meta: '存放 CLAUDE.md / AGENTS.md 供 AI 每次自动读取', badge: '记忆中枢' },
      { title: '02_Skills/ — 可复用工作流指令模板', meta: '把跑通的 SOP 封装为标准技能文件', badge: '技能沉淀' },
      { title: '03_Output/ — 按日期归档的成品交付物', meta: '文案、分镜、音频、代码清晰留痕可追溯', badge: '成品归档' },
    ],
    footerCode: 'workspace/\n├─ 01_Context/AGENTS.md\n├─ 02_Skills/article-writer/SKILL.md\n└─ 03_Output/2026-drafts/',
  },
  'skill-file': {
    windowTitle: 'SKILL.md · 智能体技能规范编辑器',
    subtitle: '用自然语言编写可复用的 Agent 标准操作手册',
    zones: [
      { title: 'Frontmatter 元信息：name 与 description', meta: '明确声明何时自动触发该技能，避免误调用', badge: '触发条件' },
      { title: '执行步骤清单（Step 1 → Step N）', meta: '把隐性经验拆解为确定性的输入与输出阶段', badge: '标准流程' },
      { title: '质量红线与禁用清单（Guardrails）', meta: '杜绝 AI 编造数据、跑题或格式错乱', badge: '护栏约束' },
      { title: '附带 references/ 示例样本与模板', meta: 'Few-Shot 标杆样例让输出风格一次达标', badge: '标杆参考' },
    ],
    footerCode: '---\nname: weekly-brief\ndescription: 生成周报与行动清单\n---\n# 执行规范\n1. 先读取本周日志...',
  },
  'mcp-bridge': {
    windowTitle: 'MCP 协议桥接控制台 · Model Context Protocol',
    subtitle: 'AI 大脑的统一 USB-C 外部工具接口',
    zones: [
      { title: 'Host 客户端（Claude / Cursor / Antigravity）', meta: '负责理解用户意图并决定何时调度外部工具', badge: '大脑宿主' },
      { title: 'MCP Server 清单配置（mcp_config.json）', meta: '声明本地文件系统、浏览器、数据库、Figma 等能力', badge: '协议配置' },
      { title: '工具调用与权限确认握手', meta: '安全沙箱内精准传参，写操作需用户授权放行', badge: '安全握手' },
      { title: '结构化结果回流模型上下文', meta: '查完真实数据直接生成图表或完成代码修改', badge: '闭环执行' },
    ],
  },
  'suno-simple': {
    windowTitle: 'Suno AI · 极简模式创作台',
    subtitle: '一句话描述情绪、流派与场景，30 秒出两首完整单曲',
    zones: [
      { title: '输入画面感描述词（情绪 + 风格 + 场景）', meta: '例：“深夜雨中开车的治愈系华语 R&B，温暖男声”', badge: '灵感描述' },
      { title: '勾选「纯音乐 Instrumental」或保留人声', meta: '做短视频 BGM 必选纯音乐，避免人声抢台词', badge: '人声开关' },
      { title: '点击 Create 并发生成两个候选版本', meta: '对比旋律记忆点与副歌爆发力，择优留下', badge: '双轨盲盒' },
      { title: '一键下载 MP3 / WAV 或延伸尾奏 Extend', meta: '不够长就从第 1:45 续写，无缝接出大结局', badge: '无缝续写' },
    ],
  },
  'suno-custom': {
    windowTitle: 'Suno Custom · 专业编曲与结构标签台',
    subtitle: '掌控 [Intro] [Verse] [Chorus] [Bridge] 全曲结构',
    zones: [
      { title: '开启 Custom Mode 解锁歌词与风格双栏', meta: '把大模型写好的韵脚歌词贴入 Lyrics 栏', badge: '自定义开' },
      { title: '用方括号标注段落与乐器指令', meta: '[Intro - GuZheng Solo] → [Verse 1] → [Explosive Chorus]', badge: '结构标签' },
      { title: 'Style of Music 填写精确风格配方', meta: '流派 + 配器 + 人声质感 + BPM 速度（如 92 BPM）', badge: '风格配方' },
      { title: '使用 Exclude Styles 排除不想要的音效', meta: '排除 heavy metal / crowd noise，保持音色纯净', badge: '负向排除' },
    ],
    footerCode: '[Intro - Warm Piano]\n[Verse 1 - Soft Female Vocal]\n雨滴敲在玻璃窗的节奏...\n[Chorus - Uplifting Strings]',
  },
  'mv-storyboard': {
    windowTitle: 'AI MV 分镜工坊 · 节拍卡点九宫格',
    subtitle: '把 3 分钟歌曲拆解为 24~36 个情绪递进镜头',
    zones: [
      { title: '导入音频波形，标出主歌/副歌节拍换场点', meta: '主歌慢摇长镜头（4s），副歌鼓点高频切镜（1.5s）', badge: '节拍对齐' },
      { title: '锁定主角「定妆照」与统一色调锚点', meta: '同一张人物参考图贯穿全片，杜绝镜头换脸', badge: '角色一致' },
      { title: '按景别交替编排：远景 → 中景 → 特写', meta: '视觉节奏有张有弛，避免镜头单调乏味', badge: '景别节奏' },
      { title: '批量图生视频 + 剪映对齐鼓点导出成片', meta: '关键高潮帧叠加光效转场与动态歌词字幕', badge: '合成出片' },
    ],
  },
  'video-prompt': {
    windowTitle: 'AI 视频提示词工程 · 五要素结构面板',
    subtitle: '主体 + 动作 + 场景光影 + 镜头运动 + 画质风格',
    zones: [
      { title: '① 主体与姿态：清晰描写外观与唯一焦点', meta: '“身着黑色风衣的年轻女性，站在霓虹雨巷中央”', badge: '主体锚定' },
      { title: '② 物理动作：具体可执行的连续动态', meta: '“缓缓撑开透明雨伞并抬头望向空中，雨珠顺伞沿滑落”', badge: '动作物理' },
      { title: '③ 镜头运镜：单次指令只给一种主导运镜', meta: '“电影级低角度缓慢推进（Slow Dolly In），浅景深”', badge: '运镜指令' },
      { title: '④ 光影氛围：色温对比与质感关键词', meta: '“暖金路灯与冷青霓虹倒映湿润地面，35mm 胶片质感”', badge: '光影定调' },
    ],
  },
  'remotion-code': {
    windowTitle: 'Remotion Studio · 用 React 代码渲染动态视频',
    subtitle: '程序化数据图表 + 精准帧控制 + 批量生成千条视频',
    zones: [
      { title: '定义 Composition：分辨率、帧率与总帧数', meta: '1920×1080 / 30fps / 150 frames = 5 秒精准时长', badge: '合成配置' },
      { title: '用 useCurrentFrame() + spring() 驱动丝滑动画', meta: '告别手动打关键帧，物理弹性曲线一次写好', badge: '物理动效' },
      { title: '通过 JSON Props 批量注入数据与文案', meta: '一套模板自动渲染 100 条个性化科普短视频', badge: '数据驱动' },
      { title: 'CLI 一键无头渲染输出高码率 MP4', meta: 'npx remotion render src/index.ts Main out/video.mp4', badge: '批量渲染' },
    ],
    footerCode: 'const frame = useCurrentFrame();\nconst scale = spring({ frame, fps: 30, config: { damping: 14 } });',
  },
  'clip-table': {
    windowTitle: '智能剪辑分镜表 · 粗剪 → 精剪 → 封装',
    subtitle: '口播/混剪全流程提效 5 倍',
    zones: [
      { title: '一键识别气口与无效停顿自动删除', meta: '30 分钟口播原始素材 10 秒剪出紧凑黄金 8 分钟', badge: '智能去气口' },
      { title: '按文稿删字幕即删画面（文本剪辑）', meta: '像改 Word 文档一样删减冗余口水话', badge: '文稿剪辑' },
      { title: '自动匹配 B-Roll 空镜、贴纸与音效', meta: '每 5~8 秒制造一次视觉信息变化锁住完播率', badge: '视觉钩子' },
      { title: '套用统一品牌字幕模板与封面帧导出', meta: '4K 60fps 导出，同步生成竖屏与横屏双版本', badge: '双端封装' },
    ],
  },
  'hotspot-radar': {
    windowTitle: '爆款热点雷达 · 选题挖掘与评分看板',
    subtitle: '全网趋势抓取 × 跨界改写公式',
    zones: [
      { title: '多平台热榜聚合监控（抖音/小红书/B站/X）', meta: '实时发现近 24 小时增速最快的上升话题', badge: '趋势捕捉' },
      { title: 'AI 自动拆解爆款前 3 秒钩子结构', meta: '反推“反常识痛点 / 情绪共鸣 / 对比悬念”模板', badge: '钩子拆解' },
      { title: '结合自身垂直赛道生成 5 个差异化切入角', meta: '不盲目跟风，用你的专业视角做二次降维打击', badge: '角度重塑' },
      { title: '选题评分矩阵筛选 ROI 最高的一条立刻开拍', meta: '热度 × 变现相关性 × 制作成本三维打分', badge: '精准立项' },
    ],
  },
  'publish-pipeline': {
    windowTitle: '一鱼多吃 · 多平台矩阵自动分发流水线',
    subtitle: '一次深度创作 → 6 大平台原生语境适配',
    zones: [
      { title: '核心母本：1 篇 3000 字深度长文或长视频', meta: '投入 80% 精力打磨底层原创观点与真实案例', badge: '高密母本' },
      { title: '自动裂变：小红书图文卡 + 公众号长文 + 即刻短评', meta: '按平台调性自动重排标题、Emoji 与段落节奏', badge: '语境改写' },
      { title: '封面图与首图 A/B 双版本测试', meta: '突出大字痛点与强对比色调提升点击率 CTR', badge: '封面优化' },
      { title: '数据复盘回流提示词库持续迭代', meta: '把高赞评论提炼为下一期的绝佳选题灵感', badge: '飞轮闭环' },
    ],
  },
  'vibe-code-ide': {
    windowTitle: 'Vibe Coding IDE · 对话式全栈开发台',
    subtitle: '自然语言需求 → 架构规划 → 实时预览 → 一键上线',
    zones: [
      { title: '用「目标 + 场景 + 视觉风格」写清首条需求', meta: '附带参考截图或草图，避免空泛描述', badge: '需求蓝图' },
      { title: '先让 AI 输出分步计划，确认后再动代码', meta: '把大功能拆成 3 个可验证的小里程碑', badge: '先谋后动' },
      { title: '右侧实时预览，发现瑕疵直接截图框选微调', meta: '“把卡片间距收紧，按钮改为暗金渐变”', badge: '所见即改' },
      { title: '运行构建检查并一键部署到 Vercel / 云端', meta: '生成可分享的真实 HTTPS 链接发给用户测试', badge: '极速上线' },
    ],
    footerCode: '$ npm run build\n✓ 48 modules transformed.\n✓ built in 1.42s — Ready to deploy',
  },
  'hardware-bom': {
    windowTitle: 'AI 硬件实战台 · ESP32-S3 物料清单与接线图',
    subtitle: '百元成本打造可语音对话的桌面 AI 实体伴侣',
    zones: [
      { title: '主控板：ESP32-S3（双核 + Wi-Fi + 蓝牙 + PSRAM）', meta: '约 ¥25，自带硬件音频加速与丰富 GPIO 接口', badge: '核心大脑' },
      { title: '拾音与发声：INMP441 麦克风 + MAX98357 功放', meta: 'I2S 数字音频直连，底噪极低清晰拾音', badge: '听觉发声' },
      { title: '交互屏幕：1.28 寸圆形 OLED / IPS 彩屏', meta: '实时渲染灵动表情动画与语音状态波形', badge: '情绪交互' },
      { title: '接入云端大模型 Realtime / ASR+LLM+TTS 链路', meta: '刷入固件配网即可唤醒专属 AI 硬件伙伴', badge: '端云协同' },
    ],
    footerCode: 'GPIO4 → I2S_SCK | GPIO5 → I2S_WS | GPIO6 → I2S_SD\nVCC → 3.3V      | GND   → GND',
  },
};

/**
 * 左步进手风琴 + 右高保真软件仿真交互页
 * 切换左侧步骤时，右侧界面同步移动动态金框焦点 .mk
 */
export const GuidedWalkthroughSlide: React.FC<GuidedWalkthroughSlideProps> = ({
  data,
}) => {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedHotspotIdx, setSelectedHotspotIdx] = useState(0);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'real' | 'schematic'>('real');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveStep(0);
    setSelectedHotspotIdx(0);
    setCopiedIdx(null);
    setViewMode('real');
    setLightboxOpen(false);
  }, [data.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightboxOpen]);

  const preset = MOCKUP_PRESETS[data.mockupKind] ?? MOCKUP_PRESETS['browser-profile'];
  const safeStep = Math.min(activeStep, Math.max(0, data.steps.length - 1));
  const currentStep = data.steps[safeStep];
  const focusedZoneIdx = safeStep % preset.zones.length;
  const hasScreenshot = Boolean(data.screenshot);
  const showRealShot = hasScreenshot && viewMode === 'real';
  const shotAlt = data.screenshotCaption || data.headline;
  const annotations = data.annotations ?? [];
  const hasAnnotations = annotations.length > 0;
  const hasPointBeacons = annotations.some(
    (ann) => ann.w === undefined || ann.h === undefined,
  );
  const hasActiveAnnMatch = annotations.some(
    (ann) => ann.stepIndex !== undefined && ann.stepIndex === safeStep,
  );

  const handleAnnotationSelect = (
    e: React.MouseEvent,
    ann: ScreenshotAnnotation,
    idx: number,
  ) => {
    e.stopPropagation();
    soundEngine.playClick();
    setSelectedHotspotIdx(idx);
    if (
      ann.stepIndex !== undefined &&
      ann.stepIndex >= 0 &&
      ann.stepIndex < data.steps.length
    ) {
      setActiveStep(ann.stepIndex);
    }
  };

  useEffect(() => {
    if (!hasPointBeacons) return;
    const matchIdx = annotations.findIndex((a) => a.stepIndex === safeStep);
    if (matchIdx >= 0) {
      setSelectedHotspotIdx(matchIdx);
    }
  }, [safeStep, hasPointBeacons, annotations]);

  const activePointAnn =
    hasPointBeacons && annotations.length > 0
      ? annotations[Math.min(selectedHotspotIdx, annotations.length - 1)]
      : null;

  const renderAnnotationLayer = (isLightbox = false) => {
    if (!hasAnnotations) return null;
    return (
      <div className="shot-ann-layer">
        {annotations.map((ann, idx) => {
          const tone = ann.tone || 'gold';
          const isBox = ann.w !== undefined && ann.h !== undefined;
          const isActive = isBox
            ? ann.stepIndex !== undefined
              ? ann.stepIndex === safeStep
              : false
            : idx === selectedHotspotIdx;
          const isDimmed = isBox
            ? hasActiveAnnMatch && !isActive
            : idx !== selectedHotspotIdx;
          const pillBelow = ann.y < 14;
          const pillRight = ann.x > 64;

          if (isBox) {
            return (
              <button
                key={`${ann.num}-${idx}`}
                type="button"
                className={`shot-ann-box is-tone-${tone} ${isActive ? 'is-active' : ''} ${
                  isDimmed ? 'is-dimmed' : ''
                } ${isLightbox ? 'is-lightbox' : ''}`}
                style={{
                  left: `${ann.x}%`,
                  top: `${ann.y}%`,
                  width: `${ann.w}%`,
                  height: `${ann.h}%`,
                }}
                onClick={(e) => handleAnnotationSelect(e, ann, idx)}
                aria-label={`标注 ${ann.num}：${ann.label}`}
              >
                <span className="shot-ann-badge">{ann.num}</span>
                <span
                  className={`shot-ann-pill ${pillBelow ? 'is-below' : ''} ${
                    pillRight ? 'is-align-right' : ''
                  }`}
                >
                  {ann.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={`${ann.num}-${idx}`}
              type="button"
              className={`shot-ann-beacon is-tone-${tone} ${isActive ? 'is-active' : ''} ${
                isDimmed ? 'is-dimmed' : ''
              } ${isLightbox ? 'is-lightbox' : ''}`}
              style={{
                left: `${ann.x}%`,
                top: `${ann.y}%`,
              }}
              onClick={(e) => handleAnnotationSelect(e, ann, idx)}
              aria-label={`热点 ${ann.num}：${ann.label}`}
            >
              <span className="shot-ann-pulse-ring" aria-hidden="true" />
              <span className="shot-ann-dot">{ann.num}</span>
              <span
                className={`shot-ann-pill is-point ${
                  pillRight ? 'is-align-right' : ''
                }`}
              >
                {ann.label}
              </span>
            </button>
          );
        })}
      </div>
    );
  };

  const openLightbox = () => {
    if (!data.screenshot) return;
    soundEngine.playClick();
    setLightboxOpen(true);
  };

  const handleCopy = (e: React.MouseEvent, text: string, idx: number) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    soundEngine.playClick();
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx(null), 1600);
  };

  return (
    <section>
      <header className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          {data.brandKey && <BrandLogo brand={data.brandKey} size={36} />}
          <AnimatedChars
            as="h2"
            className="sl-headline"
            text={data.headline}
            accentWord={data.accentWord}
          />
        </div>
        {data.subtitle && (
          <p className="sl-subtitle">
            <RichText text={data.subtitle} />
          </p>
        )}
      </header>

      <div className="walk-layout">
        {/* 左侧可点击步骤手风琴 */}
        <div className="walk-steps">
          {data.steps.map((step, idx) => {
            const isActive = idx === safeStep;
            return (
              <div
                key={idx}
                role="button"
                tabIndex={0}
                className={`walk-step-card ${isActive ? 'is-active' : ''}`}
                onClick={() => {
                  if (idx !== activeStep) {
                    soundEngine.playClick();
                    setActiveStep(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    soundEngine.playClick();
                    setActiveStep(idx);
                  }
                }}
                style={{ cursor: 'pointer' }}
              >
                <div className="walk-step-head">
                  <span className="walk-step-num">{idx + 1}</span>
                  <span>{step.title}</span>
                </div>

                {isActive && (
                  <div className="walk-step-body">
                    <div>
                      <RichText text={step.detail} />
                    </div>
                    {step.tip && (
                      <div
                        style={{
                          marginTop: 8,
                          fontSize: 12,
                          color: 'var(--gold)',
                          fontWeight: 600,
                        }}
                      >
                        提示：
                        <RichText text={step.tip} />
                      </div>
                    )}
                    {step.copyText && (
                      <div
                        style={{
                          marginTop: 10,
                          padding: '8px 10px',
                          borderRadius: 8,
                          background: 'var(--bg)',
                          border: '1px solid var(--line)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 10,
                        }}
                      >
                        <code
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: 11.5,
                            color: 'var(--paper-soft)',
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-all',
                          }}
                        >
                          {step.copyText}
                        </code>
                        <button
                          type="button"
                          className="copy-mini-btn"
                          style={{ flexShrink: 0 }}
                          onClick={(e) => handleCopy(e, step.copyText!, idx)}
                        >
                          {copiedIdx === idx ? '已复制 ✓' : '复制'}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 右侧界面舞台：支持真实界面实拍与分步交互示意图切换 */}
        <div className="walk-mockup-stage">
          {hasScreenshot && (
            <div className="real-shot-tabs">
              <div
                className="real-shot-tab-group"
                role="tablist"
                aria-label="界面展示模式切换"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'real'}
                  className={`real-shot-tab ${viewMode === 'real' ? 'is-active' : ''}`}
                  onClick={() => {
                    if (viewMode !== 'real') {
                      soundEngine.playClick();
                      setViewMode('real');
                    }
                  }}
                >
                  <Monitor size={13} />
                  <span>真实界面实拍</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'schematic'}
                  className={`real-shot-tab ${viewMode === 'schematic' ? 'is-active' : ''}`}
                  onClick={() => {
                    if (viewMode !== 'schematic') {
                      soundEngine.playClick();
                      setViewMode('schematic');
                    }
                  }}
                >
                  <Layers size={13} />
                  <span>分步交互示意图</span>
                </button>
              </div>
              <button
                type="button"
                className="real-shot-zoom-btn"
                onClick={openLightbox}
              >
                <ZoomIn size={13} />
                <span>放大查看</span>
              </button>
            </div>
          )}

          {showRealShot && data.screenshot ? (
            <div className="real-shot-frame" style={{ flex: 1 }}>
              <div className="real-shot-bar">
                <div className="real-shot-bar-left">
                  <span className="t-dot" style={{ background: '#ff5f56' }} />
                  <span className="t-dot" style={{ background: '#ffbd2e' }} />
                  <span className="t-dot" style={{ background: '#27c93f' }} />
                  <span className="real-shot-badge">真实官方界面</span>
                  <span className="real-shot-bar-title">{preset.windowTitle}</span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--gold)',
                    flexShrink: 0,
                  }}
                >
                  STEP {safeStep + 1} / {data.steps.length}
                </span>
              </div>

              <div
                role="button"
                tabIndex={0}
                className={`real-shot-media ${hasAnnotations ? 'has-annotations' : ''}`}
                style={{ flex: 1 }}
                onClick={openLightbox}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox();
                  }
                }}
                aria-label="点击放大查看真实界面实拍图"
              >
                <div className="shot-stage-wrap">
                  <img
                    className="real-shot-img"
                    src={data.screenshot}
                    alt={shotAlt}
                  />
                  {renderAnnotationLayer(false)}
                </div>
                <span className="real-shot-hover-hint">
                  <ZoomIn size={13} />
                  <span>点击放大查看原图</span>
                </span>
              </div>

              {activePointAnn && (
                <div className="shot-ann-readout">
                  <div className="shot-ann-readout-tabs">
                    {annotations.map((ann, idx) => (
                      <button
                        key={`chip-${ann.num}-${idx}`}
                        type="button"
                        className={`shot-ann-chip ${
                          idx === selectedHotspotIdx ? 'is-active' : ''
                        }`}
                        onClick={(e) => handleAnnotationSelect(e, ann, idx)}
                      >
                        {ann.num}
                      </button>
                    ))}
                    <span className="shot-ann-readout-title">
                      {activePointAnn.label}
                    </span>
                  </div>
                  {activePointAnn.detail && (
                    <div className="shot-ann-readout-detail">
                      <RichText text={activePointAnn.detail} />
                    </div>
                  )}
                </div>
              )}

              {(data.screenshotCaption || data.mockupCaption) && (
                <div className="real-shot-caption">
                  <RichText
                    text={data.screenshotCaption || data.mockupCaption || ''}
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 10,
                  borderBottom: '1px solid var(--line)',
                  gap: 10,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span className="t-dot" style={{ background: '#ff5f56' }} />
                  <span className="t-dot" style={{ background: '#ffbd2e' }} />
                  <span className="t-dot" style={{ background: '#27c93f' }} />
                  <span
                    style={{
                      marginLeft: 6,
                      fontSize: 12.5,
                      fontWeight: 800,
                      color: 'var(--paper)',
                    }}
                  >
                    {preset.windowTitle}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--gold)',
                  }}
                >
                  STEP {safeStep + 1} / {data.steps.length}
                </span>
              </div>

              <div style={{ fontSize: 12, color: 'var(--mute)' }}>{preset.subtitle}</div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                  flex: 1,
                }}
              >
                {preset.zones.map((zone, zIdx) => {
                  const isFocused = zIdx === focusedZoneIdx;
                  return (
                    <div
                      key={zIdx}
                      className={isFocused ? 'mk' : undefined}
                      onClick={() => {
                        if (zIdx < data.steps.length) {
                          soundEngine.playClick();
                          setActiveStep(zIdx);
                        }
                      }}
                      style={{
                        position: 'relative',
                        padding: '11px 14px',
                        borderRadius: 10,
                        border: isFocused
                          ? '1.5px solid var(--gold)'
                          : '1px solid var(--line)',
                        background: isFocused
                          ? 'linear-gradient(90deg, var(--gold-soft), rgba(255, 194, 0, 0.03))'
                          : 'var(--bg-elev)',
                        boxShadow: isFocused
                          ? '0 0 0 2px rgba(255, 194, 0, 0.16), 0 8px 22px rgba(0, 0, 0, 0.22)'
                          : 'none',
                        transform: isFocused ? 'translateX(3px)' : 'none',
                        transition: 'all 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
                        cursor: zIdx < data.steps.length ? 'pointer' : 'default',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            fontSize: 13.5,
                            fontWeight: 800,
                            color: isFocused ? 'var(--gold)' : 'var(--paper)',
                          }}
                        >
                          {zone.title}
                        </span>
                        <span
                          style={{
                            fontSize: 10.5,
                            fontWeight: 800,
                            padding: '2px 7px',
                            borderRadius: 4,
                            background: isFocused ? 'var(--gold)' : 'var(--line)',
                            color: isFocused ? '#111' : 'var(--mute)',
                            flexShrink: 0,
                          }}
                        >
                          {isFocused && currentStep?.focusLabel
                            ? currentStep.focusLabel
                            : zone.badge || `区域 ${zIdx + 1}`}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: isFocused ? 'var(--paper-soft)' : 'var(--mute)',
                          marginTop: 4,
                          lineHeight: 1.5,
                        }}
                      >
                        {zone.meta}
                      </div>
                    </div>
                  );
                })}
              </div>

              {preset.footerCode && (
                <pre
                  style={{
                    margin: 0,
                    padding: '10px 12px',
                    borderRadius: 8,
                    background: '#0d0f12',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11.5,
                    lineHeight: 1.55,
                    color: '#d1d5db',
                    overflowX: 'auto',
                  }}
                >
                  {preset.footerCode}
                </pre>
              )}

              {data.mockupCaption && (
                <div
                  style={{
                    fontSize: 12,
                    color: 'var(--mute)',
                    borderTop: '1px dashed var(--line)',
                    paddingTop: 8,
                  }}
                >
                  <RichText text={data.mockupCaption} />
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {data.tipBar && (
        <div className="sl-tip-bar">
          <RichText text={data.tipBar} />
        </div>
      )}

      {lightboxOpen &&
        data.screenshot &&
        createPortal(
          <div
            className="real-lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={shotAlt}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="real-lightbox-dialog"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="real-lightbox-bar">
                <div className="real-shot-bar-left">
                  <span className="t-dot" style={{ background: '#ff5f56' }} />
                  <span className="t-dot" style={{ background: '#ffbd2e' }} />
                  <span className="t-dot" style={{ background: '#27c93f' }} />
                  <span className="real-shot-badge">真实界面实拍</span>
                  <span className="real-lightbox-title">{data.headline}</span>
                </div>
                <button
                  type="button"
                  className="real-lightbox-close"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="关闭大图预览"
                >
                  <X size={16} />
                  <span>关闭</span>
                </button>
              </div>
              <div className="real-lightbox-body">
                <div className="shot-stage-wrap is-lightbox">
                  <img
                    className="real-lightbox-img"
                    src={data.screenshot}
                    alt={shotAlt}
                  />
                  {renderAnnotationLayer(true)}
                </div>
              </div>
              {(currentStep || data.screenshotCaption || data.mockupCaption) && (
                <div className="real-lightbox-caption">
                  {hasAnnotations && currentStep ? (
                    <div className="lightbox-step-sync">
                      <span className="lightbox-step-pill">
                        STEP {safeStep + 1} · {currentStep.title}
                      </span>
                      <span>
                        <RichText text={currentStep.detail} />
                      </span>
                    </div>
                  ) : (
                    <RichText
                      text={data.screenshotCaption || data.mockupCaption || ''}
                    />
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
