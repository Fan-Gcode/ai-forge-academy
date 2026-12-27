import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  RefreshCw,
  Wrench,
  ShieldCheck,
  ShieldAlert,
  Layers,
  Brain,
  Plug,
  Play,
  Pause,
  StepForward,
  RotateCcw,
  Cpu,
  Cloud,
  Lock,
  Gauge,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import type { AgentHarnessLabSlideData } from '../../engine/types';
import '../../styles/visual-labs-tech.css';

interface Props {
  data: AgentHarnessLabSlideData;
}

function renderHeadline(headline: string, accentWord?: string) {
  if (!accentWord || !headline.includes(accentWord)) {
    return headline;
  }
  const parts = headline.split(accentWord);
  return (
    <>
      {parts.map((part, idx) => (
        <React.Fragment key={idx}>
          {part}
          {idx < parts.length - 1 && <span className="accent">{accentWord}</span>}
        </React.Fragment>
      ))}
    </>
  );
}

// =========================
// 模式 1：Agent 六大核心引擎数据
// =========================
type HarnessModuleId = 'loop' | 'tools' | 'permissions' | 'context' | 'memory' | 'skills';

interface HarnessModuleDef {
  id: HarnessModuleId;
  num: string;
  title: string;
  en: string;
  brief: string;
  plainExplain: string;
  analogy: string;
  icon: React.ReactNode;
}

const HARNESS_MODULES: HarnessModuleDef[] = [
  {
    id: 'loop',
    num: '01',
    title: '循环 Loop',
    en: 'Agent Loop',
    brief: '思考 → 行动 → 观察的持续闭环',
    plainExplain:
      '普通聊天 AI 回答完一句话就停了；Agent 装上「循环引擎」后，会一直自己检查“任务做完了没？没做完就继续下一步”，直到交差为止。',
    analogy: '就像靠谱的实习生：接到任务会自己拆步骤、遇到报错会自己查资料重试，而不是做一半就干坐着。',
    icon: <RefreshCw size={16} />,
  },
  {
    id: 'tools',
    num: '02',
    title: '工具 Tools',
    en: 'Tool Calling',
    brief: '读写文件、联网搜索、调接口的手脚',
    plainExplain:
      '大模型本来只能“动嘴皮子”，工具系统把搜索、读文件夹、发消息、写代码封装成标准按钮，让 AI 真正能动手干活。',
    analogy: '大脑装上了机械臂：不仅会写方案，还能直接帮你把文件归类、把邮件发出去。',
    icon: <Wrench size={16} />,
  },
  {
    id: 'permissions',
    num: '03',
    title: '权限 Permissions',
    en: 'Human-in-the-loop',
    brief: '删除文件、外部发信前的人工确认锁',
    plainExplain:
      '给 AI 权力就必须配刹车！遇到“删文件、发群消息、花钱下单”这类不可逆的高危动作，权限闸门会强制暂停，等你点「批准」才放行。',
    analogy: '就像公司财务审批单：小事实习生自己办，动真金白银或对外发文必须找你签字。',
    icon: <ShieldCheck size={16} />,
  },
  {
    id: 'context',
    num: '04',
    title: '上下文 Context',
    en: 'Context Window',
    brief: 'AI 当下摊在桌上的工作台与资料',
    plainExplain:
      'AI 干活时眼前能同时看到的对话记录、文件内容和工具返回结果，都在上下文工作台里。塞太满会健忘，需要及时压缩提纯。',
    analogy: '就像你的书桌桌面：桌面越整洁、只放当前要用的资料，脑子越清醒，不容易出错。',
    icon: <Layers size={16} />,
  },
  {
    id: 'memory',
    num: '05',
    title: '记忆 Memory',
    en: 'Long-term Memory',
    brief: '跨对话记住你的称呼、规范与历史习惯',
    plainExplain:
      '关掉窗口明天再聊，普通 AI 就把你忘了；记忆系统会把你的目录习惯、日报模板、常用联系人存进长期笔记本，下次自动调出来用。',
    analogy: '贴在工位墙上的专属备忘录：老搭档不用你每天重复“日报要按项目分组”。',
    icon: <Brain size={16} />,
  },
  {
    id: 'skills',
    num: '06',
    title: '技能与 MCP',
    en: 'Skills & MCP',
    brief: '即插即用的行业标准插件与工作流配方',
    plainExplain:
      'Skills 是打包好的“标准作业说明书（SOP）”，MCP 是统一插槽标准——插上飞书 MCP、高德 MCP 或 Notion MCP，AI 瞬间学会连外部软件。',
    analogy: '就像给手机装 App + Type-C 通用接口：不用重造轮子，插上就能连通整个办公生态。',
    icon: <Plug size={16} />,
  },
];

interface TraceStep {
  id: number;
  moduleId: HarnessModuleId;
  stageLabel: string;
  thought: string;
  action: string;
  observation: string;
  isRisky?: boolean;
  riskPrompt?: string;
  unlockedWarning?: string;
}

interface ScenarioDef {
  id: 'desktop' | 'flight';
  label: string;
  userGoal: string;
  steps: TraceStep[];
}

const SCENARIOS: ScenarioDef[] = [
  {
    id: 'desktop',
    label: '场景 A：整理桌面 128 张杂乱截图并生成日报',
    userGoal: '帮我把桌面 128 张杂乱截图按主题归档，并生成今日 Markdown 工作日报。',
    steps: [
      {
        id: 1,
        moduleId: 'memory',
        stageLabel: '唤醒长期记忆',
        thought: '先查一下用户之前的桌面归档习惯和日报偏好，避免格式不符合预期。',
        action: 'memory.recall({ keys: ["desktop_archive_rule", "daily_report_style"] })',
        observation: '命中记忆：截图按「产品原型 / 报错记录 / 灵感素材」三类归档；日报需含 3 条行动结论。',
      },
      {
        id: 2,
        moduleId: 'context',
        stageLabel: '装配上下文工作台',
        thought: '将目标任务、目录路径与记忆规范注入当前工作台，避免超过窗口上限，仅采样文件名与 OCR 摘要。',
        action: 'context.pack({ targetDir: "~/Desktop", tokenBudget: "18,400 / 128,000" })',
        observation: '上下文就绪：占用 14.3%，信息清晰无冗余噪音。',
      },
      {
        id: 3,
        moduleId: 'skills',
        stageLabel: '加载本地文件整理 Skill',
        thought: '检测到批量识图与文档汇总任务，挂载「桌面整理 SOP」技能包与视觉 OCR 插件。',
        action: 'skills.load("desktop-screenshot-organizer@v2")',
        observation: '已载入 3 步标准分类模板与 Markdown 日报生成器。',
      },
      {
        id: 4,
        moduleId: 'tools',
        stageLabel: '调用工具扫描与识图',
        thought: '开始扫描桌面 PNG/JPG 文件并批量提取截图核心主题。',
        action: 'tools.fs_scan_and_ocr({ dir: "~/Desktop", pattern: "截屏*.png" })',
        observation: '识别完成：共 128 张（产品原型 54 张、报错记录 31 张、灵感素材 43 张）。',
      },
      {
        id: 5,
        moduleId: 'permissions',
        stageLabel: '高危文件移动拦截审查',
        thought: '即将批量移动 128 个用户桌面文件到新建子目录，属于修改本地文件系统的高敏感动作。',
        action: 'tools.fs_batch_move({ count: 128, dest: "~/Desktop/2026-归档/" })',
        observation: '批量移动 128 张截图完成，原路径 0 丢失。',
        isRisky: true,
        riskPrompt: '【人工确认锁生效】Agent 请求批量移动 128 个桌面文件，等待你点击「批准放行」后继续。',
        unlockedWarning: '【未加锁警告】确认锁已关闭，Agent 直接修改了 128 个本地文件（若规则误判将难以撤回）。',
      },
      {
        id: 6,
        moduleId: 'loop',
        stageLabel: '闭环自检并交付日报',
        thought: '检查归档目录完整度与日报字数，确认所有要求均已满足，退出循环并向用户汇报。',
        action: 'tools.write_file("~/Desktop/今日工作日报.md") -> loop.finish()',
        observation: '任务圆满完成！已生成含分类统计与 3 条明日待办的《今日工作日报.md》。',
      },
    ],
  },
  {
    id: 'flight',
    label: '场景 B：查询明日航班并发送飞书日程提醒',
    userGoal: '查一下我明天飞上海的 CA1501 是否准点，并在飞书里给项目组发一条接机日程提醒。',
    steps: [
      {
        id: 1,
        moduleId: 'memory',
        stageLabel: '读取常用联系人与出行偏好',
        thought: '先从记忆里查找“项目组飞书群”和用户偏好的提前出发提醒时间。',
        action: 'memory.recall({ keys: ["feishu_project_group", "flight_buffer_min"] })',
        observation: '命中记忆：目标群为「华东交付核心群」，习惯提前 90 分钟设闹钟提醒。',
      },
      {
        id: 2,
        moduleId: 'skills',
        stageLabel: '接通航班与飞书 MCP',
        thought: '需要实时航旅动态与外部办公软件写入能力，动态挂载两个 MCP 服务。',
        action: 'mcp.connect(["flight-status-mcp", "feishu-calendar-mcp"])',
        observation: 'MCP 握手成功：已获得只读航班接口 + 飞书日程创建接口。',
      },
      {
        id: 3,
        moduleId: 'tools',
        stageLabel: '实时查询航班动态',
        thought: '调用航旅接口查询明日 CA1501 航班准点率、起降航站楼与天气预警。',
        action: 'tools.query_flight({ flightNo: "CA1501", date: "tomorrow" })',
        observation: 'CA1501 预计 08:30 首都 T3 起飞 → 10:45 抵达虹桥 T2（准点，无延误风险）。',
      },
      {
        id: 4,
        moduleId: 'context',
        stageLabel: '草拟飞书日程卡片',
        thought: '把航班号、到达口与提前接机时间整理成结构化消息草稿，核对无误。',
        action: 'context.draft_message({ group: "华东交付核心群", arrive: "10:45 虹桥T2" })',
        observation: '草稿已生成，等待最终发送前权限核验。',
      },
      {
        id: 5,
        moduleId: 'permissions',
        stageLabel: '对外发送群消息安全拦截',
        thought: '即将向 18 人的公司飞书群发送公开日程通知，属于对外通信高危动作。',
        action: 'mcp.feishu.send_calendar_invite({ groupId: "oc_8821", notifyAll: true })',
        observation: '飞书群日程已成功推送，并同步添加个人提前 90 分钟出行提醒。',
        isRisky: true,
        riskPrompt: '【人工确认锁生效】Agent 请求向 18 人飞书群推送日程卡片，等待你预览内容并点击「批准发送」。',
        unlockedWarning: '【未加锁警告】确认锁已关闭，Agent 未经预览直接向公司大群发送了消息！',
      },
      {
        id: 6,
        moduleId: 'loop',
        stageLabel: '确认回执并结束循环',
        thought: '收到飞书 API 200 OK 回执，所有子任务闭环，输出简明结果总结。',
        action: 'loop.verify_receipt() -> loop.finish()',
        observation: '全部完成！明日 CA1501 正常，飞书接机日程已发至「华东交付核心群」。',
      },
    ],
  },
];

// =========================
// 模式 2：本地 vs 云端显存计算器数据
// =========================
interface HardwareProfile {
  id: string;
  name: string;
  sub: string;
  vramGb: number; // 可用于模型的显存/统一内存（0 代表纯云端）
  bandwidthFactor: number; // 相对吞吐系数
  isCloudOnly?: boolean;
}

interface ModelProfile {
  id: string;
  name: string;
  params: string;
  examples: string;
  needGb: number; // Q4_K_M 4-bit 量化 + 上下文预估占用
  cloudPrice: string;
  capability: string;
}

const HARDWARE_PROFILES: HardwareProfile[] = [
  { id: 'laptop-8', name: '8GB 办公轻薄本', sub: '核显共享内存 · 可用 ~6 GB', vramGb: 6, bandwidthFactor: 0.38 },
  { id: 'mac-16', name: '16GB Mac / 4060 笔记本', sub: '主流甜点机 · 可用 ~12 GB', vramGb: 12, bandwidthFactor: 0.92 },
  { id: 'rtx-4090', name: '24GB RTX 4090', sub: '消费级满血独显 · 24 GB', vramGb: 24, bandwidthFactor: 2.35 },
  { id: 'mac-studio-64', name: '64GB Mac Studio', sub: '高带宽统一内存 · 可用 ~48 GB', vramGb: 48, bandwidthFactor: 1.35 },
  { id: 'cloud-only', name: '零显卡·纯云端 API', sub: '轻薄本/手机直连云端集群', vramGb: 0, bandwidthFactor: 1.8, isCloudOnly: true },
];

const MODEL_PROFILES: ModelProfile[] = [
  { id: '7b', name: '7B 轻量版', params: '7B~8B', examples: 'Qwen2.5-7B / Llama-3.1-8B', needGb: 5.4, cloudPrice: '约 ¥0.5 / 百万字', capability: '日常总结、翻译、基础代码补全' },
  { id: '14b', name: '14B 均衡版', params: '14B', examples: 'Qwen2.5-14B / DeepSeek-R1-14B', needGb: 10.2, cloudPrice: '约 ¥1.0 / 百万字', capability: '高质量中文写作、办公文档整理' },
  { id: '32b', name: '32B 推理强版', params: '32B', examples: 'Qwen-32B / DeepSeek-R1-32B', needGb: 21.0, cloudPrice: '约 ¥2.0 / 百万字', capability: '复杂逻辑分析、中大型代码重构' },
  { id: '70b', name: '70B 旗舰开源', params: '70B~72B', examples: 'Llama-3.3-70B / Qwen-72B', needGb: 43.5, cloudPrice: '约 ¥4.0 / 百万字', capability: '接近一线闭源模型的综合战力' },
  { id: '671b', name: '671B DeepSeek 满血版', params: '671B MoE', examples: 'DeepSeek-R1 / V3 满血版', needGb: 404.0, cloudPrice: '约 ¥4~16 / 百万字', capability: '顶级深度推理、科研与系统架构' },
];

const HarnessCockpit: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<'desktop' | 'flight'>('desktop');
  const [safetyLock, setSafetyLock] = useState<boolean>(true);
  const [completedStepCount, setCompletedStepCount] = useState<number>(1);
  const [awaitingApproval, setAwaitingApproval] = useState<boolean>(false);
  const [isAutoRunning, setIsAutoRunning] = useState<boolean>(false);
  const [inspectedModuleId, setInspectedModuleId] = useState<HarnessModuleId>('loop');

  const traceBoxRef = useRef<HTMLDivElement | null>(null);

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0],
    [scenarioId],
  );

  const currentStep = completedStepCount > 0 ? scenario.steps[completedStepCount - 1] : null;
  const activeModuleId: HarnessModuleId | null = currentStep ? currentStep.moduleId : null;
  const inspectedModule =
    HARNESS_MODULES.find((m) => m.id === inspectedModuleId) ?? HARNESS_MODULES[0];

  // 切换场景时重置演练
  const handleSelectScenario = (id: 'desktop' | 'flight') => {
    setScenarioId(id);
    setCompletedStepCount(1);
    setAwaitingApproval(false);
    setIsAutoRunning(false);
    setInspectedModuleId(SCENARIOS.find((s) => s.id === id)?.steps[0].moduleId ?? 'memory');
  };

  // 单步推进逻辑
  const advanceOneStep = () => {
    if (awaitingApproval) {
      // 用户点击批准放行
      setAwaitingApproval(false);
      return;
    }
    if (completedStepCount >= scenario.steps.length) {
      setIsAutoRunning(false);
      return;
    }
    const nextStep = scenario.steps[completedStepCount];
    setCompletedStepCount((c) => c + 1);
    setInspectedModuleId(nextStep.moduleId);
    if (nextStep.isRisky && safetyLock) {
      setAwaitingApproval(true);
      setIsAutoRunning(false);
    }
  };

  // 自动播放计时器
  useEffect(() => {
    if (!isAutoRunning || awaitingApproval) return;
    if (completedStepCount >= scenario.steps.length) {
      setIsAutoRunning(false);
      return;
    }
    const timer = window.setTimeout(() => {
      const nextStep = scenario.steps[completedStepCount];
      setCompletedStepCount((c) => c + 1);
      setInspectedModuleId(nextStep.moduleId);
      if (nextStep.isRisky && safetyLock) {
        setAwaitingApproval(true);
        setIsAutoRunning(false);
      }
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [isAutoRunning, awaitingApproval, completedStepCount, scenario, safetyLock]);

  // 终端日志自动滚到底部
  useEffect(() => {
    if (traceBoxRef.current) {
      traceBoxRef.current.scrollTop = traceBoxRef.current.scrollHeight;
    }
  }, [completedStepCount, awaitingApproval]);

  const handleToggleAuto = () => {
    if (isAutoRunning) {
      setIsAutoRunning(false);
      return;
    }
    if (awaitingApproval) {
      setAwaitingApproval(false);
      setIsAutoRunning(true);
      return;
    }
    if (completedStepCount >= scenario.steps.length) {
      setCompletedStepCount(0);
    }
    setIsAutoRunning(true);
  };

  const handleReset = () => {
    setIsAutoRunning(false);
    setAwaitingApproval(false);
    setCompletedStepCount(0);
  };

  const visibleSteps = scenario.steps.slice(0, completedStepCount);

  return (
    <div className="vlt-harness-wrap">
      {/* 顶部场景与控制条 */}
      <div className="vlt-harness-toolbar">
        <div className="vlt-scenario-tabs">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className={`vlt-tab-pill ${scenarioId === sc.id ? 'is-active' : ''}`}
              onClick={() => handleSelectScenario(sc.id)}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="vlt-harness-controls">
          <button
            type="button"
            className={`vlt-lock-btn ${safetyLock ? 'is-locked' : 'is-unlocked'}`}
            onClick={() => {
              const nextLock = !safetyLock;
              setSafetyLock(nextLock);
              if (!nextLock && awaitingApproval) {
                setAwaitingApproval(false);
              }
            }}
            title="切换高危操作人工确认锁"
          >
            {safetyLock ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
            <span>危险操作确认锁：{safetyLock ? '开启' : '关闭'}</span>
          </button>

          <button
            type="button"
            className="vlt-btn vlt-btn-secondary"
            onClick={advanceOneStep}
            disabled={!awaitingApproval && completedStepCount >= scenario.steps.length}
          >
            <StepForward size={14} />
            <span>{awaitingApproval ? '批准放行此步' : '单步推进'}</span>
          </button>

          <button type="button" className="vlt-btn vlt-btn-primary" onClick={handleToggleAuto}>
            {isAutoRunning ? <Pause size={14} /> : <Play size={14} />}
            <span>{isAutoRunning ? '暂停运行' : '自动运行全流程'}</span>
          </button>

          <button type="button" className="vlt-btn vlt-btn-ghost" onClick={handleReset}>
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      {/* 主双栏：左侧 6 引擎驾驶舱 + 大白话卡；右侧实时终端 Trace */}
      <div className="vlt-harness-main">
        <div className="vlt-harness-left">
          <div className="vlt-module-grid">
            {HARNESS_MODULES.map((mod) => {
              const isRunning = activeModuleId === mod.id;
              const isInspected = inspectedModuleId === mod.id;
              const hasPassed = visibleSteps.some((s) => s.moduleId === mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  className={`vlt-module-card ${isRunning ? 'is-running' : ''} ${
                    isInspected ? 'is-selected' : ''
                  } ${hasPassed ? 'is-passed' : ''}`}
                  onClick={() => setInspectedModuleId(mod.id)}
                >
                  <div className="vlt-module-top">
                    <span className="vlt-module-num">{mod.num}</span>
                    <span className="vlt-module-icon">{mod.icon}</span>
                    {isRunning && <span className="vlt-live-dot" />}
                  </div>
                  <div className="vlt-module-title">{mod.title}</div>
                  <div className="vlt-module-en">{mod.en}</div>
                  <div className="vlt-module-brief">{mod.brief}</div>
                </button>
              );
            })}
          </div>

          {/* 点击任意模块展示的大白话科普面板 */}
          <div className="vlt-plain-card">
            <div className="vlt-plain-head">
              <span className="vlt-plain-tag">
                大白话讲透 · {inspectedModule.num} {inspectedModule.title}
              </span>
              <span className="vlt-plain-hint">点击上方任意引擎卡片可切换讲解</span>
            </div>
            <p className="vlt-plain-body">{inspectedModule.plainExplain}</p>
            <div className="vlt-plain-analogy">
              <strong>生活类比：</strong>
              {inspectedModule.analogy}
            </div>
          </div>
        </div>

        {/* 右侧：实时执行轨迹终端 */}
        <div className="vlt-trace-panel">
          <div className="vlt-trace-header">
            <div className="vlt-trace-dots">
              <span className="vlt-dot-r" />
              <span className="vlt-dot-y" />
              <span className="vlt-dot-g" />
            </div>
            <span className="vlt-trace-title">
              agent-runtime.trace — 步骤 {completedStepCount} / {scenario.steps.length}
            </span>
          </div>

          <div className="vlt-trace-goal">
            <span className="vlt-goal-label">用户指令：</span>
            <span>{scenario.userGoal}</span>
          </div>

          <div className="vlt-trace-scroll" ref={traceBoxRef}>
            {visibleSteps.length === 0 ? (
              <div className="vlt-trace-empty">
                点击上方「单步推进」或「自动运行全流程」，观察 Agent 六大引擎如何接力协作。
              </div>
            ) : (
              visibleSteps.map((step, idx) => {
                const mod = HARNESS_MODULES.find((m) => m.id === step.moduleId);
                const isWaitingThis =
                  awaitingApproval && idx === visibleSteps.length - 1 && step.isRisky;
                const isUnlockedRisk = !safetyLock && step.isRisky;

                return (
                  <div
                    key={step.id}
                    className={`vlt-trace-item ${idx === visibleSteps.length - 1 ? 'is-latest' : ''}`}
                  >
                    <div className="vlt-trace-meta">
                      <span className="vlt-trace-step-badge">STEP {step.id}</span>
                      <span className="vlt-trace-mod-badge">
                        {mod?.num} {mod?.title}
                      </span>
                      <span className="vlt-trace-stage">{step.stageLabel}</span>
                    </div>

                    <div className="vlt-trace-kv">
                      <span className="vlt-k-thought">"thought":</span>{' '}
                      <span className="vlt-v-text">"{step.thought}"</span>
                    </div>
                    <div className="vlt-trace-kv">
                      <span className="vlt-k-call">"tool_call":</span>{' '}
                      <code className="vlt-v-code">{step.action}</code>
                    </div>

                    {isWaitingThis ? (
                      <div className="vlt-approval-box">
                        <div className="vlt-approval-text">{step.riskPrompt}</div>
                        <button
                          type="button"
                          className="vlt-btn vlt-btn-primary vlt-btn-xs"
                          onClick={advanceOneStep}
                        >
                          <ShieldCheck size={13} />
                          <span>人工确认 · 批准放行</span>
                        </button>
                      </div>
                    ) : (
                      <>
                        {isUnlockedRisk && (
                          <div className="vlt-risk-warn">{step.unlockedWarning}</div>
                        )}
                        <div className="vlt-trace-kv">
                          <span className="vlt-k-obs">"observation":</span>{' '}
                          <span className="vlt-v-obs">"{step.observation}"</span>
                        </div>
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const VramCalculator: React.FC = () => {
  const [hwId, setHwId] = useState<string>('mac-16');
  const [modelId, setModelId] = useState<string>('14b');

  const hw = useMemo(
    () => HARDWARE_PROFILES.find((h) => h.id === hwId) ?? HARDWARE_PROFILES[1],
    [hwId],
  );
  const model = useMemo(
    () => MODEL_PROFILES.find((m) => m.id === modelId) ?? MODEL_PROFILES[1],
    [modelId],
  );

  const calc = useMemo(() => {
    if (hw.isCloudOnly) {
      return {
        status: 'cloud' as const,
        badge: '云端极速直连 · 无需本地显卡',
        usagePct: 0,
        speedText: '55 ~ 90 tok/s',
        speedNote: `云端集群算力 · 成本 ${model.cloudPrice}`,
        privacyLabel: '★★★☆☆ 云端加密传输',
        privacyNote: '脱敏数据走云端 API 最划算，避免传绝密财务/核心源码',
        hybridTip: `你当前选择「零显卡纯云端」：直接按量调用 ${model.name} API 即可获得旗舰体验，每月轻度办公花费往往不到一杯咖啡钱。`,
      };
    }

    const ratio = model.needGb / hw.vramGb;
    const usagePct = Math.round(ratio * 100);

    // 根据参数规模与设备带宽估算 tokens/s
    const baseSpeed = (420 / model.needGb) * hw.bandwidthFactor;

    if (ratio <= 0.85) {
      const tok = Math.max(14, Math.min(135, Math.round(baseSpeed)));
      return {
        status: 'smooth' as const,
        badge: '丝滑本地跑',
        usagePct,
        speedText: `约 ${tok} tok/s`,
        speedNote: tok >= 35 ? '远超人眼阅读速度，秒出结果' : '流畅稳定，适合日常连续对话',
        privacyLabel: '★★★★★ 断网绝密级',
        privacyNote: '数据 100% 留在自己电脑里，完全不上传云端',
        hybridTip: `你的 ${hw.name} 跑 ${model.name} 绰绰有余！推荐「本地 ${model.name} 处理隐私文档与草稿 + 遇难题再切云端 DeepSeek/Claude 满血版」的混合打法。`,
      };
    }

    if (ratio <= 1.15) {
      const tok = Math.max(5, Math.min(18, Math.round(baseSpeed * 0.35)));
      return {
        status: 'tight' as const,
        badge: '量化勉强跑',
        usagePct,
        speedText: `约 ${tok} tok/s`,
        speedNote: '显存吃紧，需降到 Q3/Q4 量化并关闭浏览器释放内存',
        privacyLabel: '★★★★★ 断网绝密级',
        privacyNote: '虽然离线安全，但长上下文对话容易卡顿或触发系统换页',
        hybridTip: `当前组合已逼近显存红线：建议本地退一档跑更轻量的模型保证秒回，把需要 ${model.name} 的重活交给云端 API。`,
      };
    }

    return {
      status: 'oom' as const,
      badge: '爆显存 · 建议走云端 API',
      usagePct,
      speedText: '< 2 tok/s（严重卡死）',
      speedNote: `缺口达 ${(model.needGb - hw.vramGb).toFixed(1)} GB，强行加载会直接 OOM 报错`,
      privacyLabel: '★★★★☆ 建议混合分层',
      privacyNote: '敏感信息先在本地脱敏，再把通用推理任务交给云端满血模型',
      hybridTip: `别盲目买几万块的显卡堆本地！最佳实践是「${hw.name} 本地跑 7B 轻量模型做隐私整理 + 云端按量调用 ${model.name}（${model.cloudPrice}）」，省钱又最强。`,
    };
  }, [hw, model]);

  const barWidth = hw.isCloudOnly ? 18 : Math.min(100, calc.usagePct);

  return (
    <div className="vlt-vram-wrap">
      {/* 上半区：双列选择器 */}
      <div className="vlt-vram-selectors">
        <div className="vlt-selector-box">
          <div className="vlt-selector-title">
            <Cpu size={15} />
            <span>① 选择你的电脑硬件配置</span>
          </div>
          <div className="vlt-option-list">
            {HARDWARE_PROFILES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`vlt-option-card ${hwId === item.id ? 'is-active' : ''}`}
                onClick={() => setHwId(item.id)}
              >
                <div className="vlt-option-name">{item.name}</div>
                <div className="vlt-option-sub">{item.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="vlt-selector-box">
          <div className="vlt-selector-title">
            <Sparkles size={15} />
            <span>② 选择想运行的大模型规模（4-bit 量化估算）</span>
          </div>
          <div className="vlt-option-list">
            {MODEL_PROFILES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`vlt-option-card ${modelId === item.id ? 'is-active' : ''}`}
                onClick={() => setModelId(item.id)}
              >
                <div className="vlt-option-row">
                  <span className="vlt-option-name">{item.name}</span>
                  <span className="vlt-option-need">需 ~{item.needGb} GB</span>
                </div>
                <div className="vlt-option-sub">
                  {item.examples} · {item.capability}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 下半区：实时显存仪表盘 */}
      <div className={`vlt-vram-result is-${calc.status}`}>
        <div className="vlt-vram-result-top">
          <div>
            <div className="vlt-vram-combo">
              {hw.name} × {model.name}
            </div>
            <div className="vlt-vram-numbers">
              {hw.isCloudOnly ? (
                <span>
                  本地占用 <strong>0 GB</strong> · 全部算力由云端弹性托管
                </span>
              ) : (
                <span>
                  模型预估占用 <strong>{model.needGb} GB</strong> / 设备可用{' '}
                  <strong>{hw.vramGb} GB</strong>（负载率 {calc.usagePct}%）
                </span>
              )}
            </div>
          </div>

          <div className={`vlt-status-pill is-${calc.status}`}>
            {calc.status === 'smooth' && <CheckCircle2 size={15} />}
            {calc.status === 'tight' && <AlertTriangle size={15} />}
            {calc.status === 'oom' && <XCircle size={15} />}
            {calc.status === 'cloud' && <Cloud size={15} />}
            <span>{calc.badge}</span>
          </div>
        </div>

        {/* 显存动态进度条 */}
        <div className="vlt-gauge-track">
          <div
            className={`vlt-gauge-fill is-${calc.status}`}
            style={{ width: `${barWidth}%` }}
          />
          {!hw.isCloudOnly && <div className="vlt-gauge-limit-mark" title="85% 流畅警戒线" />}
        </div>

        {/* 三大核心指标 */}
        <div className="vlt-kpi-grid">
          <div className="vlt-kpi-card">
            <div className="vlt-kpi-label">
              <Gauge size={13} /> 预估生成速度
            </div>
            <div className="vlt-kpi-value">{calc.speedText}</div>
            <div className="vlt-kpi-note">{calc.speedNote}</div>
          </div>

          <div className="vlt-kpi-card">
            <div className="vlt-kpi-label">
              <Lock size={13} /> 隐私与安全等级
            </div>
            <div className="vlt-kpi-value">{calc.privacyLabel}</div>
            <div className="vlt-kpi-note">{calc.privacyNote}</div>
          </div>

          <div className="vlt-kpi-card">
            <div className="vlt-kpi-label">
              <Cloud size={13} /> 同级云端 API 参考价
            </div>
            <div className="vlt-kpi-value">{model.cloudPrice}</div>
            <div className="vlt-kpi-note">按实际输入输出字数计费，用多少花多少</div>
          </div>
        </div>

        {/* 混合部署建议卡片 */}
        <div className="vlt-hybrid-tip">
          <span className="vlt-hybrid-badge">推荐混合方案</span>
          <p>{calc.hybridTip}</p>
        </div>
      </div>
    </div>
  );
};

export const AgentHarnessLab: React.FC<Props> = ({ data }) => {
  return (
    <div className="vlt-root">
      <div className="sl-head vlt-head-compact">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        </div>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {data.mode === 'harness' ? <HarnessCockpit /> : <VramCalculator />}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};

export default AgentHarnessLab;
