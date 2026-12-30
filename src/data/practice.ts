import { modelTest } from './modelPractice';
import type { PracticeImageData } from '../components/slides/PracticeImage';
import type { ClipChoice } from '../components/slides/PracticeAudio';

interface PracticeStep {
  label: string;
  path: string;
  action: string;
  result: string;
  recover?: string;
  copy?: string;
  image?: PracticeImageData;
  before?: PracticeImageData;
  extraImage?: PracticeImageData;
  modelComparison?: boolean;
  visual?: { title: string; rows: { label: string; value: string; focus?: boolean }[]; kind: '操作示意' | '结果样例' | '实际请求记录'; wave?: 'selection' | 'comparison' };
  clip?: ClipChoice;
  cue?: number;
  effort?: boolean;
}

export interface Practice {
  title?: string;
  scenario: string;
  steps: PracticeStep[];
  routes?: { label: string; steps: PracticeStep[]; source: string }[];
  source?: string;
  sourceLabel?: string;
  audio?: string;
  files?: { label: string; path: string }[];
  links?: { label: string; url: string }[];
  keepLesson?: 'notes' | 'lab';
}

const step = (label: string, path: string, action: string, result: string, recover?: string, copy?: string): PracticeStep =>
  ({ label, path, action, result, recover, copy });

const visual = (kind: NonNullable<PracticeStep['visual']>['kind'], title: string,
  rows: [label: string, value: string, focus?: boolean][], wave?: 'selection' | 'comparison'): PracticeStep['visual'] =>
  ({ kind, title, wave, rows: rows.map(([label, value, focus]) => ({ label, value, focus })) });

const file = (label: string, name: string) => ({ label, path: `practice/${name}` });

const chrome = 'https://support.google.com/chrome/answer/2364824';
const gmail = 'https://support.google.com/mail/answer/6579';
const codex = 'https://developers.openai.com/codex/app';
const mcp = 'https://developers.openai.com/codex/mcp';
const sunoEdit = 'https://help.suno.com/en/articles/3271873';
const fish = 'https://docs.fish.audio/features/text-to-speech';
const remotion = 'https://www.remotion.dev/docs/render';
const esp = 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32s3/get-started/';
const espBoard = 'https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html';
const sunoSimple = 'https://help.suno.com/en/articles/3726657';
const immersiveInput = 'https://immersivetranslate.com/docs/input/';
const antigravityDocs = 'https://antigravity.google/docs';

const brief = file('下载练习项目说明', '海报练习.md');
const storyboard = file('下载六镜分镜表', '六镜分镜.csv');
const clips = file('下载已填切片表', '切片练习.csv');
const transcript = file('下载同一案例逐字稿', '切片逐字稿.txt');
const publishing = file('下载选题到复盘样例', '运营追踪.csv');
const project = file('下载 Remotion 练习工程', 'remotion-practice.zip');
const subtitles = file('下载字幕样例', 'subtitles.srt');
const hardware = file('下载设备清单与预期串口输出', 'ESP32-S3练习.md');

const profile: Practice = {
  title: '建一个独立的 Chrome 学习配置',
  scenario: '电脑上操作。准备一个名字「AI 练习」，以及一页想保存的课程。',
  source: chrome,
  steps: [
    { ...step('添加配置', 'Chrome 窗口 → 右上角头像 → 添加 Chrome 配置', '在电脑 Chrome 窗口点地址栏右边的头像，打开个人资料菜单，选「添加 Chrome 配置」。如果你已到个人资料选择窗口，点图中的「添加」。', '出现新配置的设置流程，接着命名及选择配色。', '边学习边操作时，头像在浏览器自己的工具栏。手机可以先看图，回到电脑完成。'),
      image: { src: 'practice/chrome-add-profile.webp', alt: 'Chrome 个人资料窗口实拍，框内是「添加」卡片', mark: [50.5, 45.6, 13, 25] } },
    { ...step('命名及换色', '新配置设置 → 名称 → 配色', '把配置命名为「AI 练习」，选一个一眼可区分的色系。是否登录同步由你决定。', '新窗口显示你的配色，头像菜单显示「AI 练习」。'),
      image: { src: 'practice/chrome-profile.webp', alt: 'Chrome 实拍：名称及主题配色', mark: [29, 17.7, 50, 60] } },
    { ...step('新建书签文件夹', 'Chrome 菜单 → 书签和清单 → 书签管理器 → 整理 → 添加新文件夹', '新建「AI 资料」，添加本课程或一个练习材料链接。', '在「AI 练习」配置里能找到文件夹及书签。', '先看右上角配置名，确认没在原来的窗口里操作。'),
      image: { src: 'practice/chrome-bookmarks.webp', alt: 'Chrome 实拍：整理菜单里的添加新文件夹', mark: [89, 14.7, 9.5, 5.7] } },
  ],
};

const bot: Practice = {
  title: '设置一条 Grok 早报任务并验收',
  scenario: '先试跑，再设为每天 08:00。下面的练习卡用于对照自己的 Grok 页面与任务回执。',
  source: 'https://grok.com/',
  sourceLabel: '打开 Grok',
  steps: [
    { ...step('打开任务列表', 'Grok 应用 → Tasks 或定时任务 → 新建任务', '登录后找到任务入口，进入可填写任务内容和重复方式的编辑页。', '可以填写任务名称、内容和执行频率。', '当前客户端找不到 Tasks 时，先做第 2 步并记录「可预览，定时未启用」。'),
      visual: visual('操作示意', '从任务列表新建', [
        ['所在区域', 'Tasks / 定时任务'], ['要点击', '新建任务', true], ['打开后核对', '任务名称、任务内容、执行频率'],
      ]) },
    { ...step('生成一次预览', 'Grok 对话 → 输入框 → 发送', '复制示例到普通对话，生成一次早报。打开实际的来源链接，核对日期和重复项。', '返回可阅读的条目，有标题、日期、链接和用法。手动预览完成后，继续保存定时规则。', '来源打不开或日期不符时，修正提示词后再试。', '给我最近 24 小时的 3 条 AI 工具更新。列出标题、来源链接、发布日期，以及一句对零基础学习者的用法。缺少可靠来源就注明。'),
      visual: visual('结果样例', '第一次试跑的日报结构', [
        ['标题', 'AI 工具早报'], ['一条正文', '工具更新标题 · 发布日期 · 原始来源链接', true], ['上手提示', '这一更新可以用来练习什么'],
      ]) },
    { ...step('保存重复规则', '任务编辑 → 每天 → 08:00 → 保存', '用同一份描述新建任务，设为每天早上八点，确认本地时区后保存。', '任务列表有一条启用记录，并能看到下一次执行时间。', '在对话窗口收到日报后，另打开任务列表验收重复规则。'),
      visual: visual('结果样例', '计划已保存时', [
        ['任务', 'AI 工具早报'], ['状态', '已启用 · 每天 08:00', true], ['下一次执行', '明日 08:00（你选定的时区）'],
      ]) },
    { ...step('检查下一次执行', '任务列表 → 任务详情 → 运行记录', '有立即运行入口时点一次，随后打开该条运行记录。否则等待计划时间，再核对第一条自动执行。', '能从运行记录点开实际日报；目前只有预览时，记录「已启用，等待首条定时执行」。'),
      visual: visual('结果样例', '核对两种回执', [
        ['手动试跑', '已有标题、日期与可点开的来源链接'], ['定时运行', '查看运行时间、结果状态和对应日报', true], ['运行记录为空', '等待首条定时执行'],
      ]) },
  ],
};

const remotionPractice: Practice = {
  title: '用 Remotion 从字幕做一条竖屏样片',
  scenario: '在电脑上下载并解压练习包。示例使用原创文字和无声版式，成片 8 秒。',
  source: remotion,
  files: [project, subtitles, file('下载 8 秒竖屏示例', 'remotion-sample.mp4')],
  steps: [
    { ...step('打开练习项目', '文件管理器 → 解压目录 → package.json', '进入解压后的目录，确认同时看到 package.json、src 和 public。用终端在这个目录运行安装命令。', '依赖安装完成且当前位置可读到 package.json。', '若提示 npm 找不到，先安装 Node.js，再重开终端。', 'npm install'),
      image: { src: 'practice/remotion-folder.webp', alt: '本课程工程解压后的真实文件列表', mark: [3.8, 44.4, 14.5, 29] },
      visual: visual('操作示意', '解压后的练习目录', [
        ['打开目录', 'remotion-practice/'], ['应看到', 'package.json · public/ · src/', true], ['在此运行', 'npm install'],
      ]) },
    { ...step('核对素材', 'public → subtitles.srt → src 中的场景', '打开 public/subtitles.srt，确认四句字幕及时间。编辑示例时同步修改场景里的字幕数组。', '字幕第一句从 0 秒开始，最后一句结束于 8 秒。'),
      image: { src: 'practice/remotion-public.webp', alt: '工程 public 目录中实际存在的字幕文件', mark: [3.8, 36.5, 11.2, 9.6] },
      visual: visual('操作示意', '字幕文件的实际位置', [
        ['输入', 'public/subtitles.srt', true], ['使用字幕的场景', 'src/index.tsx'], ['核对时间', '00:00:00 → 00:00:08'],
      ]) },
    { ...step('在 Studio 预览', 'npm start → Studio → Main', '启动项目后打开 Studio，选择 Main，拖到 0、2、4、6 秒核对字幕。', '预览显示 9:16，四个时间点各显示对应的一句。', '如果 Main 不在列表，确认你是在示例目录启动。', 'npm start'),
      image: { src: 'practice/remotion-studio.webp', alt: '示例工程实拍：框内是 Studio 的 0 至 8 秒时间线', mark: [20.9, 76, 77.5, 8.7] } },
    { ...step('导出并检查', 'Studio 的 Render 或终端 → out/sample.mp4 → 播放器', '用导出命令生成文件，打开并检查尺寸、时长和字幕有没有切掉。', '得到 1080×1920、8 秒的 MP4，最后一帧也有内容。', '第一次渲染可能安装浏览器组件。报错时先回 Studio 确认预览。', 'npm run render'),
      image: { src: 'practice/remotion-studio.webp', alt: '示例工程实拍：时间线右上方的 Render 按钮', mark: [91.4, 71.1, 7.1, 4] } },
  ],
};

const compareModels = {
  ...step('同题对比', '两个新对话 → 各选一款模型 → 发送同一道题', '复制同一份报价题，分别用日常模型与旗舰模型跑一遍。都用各自的默认档，记录从发送到完整答复的秒数。', '两款模型各有一份答复、用时和 3 分制成绩。', '可直接填写自己客户端中实际可选的模型名。', modelTest),
  modelComparison: true,
};

const codexModelSteps: PracticeStep[] = [
  {
    ...step('选择模型', 'Codex → 新建线程 → 输入框下方的模型控件', '点第一张图标出的控件。如果显示性能滑块，打开 Advanced 高级选项，先固定一个模型。日常任务可从 GPT-6.2 Sol 开始，跨文件排错可试 GPT-6.3 Astra。', '模型标签保持为你选的型号，滑块显示它支持的档位。', '桌面控件随版本变化。第二张是 OpenAI 的 Codex IDE 官方预览，标出性能滑块下的 Advanced。CLI 里也能输入 /model 固定型号。'),
    image: { src: 'assets/official/codex-desktop.webp', alt: 'OpenAI 桌面端官方示例 · 输入框底部的模型控件', mark: [45, 92, 12, 5.5] },
    extraImage: { src: 'assets/official/codex-advanced.webp', alt: 'OpenAI 官方 Codex IDE 预览 · 展开后点 Advanced', mark: [7, 64, 39, 18] },
  },
  {
    ...step('调思考强度', '模型控件 → 固定 Astra → 调整强度', '先在模型控件中确认 GPT-6.3 Astra，再调档。下方显示同一份报价题的实测回执摘要，也可以复制当前档位的 CLI 命令。', '能区分客户端档位与 API 参数，并在同一模型下比较回答质量。'),
    effort: true,
    image: { src: 'assets/official/codex-model-menu.webp', alt: '实测 Codex CLI · /model 打开的模型列表' },
  },
  {
    ...step('选择协作模式', 'Codex → 模型菜单 → 支持的模式', '复杂排错先固定模型并调强度。当前模型支持 Ultra 时，可以把彼此独立的布局、表单、兼容性检查并行交给多个助手。Astra 的 Persistent 模式适合连续完成定位、修复、测试。', '能针对一次简单翻译、一次并行检查和一次多阶段排错各选合适的设置。', '当前客户端没显示该模式时，可把任务拆开逐项执行。'),
    visual: visual('操作示意', '从任务形态选择', [
      ['快速改字', '默认档，直接完成'], ['并行查三块', '支持 Ultra 的模型'], ['连续查错修复', 'Astra Persistent'],
    ]),
  },
  compareModels,
];

const antigravityModelSteps: PracticeStep[] = [
  {
    ...step('选择模型', 'Antigravity → Chat → 输入区的模型菜单', '点模型菜单，选择 Gemini Carbon 或 Gemini Neon。日常整理和编码先试 Neon，复杂推理和结果复核优先考虑 Carbon。', '输入区显示选中的 Gemini 模型和可用思考强度。', '没看到 Neon 或 Carbon 时可以用 Helium 或 Hydrogen 练习。直接核对菜单可选模型和该模型支持的档位。'),
    image: { src: 'assets/official/antigravity-models.webp', alt: 'Antigravity 官方说明 · 模型与思考档位菜单', mark: [38.3, 65.6, 23.5, 29.5] },
    extraImage: { src: 'assets/official/antigravity-cli-models.webp', alt: '实测 agy models · Neon 和 Carbon 对应的档位与模型名' },
  },
  {
    ...step('调思考强度', 'Antigravity → 固定模型 → 选择思考档', 'Neon 和 Carbon 分别核对档位。Neon 可选 Low、Medium、High、Extra，Carbon 可选 Low、Medium、High。用同一题比较不同档位，或复制对应的 agy 命令。', '在自己的菜单里选一个可用档位，保持模型不变，比较两次结果。', '不同模型有各自的思考档位。先读菜单再操作。'),
    effort: true,
  },
  {
    ...step('选择协作模式', 'Antigravity → 模型菜单 → Orchestrator', '大任务有规划、实施、验收等环节时，可选账号支持的 Orchestrator 预设。所选规划模型拆任务和核对结果，执行模型完成具体步骤。查看预设实际使用的规划模型与执行方式。改一句文案时继续用普通模型。', '能指出要由规划模型检查什么、执行模型交付什么。', '看不到 Orchestrator 时，用当前模型列清单，逐项执行和检查。'),
    visual: visual('操作示意', '网页上线前检查', [
      ['规划', '列出布局、表单和手机兼容检查'], ['执行', '按清单逐项检查'], ['验收', '汇总复现步骤和证据'],
    ]),
  },
  compareModels,
];

export const PRACTICES: Partial<Record<string, Practice>> = {
  'c1-05': {
    title: '先认清当前 Chrome 窗口和账号',
    scenario: '在电脑上找出日常使用的浏览器窗口，给下一页的新配置选一个容易辨认的颜色。',
    source: chrome,
    steps: [
      step('认出日常窗口', 'Chrome → 地址栏右侧 → 头像', '点浏览器右上角的头像，记下当前配置名称和窗口颜色。网页里的头像通常只代表该网站的登录账号。', '能说出当前窗口的配置名，知道在哪里切换。', '没有登录也可以使用本地配置。先找工具栏上的圆形头像。'),
      step('选好学习资料', '当前网页 → 地址栏 → 复制网址', '复制一页想收藏的课程网址，暂时贴在备忘录里。给学习窗口选一个和日常窗口不同的颜色。', '备忘录里有一个可打开的网址，下一页用它测试独立书签。'),
    ],
  },
  'c1-06': profile,
  'c1-07': {
    scenario: '准备一篇有正常正文和标题的英文网页。',
    source: 'https://immersivetranslate.com/docs/',
    steps: [
      step('确认扩展已加载', 'Chrome 扩展拼图 → 沉浸式翻译 → 固定扩展', '安装后固定扩展，从普通英文网页点击它。', '浏览器工具栏可看到扩展图标，点击会打开弹窗。'),
      step('检查双语对照', '扩展弹窗 → 翻译当前页面', '翻译后看标题和第一段，确认能同时读到原文和译文。', '至少一段原文后跟对应译文。', '浏览器设置页及受限页面可换成普通公开文章试。'),
    ],
  },
  'c1-08': {
    scenario: '先在普通网页打开双语阅读，再用一个不会发送消息的文本框练习快翻。',
    source: immersiveInput,
    steps: [
      { ...step('固定浏览器扩展', 'Chrome 地址栏右侧 → 扩展程序拼图 → 沉浸式翻译 → 图钉', '安装后打开浏览器的扩展程序列表，在「沉浸式翻译」这一行点图钉。', '关闭列表后，浏览器右上角仍显示沉浸式翻译图标。'),
        visual: visual('操作示意', '浏览器工具栏与扩展列表', [
          ['地址栏右侧', '扩展程序（拼图）'], ['扩展列表', '沉浸式翻译 → 固定（图钉）', true], ['固定后', '在浏览器工具栏打开插件'],
        ]) },
      { ...step('检查双语结果', '英文网页 → 固定的扩展图标 → 翻译当前页面', '打开一篇英文文章，点击翻译当前页面，先检查第一段。', '同一段落能同时看到原文和译文。', '权限受限的页面换成普通公开文章，再进入扩展弹窗。'),
        image: { src: 'practice/immersive-translate-panel.webp', alt: '沉浸式翻译 1.36.7 扩展实拍，框内为网页「翻译」按钮', mark: [18.6, 54.9, 77, 11.5] },
        visual: visual('结果样例', '开启双语之后的段落', [
          ['扩展开关', '翻译当前页面 · 已开启', true], ['原文', 'Start with a clean cup.'], ['译文', '先准备一个干净的杯子。'],
        ]) },
      { ...step('开启输入框快翻', '扩展设置 → 输入框翻译 → 快捷键或触发方式', '打开输入框翻译，用页面列出的触发方式试一句话。桌面版可配置快捷键，支持的版本也可连按三次空格。', '试写「请带一个干净的杯子」，能在测试输入框里看到对应译文。', '在草稿区测试。若工具栏的译网页功能正常但输入框无响应，检查快捷键和网站权限。', '请带一个干净的杯子。'),
        image: { src: 'practice/immersive-translate-input.webp', alt: '沉浸式翻译 1.36.7 扩展实拍，框内可开启输入框翻译', mark: [25.3, 12.8, 69.2, 8.3] },
        visual: visual('操作示意', '设置与使用分两处', [
          ['扩展设置', '输入框翻译 → 启用', true], ['触发方式', '查看本机配置的快捷键'], ['测试结果', 'Please bring a clean cup.'],
        ]) },
    ],
  },
  'c1-09': {
    scenario: '用你自己的 Gmail 地址改变后缀测试分类。示例账号仅用来说明格式。',
    source: gmail,
    steps: [
      step('构造测试别名', '收件人 → 你的用户名+课程@gmail.com', '在用户名后、@ 前加 +课程，给自己的实际别名发一封名为「课程测试」的邮件。', '原收件箱收到同一封测试邮件。', '企业邮箱规则可能不同，先确认测试信送达。'),
      step('验证筛选条件', 'Gmail 搜索框 → 显示搜索选项 → 收件人', '填完整别名，先搜索，再检查是否只有预期的测试邮件命中。', '搜索结果出现「课程测试」。'),
    ],
  },
  'c1-10': {
    scenario: '用一封测试邮件创建「AI 课程」标签，验证新邮件如何归类。',
    source: gmail,
    steps: [
      step('确认别名可收信', '邮箱收件人 → 用户名+课程@gmail.com → 收件箱', '用你的 Gmail 地址测试后缀，先确认收到测试邮件。', '原收件箱出现测试邮件，详细收件人显示别名。'),
      step('创建过滤器', '搜索框旁筛选选项 → 收件人 → 创建过滤器', '输入完整别名并先搜索确认命中，再创建过滤器。', '打开过滤器动作选项。'),
      step('贴标签再复测', '动作选项 → 应用标签 → AI 课程 → 创建过滤器', '新建或选择「AI 课程」标签。再投递一封新测试邮件。', '新邮件旁出现「AI 课程」标签，打开标签也能看到它。'),
    ],
  },
  'c1-12': {
    scenario: '用一句「明天十点复盘」测试语音输入及热键。',
    steps: [
      step('查看电脑端热键', '输入法菜单 → 设置 → 语音输入或快捷键', '在微信输入法设置中读出当前显示的热键。macOS 从菜单栏切到微信输入法；Windows 可从任务栏切换。', '找到本机实际配置的语音触发键。'),
      step('检查权限并试说', '系统设置 → 麦克风 → 输入法权限 → 可编辑文字区域', '允许正在使用的输入法访问麦克风，在记事本文字区按热键并说测试句。', '文字区出现与你所说一致的句子。', '热键没反应时先检查当前输入法、麦克风权限和按键冲突。'),
    ],
  },
  'c1-16': {
    scenario: '用一段已获同意的短录音练习转写，记录两个说话人和一个需复核的词。',
    steps: [
      step('提交并等待', '听悟工作台 → 上传或导入 → 转写任务', '选择短录音并确认语言，然后提交。', '任务列表出现正在处理的条目，随后能打开结果。'),
      step('点时间戳校对', '任务详情 → 逐字稿 → 时间戳', '跳到开头和结尾各一段，核对姓名、人名与停顿。', '两段录音都能回放，疑问词留有人工备注。'),
    ],
  },
  'c1-16b': {
    scenario: '从完成的听悟任务导出逐字稿，并保留可检索时间信息。',
    steps: [
      step('找到导出菜单', '听悟转写详情 → 逐字稿 → 导出或下载', '选择逐字稿。若界面提供 Markdown 则直接选；只有 TXT 时，保留原文件并用文本编辑器整理 Markdown 标题。', '下载文件夹出现实际选择的格式。'),
      step('用编辑器核对', '下载目录 → 转写文本 → 文本编辑器', '打开文件，检查开头、时间戳和最后一段。将备注插在相应段落后。', '形成可搜索的文本，保留了至少一处时间戳和纠错备注。', '若导出没有时间戳，回任务详情手动追加待复核片段的起止时间。'),
    ],
  },
  'c1-21': bot,
  'c1-26': {
    keepLesson: 'notes',
    scenario: '提交一份早报验收记录，用三个独立状态描述任务进度。',
    steps: [
      step('保存手动结果', '普通对话 → 早报预览 → 核对来源', '保留一条可打开的来源和一条实际发布日期。', '记录「手动预览已核对」。'),
      step('查明是否启用', '任务列表 → 状态及下一次执行', '记下实际状态、下次时间、时区和目前是否已有自动运行记录。', '记录示例：预览完成／计划启用／自动运行待核验。', '没有 Tasks 时保留「计划未启用」的如实记录。'),
    ],
  },
  'c2-02': {
    title: '第一次打开桌面工作台',
    scenario: '先在电脑上建一个空文件夹，确认 AI 能在里面保存文件。手机上可以先看操作图。',
    source: codex,
    steps: [
      step('新建目录', 'Finder 或资源管理器 → 新建文件夹 → AI练习', '在桌面新建「AI练习」文件夹，双击确认里面为空。以后只把本课素材放进这里。', '桌面上能看到 AI练习 文件夹。'),
      { ...step('打开项目', 'Codex → 项目 → 打开文件夹 → AI练习', '在 Codex 选择刚建的文件夹，新建对话。Antigravity 用户在项目选择器里打开同一目录。', '侧栏有项目名，底部能看到输入框。', '若当前对话没有项目名，先回到项目选择器。'),
        image: { src: 'assets/official/codex-desktop.webp', alt: 'OpenAI 桌面应用官方示例，左侧项目列表', mark: [6, 18, 21, 15] } },
      step('保存笔记', '项目对话 → 输入框 → 发送', '复制示例并发送。用文件管理器打开 AI练习，检查文件。', '打开 notes.md 能看到两条练习任务。', '如果只有聊天回复，先检查项目目录和写入权限。', '在当前练习目录创建 notes.md，写两条我可以马上试做的 AI 任务。'),
    ],
  },
  'c2-08': {
    title: '选模型，再调思考强度',
    scenario: '选择你的客户端，跟着截图操作，再用同一份报价练习调档和选模。',
    routes: [
      { label: 'Codex', source: 'https://learn.chatgpt.com/docs/models', steps: codexModelSteps },
      { label: 'Antigravity', source: 'https://antigravity.google/docs/models/', steps: antigravityModelSteps },
    ],
    steps: codexModelSteps,
  },
  'c2-10': {
    scenario: '在 P02 的 AI练习 里新建「海报实验」子目录，确认 Agent 能读取练习材料。',
    source: codex,
    files: [brief],
    steps: [
      step('准备工作目录', 'AI练习 → 新建文件夹 → 海报实验', '把下载的练习项目说明放进去，文件名保持不变。', '目录里至少有海报练习.md。'),
      step('在桌面端打开目录', 'Codex → 项目选择 → 打开本地文件夹', '选中「海报实验」后开启新线程，让模型先列出文件名。', '回复引用当前文件夹中的海报练习.md，并能复述其中的版式要求。', '如果模型只猜测内容，检查工作目录和读取权限。'),
    ],
  },
  'c2-13': {
    title: '动手做九宫格表情包和明信片',
    scenario: '打开支持生图的对话，复制示例。点成品图放大，对照构图和细节。',
    files: [file('下载表情包样例', 'cats.webp'), file('下载明信片样例', 'card.webp')],
    steps: [
      { ...step('九宫格表情包', '生图对话 → 粘贴描述 → 生成', '先生成一张正方形九宫格。数一数表情是否齐全。', '九只猫的花纹一致，表情不同，边缘留白方便裁切。', '数量不对时，要求按每行三格重排。', '画一张正方形 3×3 表情包，奶油色背景。九格都是同一只橘白猫，粗线条，依次表现疲惫、庆祝、思考、惊讶、困倦、开心、疑惑、点赞、挥手。格子等大，留足裁切间距，画面无文字。'),
        image: { src: 'practice/cats.webp', alt: '九宫格橘白猫表情包成品' } },
      { ...step('极简明信片', '新对话 → 粘贴描述 → 生成', '换一个主题，观察留白如何突出地标。', '灯塔位于右下，天空整洁，能加一行问候语。', '画面太满时，要求缩小灯塔并向右下移动。', '做一张正方形海边明信片。红色灯塔在右下角的岩石上，海面在下方，天空保留大面积浅米色留白，画面无文字。'),
        image: { src: 'practice/card.webp', alt: '海边灯塔明信片成品' } },
    ],
  },
  'c2-14': {
    title: '晨光咖啡海报 · 从初稿到定稿',
    scenario: '每轮只改一个地方。保存三张图，点步骤切换对照。样例用原创照片式素材和排版制作。',
    files: [brief, file('下载初稿', 'coffee-v1.webp'), file('下载改字版', 'coffee-v2.webp'), file('下载定稿', 'coffee-v3.webp')],
    steps: [
      { ...step('初稿 v1', '海报实验 → 生图对话 → 保存 v1', '下载练习说明，先做初稿。看缩略图能否读清标题。', '画面比例 4:5，杯子偏右，左上有标题和副标题。', '没有照片时直接用文字生成。', '做一张 4:5 竖版咖啡海报。奶油白背景，陶瓷杯偏右下，左上写「周六手冲体验」，副标题是「上午 10 点 · 带走一杯」。先保留细字，作为初稿。'),
        image: { src: 'practice/coffee-v1.webp', alt: 'v1 · 初稿标题偏小' } },
      { ...step('改标题 v2', '上传 v1 → 编辑标题 → 保存 v2', '放大标题，回看初稿，检查杯子和副标题位置。', '标题更醒目，其他元素位置一致。', '图片编辑时只框选标题区域。', '只把左上方「周六手冲体验」放大加粗，保持原字、原位置。副标题、杯子和背景都保持原样。'),
        before: { src: 'practice/coffee-v1.webp', alt: '改前 · v1' },
        image: { src: 'practice/coffee-v2.webp', alt: '改后 · v2 只改变主标题' } },
      { ...step('调色 v3', '上传 v2 → 调整色调 → 保存 v3', '最后调亮背景，保持文字和版式。', '背景更明亮，杯子和文字清楚，和 v2 的构图一致。', '若文字变形，用图片编辑器调亮度。', '只把照片亮度稍微提高，略微增加饱和度。保持两行文字、位置、杯子和画幅不变。'),
        before: { src: 'practice/coffee-v2.webp', alt: '改前 · v2' },
        image: { src: 'practice/coffee-v3.webp', alt: '改后 · v3 只改变色调' } },
    ],
  },
  'c2-15': {
    title: '保存海报 Skill，确认新会话能调用',
    scenario: '下载并解压练习包，电脑上打开解压出的 poster-practice 文件夹。手机可下载文件、放大截图，项目写入与调用在电脑完成。',
    source: 'https://learn.chatgpt.com/docs/build-skills',
    files: [file('下载三版海报练习包', 'drink-poster-practice.zip'), file('下载 SKILL.md 样例', 'SKILL.md'), file('下载茶饮成品', 'tea.webp')],
    steps: [
      {
        ...step('保存并打开规则', '下载练习包 → 解压 → Codex 打开 poster-practice → 复制指令', '先核对项目根目录能看到 brief.md 和 coffee-v1.webp 至 coffee-v3.webp。发送指令，完成后打开返回的路径，核对 name 与 description。', '在项目内的 .agents/skills/drink-poster/SKILL.md 看到名称 drink-poster 和三版规则。', '先确认打开了包含 brief.md 的项目文件夹。macOS Finder 可用 Command + Shift + . 显示 .agents，Windows 可开启「隐藏的项目」。手动安装时，把样例放到 .agents/skills/drink-poster/SKILL.md。', '在当前项目读取 brief.md（若使用 P10 的文件夹，则读取海报练习.md）和 coffee-v1.webp、coffee-v2.webp、coffee-v3.webp。根据它们创建 .agents/skills/drink-poster/SKILL.md。写清主题输入、三版步骤和验收标准。写完后打开文件并给我相对路径。'),
        image: { src: 'practice/skill-file.webp', alt: '实测创建与文件核对 · 路径和 drink-poster 元信息', mark: [2, 18, 95, 30] },
      },
      {
        ...step('新会话验证 Skill', '同一项目 → 新会话 → 选择 drink-poster → 查看读取记录', '新开对话，在桌面端输入 @ 并从菜单选中 drink-poster。在 CLI 输入 $drink-poster 或用 /skills。粘贴例句。在操作记录中找到读取 SKILL.md 的项目相对路径。', '读到项目内的 .agents/skills/drink-poster/SKILL.md，答复列出 v1 初稿、v2 只改标题、v3 只调色。', '找不到时重开项目，核对真实根目录和 YAML 头。在 CLI 输入 /skills 或用 $ 提及。操作记录不可见时可让 Codex 打开这份文件，逐条引用规则验证。', '使用 $drink-poster Skill。主题「晚风茶饮」，副标题「下午 4 点 · 带走一杯」，右下是冰茶。先只读海报规则。请告诉我实际读取的项目相对路径，并列出三版验收项。'),
        image: { src: 'practice/skill-run.webp', alt: '实测新会话 · 读取成功且返回三版规则', mark: [2, 19, 96, 33] },
      },
      {
        ...step('换题并核对成品', '同一项目 → 已验证的 Skill → 生图 → 对照成品', '在支持生图的会话里，按刚才读到的规则生成晚风茶饮。用咖啡定稿做布局参考，对照下方两张图。', '主标题为「晚风茶饮」，副标题为「下午 4 点 · 带走一杯」。原来的咖啡换成冰茶，右下主体和左上标题位置保留。', '当前会话没有生图功能时，把刚验证过的规则和原图一起交给支持生图的对话，再逐项核对。', '根据已验证的 drink-poster 规则，做一张 4:5 竖版海报。保留参考图的右下主体和左上文字位置。右下换成冰茶，主标题「晚风茶饮」，副标题「下午 4 点 · 带走一杯」。'),
        before: { src: 'practice/coffee-v3.webp', alt: '换题前 · 晨光咖啡定稿' },
        image: { src: 'practice/tea.webp', alt: '换题后 · 晚风茶饮成品参考' },
      },
    ],
  },
  'c2-18': {
    title: '接入前先检查权限',
    scenario: '用下一页的 DeepWiki 做只读练习。先读服务说明，判断哪些操作需要授权。',
    source: 'https://docs.devin.ai/work-with-devin/deepwiki-mcp',
    steps: [
      step('核对服务', '官方文档 → DeepWiki MCP → 公开仓库', '核对服务地址和可用工具。只用公开仓库 reactjs/react.dev，不输入密钥或私人资料。', '能说明服务会收到仓库名和查询内容。'),
      step('检查风险', '工具说明 → 权限范围 → 允许或取消', '查公开文档只需要读取。遇到需要写入、外发或付款的工具，先核对范围和授权设置。', '能指出哪些操作需要自己确认。发现超出范围的权限请求时先取消。'),
    ],
  },
  'c2-19': {
    title: '连接 DeepWiki，并核对一次工具调用',
    scenario: '电脑按截图在 Codex 接入 DeepWiki。手机可以到第 3 步直接查公开仓库，拿一条真实回执做对照。',
    source: 'https://learn.chatgpt.com/docs/extend/mcp',
    links: [{ label: '添加表单截图来源 · Ideogram', url: 'https://ideogram.ai/blog/add-mcp-server-to-codex/' }],
    steps: [
      {
        ...step('添加 HTTP 服务器', '设置 → MCP servers 或 Plugins / MCPs → Add MCP server → Save', '按截图打开添加表单。名称填 deepwiki，传输选 Streamable HTTP，URL 用下面的 DeepWiki 地址。保存后重新打开会话。公开 DeepWiki 无需令牌。', 'MCP 列表出现 deepwiki，地址以 /mcp 结尾。', '如用 CLI，执行 codex mcp add deepwiki --url https://mcp.deepwiki.com/mcp，再执行 codex mcp list 查看配置。', 'https://mcp.deepwiki.com/mcp'),
        image: { src: 'assets/official/codex-mcp-add.webp', alt: '桌面端截图 · Plugins 的 Add 菜单里选择 Add MCP server', mark: [58, 76, 36, 18] },
        extraImage: { src: 'assets/official/codex-mcp-form.webp', alt: '桌面端真实表单 · 图中站点为示例，跟练时填 DeepWiki 地址', mark: [4, 32, 91, 64] },
      },
      {
        ...step('确认连接状态', 'Codex 设置 → MCP servers → deepwiki', '确认开关已启用。CLI 可用 codex mcp list 检查配置，交互会话可输入 /mcp 看已加载的服务和工具。打开新会话后再查一次，收到工具回执才算接通。', '服务器已启用。下一步会验证 read_wiki_structure 确实返回数据。', '若显示连接失败，检查地址、网络和重开会话。只允许当前公开只读查询。'),
        image: { src: 'practice/mcp-list.webp', alt: '实测连接状态 · CLI 列表显示 enabled', mark: [2, 45, 96, 28] },
      },
      {
        ...step('展开工具回执', 'Codex 新会话 → 发送测试指令 → 展开工具调用记录', '桌面 Codex 里发送下方指令。如果要求审批，核对工具和仓库后允许本次只读调用，再展开工具记录。手机可以直接点上方的「查询公开目录」核对服务回执。', '记录显示 deepwiki · read_wiki_structure、reactjs/react.dev 和 Overview、Content System 等目录。', '只有聊天回答时，回到服务器设置核对连接与审批，再新开会话重试。手机端无法添加时可从 P21 走公开文档路径。', '请在 DeepWiki 调用 read_wiki_structure，仓库填写 reactjs/react.dev。展示返回的前两级目录标题，并告诉我使用的工具名。'),
        image: { src: 'practice/mcp-result.webp', alt: '实测 Codex 回执 · 工具成功返回 Overview 与 Content System', mark: [2, 22, 96, 70] },
      },
    ],
  },
  'c2-20': {
    title: '没有 MCP 时，直接读公开文档',
    scenario: '用浏览器打开同一个公开仓库，手动把材料交给 AI。适合手机或未安装插件的电脑。',
    source: 'https://github.com/reactjs/react.dev',
    sourceLabel: '打开练习仓库',
    steps: [
      step('复制公开材料', '浏览器 → reactjs/react.dev → README', '打开下方链接，找到 README，复制开头两段和页面网址。也可以截取对应区域。', '手里有一段公开文本或截图，以及可回查的网址。'),
      step('对照原文', '新对话 → 粘贴材料 → 发送', '将材料和示例一起发给 AI。对照原文检查回答。', '回答能指出仓库用途，引用原文；没有依据的内容明确标为未知。', '看不清截图时换成复制文字。', '只根据这份 README，说明这个仓库的用途，引用一句原文并列出我还需要核对的信息。'),
    ],
  },
  'c2-23': {
    title: '长对话、换模型和交付前核对',
    scenario: '用 P08 的报价任务练习。只使用虚构数据。',
    steps: [
      step('整理长对话', '当前会话 → 生成摘要 → 新对话', '先让模型整理进度。把摘要和原始题目放进新对话，检查预算和期限是否完整。', '新会话能复述目标、约束和待办。', '只想讨论一个旁支问题时可另开会话。', '整理一份交接摘要，列出目标、已确认条件、关键计算、待核实项和下一步。'),
      step('换模型交接', '保存摘要 → 选择模型 → 新对话', '把原题和摘要交给另一模型，要求独立复算。', '能指出哪些结论相同，哪些需要重新确认。', '如果新模型遗漏条件，补发原始数据。', '按原始报价独立复算，逐项核对交接摘要。列出差异及其原因。'),
      step('核对出处', '原始报价 → 查金额和交期 → 修订结论', '对照报价原文，逐项检查单价、数量、运费和到货时间。', '每个结论都有出处，未知运费保留为待定。', '没有原文时先标出缺失项。', '按「结论、原文依据、计算过程、待确认项」列出核对表。'),
      step('去掉敏感信息', '材料副本 → 替换隐私字段 → 再发送', '练习把联系人改成甲方，删掉电话号码、地址、账号、密钥和订单编号。检查截图边缘和文件名。', '只保留计算需要的数字和交期。'),
    ],
  },
  'c2-24': {
    title: '从参考网站找一张图，提炼版式',
    scenario: '在下方挑一个网站，或下载本课的灯塔明信片。用自己的主题练习，不需要登录参考站。',
    links: [
      { label: 'Awwwards · 首屏排版', url: 'https://www.awwwards.com/' },
      { label: 'Mesh3D · 立体构图', url: 'https://www.mesh3d.gallery/websites' },
      { label: 'Motion Sites · 动效', url: 'https://motionsites.ai/' },
    ],
    files: [file('下载明信片参考图', 'card.webp')],
    steps: [
      { ...step('选参考图', '作品页 → 截取首屏 → 保存', '找一张主体突出、留白清晰的作品。示例图把灯塔放在右下角，天空占据大半画面。', '能指出主体、留白和主要颜色。', '站点打不开时，直接使用本课样图。'),
        image: { src: 'practice/card.webp', alt: '参考图 · 海边灯塔和大面积留白' } },
      { ...step('换主题', '图像对话 → 上传参考图 → 发送', '提取版式规则，换成自己的饮品主题。对照示例看主体位置是否保持。', '保留布局和留白，主题换成自己的产品。', '先让模型只描述构图，再用描述创建新图。', '请分析这张图的主体位置、留白、配色和光线。用这些规则设计一张晚风茶饮海报，右下放冰茶，左上留给标题，使用原创素材。'),
        image: { src: 'practice/tea.webp', alt: '换题样例 · 晚风茶饮' } },
    ],
  },
  'c2-24c': {
    title: '从参考图到个人品牌规则',
    scenario: '把两张作品共同的版式写入 Skill。网页功能研究可以另看开源工具 REA。',
    links: [{ label: 'REA · 开源项目说明', url: 'https://github.com/morluto/rea' }],
    files: [file('下载规则样例', 'SKILL.md')],
    steps: [
      { ...step('提炼规则', '对话 → 上传两张成品 → 提炼共性', '比较咖啡与茶饮海报，提炼稳定的条件，再列出随主题更换的内容。', '规则写清画幅、主体位置、标题和留白。', '先用本课两张海报做对照。', '比较这两张作品，把共同的版式、光线和字重写成可检查的规则。另列每期要替换的产品、主标题和副标题。'),
        image: { src: 'practice/coffee-v3.webp', alt: '参考样例 · 晨光咖啡' } },
      { ...step('复用规则', '项目 → 保存 SKILL.md → 新会话', '把规则存进项目，换一款饮品做新图并核对。', '新作品沿用布局，产品和文字已更新。', '如果需要研究网页交互动效的实现，可以查看 REA 项目说明。', '把规则存入当前项目的饮品海报 Skill。使用新主题「晚风茶饮」复测，逐条报告哪些规则已经满足。'),
        image: { src: 'practice/tea.webp', alt: '复用样例 · 晚风茶饮' } },
    ],
  },
  'c3a-06': {
    title: '用 Suno 做两条试听样本',
    scenario: '在自己的 Suno 工作区操作。对照卡标出模式、输入框和生成后的试听入口。',
    source: sunoSimple,
    steps: [
      { ...step('打开简单模式', 'Suno 工作区 → Create → Simple', '进入 Create，先选 Simple。需要纯音乐时再打开 Instrumental。', '能看见一块主要的描述输入框，没有分开的歌词及曲风两栏。'),
        visual: visual('操作示意', 'Create 工作区', [
          ['入口', 'Create'], ['模式选择', 'Simple（已选） / Custom', true], ['下方', '描述输入框 · Instrumental'],
        ]) },
      { ...step('填写描述', 'Simple → 描述输入框 → Instrumental', '在描述框写用途、氛围和乐器。用纯音乐练习时勾选 Instrumental，再点 Create。', '描述保留在输入框，模式仍为 Simple。', '看到分别填写的歌词及曲风时，检查是否切到了 Custom。', '为咖啡手冲教程创作轻柔原创器乐配乐。木吉他和轻打击乐，节奏从容。'),
        visual: visual('操作示意', '生成前的三个控件', [
          ['模式', 'Simple'], ['光标所在', '描述输入框，粘贴练习文字', true], ['纯音乐', 'Instrumental 已开启'], ['提交', 'Create'],
        ]) },
      { ...step('找到两条结果并试听', 'Library 或生成列表 → 本次生成的条目 → 播放', '任务完成后在 Library 或当前生成列表找本次结果，依次点各条目的播放按钮。分别记下可用片段。', '可以从各自的播放控件试听。记录实际返回的条目数、可用入点和是否有人声。', '若出现一条或任务失败，先看生成状态，再记录实际条目数。'),
        visual: visual('结果样例', '对照同一批次的试听条目', [
          ['条目 A', '▶ 试听从 00:00 开始的一版', true], ['条目 B', '▶ 试听本次生成的另一版'], ['记录', '编号、试听入点、是否含人声'],
        ]) },
    ],
  },
  'c3a-11': {
    scenario: '用两行你自己写的文字练习 Custom 模式，先区分歌词、曲风与标题。',
    source: 'https://help.suno.com/',
    steps: [
      step('填歌词和曲风', 'Create → Custom → Lyrics 与 Style', '把文字只填到歌词栏，把乐器、氛围和节奏放曲风栏，再填写标题。', '两类输入分别显示；纯音乐开关状态符合预期。'),
      step('检查声音与文字', 'Create → 生成列表 → 播放与比对', '各试听前 15 秒，记一句读音、一处留白以及背景层次。', '有一条可回看的合格候选，保存实际音轨名称和疑问。'),
    ],
  },
  'c3a-15': {
    scenario: '从已经生成的曲目打开编辑功能，用一处小改动试验。',
    source: sunoEdit,
    steps: [
      step('定位编辑入口', 'Create 或 Library → 曲目更多操作 → Edit → Replace Section', '先选你拥有编辑权限的曲目。查看是否出现区间替换能力。', '能进入编辑视图并看到可以选取的波形。', '入口不可用时记下账号方案和当前界面，不要将整首重新生成当成局部替换。'),
      step('留存修订前后', '时间线 → 选区 → 两个候选 → 保存新版', '选一句的范围，小范围修改再听边界。', '原曲和新版都能回看，记录改动区间。'),
    ],
  },
  'c3a-18': {
    scenario: '用自己的练习曲做一句局部修补。这里用 00:12–00:17 示范如何选区和比较版本。',
    source: sunoEdit,
    steps: [
      { ...step('在波形里框住一句', 'Create 或 Library → 曲目更多操作 → Edit → Replace Section', '从有编辑权限的曲目进入 Replace Section。拖动选区边缘到要改的一句起止点，然后回听两边。', '波形高亮区只覆盖要改的一句。', '如果曲目菜单里没有 Replace Section，查看当前账户是否支持该功能。'),
        visual: visual('操作示意', '波形与可拖动的选区边缘', [
          ['起点', '00:12，句子开头'], ['选区', '00:12–00:17，替换这一句', true], ['终点', '00:17，句子结束'],
        ], 'selection') },
      { ...step('重做选区并前后对照', '选区 → 修改文字 → Recreate Section → 候选', '保留整体曲风，只改选区内的一句。比较原版与候选的同一段，再回听选区前后各两秒。', '选区外的内容保留，新句与前后衔接自然。'),
        visual: visual('结果样例', '同一起止点的前后对照', [
          ['原版', '00:12–00:17 原句'], ['候选', '同一区间的新句', true], ['接缝检查', '回听 00:10–00:12 与 00:17–00:19'],
        ], 'comparison') },
      { ...step('保存并下载新版', '选中候选 → 保存整首新版 → 曲目更多操作 → 下载', '把原版和新版分别保存，在本地对照同一时间码。', '能找到两个不同版本的文件，能指出被替换的一句。'),
        visual: visual('结果样例', '文件验收', [
          ['保留', '练习曲-原版'], ['新增', '练习曲-局部修补-v2', true], ['对照时间', '00:12–00:17'],
        ]) },
    ],
  },
  'c3a-21': {
    keepLesson: 'notes',
    scenario: '向 MV 项目交接一段 30 秒试听片段及精确的起止时间。',
    files: [storyboard],
    steps: [
      step('取出素材并裁切', '曲目更多操作 → 下载 → 剪辑器时间线 → 裁切', '下载你有权使用的曲目到练习目录，按选段时间裁出 30 秒，试听首尾。', '素材在本地能打开；选段起止已记录。'),
      step('核对交接文件', '导出面板 → 音频文件 → 六镜分镜表', '导出音频，文件命名为 mv-cut，记录实际格式与总长。', '播放器可回放 30 秒左右的版本，分镜表从该片段的 00:00 起算。'),
    ],
  },
  'c3b-06': {
    scenario: '用同一份 30 秒分镜表，从 6 个镜头先做一条静音粗剪。',
    files: [storyboard],
    steps: [
      step('给镜头分配起止点', '六镜分镜表 → 起止秒数与镜头任务', '按表给六镜分配时长，每格只安排一个主体动作。', '首镜从 0 秒开始，末镜结束在 30 秒，没有空洞。'),
      step('贴图查连续性', '时间线 → 按照表中顺序摆素材', '先拖六张同一项目有权使用的图，再检查人物和色调跨镜头是否连贯。', '在 5、10、15、20、25 秒能看到切点，预览总长为 30 秒。'),
    ],
  },
  'c3b-10': {
    scenario: '用自己拥有肖像使用权的人物参考，生成同一角色的两张静帧。',
    steps: [
      step('锁定参考', '图像或视频工作区 → 上传角色参考 → 提示框', '保持脸型、发型、上衣和相机视角。首轮只改背景。', '两张角色图在相同角度下可对照。'),
      step('判断哪儿跑偏', '结果列表 → 并排比较 → 留下合格图', '盯住脸、袖口及主色，标一处差异再重试。', '保留一对连续画面和一张失败图，写明当时只改了哪一句。'),
    ],
  },
  'c3b-13': {
    scenario: '把自己的音轨或自录拍手声导入剪映，和练习切点对齐。',
    files: [storyboard],
    steps: [
      step('找到节拍位置', '剪映项目 → 音频轨 → 音频波形或踩点', '选中音频轨，放大时间线，找到第一个明显峰值。可用客户端踩点功能，也可手动在峰值做标记。', '音频轨或时间线上能看到第一处标记。'),
      step('吸附切点', '播放头 → 标记点 → 选中视频片段 → 分割', '将播放头贴到标记点，选中对应画面再分割。试听切换前后。', '时间线的剪切边缘与声音峰值同一时刻。'),
      step('复核变速和口型', '视频片段 → 变速或曲线 → 回放切点', '确有需要时再调整变速。涉及口型时单独回放一处明显闭口和一处开口。', '前后两处同步，时间线没有留下黑帧。', '变速后音画漂移时先撤销变速，再补画面。'),
    ],
  },
  'c3b-18': {
    keepLesson: 'notes',
    scenario: '导出一条 30 秒竖屏测试版，核对播放器读取到的参数。',
    steps: [
      step('打开导出设置', '剪映项目 → 右上角导出 → 分辨率与帧率', '练习用 1080×1920 和 30 fps，保持画布和导出同方向。选择 MP4 后导出。', '导出目录出现文件，播放器信息显示竖屏和约 30 秒。'),
      step('首尾逐段过一遍', '播放器 → 0 秒与末尾 → 画面、字幕、声音', '检查画面有无裁切、尾帧黑场以及字幕是否超出安全区。', '首尾都可播，重要文字贴近画面中央区域。'),
    ],
  },
  'c3b-21': {
    scenario: '复盘整条 MV，从练习六镜表清点实际交付文件。',
    files: [storyboard],
    steps: [
      step('检查工程', '项目目录 → 音频、首帧与分镜表', '在表里标记六镜所需文件是否齐全，缺的先记录。', '每个镜头都有素材文件名、起点与终点。'),
      step('回放验收', '样片 → 切点、口型、导出质量', '抽查三个切点并从头到尾播放一次。按问题时间戳回工程重修。', '上交样片与一份按秒写的复盘。'),
    ],
  },
  'c4-18': {
    title: '按任务选视频模型并做首条试片',
    scenario: '用一张有权使用的咖啡杯图做 5 秒左右的定机位试验。',
    steps: [
      step('选图生视频能力', '可灵或你当前的视频工具 → 视频生成 → 图生视频', '确认可上传首帧，先选可用的最短时长测试。', '首帧成功预览，时长栏可读。'),
      step('比两次结果', '生成记录 → 打开候选 → 对照主体与背景', '用相同图片和时长，只把一个动作改为「杯口热气缓缓上升」。', '至少能记录两次候选的主体偏移、抖动和首尾衔接。'),
    ],
  },
  'c4-21': {
    title: '在图生视频工作区生成第一个镜头',
    scenario: '固定用一张有权使用的咖啡杯首帧，从上传到下载完成一次。',
    steps: [
      step('接入首帧', '视频工作区 → 图生视频 → 上传首帧', '创建新视频任务，上传照片，等待缩略图显示。', '能在任务面板看见选中的图片和比例。'),
      step('写动作和运镜', '描述输入框 → 生成', '使用下面的示例，时长以面板可选设置为准。', '生成列表出现本次任务，可查看状态。', '任务失败时先检查首帧格式及账户可用额度。', '咖啡杯保持静止，杯口的热气轻轻升起。机位固定，不变化焦点，背景保持一致。'),
      step('下载前查漂移', '生成记录 → 预览 → 下载', '分别停在首、中、尾三帧，检查杯沿形状、背景是否闪烁、相机是否偷偷移动。', '下载一条合格镜头，另外记录失败候选出现问题的时间。'),
    ],
  },
  'c4-22': {
    scenario: '把同一张首帧练习扩成两镜头的小片，先完成一个，再换另一动作。',
    files: [storyboard],
    steps: [
      step('固定输入', '练习目录 → 首帧、分镜表及动作描述', '两行分镜各写一个动作和实际时长，保存首帧。', '分镜表有两条可单独生成的镜头。'),
      step('出片并拼接', '同一图生视频工作区 → 生成两条 → 编辑器导入', '按上一页流程完成两条，导入剪辑器。修掉开头抖动的一小段，再导出。', '播放器中看得出两镜头有明确切点，主体不突变。'),
    ],
  },
  'c4-23': {
    scenario: '对照同一动作的文生视频和图生视频结果。',
    steps: [
      step('跑两个条件', '生成工作区 → 文生视频与图生视频', '保持描述、时长、比例相同，只在图生视频中上传首帧。', '两个生成记录可分别打开，有同一句动作。'),
      step('用三帧对照', '预览 → 第 1 帧、中间、末帧', '对照主角位置和背景抖动，写下更合用的一版和原因。', '能给出具体时刻和画面差异。'),
    ],
  },
  'c6a-06b': {
    title: '先在 Fish Audio 网页跑通一句配音',
    scenario: '先完成试听和下载，再由需要批量处理的同学继续使用官方 API。',
    source: fish,
    steps: [
      step('选声音与填文字', 'Fish Audio 网页 → Text to Speech → 声音、文本', '选一个你可使用的声音输入练习句，生成后回放一次。', '语言、读音、停顿符合预期。', '听出错字时先修改文本再重试。', '欢迎来到课件工作台。今天练习从文本到一段可以校对的配音。'),
      step('下载并验收', '生成结果 → 下载 → 本地播放器', '下载实际格式，并用文件名清楚区分试音和最终版本。', '本地文件能播放，并能写下时长和一处需要调整的读音。'),
      step('批量操作可再接 API', 'Fish 开发文档 → TTS → 单次请求示例', '准备你自己的 API Key，仅保存在本地且不共享。先按文档跑同一句，再批量处理。', '实际返回音频并成功保存；没有 API 权限时，保留前两步的网页结果。'),
    ],
  },
  'c6a-08': {
    scenario: '用同一句配音搭建可重复的发音及时间戳验收流程。',
    source: fish,
    files: [subtitles],
    steps: [
      step('留存配音条件', '练习目录 → 台词、选音记录 → 配音输出', '把实际选择的声音、语言与发音修订写在同一个项目文档。', '可按相同输入复做一版。'),
      step('获得真实计时', 'Fish 音频 → API 的词级时间戳或剪辑器的听校', '用实际词级计时或在长度已知的音频上人工打点。下载的字幕只是格式练习。', '得到同一段配音的起止时间，最后一段结束不超过音频总长。'),
      step('预览字幕', '字幕文件 → 导入时间线 → 首尾核对', '保存为 SRT，用本地预览检查首句、末句与停顿。', 'SRT 条目按顺序编号，并且两处听校时间与人声相符。'),
    ],
  },
  'c6a-10': {
    scenario: '用你能授权的短底片和试音，走完数字人首次出样。',
    steps: [
      step('建形象', '飞影工作台 → 我的形象或创建形象 → 上传底片', '按当前页面的尺寸和长度要求上传授权底片，再查看处理状态。', '形象列表出现可用条目。'),
      step('创建试片', '视频制作项目 → 选择刚建形象 → 上传音频或输入测试台词', '先用一句短台词。按当前版本可用的驱动选项生成。', '项目预览出现台词对应的口型。'),
      step('检查并导出', '生成记录 → 打开预览 → 下载', '在两处明显开合口停住查看，再下载。', '得到一条短试片，可记录一处口型误差或通过。'),
    ],
  },
  'c6a-11b': {
    keepLesson: 'notes',
    scenario: '先保存一条网页版数字人试片的验收结果，再判断是否需要工作流集成。',
    steps: [
      step('保留三张状态', '形象列表 → 项目预览 → 导出记录', '分别记录形象可用、视频生成完成和文件下载成功。', '三张你自己账号里的状态可顺序复核。'),
      step('核对集成条件', '官方帮助 → API、插件或工作流说明', '核对当前账户是否提供此接入功能，再记下可用组件。', '能说清是使用网页交付还是需要经过官方授权。'),
    ],
  },
  'c6a-23b': {
    title: '先看 8 秒样片，核对字幕和画幅',
    scenario: '下载样片和字幕，对照成品看看下一页要做出什么。手机也能完成这一步。',
    files: [file('下载 8 秒竖屏示例', 'remotion-sample.mp4'), subtitles],
    steps: [
      step('看样片', '下载 → remotion-sample.mp4 → 播放器', '竖屏播放一遍，留意字幕离画面边缘的距离。暂停在第 2 秒，看看第二句是否能完整读完。', '画面为 9:16，文字在竖屏上完整可读。示例全程无声。'),
      step('对照时间码', '下载 → subtitles.srt → 文本编辑器', '用文本编辑器打开字幕，按时间顺序对照样片。逐个暂停在第 1、3、5、7 秒，核对画面上的文字。', '四句字幕各占 2 秒，最后一句到第 8 秒结束。', '如果手机无法打开字幕文件，先记录四句文字，回到电脑再核对时间码。'),
    ],
  },
  'c6a-24': remotionPractice,
  'c6b-04': {
    scenario: '用随课逐字稿练一次从时间码到候选片段的判断。',
    files: [clips, transcript, file('下载 30 秒模拟直播语音', '切片练习.m4a')],
    audio: 'practice/切片练习.m4a',
    steps: [
      { ...step('对照一条候选', '本页试听区 → C02 → 00:09–00:22', '点 C02 播放整个候选，播放时逐字稿会标出当前行。确认片段离开上下文仍能听懂。', '能用一句话说明为何保留 C02。'), clip: 'C02' },
      { ...step('拒绝一个候选', '本页试听区 → C03 → 00:12–00:17', '点 C03 直接试听被拒绝的区间，再和 C02 对照，写下丢失了什么前提。', '拒绝条目保留时间码和原因，便于回溯。'), clip: 'C03' },
    ],
  },
  'c6b-06': {
    scenario: '从同一份带时间码的逐字稿选一段，保留候选的上下文。',
    files: [clips, transcript, file('下载 30 秒模拟直播语音', '切片练习.m4a')],
    audio: 'practice/切片练习.m4a',
    steps: [
      step('标候选', '逐字稿 → 按时间划分 → 切片表', '找出带动作演示、能独立听懂的段落，填起止秒数、开场句与标题。', '每条候选都能回到原稿核对。'),
      step('剪掉歧义', '候选表 → 上下文检查 → 保留或拒绝', '使用表中的 C03 测试是否会因为断章取义而被误解。', '能够说明为什么选 C02 而拒绝 C03。'),
    ],
  },
  'c6b-09': {
    scenario: '听校练习 C02，用逐字稿复核人名、单位和跨句合并。',
    files: [clips, transcript, file('下载 30 秒模拟直播语音', '切片练习.m4a')],
    audio: 'practice/切片练习.m4a',
    steps: [
      { ...step('定位错字', '本页逐字稿 → 点击 00:12 → 回听原话', '点下方逐字稿的 00:12，播放器从这句话开始。对比假设错字「十克」与录音里的「四十克」。', '有一条原字幕、实际文本与时间码俱全的记录。'), cue: 12 },
      { ...step('回到剪点检查', '本页试听区 → C02 → 完整回放', '点 C02 会从 00:09 开始回放上下文。将修订放回 00:12–00:17，再核对前后两句。', '语义准确，字幕出现与真实声音一致。'), clip: 'C02' },
    ],
  },
  'c6b-13b': {
    scenario: '在包装实验中选一种版式，并把结果写回同一份切片表。',
    keepLesson: 'lab',
    files: [clips, transcript, file('下载 30 秒模拟直播语音', '切片练习.m4a')],
    audio: 'practice/切片练习.m4a',
    steps: [
      step('做三帧抽查', '下方交互实验 → 包装预览 → 开头、重点、末尾', '逐帧或暂停看画面，检查标题、字幕和人物位置。', '记录三个检查点，其中至少一条带精确时间。'),
      step('填写检查状态', '切片表 → C02 的包装与导出状态', '写明任一遮挡、错字或首帧黑场问题，再标当前是否合格。', '形成可交给下一人的包装验收记录。'),
    ],
  },
  'c6b-14': {
    keepLesson: 'notes',
    scenario: '在四道检查完成后导出 C02 样片并把路径写回记录。',
    files: [clips],
    steps: [
      step('命名并输出', '编辑器中的成片 → 导出 → 输出目录', '用编号和版本命名，例如 C02-v1.mp4。', '导出目录有一个可播放的对应文件。'),
      step('回填验收', '切片表 C02 → 听校、包装、导出文件列', '对照本地播放器记录实际时长与文件名。', '任何人都能从表里找到文件和当前验收状态。'),
    ],
  },
  'c6c-03': {
    scenario: '用你有权采集的公开素材演练一次录制确认，避免空录。',
    steps: [
      step('配置本地录制源', 'OBS → 来源 → 已获授权的窗口或本地视频', '先添加本地样本作为来源，检查预览、音轨和输出目录。', '预览出现画面且需要的音轨有电平。'),
      step('核对文件和起止', '开始录制 → 停止录制 → 输出目录', '测试录 5 秒后停止，用播放器确认首尾都有画面，再把路径写入运营表。', '存在可播的测试文件及明确的录制状态。'),
    ],
    files: [publishing],
  },
  'c6c-07': {
    scenario: '用同一条咖啡教学选题理解热点记录如何形成。',
    files: [publishing],
    steps: [
      step('记录具体来源', '你能访问的平台榜单或搜索结果 → 一条公开条目', '选一条跟手冲或咖啡比例有关的公开内容，记录标题、链接、发现时间及相关点。', '运营表的选题来源可以跳回原网页。'),
      step('把主题改成可拍问题', '运营表 → 受众问题、可拍标题', '把大主题改成「用 40 克水做第一次闷蒸？」这类可用样片演示的问题。', '标题、画面动作、素材需求三列能互相对应。'),
    ],
  },
  'c6c-12': {
    scenario: '用已填运营表和情绪实验，选择同一个选题的一个画面节奏。',
    files: [publishing],
    keepLesson: 'lab',
    steps: [
      step('标出情绪变化', '交互实验 → 节奏变化 → 记录一个点', '选择一次集中强调，写清用于开场疑问、动作演示还是结尾回扣。', '为样片选定一个具体秒数和它服务的内容。'),
      step('回填运营表', '运营表 → 包装说明 → 看完率待回填', '把画面节奏和标题里的承诺写进同一行。', '能说明为什么这个点强调的是观众关心的知识。'),
    ],
  },
  'c6c-16': {
    scenario: '跟同一选题走完发现、包装、发前验证及次日回填。学习时可用草稿。',
    files: [publishing],
    steps: [
      step('选题和素材归档', '热点链接 → 运营表 → 练习文件目录', '记录来源、发现时间、原标题与自己的拍摄问题，标清素材文件名。', '选题能回到原始资料，素材能找到。'),
      step('做标题和封面草稿', '本地编辑器 → 竖屏封面 → 发布草稿', '把标题和封面传入草稿界面，核对主体、标题、比例和平台预览。', '草稿显示同一选题标题、封面和实际文件时长。', '练习用草稿模式即可。实际发布前先确认素材和账号权限。'),
      step('核对排期状态', '发布后台或排期表 → 草稿或排期状态', '记录你实际看见的状态及时间。平台无排期时，留在草稿并记下计划。', '表里明确区分「草稿」「已排期」「已发布」。'),
      step('次日回填', '已发布内容 → 平台数据 → 同一行记录', '仅在真正发布后填实际播放和互动；练习可保留示例中的待回填状态。', '能通过同一条标识把数据与选题、封面连起来。'),
    ],
  },
  'c6c-17': {
    keepLesson: 'notes',
    scenario: '用同一条手冲选题比较封面在发布页的预览。',
    files: [publishing],
    steps: [
      step('制作正副标题', '封面画布 → 标题与主体图', '标题最多两行，主体放中间。先标一个你认为会被裁掉的边缘参照点。', '封面视觉重点仍是咖啡杯和一个可读的标题。'),
      step('查看实际裁切', '发布草稿 → 封面选择 → 预览', '在可用的封面定位工具预览并缩放，确认平台默认裁切下的主要信息。', '运营表记录了实际裁切及调整项。'),
    ],
  },
  'c7-07': {
    scenario: '从空目录做一个可点击的学习计数器。手机和电脑都能打开练习成品。',
    files: [file('下载可运行的单页样例', '学习计数器.html')],
    steps: [
      step('设定最小需求', '空项目 → 新建会话 → 输入任务', '要求做一个单页计数器，可加一、减一、清零，减到零时停止。', '有一个明确的验收规则和 index.html。'),
      step('打开并点击验收', '文件管理器 → 双击 index.html → 计数按钮', '先加三次，再减一次和清零；继续减一，确认计数保底。', '显示顺序应为 0、3、2、0、0。'),
      step('对照并做一处变化', '浏览器预览 → 调整按钮标题 → 重新打开', '先和提供的示例比较行为，再只改一个按钮标题，重测上述序列。', '功能仍正确，视觉改动可见。'),
    ],
  },
  'c7-16b': {
    title: '用一次请求验收 DeepSeek API',
    scenario: '电脑实操任选网页体验或 API。此页给一个明确的 API 客户端路线。',
    source: 'https://api-docs.deepseek.com/',
    steps: [
      step('准备本地环境', 'DeepSeek 开放平台 → API Keys → 本地终端环境变量', '在你自己的账户创建或使用一个练习 Key。用终端提示输入，把值留在本机。', '终端能读取本地环境变量。请勿把密钥粘到课程或公共仓库。'),
      step('发最小请求', '终端 → 官方 Chat Completions 接口 → 响应', '按官方首次调用页面的当前模型名，把请求正文改为「只回复 READY」。', '响应 JSON 里可找到助手回复及实际模型字段。', '401 优先查 Key；余额或配额不足先处理账户，避免重复发请求。'),
      step('保存检验记录', '脱敏响应 → 记录模型名和输出', '只保存 HTTP 状态、模型名、回复内容和耗时。', '新手可以用 READY 和状态码确认调用路径通了。'),
    ],
  },
  'c7-24': {
    title: '辨认 ESP32-S3 开发板、按键、LED 与供电',
    scenario: '按同一块 ESP32-S3-DevKitC-1 v1.1 图跟做。接线前断开 USB，先对照板型、引脚和极性。',
    source: espBoard,
    files: [hardware],
    steps: [
      { ...step('读主控模组标签', '开发板正面 → 金属屏蔽罩 → ESP32-S3-WROOM 标签', '把 USB 插口朝下，将你手中的板与官方照片对照，找到金属模组和型号标签。', '你能确认练习使用的是 ESP32-S3-DevKitC-1 v1.1，模组标签是 ESP32-S3-WROOM 系列。'),
        image: { src: 'practice/esp32-s3-devkitc-front.png', alt: 'Espressif 官方实拍，框内为 ESP32-S3-WROOM 模组', mark: [11.4, 31, 21, 37.5] } },
      { ...step('辨认按钮输入', '官方引脚图 → 左侧 GPIO5 → 外接按钮 → GND', '把按钮作为最简单的输入件。断电后，一端接 GPIO5，另一端接 GND；代码设为 INPUT_PULLUP。若用四脚按钮，选按下才导通的两端。', '松开按钮读到 HIGH，按下读到 LOW。清单给出了可与 LED 配合的程序。'),
        image: { src: 'practice/esp32-s3-devkitc-pinout.jpg', alt: 'Espressif v1.1 官方引脚图，框示左侧 GPIO5', mark: [36.4, 25.6, 9, 3] },
        visual: visual('操作示意', '按钮输入接线', [
          ['输入信号', 'GPIO5 → 按钮一端', true], ['地线', '按钮另一端 → GND'], ['代码模式', 'INPUT_PULLUP，按下读取 LOW'],
        ]) },
      { ...step('辨认 LED 输出', '官方引脚图 → 左侧 GPIO4 → 330 Ω 电阻与 LED → GND', '断电后，由 GPIO4 经 330 Ω 电阻串接到 LED 阳极，LED 阴极接 GND。LED 长脚通常是阳极；以器件标识为准。', '能沿着输出回路指出 GPIO4、电阻、LED 正负极和 GND。'),
        image: { src: 'practice/esp32-s3-devkitc-pinout.jpg', alt: 'Espressif v1.1 官方引脚图，框示左侧 GPIO4', mark: [36.4, 22.9, 9, 3] },
        visual: visual('操作示意', 'LED 输出接线', [
          ['输出', 'GPIO4 → 330 Ω → LED 阳极', true], ['返回', 'LED 阴极 → GND'], ['验收', '按键程序运行后，按下按钮时 LED 点亮'],
        ]) },
      { ...step('核对地线和 USB 供电', '引脚图下方 → GND 与 USB 口 → 逐根检查', '断电时逐根对照图和器件，再用板子的 USB 口供电。按钮和 LED 共用开发板的 GND。', '线序对照无误，再通电并观察串口和 LED。', '板型不同的话，先找对应的官方引脚图。'),
        image: { src: 'practice/esp32-s3-devkitc-pinout.jpg', alt: 'Espressif v1.1 官方引脚图，框示底部 GND、UART 与 USB 口', mark: [37.4, 65.5, 28.8, 12] } },
    ],
  },
  'c7-25': {
    scenario: '以 ESP32-S3-DevKitC-1 跑板型识别，在接线前核对电压。',
    source: esp,
    files: [hardware],
    steps: [
      step('辨认板型与串口', '板上型号 → USB 口 → 串口列表', '接支持数据的 USB 线，比较插拔前后的串口设备。', '材料表中有实际板型与新增串口名。'),
      step('核对输出部件', '官方引脚图 → GPIO4、GND → LED 与电阻', '按练习清单先做断电核对。其他板型应重新查引脚。', '清单的引脚、电平和极性核对通过，或明确记为待确认。'),
    ],
  },
  'c7-25b': {
    scenario: '成品机器人开箱和开发板固件验证分别走两条路径。',
    source: esp,
    files: [hardware],
    steps: [
      step('成品机器人开箱', '机器人的随附说明 → 电源 → 官方应用配对', '按照设备自身说明配对，只做一次短句输入测试。', '能写下当前设备型号和正常响应；没有设备时完成课程浏览即可。'),
      step('裸开发板验证', 'ESP32-S3-DevKitC-1 → 串口 → 官方工具的目标板', '拿清单备齐零件。优先刷自己的官方示例项目，读取串口日志，再考虑额外外设。', '串口能看到启动信息；使用随课练习时看到 READY 和每秒变化的 LED 状态。', '串口不出现先换数据线；目标板不一致时停止烧录并查型号。'),
    ],
  },
  'c7-26': {
    scenario: '先在页面里理解状态，再用低压 LED 作为可验收的实机输出。',
    keepLesson: 'lab',
    files: [hardware],
    steps: [
      step('观察模拟反馈', '交互实验 → 输入指令 → 输出日志', '提交一个能观察结果的请求，找出输入、解析与输出三个状态。', '能用自己的话对应三个状态和时间顺序。'),
      step('验收小负载实机', 'ESP32-S3 串口 → 练习固件 → 低压 LED', '用清单核对接线，在授权设备跑一遍固件。记录一次实际串口输出。', '串口状态变化与 LED 同步。', '课件中的模拟结果请单列，不填写成实机通过。'),
    ],
  },
  'c7-27': {
    keepLesson: 'notes',
    scenario: '在同一环境记录一次从输入到设备反馈的结果。',
    files: [hardware],
    steps: [
      step('留设备快照', '设备表 → 板型、输出部件、电源与连接', '记录板型，初学练习先保留 LED 等低压输出。', '换另一块板的人可以据此重新查引脚。'),
      step('记录完整一次', '输入 → 事件日志 → 可见反馈', '用固定测试动作或设备提供的本地接口运行，记下输入、状态与输出。', '每一段都有真实的验证记录，未执行的段保持待验证。'),
    ],
  },
};
