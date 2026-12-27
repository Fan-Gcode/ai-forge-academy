import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Bot,
  Car,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Cpu,
  Heart,
  Laptop,
  Lock,
  MapPin,
  Moon,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  StepForward,
  Timer,
  User,
  Wrench,
} from 'lucide-react';
import type { McpPetLabSlideData } from '../../engine/types';

interface Props {
  data: McpPetLabSlideData;
}

function renderHeadline(headline: string, accentWord?: string) {
  if (!accentWord || !headline.includes(accentWord)) return headline;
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

// ============================================================
// 模式 1：滴滴打车 MCP 多步真实调用实演台 (mode === 'didi-mcp')
// ============================================================
interface RideTier {
  id: 'express' | 'premier' | 'lux';
  name: string;
  price: number;
  etaMin: number;
  tag: string;
}

const RIDE_TIERS: RideTier[] = [
  { id: 'express', name: '快车', price: 48, etaMin: 3, tag: '性价比首选' },
  { id: 'premier', name: '优享', price: 62, etaMin: 4, tag: '宽敞静音' },
  { id: 'lux', name: '专车', price: 88, etaMin: 5, tag: '商务接机' },
];

interface StepMeta {
  step: number;
  shortTitle: string;
  method: string;
  permission: 'input' | 'readonly' | 'approval' | 'executed';
  permissionLabel: string;
  latency: string;
}

const MCP_STEPS: StepMeta[] = [
  {
    step: 1,
    shortTitle: '01 自然语言指令',
    method: 'agent/user_intent',
    permission: 'input',
    permissionLabel: '意图解析',
    latency: '18 ms',
  },
  {
    step: 2,
    shortTitle: '02 定位与查价',
    method: 'tools/call (并行只读)',
    permission: 'readonly',
    permissionLabel: '只读探测 · 免审批',
    latency: '142 ms',
  },
  {
    step: 3,
    shortTitle: '03 返回比价卡片',
    method: 'tools/result (结构化)',
    permission: 'readonly',
    permissionLabel: '结构化聚合',
    latency: '64 ms',
  },
  {
    step: 4,
    shortTitle: '04 人工确认锁拦截',
    method: 'policy/human_approval',
    permission: 'approval',
    permissionLabel: '高危付费 · 有令方行',
    latency: '等待人工授权',
  },
  {
    step: 5,
    shortTitle: '05 正式下单派车',
    method: 'tools/call · didi.create_order',
    permission: 'executed',
    permissionLabel: '已获授权 · 下单成功',
    latency: '238 ms',
  },
];

/** 简易安全的 JSON 语法高亮渲染 */
function renderHighlightedJson(obj: unknown): React.ReactNode {
  const raw = JSON.stringify(obj, null, 2);
  const lines = raw.split('\n');
  return lines.map((line, lineIdx) => {
    const tokens: React.ReactNode[] = [];
    const regex = /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let partIdx = 0;

    while ((match = regex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        tokens.push(line.slice(lastIndex, match.index));
      }
      const tokenText = match[0];
      let cls = 'vle-json-num';
      if (tokenText.startsWith('"')) {
        cls = tokenText.endsWith(':') ? 'vle-json-key' : 'vle-json-str';
      } else if (tokenText === 'true' || tokenText === 'false' || tokenText === 'null') {
        cls = 'vle-json-bool';
      }
      tokens.push(
        <span key={`${lineIdx}-${partIdx++}`} className={cls}>
          {tokenText}
        </span>,
      );
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < line.length) {
      tokens.push(line.slice(lastIndex));
    }

    return (
      <div key={lineIdx} className="vle-json-line">
        <span className="vle-json-ln">{String(lineIdx + 1).padStart(2, '0')}</span>
        <span className="vle-json-code">{tokens}</span>
      </div>
    );
  });
}

const DidiMcpLab: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [selectedTierId, setSelectedTierId] = useState<RideTier['id']>('express');
  const [isAuto, setIsAuto] = useState<boolean>(false);
  const [rejectedNotice, setRejectedNotice] = useState<boolean>(false);
  const autoTimerRef = useRef<number | null>(null);
  const chatFlowRef = useRef<HTMLDivElement | null>(null);

  const selectedTier = RIDE_TIERS.find((t) => t.id === selectedTierId) ?? RIDE_TIERS[0];

  const stopAuto = useCallback(() => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setIsAuto(false);
  }, []);

  useEffect(() => {
    return () => {
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
      }
    };
  }, []);

  // 自动演示：步进到第 4 步（人工确认锁）时主动暂停等待人工点击确认，真实还原权限红线！
  useEffect(() => {
    if (!isAuto) return;
    if (step >= 4) {
      setIsAuto(false);
      return;
    }
    autoTimerRef.current = window.setTimeout(() => {
      setStep((s) => Math.min(4, s + 1));
    }, 1300);

    return () => {
      if (autoTimerRef.current !== null) {
        window.clearTimeout(autoTimerRef.current);
      }
    };
  }, [isAuto, step]);

  useEffect(() => {
    if (chatFlowRef.current) {
      chatFlowRef.current.scrollTo({
        top: chatFlowRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [step, rejectedNotice]);

  const handleReset = () => {
    stopAuto();
    setRejectedNotice(false);
    setStep(1);
  };

  const handleStepForward = () => {
    stopAuto();
    setRejectedNotice(false);
    if (step < 5) {
      setStep((s) => s + 1);
    }
  };

  const handleToggleAuto = () => {
    setRejectedNotice(false);
    if (isAuto) {
      stopAuto();
      return;
    }
    if (step >= 4) {
      setStep(1);
    }
    setIsAuto(true);
  };

  const handleApproveOrder = () => {
    stopAuto();
    setRejectedNotice(false);
    setStep(5);
  };

  const handleRejectOrder = () => {
    stopAuto();
    setRejectedNotice(true);
  };

  const activeStepMeta = MCP_STEPS[step - 1] ?? MCP_STEPS[0];

  // 根据当前步骤动态构造真实 MCP JSON-RPC 2.0 报文
  const activePayload = (() => {
    switch (step) {
      case 1:
        return {
          jsonrpc: '2.0',
          id: 'req-001',
          method: 'agent/parse_intent',
          params: {
            utterance: '帮我叫一辆明天早上 8 点去虹桥机场的快车',
            extracted_slots: {
              destination: '上海虹桥国际机场 T2 航站楼',
              depart_time: 'tomorrow 08:00',
              preferred_car_type: selectedTier.name,
            },
            next_action: ['maps.locate_user', 'didi.estimate_price'],
          },
        };
      case 2:
        return {
          jsonrpc: '2.0',
          id: 'req-002',
          method: 'tools/call',
          batch: [
            {
              name: 'maps.locate_user',
              arguments: { accuracy: 'high', coord_type: 'gcj02' },
            },
            {
              name: 'didi.estimate_price',
              arguments: {
                origin: '静安区南京西路 1601 号',
                destination: '上海虹桥国际机场 T2',
                depart_at: '2026-12-27T08:00:00+08:00',
                car_types: ['express', 'premier', 'lux'],
              },
            },
          ],
        };
      case 3:
        return {
          jsonrpc: '2.0',
          id: 'req-002',
          result: {
            isError: false,
            content: {
              origin_resolved: '静安区南京西路 1601 号（距虹桥 14.2km）',
              quotes: [
                { type: 'express', label: '快车', est_cny: 48, eta_min: 3 },
                { type: 'premier', label: '优享', est_cny: 62, eta_min: 4 },
                { type: 'lux', label: '专车', est_cny: 88, eta_min: 5 },
              ],
            },
          },
        };
      case 4:
        return {
          jsonrpc: '2.0',
          id: 'req-004',
          method: 'tools/call',
          params: {
            name: 'didi.create_order',
            arguments: {
              car_type: selectedTier.id,
              estimated_cny: selectedTier.price,
              depart_at: '2026-12-27T08:00:00+08:00',
              destination: '上海虹桥国际机场 T2',
            },
          },
          _guard_intercept: {
            status: rejectedNotice ? 'ABORTED_BY_HUMAN' : 'AWAITING_HUMAN_CONFIRM',
            risk_level: 'HIGH_FINANCIAL_COMMIT',
            rule: '涉及真实扣费与外部履约，必须经人工点击「确认下单」放行',
          },
        };
      default:
        return {
          jsonrpc: '2.0',
          id: 'req-004',
          result: {
            isError: false,
            approval_token: 'human-ack-9f3a2c',
            order: {
              order_id: 'DD-20261227-8821',
              status: 'DRIVER_DISPATCHED',
              car_type: selectedTier.name,
              plate: '沪A·D8821',
              driver: '王师傅 (4.98★)',
              vehicle: '比亚迪汉 EV · 银灰色',
              distance_km: 0.8,
              eta_min: selectedTier.etaMin,
              locked_fare_cny: selectedTier.price,
            },
          },
        };
    }
  })();

  return (
    <div className="vle-mcp-wrap">
      {/* 顶部控制条 + 5 步时间线 */}
      <div className="vle-toolbar">
        <div className="vle-step-pills" role="tablist" aria-label="MCP 执行步骤">
          {MCP_STEPS.map((s) => (
            <button
              key={s.step}
              type="button"
              className={`vle-step-pill ${step === s.step ? 'is-current' : ''} ${
                step > s.step ? 'is-done' : ''
              }`}
              onClick={() => {
                stopAuto();
                setRejectedNotice(false);
                setStep(s.step);
              }}
            >
              {step > s.step && <Check size={11} />}
              <span>{s.shortTitle}</span>
            </button>
          ))}
        </div>

        <div className="vle-toolbar-actions">
          <button
            type="button"
            className="vle-btn vle-btn-secondary"
            onClick={handleStepForward}
            disabled={step >= 5}
          >
            <StepForward size={13} />
            <span>{step === 4 ? '授权并单步推进' : '单步推进'}</span>
          </button>
          <button
            type="button"
            className={`vle-btn ${isAuto ? 'vle-btn-danger' : 'vle-btn-primary'}`}
            onClick={handleToggleAuto}
          >
            <Play size={13} />
            <span>{isAuto ? '演示中…（第4步将锁停）' : '自动演示全流程'}</span>
          </button>
          <button type="button" className="vle-btn vle-btn-ghost" onClick={handleReset}>
            <RotateCcw size={13} />
            <span>重置</span>
          </button>
        </div>
      </div>

      {/* 双栏主体：左侧对话与执行流 / 右侧 JSON-RPC 2.0 监视器 */}
      <div className="vle-mcp-grid">
        <div className="vle-mcp-chat-panel">
          <div className="vle-panel-header">
            <div className="vle-panel-title">
              <Bot size={15} />
              <span>AI 调度对话与权限拦截台</span>
            </div>
            <span className="vle-badge vle-badge-gold">步骤 {step} / 5</span>
          </div>

          <div ref={chatFlowRef} className="vle-chat-flow">
            {/* Step 1: 用户自然语言指令 */}
            <div className="vle-chat-row is-user">
              <div className="vle-avatar is-user">
                <User size={13} />
              </div>
              <div className="vle-bubble is-user">
                帮我叫一辆明天早上 8 点去虹桥机场的快车
              </div>
            </div>

            {/* Step 2: AI 调用 MCP 只读工具 */}
            {step >= 2 && (
              <div className="vle-chat-row is-ai">
                <div className="vle-avatar is-ai">
                  <Bot size={13} />
                </div>
                <div className="vle-bubble is-ai">
                  <div className="vle-tool-strip">
                    <Wrench size={12} />
                    <span>并行调用只读 MCP 工具</span>
                    <span className="vle-chip-ok">免人工审批</span>
                  </div>
                  <div className="vle-tool-calls">
                    <code>maps.locate_user()</code>
                    <span>+</span>
                    <code>didi.estimate_price()</code>
                  </div>
                  <div className="vle-bubble-meta">
                    <MapPin size={12} />
                    <span>已识别当前位置：静安区南京西路 1601 号 → 虹桥机场 T2（14.2km）</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: 结构化比价卡片 */}
            {step >= 3 && (
              <div className="vle-chat-row is-ai">
                <div className="vle-avatar is-ai">
                  <Car size={13} />
                </div>
                <div className="vle-bubble is-card">
                  <div className="vle-card-caption">
                    已拉取滴滴实时比价（点击可切换预约车型）：
                  </div>
                  <div className="vle-tier-grid">
                    {RIDE_TIERS.map((tier) => (
                      <button
                        key={tier.id}
                        type="button"
                        className={`vle-tier-card ${
                          selectedTierId === tier.id ? 'is-selected' : ''
                        }`}
                        onClick={() => setSelectedTierId(tier.id)}
                      >
                        <div className="vle-tier-top">
                          <strong>{tier.name}</strong>
                          <span className="vle-tier-tag">{tier.tag}</span>
                        </div>
                        <div className="vle-tier-price">¥{tier.price}</div>
                        <div className="vle-tier-eta">{tier.etaMin} 分钟接驾</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: 高危付费动作触发「人工确认锁」 */}
            {step >= 4 && (
              <div
                className={`vle-approval-lock ${step === 5 ? 'is-approved' : ''} ${
                  rejectedNotice ? 'is-rejected' : ''
                }`}
              >
                <div className="vle-lock-head">
                  {step === 5 ? <ShieldCheck size={16} /> : <ShieldAlert size={16} />}
                  <strong>
                    {step === 5
                      ? '人工确认锁已放行 · 授权调用 didi.create_order'
                      : '高危付费动作拦截 · 触发「人工确认锁」'}
                  </strong>
                  <span className="vle-lock-tag">
                    <Lock size={11} />
                    <span>有令方行</span>
                  </span>
                </div>

                <div className="vle-lock-details">
                  <div>
                    <span>预约时间</span>
                    <strong>明日 08:00</strong>
                  </div>
                  <div>
                    <span>所选车型</span>
                    <strong>滴滴{selectedTier.name}</strong>
                  </div>
                  <div>
                    <span>预估车费</span>
                    <strong className="vle-text-gold">¥{selectedTier.price}</strong>
                  </div>
                </div>

                {step === 4 && (
                  <div className="vle-lock-actions">
                    <button
                      type="button"
                      className="vle-btn vle-btn-primary"
                      onClick={handleApproveOrder}
                    >
                      <CheckCircle2 size={14} />
                      <span>确认下单（授权执行 didi.create_order）</span>
                    </button>
                    <button
                      type="button"
                      className="vle-btn vle-btn-ghost"
                      onClick={handleRejectOrder}
                    >
                      <span>暂不下单</span>
                    </button>
                  </div>
                )}

                {rejectedNotice && step === 4 && (
                  <div className="vle-reject-note">
                    已拦截并中止外部下单！未发生任何扣费与叫车请求，可随时点击「确认下单」重新放行。
                  </div>
                )}
              </div>
            )}

            {/* Step 5: 下单成功状态卡 */}
            {step >= 5 && (
              <div className="vle-order-success">
                <div className="vle-order-head">
                  <div className="vle-order-badge">
                    <CheckCircle2 size={15} />
                    <span>预约叫车成功 · 司机已接单</span>
                  </div>
                  <span className="vle-plate-badge">沪A·D8821</span>
                </div>
                <div className="vle-order-meta">
                  <div>
                    <span>接驾司机</span>
                    <strong>王师傅 · 4.98★（比亚迪汉 EV）</strong>
                  </div>
                  <div>
                    <span>当前距离</span>
                    <strong>0.8 km · 预计 {selectedTier.etaMin} 分钟到达</strong>
                  </div>
                  <div>
                    <span>行程锁定</span>
                    <strong>明日 08:00 · 虹桥机场 T2 · ¥{selectedTier.price}</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 右栏：MCP JSON-RPC 2.0 报文实时监视器 */}
        <div className="vle-mcp-json-panel">
          <div className="vle-panel-header">
            <div className="vle-panel-title">
              <Cpu size={15} />
              <span>MCP JSON-RPC 2.0 报文监视器</span>
            </div>
            <span className={`vle-perm-badge is-${activeStepMeta.permission}`}>
              {activeStepMeta.permissionLabel}
            </span>
          </div>

          <div className="vle-json-meta-bar">
            <span>
              Method: <code>{activeStepMeta.method}</code>
            </span>
            <span>耗时：{activeStepMeta.latency}</span>
          </div>

          <div className="vle-json-viewer" aria-label="MCP JSON-RPC 报文内容">
            {renderHighlightedJson(activePayload)}
          </div>

          <div className="vle-mcp-footnote">
            <strong>红线铁律：</strong>
            定位与估价属于「只读无副作用工具」，AI 可自动静默执行；真正扣费的{' '}
            <code>didi.create_order</code> 必须经过人工确认锁，绝不越权盲目下单。
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 模式 2：AI 桌宠状态机实时互动台 (mode === 'desktop-pet')
// ============================================================
type PetState = 'idle' | 'coding' | 'happy' | 'focus' | 'sleep';

interface PetStateSpec {
  id: PetState;
  label: string;
  code: string;
  speech: string;
  moodDelta: number;
  energyDelta: number;
  accent: string;
}

const PET_STATES: Record<PetState, PetStateSpec> = {
  idle: {
    id: 'idle',
    label: '待机巡逻',
    code: 'IDLE',
    speech: '喵~ 我正蹲在任务栏陪你干活，点下面按钮和我互动吧！',
    moodDelta: 0,
    energyDelta: 0,
    accent: '#ffc200',
  },
  coding: {
    id: 'coding',
    label: '结对编程',
    code: 'CODING',
    speech: '戴上赛博目镜！正在帮你逐行扫描 Bug 与补全代码喵 </>',
    moodDelta: 6,
    energyDelta: -5,
    accent: '#38bdf8',
  },
  happy: {
    id: 'happy',
    label: '元气满格',
    code: 'HAPPY',
    speech: '咕噜咕噜~ 冰拿铁配夸夸，本橘猫算力瞬间飙升 200%！✨',
    moodDelta: 15,
    energyDelta: 14,
    accent: '#fb923c',
  },
  focus: {
    id: 'focus',
    label: '番茄专注',
    code: 'FOCUS',
    speech: '25 分钟番茄钟启动！已自动屏蔽摸鱼弹窗，专心冲刺 🍅',
    moodDelta: 4,
    energyDelta: -4,
    accent: '#f43f5e',
  },
  sleep: {
    id: 'sleep',
    label: '低功耗休眠',
    code: 'SLEEP',
    speech: '呼噜呼噜… 缩成一团充电中，有急事随时再叫醒我 💤',
    moodDelta: 5,
    energyDelta: 22,
    accent: '#a78bfa',
  },
};

const PET_VIBE_PROMPT = `帮我用 Electron + React + Transparent Frameless Window 做一个常驻桌面底部的「赛博橘猫 AI 桌宠」：
1. 窗口背景全透明、无边框、始终置顶（alwaysOnTop: true），空白区域支持鼠标穿透；
2. 内置 5 状态有限状态机（idle / coding / happy / focus / sleep），支持右键或快捷菜单投喂咖啡、切结对编程、开 25 分钟番茄钟与摸头哄睡；
3. 橘猫用轻量 SVG 矢量动画绘制，不同状态自动切换护目镜、番茄头带、粒子气泡和呼吸节奏。`;

const DesktopPetLab: React.FC = () => {
  const [petState, setPetState] = useState<PetState>('idle');
  const [speech, setSpeech] = useState<string>(PET_STATES.idle.speech);
  const [lastEvent, setLastEvent] = useState<string>('INIT -> idle');
  const [mood, setMood] = useState<number>(84);
  const [energy, setEnergy] = useState<number>(78);
  const [pomoSec, setPomoSec] = useState<number>(25 * 60);
  const [particleKind, setParticleKind] = useState<'none' | 'coffee' | 'sparkle' | 'code' | 'zzz' | 'tomato'>('none');
  const [copied, setCopied] = useState<boolean>(false);

  // 番茄钟倒计时
  useEffect(() => {
    if (petState !== 'focus') return;
    const id = window.setInterval(() => {
      setPomoSec((s) => (s > 0 ? s - 1 : 25 * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, [petState]);

  const transitionPet = (
    next: PetState,
    eventName: string,
    customSpeech?: string,
    particle: 'none' | 'coffee' | 'sparkle' | 'code' | 'zzz' | 'tomato' = 'none',
  ) => {
    setLastEvent(`${petState} --[${eventName}]--> ${next}`);
    setPetState(next);
    setSpeech(customSpeech ?? PET_STATES[next].speech);
    setParticleKind(particle);
    setMood((m) => Math.max(20, Math.min(100, m + PET_STATES[next].moodDelta)));
    setEnergy((e) => Math.max(20, Math.min(100, e + PET_STATES[next].energyDelta)));
    if (next === 'focus') {
      setPomoSec(25 * 60);
    }
  };

  const handleCopyPrompt = () => {
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(PET_VIBE_PROMPT).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const pomoMin = String(Math.floor(pomoSec / 60)).padStart(2, '0');
  const pomoRem = String(pomoSec % 60).padStart(2, '0');

  return (
    <div className="vle-pet-grid">
      {/* 左栏：迷你透明置顶桌面预览 + 动画赛博橘猫 + 5 个互动按钮 */}
      <div className="vle-pet-stage-card">
        <div className="vle-desktop-frame">
          {/* 模拟桌面顶部栏 */}
          <div className="vle-desktop-menubar">
            <div className="vle-win-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="vle-desktop-title">AI-Forge Desktop · Always-on-Top 透明悬浮层</span>
            <span className="vle-desktop-clock">
              {petState === 'focus' ? `🍅 ${pomoMin}:${pomoRem}` : 'FSM: ' + PET_STATES[petState].code}
            </span>
          </div>

          {/* 模拟后台工作区代码窗口 */}
          <div className="vle-desktop-wallpaper">
            <div className="vle-mini-ide-bg">
              <div className="vle-mini-ide-line w70" />
              <div className="vle-mini-ide-line w90" />
              <div className="vle-mini-ide-line w55" />
              <div className="vle-mini-ide-line w80" />
            </div>

            {/* 气泡台词 */}
            <div className={`vle-pet-bubble is-${petState}`}>
              <span>{speech}</span>
            </div>

            {/* 粒子反馈浮层 */}
            {particleKind !== 'none' && (
              <div className="vle-pet-particles" aria-hidden="true">
                {particleKind === 'coffee' && (
                  <>
                    <span className="vle-p-float p1">☕</span>
                    <span className="vle-p-float p2">✨</span>
                    <span className="vle-p-float p3">💛</span>
                  </>
                )}
                {particleKind === 'sparkle' && (
                  <>
                    <span className="vle-p-float p1">✨</span>
                    <span className="vle-p-float p2">⭐</span>
                    <span className="vle-p-float p3">💖</span>
                  </>
                )}
                {particleKind === 'code' && (
                  <>
                    <span className="vle-p-float p1">&lt;/&gt;</span>
                    <span className="vle-p-float p2">{'{ }'}</span>
                    <span className="vle-p-float p3">01</span>
                  </>
                )}
                {particleKind === 'tomato' && (
                  <>
                    <span className="vle-p-float p1">🍅</span>
                    <span className="vle-p-float p2">⏱</span>
                    <span className="vle-p-float p3">🔥</span>
                  </>
                )}
                {particleKind === 'zzz' && (
                  <>
                    <span className="vle-p-float p1">Z</span>
                    <span className="vle-p-float p2">z</span>
                    <span className="vle-p-float p3">💤</span>
                  </>
                )}
              </div>
            )}

            {/* 原创 SVG 赛博橘猫桌宠 */}
            <div className={`vle-pet-actor is-${petState}`}>
              <svg
                viewBox="0 0 180 155"
                className="vle-cat-svg"
                role="img"
                aria-label={`赛博橘猫桌宠，当前状态：${PET_STATES[petState].label}`}
              >
                {/* 尾巴 */}
                <path
                  className="vle-cat-tail"
                  d="M132 118 C162 114, 168 84, 150 74 C140 69, 136 80, 145 86 C152 91, 146 105, 128 108"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* 身体 */}
                <ellipse cx="90" cy="112" rx="44" ry="30" fill="#fb923c" />
                <ellipse cx="90" cy="117" rx="28" ry="20" fill="#fef3c7" />

                {/* 头部 */}
                <g className="vle-cat-head">
                  {/* 左右猫耳 */}
                  <polygon points="52,66 44,28 76,50" fill="#f97316" />
                  <polygon points="55,60 50,36 70,51" fill="#fed7aa" />
                  <polygon points="128,66 136,28 104,50" fill="#f97316" />
                  <polygon points="125,60 130,36 110,51" fill="#fed7aa" />

                  {/* 脸蛋轮廓 */}
                  <ellipse cx="90" cy="70" rx="44" ry="36" fill="#fb923c" />
                  {/* 橘猫额头虎斑 */}
                  <path
                    d="M82 37 L84 48 M90 35 L90 50 M98 37 L96 48"
                    stroke="#c2410c"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* 番茄专注头带 */}
                  {petState === 'focus' && (
                    <g>
                      <path
                        d="M49 54 Q90 42 131 54 L131 62 Q90 50 49 62 Z"
                        fill="#e11d48"
                      />
                      <circle cx="90" cy="52" r="6" fill="#fef08a" />
                    </g>
                  )}

                  {/* 不同状态的眼睛 */}
                  {petState === 'coding' ? (
                    /* 赛博全息护目镜 */
                    <g>
                      <rect
                        x="54"
                        y="57"
                        width="72"
                        height="20"
                        rx="9"
                        fill="#0f172a"
                        stroke="#38bdf8"
                        strokeWidth="2.5"
                      />
                      <line
                        x1="62"
                        y1="67"
                        x2="82"
                        y2="67"
                        stroke="#22d3ee"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      <line
                        x1="98"
                        y1="67"
                        x2="118"
                        y2="67"
                        stroke="#22d3ee"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </g>
                  ) : petState === 'sleep' ? (
                    /* 弯月闭眼 */
                    <g stroke="#292524" strokeWidth="3.2" fill="none" strokeLinecap="round">
                      <path d="M64 69 Q72 76 80 69" />
                      <path d="M100 69 Q108 76 116 69" />
                    </g>
                  ) : petState === 'happy' ? (
                    /* 星星开心眼 */
                    <g stroke="#292524" strokeWidth="3.2" fill="none" strokeLinecap="round">
                      <path d="M64 70 Q72 60 80 70" />
                      <path d="M100 70 Q108 60 116 70" />
                      <circle cx="58" cy="79" r="5" fill="#fb7185" stroke="none" opacity="0.7" />
                      <circle cx="122" cy="79" r="5" fill="#fb7185" stroke="none" opacity="0.7" />
                    </g>
                  ) : (
                    /* 灵动大眼睛 */
                    <g className="vle-cat-eyes">
                      <circle cx="72" cy="68" r="6.5" fill="#1c1917" />
                      <circle cx="74" cy="65.5" r="2.2" fill="#ffffff" />
                      <circle cx="108" cy="68" r="6.5" fill="#1c1917" />
                      <circle cx="110" cy="65.5" r="2.2" fill="#ffffff" />
                    </g>
                  )}

                  {/* 粉嫩鼻子和嘴巴 */}
                  <polygon points="86,77 94,77 90,82" fill="#f43f5e" />
                  <path
                    d={
                      petState === 'happy'
                        ? 'M81 84 Q90 93 99 84'
                        : 'M82 85 Q86 89 90 84 Q94 89 98 85'
                    }
                    fill="none"
                    stroke="#292524"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {/* 胡须 */}
                  <g stroke="#7c2d12" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
                    <line x1="42" y1="73" x2="56" y2="76" />
                    <line x1="41" y1="81" x2="56" y2="81" />
                    <line x1="138" y1="73" x2="124" y2="76" />
                    <line x1="139" y1="81" x2="124" y2="81" />
                  </g>
                </g>

                {/* 赛博发光项圈 */}
                <path
                  d="M64 100 Q90 110 116 100"
                  fill="none"
                  stroke={PET_STATES[petState].accent}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="90" cy="107" r="4.5" fill="#fef08a" />

                {/* 小爪子（写代码状态时加一个全息迷你键盘） */}
                {petState === 'coding' ? (
                  <g>
                    <rect
                      x="54"
                      y="124"
                      width="72"
                      height="16"
                      rx="4"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth="1.8"
                    />
                    <line x1="62" y1="132" x2="118" y2="132" stroke="#38bdf8" strokeDasharray="5 4" strokeWidth="2.5" />
                    <ellipse cx="68" cy="123" rx="9" ry="6" fill="#fb923c" />
                    <ellipse cx="112" cy="123" rx="9" ry="6" fill="#fb923c" />
                  </g>
                ) : (
                  <g>
                    <ellipse cx="70" cy="134" rx="11" ry="7" fill="#fef3c7" stroke="#f97316" strokeWidth="2" />
                    <ellipse cx="110" cy="134" rx="11" ry="7" fill="#fef3c7" stroke="#f97316" strokeWidth="2" />
                  </g>
                )}
              </svg>
            </div>

            {/* 底部系统 Dock 栏 */}
            <div className="vle-desktop-dock">
              <span className="vle-dock-icon is-gold">AI</span>
              <span className="vle-dock-icon">VS</span>
              <span className="vle-dock-icon">⌘</span>
              <span className="vle-dock-icon is-pet-pin">🐱</span>
              <span className="vle-dock-icon">♪</span>
            </div>
          </div>
        </div>

        {/* 心情/能量条 */}
        <div className="vle-pet-stats">
          <div className="vle-stat-item">
            <Heart size={13} />
            <span>心情值</span>
            <div className="vle-stat-track">
              <div className="vle-stat-fill is-mood" style={{ width: `${mood}%` }} />
            </div>
            <strong>{mood}%</strong>
          </div>
          <div className="vle-stat-item">
            <Sparkles size={13} />
            <span>算力值</span>
            <div className="vle-stat-track">
              <div className="vle-stat-fill is-energy" style={{ width: `${energy}%` }} />
            </div>
            <strong>{energy}%</strong>
          </div>
        </div>

        {/* 5 个互动动作按钮 */}
        <div className="vle-pet-actions">
          <button
            type="button"
            className="vle-pet-act-btn"
            onClick={() =>
              transitionPet(
                'happy',
                'FEED_LATTE',
                '吨吨吨！喝到冰拿铁了，今天绝不掉链子，马上帮你干活 ☕',
                'coffee',
              )
            }
          >
            <Coffee size={13} />
            <span>投喂拿铁 ☕</span>
          </button>
          <button
            type="button"
            className="vle-pet-act-btn"
            onClick={() => transitionPet('coding', 'START_CODING', undefined, 'code')}
          >
            <Laptop size={13} />
            <span>切到写代码模式 💻</span>
          </button>
          <button
            type="button"
            className="vle-pet-act-btn"
            onClick={() =>
              transitionPet(
                'happy',
                'PRAISE_SMART',
                '嘿嘿被夸真聪明啦！尾巴摇成螺旋桨，随时准备输出神仙代码 ✨',
                'sparkle',
              )
            }
          >
            <Sparkles size={13} />
            <span>夸它真聪明 ✨</span>
          </button>
          <button
            type="button"
            className="vle-pet-act-btn"
            onClick={() => transitionPet('focus', 'START_POMODORO', undefined, 'tomato')}
          >
            <Timer size={13} />
            <span>开启 25 分钟番茄钟 🍅</span>
          </button>
          <button
            type="button"
            className="vle-pet-act-btn"
            onClick={() => transitionPet('sleep', 'PET_TO_SLEEP', undefined, 'zzz')}
          >
            <Moon size={13} />
            <span>摸摸头哄睡 💤</span>
          </button>
        </div>
      </div>

      {/* 右栏：实时有限状态机（FSM）图 + 可复制 Vibe Coding 提示词 */}
      <div className="vle-pet-right-col">
        <div className="vle-fsm-card">
          <div className="vle-panel-header">
            <div className="vle-panel-title">
              <Cpu size={15} />
              <span>有限状态机（FSM）实时状态图</span>
            </div>
            <span className="vle-badge vle-badge-gold">{PET_STATES[petState].code}</span>
          </div>

          <div className="vle-fsm-nodes">
            {(Object.keys(PET_STATES) as PetState[]).map((st) => {
              const spec = PET_STATES[st];
              const isActive = petState === st;
              return (
                <button
                  key={st}
                  type="button"
                  className={`vle-fsm-node ${isActive ? 'is-active' : ''}`}
                  style={{ '--node-accent': spec.accent } as React.CSSProperties}
                  onClick={() =>
                    transitionPet(
                      st,
                      `CLICK_${spec.code}`,
                      undefined,
                      st === 'coding'
                        ? 'code'
                        : st === 'happy'
                          ? 'sparkle'
                          : st === 'focus'
                            ? 'tomato'
                            : st === 'sleep'
                              ? 'zzz'
                              : 'none',
                    )
                  }
                >
                  <span className="vle-fsm-code">{spec.code}</span>
                  <span className="vle-fsm-label">{spec.label}</span>
                </button>
              );
            })}
          </div>

          <div className="vle-fsm-trace">
            <span>最近状态跃迁：</span>
            <code>{lastEvent}</code>
          </div>
        </div>

        <div className="vle-prompt-card">
          <div className="vle-panel-header">
            <div className="vle-panel-title">
              <Sparkles size={15} />
              <span>一键复刻透明置顶桌宠 · Vibe Coding 提示词</span>
            </div>
            <button
              type="button"
              className={`vle-btn vle-btn-xs ${copied ? 'vle-btn-emerald' : 'vle-btn-secondary'}`}
              onClick={handleCopyPrompt}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? '已复制提示词' : '复制提示词'}</span>
            </button>
          </div>
          <pre className="vle-prompt-pre">{PET_VIBE_PROMPT}</pre>
        </div>
      </div>
    </div>
  );
};

export const McpPetLab: React.FC<Props> = ({ data }) => {
  return (
    <div className="vle-root">
      <div className="sl-head vle-head-compact">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        </div>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {data.mode === 'didi-mcp' ? <DidiMcpLab /> : <DesktopPetLab />}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};

export default McpPetLab;
