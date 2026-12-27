import React, { useEffect, useRef, useState } from 'react';
import { AudioWaveform, Cpu, Mic, Play, Sparkles, Square } from 'lucide-react';
import type { VoiceCloneFlowLabSlideData } from '../../engine/types';

interface Props {
  data: VoiceCloneFlowLabSlideData;
}

function renderHeadline(headline: string, accentWord?: string) {
  if (!accentWord || !headline.includes(accentWord)) return headline;
  const parts = headline.split(accentWord);
  return (
    <>
      {parts[0]}
      <span className="accent">{accentWord}</span>
      {parts.slice(1).join(accentWord)}
    </>
  );
}

type VoiceTierId = 'robot-tts' | 'preset-pro' | 'zero-clone';

interface VoiceTierSpec {
  id: VoiceTierId;
  badge: string;
  title: string;
  tagline: string;
  naturalness: number;
  emotion: number;
  cost: string;
  desc: string;
  useCase: string;
  color: string;
}

const VOICE_TIERS: VoiceTierSpec[] = [
  {
    id: 'robot-tts',
    badge: '第 1 代',
    title: '传统机械朗读 TTS',
    tagline: '单调平直 · 缺乏重音呼吸',
    naturalness: 38,
    emotion: 20,
    cost: '免费 / 极低',
    desc: '按字词拼接发声，停顿生硬、句尾不降调，观众听 3 秒就能立刻识别出「营销号机器音」。',
    useCase: '仅适合导航播报、无障碍读屏、内部测试',
    color: '#9e9b91',
  },
  {
    id: 'preset-pro',
    badge: '第 2 代',
    title: '平台预设精品音色',
    tagline: '播音腔稳重 · 易撞声同质化',
    naturalness: 78,
    emotion: 68,
    cost: '低（剪映 / 豆包内置）',
    desc: '剪映/火山引擎等自带的「温柔解说」「激情带货」官方音色，清晰度高但全网几万人共用同一把嗓子。',
    useCase: '快速起号试水、资讯搬运、无露脸科普',
    color: '#38bdf8',
  },
  {
    id: 'zero-clone',
    badge: '第 3 代 · 推荐',
    title: '零样本声音克隆',
    tagline: '30 秒复刻本音 · 强个人 IP 辨识度',
    naturalness: 95,
    emotion: 92,
    cost: '极低（Fish Audio / 豆包 / 开源）',
    desc: '只需录 30 秒安静干声，AI 提取专属声纹指纹并还原你的换气、顿挫与口头禅节奏，写字即可自动口播。',
    useCase: '个人 IP 口播、课程配音、多语种出海分身',
    color: '#ffc200',
  },
];

const EMOTION_MODES = [
  { id: 'calm', label: '沉稳解说', pitch: '标准基频 1.0×', pace: '语速 0.95×', sample: '「今天我们用 3 分钟，把声音克隆底层逻辑彻底讲透。」' },
  { id: 'excited', label: '热情带货', pitch: '高频上扬 1.12×', pace: '语速 1.15×', sample: '「太省时间了！30 秒干声录完，以后写完稿子直接自动出片！」' },
  { id: 'radio', label: '深夜电台', pitch: '温暖磁沉 0.90×', pace: '语速 0.85×', sample: '「夜深了，把繁琐的剪辑交给 AI，留一点时间给真正的热爱。」' },
];

function createAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

/** AI 声音克隆双步架构流 + 三代 AI 语音声学特征试听对比实验室 */
export const VoiceCloneFlowLab: React.FC<Props> = ({ data }) => {
  const [activeEmo, setActiveEmo] = useState(EMOTION_MODES[0]);
  const [pulseStep, setPulseStep] = useState<1 | 2>(1);
  const [playingTier, setPlayingTier] = useState<VoiceTierId | null>(null);

  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  // 原理模式下自动脉动高亮 Step 1 → Step 2
  useEffect(() => {
    if (data.mode !== 'principle') return;
    const t = window.setInterval(() => {
      setPulseStep((s) => (s === 1 ? 2 : 1));
    }, 2600);
    return () => window.clearInterval(t);
  }, [data.mode]);

  const stopPreview = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlayingTier(null);
  };

  useEffect(() => () => stopPreview(), []);

  /** 用 Web Audio 合成三代 AI 语音的典型声学韵律特征 */
  const toggleVoicePreview = (tier: VoiceTierId) => {
    if (playingTier === tier) {
      stopPreview();
      return;
    }
    stopPreview();

    const ctx = createAudioCtx();
    if (!ctx) return;
    ctxRef.current = ctx;
    setPlayingTier(tier);

    let step = 0;
    const playSyllable = () => {
      if (!ctxRef.current) return;
      const now = ctx.currentTime;

      if (tier === 'robot-tts') {
        // 机械平直等时方波/锯齿音节，无任何语调起伏
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(195, now);
        lp.type = 'bandpass';
        lp.frequency.setValueAtTime(920, now);
        lp.Q.setValueAtTime(4, now);
        g.gain.setValueAtTime(0.08, now);
        g.gain.setValueAtTime(0.08, now + 0.14);
        g.gain.linearRampToValueAtTime(0.001, now + 0.17);
        osc.connect(lp);
        lp.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
      } else if (tier === 'preset-pro') {
        // 播音腔平滑共振峰轮廓
        const contour = [220, 246, 261, 246, 233, 246, 220, 196];
        const osc = ctx.createOscillator();
        const form = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        const f = contour[step % contour.length];
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.linearRampToValueAtTime(f * 1.03, now + 0.16);
        form.type = 'peaking';
        form.frequency.setValueAtTime(1250, now);
        form.gain.setValueAtTime(6, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.11, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(form);
        form.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
      } else {
        // 零样本克隆：温暖谐波 + 轻微自然颤音 + 语调抑扬顿挫
        const contour = [185, 220, 261, 293, 246, 220, 233, 174];
        const f = contour[step % contour.length];
        const carrier = ctx.createOscillator();
        const sub = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();

        carrier.type = 'triangle';
        sub.type = 'sine';
        carrier.frequency.setValueAtTime(f, now);
        carrier.frequency.exponentialRampToValueAtTime(f * (step % 3 === 1 ? 1.08 : 0.96), now + 0.23);
        sub.frequency.setValueAtTime(f * 0.5, now);

        // 自然 5.5Hz 轻微颤音
        lfo.frequency.setValueAtTime(5.5, now);
        lfoGain.gain.setValueAtTime(3.2, now);
        lfo.connect(lfoGain);
        lfoGain.connect(carrier.frequency);

        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1600, now);

        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.11, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.27);

        carrier.connect(lp);
        sub.connect(lp);
        lp.connect(g);
        g.connect(ctx.destination);

        carrier.start(now);
        sub.start(now);
        lfo.start(now);
        carrier.stop(now + 0.28);
        sub.stop(now + 0.28);
        lfo.stop(now + 0.28);
      }

      step += 1;
      if (step >= 10) {
        stopPreview();
      }
    };

    playSyllable();
    timerRef.current = window.setInterval(playSyllable, tier === 'robot-tts' ? 210 : 255);
  };

  const embeddingVec = [0.84, 0.32, 0.91, 0.55, 0.78, 0.42, 0.95, 0.63, 0.71, 0.48, 0.88, 0.66];

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {/* 模式 A：2 步发光架构流程图（严格 minmax(0, ...) 零横向溢出） */}
      {data.mode === 'principle' && (
        <div className="vl-vc-principle">
          <div className="vl-vc-flow">
            {/* Step 1 */}
            <div
              className={`vl-vc-step-card ${pulseStep === 1 ? 'is-glowing' : ''}`}
              onClick={() => setPulseStep(1)}
            >
              <div className="vl-vc-step-head">
                <span className="vl-vc-badge">STEP 01 · 声纹编码</span>
                <Mic size={16} style={{ color: 'var(--gold)' }} />
              </div>
              <h3 className="vl-vc-title">30 秒干声 → 提取声纹指纹 Embedding</h3>
              <p className="vl-vc-desc">
                只需一段安静环境下的 30 秒原声录音，编码器剥离背景杂音，把你的音色厚度、共鸣腔与发声习惯压缩成一串高维「声纹数字身份证」。
              </p>

              <div className="vl-vc-subbox">
                <div className="vl-vc-subbox-label">
                  <AudioWaveform size={13} />
                  <span>提取结果：Speaker Embedding 向量（512 维）</span>
                </div>
                <div className="vl-embed-bars">
                  {embeddingVec.map((val, idx) => (
                    <div key={idx} className="vl-embed-col">
                      <span
                        className="vl-embed-fill"
                        style={{ height: `${Math.round(val * 100)}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="vl-embed-nums">
                  <code>[0.84, -0.32, 0.91, 0.55, …, 0.88]</code>
                  <span>不含具体内容 · 只锁音色</span>
                </div>
              </div>
            </div>

            {/* 中间动态流箭头 */}
            <div className="vl-vc-arrow-col" aria-hidden="true">
              <div className="vl-vc-arrow-line" />
              <div className="vl-vc-arrow-badge">→</div>
            </div>

            {/* Step 2 */}
            <div
              className={`vl-vc-step-card ${pulseStep === 2 ? 'is-glowing' : ''}`}
              onClick={() => setPulseStep(2)}
            >
              <div className="vl-vc-step-head">
                <span className="vl-vc-badge is-jade">STEP 02 · 韵律合成</span>
                <Cpu size={16} style={{ color: 'var(--jade)' }} />
              </div>
              <h3 className="vl-vc-title">文本韵律预测 + 声码器合成任意台词</h3>
              <p className="vl-vc-desc">
                输入任意中英文文案，大模型预测断句停顿、重音与情绪起伏，再结合 Step 1 的声纹指纹，由神经声码器还原成自然逼真的高保真音频。
              </p>

              <div className="vl-vc-subbox">
                <div className="vl-vc-subbox-label">
                  <Sparkles size={13} />
                  <span>切换合成情绪风格（观察韵律参数）</span>
                </div>
                <div className="vl-emo-pill-row">
                  {EMOTION_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`vl-chip-btn ${activeEmo.id === m.id ? 'is-active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveEmo(m);
                        setPulseStep(2);
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="vl-vc-output-quote">{activeEmo.sample}</div>
                <div className="vl-embed-nums">
                  <span>{activeEmo.pitch}</span>
                  <span>{activeEmo.pace} · 48kHz WAV</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 模式 B：3 档 AI 声音对比与 Web Audio 试听 */}
      {data.mode === 'voices' && (
        <div className="vl-voice-grid">
          {VOICE_TIERS.map((tier, idx) => {
            const isPlaying = playingTier === tier.id;
            return (
              <div
                key={tier.id}
                className={`vl-voice-card ${idx === 2 ? 'is-featured' : ''} ${
                  isPlaying ? 'is-playing' : ''
                }`}
              >
                <div className="vl-voice-head">
                  <span className="vl-mini-badge" style={{ borderColor: tier.color, color: tier.color }}>
                    {tier.badge}
                  </span>
                  <span className="vl-voice-cost">{tier.cost}</span>
                </div>
                <h3 className="vl-voice-title">{tier.title}</h3>
                <div className="vl-voice-tag">{tier.tagline}</div>
                <p className="vl-voice-desc">{tier.desc}</p>

                {/* 动态声波模拟条 */}
                <div className="vl-voice-wave" aria-hidden="true">
                  {Array.from({ length: 18 }).map((_, bi) => {
                    const h =
                      tier.id === 'robot-tts'
                        ? 42 + (bi % 2) * 10
                        : tier.id === 'preset-pro'
                        ? 30 + ((bi * 17) % 48)
                        : 18 + Math.round(Math.abs(Math.sin(bi * 0.65)) * 74);
                    return (
                      <span
                        key={bi}
                        className={`vl-bar-col ${isPlaying ? 'is-anim' : ''}`}
                        style={{
                          height: `${h}%`,
                          background: tier.color,
                          animationDelay: `${bi * 0.055}s`,
                        }}
                      />
                    );
                  })}
                </div>

                {/* 自然度 / 情绪指标条 */}
                <div className="vl-voice-meters">
                  <div className="vl-meter-row">
                    <span>听感自然度</span>
                    <div className="vl-meter-track">
                      <i style={{ width: `${tier.naturalness}%`, background: tier.color }} />
                    </div>
                    <strong>{tier.naturalness}%</strong>
                  </div>
                  <div className="vl-meter-row">
                    <span>情绪感染力</span>
                    <div className="vl-meter-track">
                      <i style={{ width: `${tier.emotion}%`, background: tier.color }} />
                    </div>
                    <strong>{tier.emotion}%</strong>
                  </div>
                </div>

                <div className="vl-voice-use">适用：{tier.useCase}</div>

                <button
                  type="button"
                  className={`vl-btn vl-voice-btn ${isPlaying ? 'is-primary' : ''}`}
                  onClick={() => toggleVoicePreview(tier.id)}
                >
                  {isPlaying ? <Square size={13} /> : <Play size={13} />}
                  <span>{isPlaying ? '停止韵律示范' : '试听声学特征'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};
