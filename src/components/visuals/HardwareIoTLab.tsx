import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Music,
  Play,
  Square,
  Copy,
  Check,
  Mic,
  Cpu,
  Cloud,
  Radio,
  Sparkles,
  Wifi,
  Sun,
  GlassWater,
  Hand,
  Zap,
} from 'lucide-react';
import type { HardwareIoTLabSlideData } from '../../engine/types';
import '../../styles/visual-labs-tech.css';

interface Props {
  data: HardwareIoTLabSlideData;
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

// ==========================================
// 模式 1：Vibe Coding Web Audio 手机迷你钢琴
// ==========================================
interface PianoKeyDef {
  note: string;
  label: string;
  keyChar: string;
  freq: number;
  isBlack: boolean;
  /** 黑键在 7 个白键中的相对左偏移百分比 */
  leftPct?: number;
}

const PIANO_KEYS: PianoKeyDef[] = [
  { note: 'C4', label: 'Do', keyChar: 'A', freq: 261.63, isBlack: false },
  { note: 'C#4', label: 'C#', keyChar: 'W', freq: 277.18, isBlack: true, leftPct: 10.2 },
  { note: 'D4', label: 'Re', keyChar: 'S', freq: 293.66, isBlack: false },
  { note: 'D#4', label: 'D#', keyChar: 'E', freq: 311.13, isBlack: true, leftPct: 24.5 },
  { note: 'E4', label: 'Mi', keyChar: 'D', freq: 329.63, isBlack: false },
  { note: 'F4', label: 'Fa', keyChar: 'F', freq: 349.23, isBlack: false },
  { note: 'F#4', label: 'F#', keyChar: 'T', freq: 369.99, isBlack: true, leftPct: 53.0 },
  { note: 'G4', label: 'Sol', keyChar: 'G', freq: 392.0, isBlack: false },
  { note: 'G#4', label: 'G#', keyChar: 'Y', freq: 415.3, isBlack: true, leftPct: 67.3 },
  { note: 'A4', label: 'La', keyChar: 'H', freq: 440.0, isBlack: false },
  { note: 'A#4', label: 'A#', keyChar: 'U', freq: 466.16, isBlack: true, leftPct: 81.6 },
  { note: 'B4', label: 'Si', keyChar: 'J', freq: 493.88, isBlack: false },
];

const WHITE_KEYS = PIANO_KEYS.filter((k) => !k.isBlack);
const BLACK_KEYS = PIANO_KEYS.filter((k) => k.isBlack);

const TWINKLE_MELODY: { note: string; durationMs: number }[] = [
  { note: 'C4', durationMs: 360 },
  { note: 'C4', durationMs: 360 },
  { note: 'G4', durationMs: 360 },
  { note: 'G4', durationMs: 360 },
  { note: 'A4', durationMs: 360 },
  { note: 'A4', durationMs: 360 },
  { note: 'G4', durationMs: 680 },
  { note: 'F4', durationMs: 360 },
  { note: 'F4', durationMs: 360 },
  { note: 'E4', durationMs: 360 },
  { note: 'E4', durationMs: 360 },
  { note: 'D4', durationMs: 360 },
  { note: 'D4', durationMs: 360 },
  { note: 'C4', durationMs: 720 },
];

type SynthVoice = 'epiano' | 'musicbox' | 'retro';

const VIBE_PROMPTS = [
  {
    step: '01 定外观',
    text: '帮我做一个黑金质感的手机端迷你钢琴网页，屏幕里放一套从 C4 到 B4 的 12 键钢琴，黑键悬浮在白键上方。',
  },
  {
    step: '02 定声音',
    text: '不要找外部 MP3 音频文件，直接用浏览器自带的 Web Audio API 振荡器加柔和 ADSR 包络实时合成电钢音色。',
  },
  {
    step: '03 定手感',
    text: '同时支持鼠标点击、触屏按压和电脑键盘 A-J 弹奏，按下琴键要有金色高亮反馈和跳动的频谱柱。',
  },
  {
    step: '04 加演示',
    text: '再加一个「自动演示《小星星》」按钮，按节拍自动点亮对应琴键，方便我发给朋友直接点开玩。',
  },
];

const BAR_COUNT = 16;

const PianoVibeLab: React.FC = () => {
  const [activeNotes, setActiveNotes] = useState<Record<string, boolean>>({});
  const [lastNote, setLastNote] = useState<string>('C4 · 261.6 Hz');
  const [voice, setVoice] = useState<SynthVoice>('epiano');
  const [isDemoPlaying, setIsDemoPlaying] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [bars, setBars] = useState<number[]>(() => Array.from({ length: BAR_COUNT }, () => 12));

  const audioCtxRef = useRef<AudioContext | null>(null);
  const demoTimersRef = useRef<number[]>([]);
  const decayTimerRef = useRef<number | null>(null);
  const voiceRef = useRef<SynthVoice>(voice);
  voiceRef.current = voice;

  const ensureAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  // 触发实时频谱跳动与柔和衰减
  const pulseSpectrum = useCallback((freq: number) => {
    const centerIdx = Math.min(
      BAR_COUNT - 1,
      Math.max(0, Math.round(((freq - 240) / 280) * (BAR_COUNT - 1))),
    );
    const nextBars = Array.from({ length: BAR_COUNT }, (_, idx) => {
      const dist = Math.abs(idx - centerIdx);
      const peak = Math.max(14, 96 - dist * 16 + ((idx * 17) % 15));
      return Math.min(100, peak);
    });
    setBars(nextBars);

    if (decayTimerRef.current !== null) {
      window.clearTimeout(decayTimerRef.current);
    }
    decayTimerRef.current = window.setTimeout(() => {
      setBars(Array.from({ length: BAR_COUNT }, (_, idx) => 10 + ((idx * 7) % 10)));
    }, 340);
  }, []);

  // Web Audio API 真实合成发声
  const playNote = useCallback(
    (keyDef: PianoKeyDef, holdMs = 340) => {
      try {
        const ctx = ensureAudioCtx();
        const now = ctx.currentTime;
        const currentVoice = voiceRef.current;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        if (currentVoice === 'epiano') {
          osc1.type = 'triangle';
          osc2.type = 'sine';
          osc1.frequency.setValueAtTime(keyDef.freq, now);
          osc2.frequency.setValueAtTime(keyDef.freq * 2, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(2200, now);
        } else if (currentVoice === 'musicbox') {
          osc1.type = 'sine';
          osc2.type = 'triangle';
          osc1.frequency.setValueAtTime(keyDef.freq * 2, now);
          osc2.frequency.setValueAtTime(keyDef.freq * 4, now);
          filter.type = 'highpass';
          filter.frequency.setValueAtTime(320, now);
        } else {
          osc1.type = 'square';
          osc2.type = 'sawtooth';
          osc1.frequency.setValueAtTime(keyDef.freq, now);
          osc2.frequency.setValueAtTime(keyDef.freq * 0.5, now);
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1400, now);
        }

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(currentVoice === 'retro' ? 0.14 : 0.24, now);

        // ADSR 包络
        const peakLevel = currentVoice === 'retro' ? 0.16 : 0.28;
        const durSec = holdMs / 1000;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peakLevel, now + 0.016);
        gain.gain.exponentialRampToValueAtTime(peakLevel * 0.48, now + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.28);

        osc1.connect(filter);
        osc2.connect(subGain);
        subGain.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + durSec + 0.32);
        osc2.stop(now + durSec + 0.32);
      } catch {
        // 浏览器策略限制时仍保留视觉反馈
      }

      setLastNote(`${keyDef.note} (${keyDef.label}) · ${keyDef.freq.toFixed(1)} Hz`);
      pulseSpectrum(keyDef.freq);
      setActiveNotes((prev) => ({ ...prev, [keyDef.note]: true }));
      window.setTimeout(() => {
        setActiveNotes((prev) => ({ ...prev, [keyDef.note]: false }));
      }, Math.max(160, holdMs - 40));
    },
    [ensureAudioCtx, pulseSpectrum],
  );

  // 停止《小星星》演示
  const stopDemo = useCallback(() => {
    demoTimersRef.current.forEach((id) => window.clearTimeout(id));
    demoTimersRef.current = [];
    setIsDemoPlaying(false);
  }, []);

  // 自动演示《小星星》片段
  const toggleDemo = () => {
    if (isDemoPlaying) {
      stopDemo();
      return;
    }
    stopDemo();
    setIsDemoPlaying(true);

    let offset = 40;
    TWINKLE_MELODY.forEach((item) => {
      const t = window.setTimeout(() => {
        const keyDef = PIANO_KEYS.find((k) => k.note === item.note);
        if (keyDef) playNote(keyDef, item.durationMs);
      }, offset);
      demoTimersRef.current.push(t);
      offset += item.durationMs;
    });

    const endTimer = window.setTimeout(() => {
      setIsDemoPlaying(false);
      demoTimersRef.current = [];
    }, offset + 120);
    demoTimersRef.current.push(endTimer);
  };

  // 电脑键盘弹奏支持（A W S E D F T G Y H U J）
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const ch = e.key.toUpperCase();
      const matched = PIANO_KEYS.find((k) => k.keyChar === ch);
      if (matched) {
        playNote(matched, 320);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      stopDemo();
      if (decayTimerRef.current !== null) window.clearTimeout(decayTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, [playNote, stopDemo]);

  const handleCopyPrompt = () => {
    const fullText = VIBE_PROMPTS.map((p) => p.text).join('\n');
    if (navigator.clipboard) {
      void navigator.clipboard.writeText(fullText);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="vlt-piano-layout">
      {/* 左侧：黑金手机外壳里的迷你钢琴 */}
      <div className="vlt-phone-stage">
        <div className="vlt-phone-frame">
          <div className="vlt-phone-notch" />
          <div className="vlt-phone-statusbar">
            <span>21:08</span>
            <span>Web Audio · 0 延迟</span>
          </div>

          <div className="vlt-phone-app-head">
            <div>
              <div className="vlt-phone-app-title">
                <Music size={14} /> 口袋合成器 MiniSynth
              </div>
              <div className="vlt-phone-note-readout">{lastNote}</div>
            </div>
            <button
              type="button"
              className={`vlt-demo-btn ${isDemoPlaying ? 'is-playing' : ''}`}
              onClick={toggleDemo}
            >
              {isDemoPlaying ? <Square size={12} /> : <Play size={12} />}
              <span>{isDemoPlaying ? '停止演示' : '自动演示《小星星》'}</span>
            </button>
          </div>

          {/* 音色切换胶囊 */}
          <div className="vlt-voice-pills">
            {(
              [
                { id: 'epiano', label: '温暖电钢' },
                { id: 'musicbox', label: '清脆八音盒' },
                { id: 'retro', label: '复古芯片' },
              ] as const
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                className={`vlt-voice-pill ${voice === v.id ? 'is-active' : ''}`}
                onClick={() => setVoice(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>

          {/* 实时动态音频频谱条 */}
          <div className="vlt-spectrum-box" aria-hidden="true">
            {bars.map((h, i) => (
              <span
                key={i}
                className="vlt-spectrum-bar"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          {/* 12 键可演奏钢琴区 */}
          <div className="vlt-piano-bed">
            <div className="vlt-white-keys">
              {WHITE_KEYS.map((k) => {
                const pressed = Boolean(activeNotes[k.note]);
                return (
                  <button
                    key={k.note}
                    type="button"
                    className={`vlt-white-key ${pressed ? 'is-pressed' : ''}`}
                    onPointerDown={() => playNote(k, 360)}
                  >
                    <span className="vlt-key-kbd">{k.keyChar}</span>
                    <span className="vlt-key-note">{k.note}</span>
                  </button>
                );
              })}
            </div>

            {BLACK_KEYS.map((k) => {
              const pressed = Boolean(activeNotes[k.note]);
              return (
                <button
                  key={k.note}
                  type="button"
                  className={`vlt-black-key ${pressed ? 'is-pressed' : ''}`}
                  style={{ left: `${k.leftPct}%` }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    playNote(k, 340);
                  }}
                >
                  <span className="vlt-bkey-kbd">{k.keyChar}</span>
                </button>
              );
            })}
          </div>

          <div className="vlt-phone-footer-hint">
            支持鼠标点击 / 触屏按压 / 电脑键盘 A W S E D F T G Y H U J 实时弹奏
          </div>
        </div>
      </div>

      {/* 右侧：4 句自然语言 Vibe Coding 提示词拆解 */}
      <div className="vlt-vibe-panel">
        <div className="vlt-vibe-head">
          <div>
            <div className="vlt-gen-kicker">Vibe Coding 实战配方</div>
            <h3 className="vlt-gen-title">只用 4 句大白话，3 分钟造出可玩网页 App</h3>
          </div>
          <button type="button" className="vlt-btn vlt-btn-secondary" onClick={handleCopyPrompt}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? '已复制提示词' : '复制 4 句提示词'}</span>
          </button>
        </div>

        <div className="vlt-vibe-steps">
          {VIBE_PROMPTS.map((item) => (
            <div key={item.step} className="vlt-vibe-step-card">
              <span className="vlt-vibe-badge">{item.step}</span>
              <p className="vlt-vibe-text">“{item.text}”</p>
            </div>
          ))}
        </div>

        <div className="vlt-vibe-takeaway">
          <Sparkles size={15} />
          <div>
            <strong>为什么零基础也能做出来？</strong>
            <p>
              你不需要背会 Web Audio API 或 CSS 定位公式，只要把「想要的外观、声音反馈、操作方式」用自然语言说清，AI 编程助手就能直接写出完整可运行的前端代码。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 模式 2：ESP32 物联网 + 云端语音大模型连线实验室
// ==========================================
interface VoiceCommandPreset {
  id: string;
  label: string;
  spoken: string;
  icon: React.ReactNode;
  rgbHex: string;
  rgbMode: 'solid' | 'neon';
  rgbName: string;
  servoDeg: number;
  servoWave?: boolean;
  oledLine1: string;
  oledLine2: string;
  intentSummary: string;
  activePins: string[];
  payload: Record<string, unknown>;
}

const VOICE_COMMANDS: VoiceCommandPreset[] = [
  {
    id: 'sunset',
    label: '“调成日落暖黄补光”',
    spoken: '小智小智，把桌灯调成日落暖黄补光！',
    icon: <Sun size={14} />,
    rgbHex: '#ff8c2b',
    rgbMode: 'solid',
    rgbName: '2800K 日落暖黄',
    servoDeg: 45,
    oledLine1: 'SUNSET 2800K',
    oledLine2: '暖黄柔光已开启',
    intentSummary: '识别为【灯光氛围控制】→ 映射暖橘色 RGB + 灯头微倾 45°',
    activePins: ['GPIO4 (RGB)', 'GPIO12 (PWM)', 'GPIO21 (OLED)'],
    payload: {
      intent: 'light_scene',
      rgb: { r: 255, g: 140, b: 43, mode: 'solid', brightness: 85 },
      servo_deg: 45,
      oled: 'SUNSET 2800K / 暖黄柔光已开启',
    },
  },
  {
    id: 'drink',
    label: '“推荐一杯清爽无酒精特调”',
    spoken: '小智，推荐一杯适合夏天的清爽无酒精特调。',
    icon: <GlassWater size={14} />,
    rgbHex: '#34d399',
    rgbMode: 'solid',
    rgbName: '薄荷青柠绿',
    servoDeg: 90,
    oledLine1: '青柠薄荷特调',
    oledLine2: '苏打水+青柠+冰块',
    intentSummary: '识别为【知识问答 + 氛围联动】→ 生成食谱并切换清爽绿光',
    activePins: ['GPIO4 (RGB)', 'GPIO12 (PWM)', 'GPIO21 (OLED)'],
    payload: {
      intent: 'qa_cocktail',
      reply: '推荐青柠薄荷莫吉托（无酒精）：苏打水 + 半颗青柠 + 鲜薄荷 + 满杯冰',
      rgb: { r: 52, g: 211, b: 153, mode: 'solid', brightness: 78 },
      servo_deg: 90,
      oled: '青柠薄荷特调 / 苏打+青柠+冰',
    },
  },
  {
    id: 'wave',
    label: '“向右挥手跟观众打招呼”',
    spoken: '快向右挥挥手，跟直播间的观众打个招呼！',
    icon: <Hand size={14} />,
    rgbHex: '#ffc200',
    rgbMode: 'solid',
    rgbName: '鎏金欢呼黄',
    servoDeg: 150,
    servoWave: true,
    oledLine1: 'HELLO EVERYONE!',
    oledLine2: '欢迎来到 AI 实战营',
    intentSummary: '识别为【物理舵机动作】→ 驱动 GPIO12 输出往复挥手 PWM 脉冲',
    activePins: ['GPIO12 (PWM)', 'GPIO4 (RGB)', 'GPIO21 (OLED)'],
    payload: {
      intent: 'servo_gesture',
      gesture: 'wave_right',
      servo_sequence: [125, 165, 125, 155],
      rgb: { r: 255, g: 194, b: 0, mode: 'solid', brightness: 92 },
      oled: 'HELLO EVERYONE! / 欢迎来到实战营',
    },
  },
  {
    id: 'neon',
    label: '“开启霓虹律动闪光灯”',
    spoken: '气氛搞起来，开启赛博霓虹律动闪光灯！',
    icon: <Zap size={14} />,
    rgbHex: '#d946ef',
    rgbMode: 'neon',
    rgbName: '赛博霓虹律动',
    servoDeg: 135,
    oledLine1: 'CYBER NEON FX',
    oledLine2: 'BPM 124 律动灯效',
    intentSummary: '识别为【动态灯效模式】→ 下发 WS2812 彩虹呼吸序列指令',
    activePins: ['GPIO4 (RGB)', 'GPIO12 (PWM)', 'GPIO21 (OLED)'],
    payload: {
      intent: 'light_fx',
      rgb: { mode: 'neon_rainbow_pulse', bpm: 124, brightness: 100 },
      servo_deg: 135,
      oled: 'CYBER NEON FX / BPM 124 律动中',
    },
  },
];

type SignalStage = 'idle' | 'mic' | 'esp_up' | 'cloud' | 'esp_down' | 'act';

const Esp32IoTLab: React.FC = () => {
  const [selectedCmd, setSelectedCmd] = useState<VoiceCommandPreset>(VOICE_COMMANDS[0]);
  const [appliedCmd, setAppliedCmd] = useState<VoiceCommandPreset>(VOICE_COMMANDS[0]);
  const [stage, setStage] = useState<SignalStage>('act');
  const [servoAngle, setServoAngle] = useState<number>(VOICE_COMMANDS[0].servoDeg);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const triggerCommand = (cmd: VoiceCommandPreset) => {
    clearTimers();
    setSelectedCmd(cmd);
    setStage('mic');

    timersRef.current.push(window.setTimeout(() => setStage('esp_up'), 320));
    timersRef.current.push(window.setTimeout(() => setStage('cloud'), 760));
    timersRef.current.push(window.setTimeout(() => setStage('esp_down'), 1280));
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('act');
        setAppliedCmd(cmd);
        if (cmd.servoWave) {
          // 连续挥手动作序列
          setServoAngle(125);
          timersRef.current.push(window.setTimeout(() => setServoAngle(168), 260));
          timersRef.current.push(window.setTimeout(() => setServoAngle(125), 540));
          timersRef.current.push(window.setTimeout(() => setServoAngle(155), 820));
        } else {
          setServoAngle(cmd.servoDeg);
        }
      }, 1720),
    );
  };

  const stageStatusText: Record<SignalStage, string> = {
    idle: '等待唤醒词输入',
    mic: '① 麦克风采集语音流（PCM 16kHz）',
    esp_up: '② ESP32-S3 通过 Wi-Fi 上传云端',
    cloud: '③ 云端大模型解析自然语言 → 生成 JSON 指令',
    esp_down: '④ ESP32 收到 JSON → 驱动 GPIO 引脚电平',
    act: '⑤ 物理执行器已实时响应！',
  };

  const isPacketMoving = stage !== 'idle' && stage !== 'act';

  return (
    <div className="vlt-iot-wrap">
      {/* 顶部：4 个语音指令按钮 */}
      <div className="vlt-iot-cmd-bar">
        <span className="vlt-iot-cmd-label">
          <Mic size={14} /> 点击发送语音指令：
        </span>
        <div className="vlt-iot-cmd-list">
          {VOICE_COMMANDS.map((cmd) => (
            <button
              key={cmd.id}
              type="button"
              className={`vlt-cmd-btn ${selectedCmd.id === cmd.id ? 'is-active' : ''}`}
              onClick={() => triggerCommand(cmd)}
            >
              {cmd.icon}
              <span>{cmd.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 信号链路状态横幅 */}
      <div className={`vlt-signal-banner ${isPacketMoving ? 'is-busy' : 'is-done'}`}>
        <Radio size={14} className={isPacketMoving ? 'vlt-spin-slow' : ''} />
        <span>当前信号状态：{stageStatusText[stage]}</span>
      </div>

      {/* 中央 4 模块连线工作台 */}
      <div className="vlt-iot-workbench">
        {/* 节点 1：语音输入 */}
        <div className={`vlt-iot-node ${stage === 'mic' ? 'is-lit' : ''}`}>
          <div className="vlt-iot-node-head">
            <span className="vlt-iot-step">01</span>
            <Mic size={15} />
            <span>语音输入</span>
          </div>
          <div className="vlt-mic-bubble">“{selectedCmd.spoken}”</div>
          <div className="vlt-wave-bars" aria-hidden="true">
            {[28, 64, 92, 52, 84, 40, 74, 34].map((h, idx) => (
              <span
                key={idx}
                className={`vlt-wave-bar ${stage === 'mic' ? 'is-live' : ''}`}
                style={{ height: `${stage === 'mic' ? h : 22}%` }}
              />
            ))}
          </div>
          <div className="vlt-iot-foot">唤醒词 + I2S 麦克风模块</div>
        </div>

        {/* SVG 连线 1→2 */}
        <div className="vlt-wire-slot" aria-hidden="true">
          <svg viewBox="0 0 60 36" className="vlt-wire-svg">
            <line x1="2" y1="18" x2="58" y2="18" className="vlt-wire-base" />
            {(stage === 'mic' || stage === 'esp_up') && (
              <circle r="4.5" cy="18" className="vlt-wire-packet">
                <animate attributeName="cx" from="4" to="56" dur="0.45s" repeatCount="indefinite" />
              </circle>
            )}
          </svg>
          <span className="vlt-wire-tag">音频流</span>
        </div>

        {/* 节点 2：ESP32-S3 主控板 */}
        <div
          className={`vlt-iot-node vlt-esp-board ${
            stage === 'esp_up' || stage === 'esp_down' ? 'is-lit' : ''
          }`}
        >
          <div className="vlt-iot-node-head">
            <span className="vlt-iot-step">02</span>
            <Cpu size={15} />
            <span>ESP32-S3 主控板</span>
          </div>
          <div className="vlt-chip-visual">
            <div className="vlt-chip-core">
              <Wifi size={14} />
              <span>ESP32-S3</span>
              <small>Wi-Fi / 240MHz</small>
            </div>
            <div className="vlt-gpio-list">
              {['GPIO4 (RGB)', 'GPIO12 (PWM)', 'GPIO21 (OLED)'].map((pin) => {
                const active = stage === 'esp_down' || stage === 'act';
                return (
                  <div key={pin} className={`vlt-gpio-pin ${active ? 'is-on' : ''}`}>
                    <span className="vlt-pin-led" />
                    <span>{pin}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="vlt-iot-foot">开发板成本约 ¥25 · 联网+驱动引脚</div>
        </div>

        {/* SVG 连线 2↔3（双向上云+下发 JSON） */}
        <div className="vlt-wire-slot" aria-hidden="true">
          <svg viewBox="0 0 60 36" className="vlt-wire-svg">
            <line x1="2" y1="12" x2="58" y2="12" className="vlt-wire-base" />
            <line x1="2" y1="24" x2="58" y2="24" className="vlt-wire-base" />
            {stage === 'esp_up' && (
              <circle r="4" cy="12" className="vlt-wire-packet">
                <animate attributeName="cx" from="4" to="56" dur="0.45s" repeatCount="indefinite" />
              </circle>
            )}
            {stage === 'esp_down' && (
              <circle r="4" cy="24" className="vlt-wire-packet is-cyan">
                <animate attributeName="cx" from="56" to="4" dur="0.45s" repeatCount="indefinite" />
              </circle>
            )}
          </svg>
          <span className="vlt-wire-tag">Wi-Fi</span>
        </div>

        {/* 节点 3：云端大模型大脑 */}
        <div className={`vlt-iot-node ${stage === 'cloud' ? 'is-lit' : ''}`}>
          <div className="vlt-iot-node-head">
            <span className="vlt-iot-step">03</span>
            <Cloud size={15} />
            <span>云端大模型大脑</span>
          </div>
          <div className="vlt-cloud-model-tag">豆包 / DeepSeek 意图解析</div>
          <p className="vlt-cloud-desc">{selectedCmd.intentSummary}</p>
          <div className="vlt-iot-foot">听懂人话 → 输出严格 JSON 硬件指令</div>
        </div>

        {/* SVG 连线 3→4 */}
        <div className="vlt-wire-slot" aria-hidden="true">
          <svg viewBox="0 0 60 36" className="vlt-wire-svg">
            <line x1="2" y1="18" x2="58" y2="18" className="vlt-wire-base" />
            {(stage === 'esp_down' || stage === 'act') && (
              <circle r="4.5" cy="18" className="vlt-wire-packet is-jade">
                <animate
                  attributeName="cx"
                  from="4"
                  to="56"
                  dur={stage === 'act' ? '1.6s' : '0.45s'}
                  repeatCount="indefinite"
                />
              </circle>
            )}
          </svg>
          <span className="vlt-wire-tag">GPIO 脉冲</span>
        </div>

        {/* 节点 4：物理执行器集群 */}
        <div className={`vlt-iot-node vlt-actuator-node ${stage === 'act' ? 'is-lit' : ''}`}>
          <div className="vlt-iot-node-head">
            <span className="vlt-iot-step">04</span>
            <Sparkles size={15} />
            <span>物理执行器集群</span>
          </div>

          <div className="vlt-actuators-row">
            {/* RGB 补光灯环 */}
            <div className="vlt-act-unit">
              <div
                className={`vlt-rgb-ring ${appliedCmd.rgbMode === 'neon' ? 'is-neon' : ''}`}
                style={
                  {
                    '--ring-color': appliedCmd.rgbHex,
                  } as React.CSSProperties
                }
              >
                <span className="vlt-rgb-core" />
              </div>
              <div className="vlt-act-caption">{appliedCmd.rgbName}</div>
            </div>

            {/* 舵机角度表 */}
            <div className="vlt-act-unit">
              <div className="vlt-servo-dial">
                <svg viewBox="0 0 80 50" className="vlt-servo-svg">
                  <path
                    d="M 10 44 A 30 30 0 0 1 70 44"
                    fill="none"
                    stroke="var(--line-strong)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <g
                    style={{
                      transformOrigin: '40px 44px',
                      transform: `rotate(${servoAngle - 90}deg)`,
                      transition: 'transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    <line
                      x1="40"
                      y1="44"
                      x2="40"
                      y2="14"
                      stroke="var(--gold)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <circle cx="40" cy="44" r="4.5" fill="var(--gold)" />
                  </g>
                </svg>
              </div>
              <div className="vlt-act-caption">舵机：{servoAngle}°</div>
            </div>
          </div>

          {/* 迷你 OLED 双色屏 */}
          <div className="vlt-oled-screen">
            <div className="vlt-oled-top">{appliedCmd.oledLine1}</div>
            <div className="vlt-oled-sub">{appliedCmd.oledLine2}</div>
          </div>
        </div>
      </div>

      {/* 底部实时 JSON 载荷监视器 */}
      <div className="vlt-payload-bar">
        <div className="vlt-payload-label">云端返回 JSON 指令载荷</div>
        <pre className="vlt-payload-pre">
          {JSON.stringify(selectedCmd.payload, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export const HardwareIoTLab: React.FC<Props> = ({ data }) => {
  return (
    <div className="vlt-root">
      <div className="sl-head vlt-head-compact">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        </div>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {data.mode === 'piano' ? <PianoVibeLab /> : <Esp32IoTLab />}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};

export default HardwareIoTLab;
