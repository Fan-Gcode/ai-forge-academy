import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  Hand,
  Music,
  Play,
  Sparkles,
  Square,
  Volume2,
  Waves,
} from 'lucide-react';
import type { AirPlayLabSlideData } from '../../engine/types';

interface Props {
  data: AirPlayLabSlideData;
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

type ScaleMode = 'pentatonic' | 'major' | 'cyber';

interface LaserStringDef {
  id: number;
  solfege: string;
  subLabel: string;
  noteName: string;
  freq: number;
  color: string;
}

const SCALE_CONFIGS: Record<
  ScaleMode,
  { label: string; badge: string; strings: LaserStringDef[] }
> = {
  pentatonic: {
    label: '古风五声音阶 · 宫商角徵羽',
    badge: '怎么扫都好听',
    strings: [
      { id: 0, solfege: '1 Do', subLabel: '宫 · C4', noteName: 'C4', freq: 261.63, color: '#fbbf24' },
      { id: 1, solfege: '2 Re', subLabel: '商 · D4', noteName: 'D4', freq: 293.66, color: '#f59e0b' },
      { id: 2, solfege: '3 Mi', subLabel: '角 · E4', noteName: 'E4', freq: 329.63, color: '#fb923c' },
      { id: 3, solfege: '5 Sol', subLabel: '徵 · G4', noteName: 'G4', freq: 392.0, color: '#34d399' },
      { id: 4, solfege: '6 La', subLabel: '羽 · A4', noteName: 'A4', freq: 440.0, color: '#2dd4bf' },
      { id: 5, solfege: "1' Do", subLabel: '高音宫 · C5', noteName: 'C5', freq: 523.25, color: '#38bdf8' },
      { id: 6, solfege: "2' Re", subLabel: '高音商 · D5', noteName: 'D5', freq: 587.33, color: '#818cf8' },
      { id: 7, solfege: "3' Mi", subLabel: '高音角 · E5', noteName: 'E5', freq: 659.25, color: '#c084fc' },
    ],
  },
  major: {
    label: 'C 大调音阶',
    badge: "1 Do ~ 1' 高音 Do",
    strings: [
      { id: 0, solfege: '1 Do', subLabel: 'C4', noteName: 'C4', freq: 261.63, color: '#fbbf24' },
      { id: 1, solfege: '2 Re', subLabel: 'D4', noteName: 'D4', freq: 293.66, color: '#fb923c' },
      { id: 2, solfege: '3 Mi', subLabel: 'E4', noteName: 'E4', freq: 329.63, color: '#f87171' },
      { id: 3, solfege: '4 Fa', subLabel: 'F4', noteName: 'F4', freq: 349.23, color: '#34d399' },
      { id: 4, solfege: '5 Sol', subLabel: 'G4', noteName: 'G4', freq: 392.0, color: '#2dd4bf' },
      { id: 5, solfege: '6 La', subLabel: 'A4', noteName: 'A4', freq: 440.0, color: '#38bdf8' },
      { id: 6, solfege: '7 Si', subLabel: 'B4', noteName: 'B4', freq: 493.88, color: '#818cf8' },
      { id: 7, solfege: "1' Do", subLabel: '高音 Do · C5', noteName: 'C5', freq: 523.25, color: '#e879f9' },
    ],
  },
  cyber: {
    label: '赛博合成器',
    badge: '激光竖琴波',
    strings: [
      { id: 0, solfege: '1 Do', subLabel: 'SYN C4', noteName: 'C4', freq: 261.63, color: '#22d3ee' },
      { id: 1, solfege: '2 Re', subLabel: 'SYN D4', noteName: 'D4', freq: 293.66, color: '#38bdf8' },
      { id: 2, solfege: '3 Mi', subLabel: 'SYN E4', noteName: 'E4', freq: 329.63, color: '#60a5fa' },
      { id: 3, solfege: '4 Fa', subLabel: 'SYN F4', noteName: 'F4', freq: 349.23, color: '#818cf8' },
      { id: 4, solfege: '5 Sol', subLabel: 'SYN G4', noteName: 'G4', freq: 392.0, color: '#a78bfa' },
      { id: 5, solfege: '6 La', subLabel: 'SYN A4', noteName: 'A4', freq: 440.0, color: '#c084fc' },
      { id: 6, solfege: '7 Si', subLabel: 'SYN B4', noteName: 'B4', freq: 493.88, color: '#e879f9' },
      { id: 7, solfege: "1' Do", subLabel: '高音 Do · C5', noteName: 'C5', freq: 523.25, color: '#ffc200' },
    ],
  },
};

/** 《沧海一声笑》五声经典旋律片段（对应 pentatonic 下标 0..7） */
const CANGHAI_MELODY: { idx: number; ms: number }[] = [
  { idx: 4, ms: 340 }, // 6
  { idx: 3, ms: 240 }, // 5
  { idx: 2, ms: 340 }, // 3
  { idx: 1, ms: 340 }, // 2
  { idx: 0, ms: 640 }, // 1
  { idx: 2, ms: 340 }, // 3
  { idx: 1, ms: 240 }, // 2
  { idx: 0, ms: 340 }, // 1
  { idx: 1, ms: 260 }, // 2
  { idx: 2, ms: 560 }, // 3
  { idx: 3, ms: 300 }, // 5
  { idx: 4, ms: 300 }, // 6
  { idx: 5, ms: 360 }, // 1'
  { idx: 4, ms: 260 }, // 6
  { idx: 3, ms: 320 }, // 5
  { idx: 2, ms: 300 }, // 3
  { idx: 1, ms: 560 }, // 2
  { idx: 4, ms: 300 }, // 6
  { idx: 3, ms: 240 }, // 5
  { idx: 2, ms: 300 }, // 3
  { idx: 1, ms: 300 }, // 2
  { idx: 0, ms: 760 }, // 1
];

const VIBE_CV_STEPS = [
  {
    num: '01',
    title: '画面差分抓动态',
    desc: '浏览器调取摄像头后，把前后两帧像素做绝对差值运算，零第三方 AI 模型即可 60FPS 锁定挥手位置。',
  },
  {
    num: '02',
    title: '空间分区映音阶',
    desc: '把画面横向切成 8 条激光琴弦触发区，配合五声音阶映射与冷却防抖，任何手势挥过都不会走音。',
  },
  {
    num: '03',
    title: 'Web Audio 实时发声',
    desc: '无需下载任何 MP3 素材，直接用浏览器原生振荡器 + 低通滤波 + 包络线，在 5 分钟内搓出古筝与赛博竖琴。',
  },
];

function createAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

/** 隔空弹奏交互实验室（Air-Play Laser Harp / Theremin） */
export const AirPlayLab: React.FC<Props> = ({ data }) => {
  const [scaleMode, setScaleMode] = useState<ScaleMode>('pentatonic');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<string>('鼠标/触屏隔空扫弦模式已就绪');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const [activeStrings, setActiveStrings] = useState<Record<number, number>>({});
  const [zoneEnergy, setZoneEnergy] = useState<number[]>(() => Array(8).fill(0));
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 50,
    y: 50,
    visible: false,
  });
  const [lastPlayed, setLastPlayed] = useState<{
    solfege: string;
    noteName: string;
    freq: number;
    source: string;
  }>({
    solfege: '1 Do',
    noteName: '宫 · C4',
    freq: 261.63,
    source: '等待拨弦',
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const scaleModeRef = useRef<ScaleMode>(scaleMode);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const prevFrameRef = useRef<Uint8ClampedArray | null>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const lastTriggerTimeRef = useRef<number[]>(Array(8).fill(0));
  const lastPointerZoneRef = useRef<number>(-1);
  const rippleTimersRef = useRef<Record<number, number>>({});
  const autoTimersRef = useRef<number[]>([]);

  useEffect(() => {
    scaleModeRef.current = scaleMode;
  }, [scaleMode]);

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = createAudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  }, []);

  /** 原生 Web Audio 实时合成古风拨弦 / 电钢竖琴 / 赛博合成器音色 */
  const synthNote = useCallback(
    (freq: number, mode: ScaleMode) => {
      const ctx = ensureAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.connect(ctx.destination);

      if (mode === 'pentatonic') {
        // 古筝/竖琴拨弦质感：主三角波 + 二次谐波正弦 + 低通扫频
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, now);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(freq * 7.5, now);
        filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.4), now + 0.85);
        filter.Q.setValueAtTime(2.6, now);

        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        g1.gain.setValueAtTime(0.24, now);
        g2.gain.setValueAtTime(0.08, now);

        master.gain.setValueAtTime(0.001, now);
        master.gain.linearRampToValueAtTime(0.85, now + 0.012);
        master.gain.exponentialRampToValueAtTime(0.001, now + 1.15);

        osc1.connect(g1);
        osc2.connect(g2);
        g1.connect(filter);
        g2.connect(filter);
        filter.connect(master);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 1.18);
        osc2.stop(now + 1.18);
      } else if (mode === 'major') {
        // 温暖清透铃琴
        const osc = ctx.createOscillator();
        const sub = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        sub.type = 'triangle';
        sub.frequency.setValueAtTime(freq * 3, now);

        const subGain = ctx.createGain();
        subGain.gain.setValueAtTime(0.06, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        master.gain.setValueAtTime(0.001, now);
        master.gain.linearRampToValueAtTime(0.28, now + 0.015);
        master.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

        osc.connect(master);
        sub.connect(subGain);
        subGain.connect(master);

        osc.start(now);
        sub.start(now);
        osc.stop(now + 0.92);
        sub.stop(now + 0.92);
      } else {
        // 赛博双失谐锯齿激光竖琴
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();

        osc1.type = 'sawtooth';
        osc2.type = 'sawtooth';
        osc1.frequency.setValueAtTime(freq, now);
        osc2.frequency.setValueAtTime(freq * 1.006, now);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(freq * 8, now);
        filter.frequency.exponentialRampToValueAtTime(Math.max(300, freq * 1.2), now + 0.65);
        filter.Q.setValueAtTime(5.2, now);

        master.gain.setValueAtTime(0.001, now);
        master.gain.linearRampToValueAtTime(0.16, now + 0.015);
        master.gain.exponentialRampToValueAtTime(0.001, now + 0.72);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(master);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.76);
        osc2.stop(now + 0.76);
      }
    },
    [ensureAudioContext],
  );

  const pluckString = useCallback(
    (idx: number, sourceLabel: string, overrideScale?: ScaleMode) => {
      if (idx < 0 || idx > 7) return;
      const mode = overrideScale ?? scaleModeRef.current;
      const strDef = SCALE_CONFIGS[mode].strings[idx];
      if (!strDef) return;

      synthNote(strDef.freq, mode);

      const stamp = Date.now();
      setActiveStrings((prev) => ({ ...prev, [idx]: stamp }));
      setLastPlayed({
        solfege: strDef.solfege,
        noteName: strDef.subLabel,
        freq: strDef.freq,
        source: sourceLabel,
      });

      if (rippleTimersRef.current[idx]) {
        window.clearTimeout(rippleTimersRef.current[idx]);
      }
      rippleTimersRef.current[idx] = window.setTimeout(() => {
        setActiveStrings((prev) => {
          if (prev[idx] !== stamp) return prev;
          const next = { ...prev };
          delete next[idx];
          return next;
        });
      }, 420);
    },
    [synthNote],
  );

  /** 停止《沧海一声笑》自动演奏 */
  const stopAutoPlay = useCallback(() => {
    autoTimersRef.current.forEach((id) => window.clearTimeout(id));
    autoTimersRef.current = [];
    setIsAutoPlaying(false);
  }, []);

  /** 自动演奏《沧海一声笑》五声片段 */
  const handleToggleAutoPlay = useCallback(() => {
    if (isAutoPlaying) {
      stopAutoPlay();
      return;
    }
    setScaleMode('pentatonic');
    scaleModeRef.current = 'pentatonic';
    setIsAutoPlaying(true);

    let elapsed = 40;
    const timers: number[] = [];
    CANGHAI_MELODY.forEach((step) => {
      const tid = window.setTimeout(() => {
        pluckString(step.idx, '自动演奏《沧海一声笑》', 'pentatonic');
      }, elapsed);
      timers.push(tid);
      elapsed += step.ms;
    });

    const endId = window.setTimeout(() => {
      setIsAutoPlaying(false);
    }, elapsed + 160);
    timers.push(endId);
    autoTimersRef.current = timers;
  }, [isAutoPlaying, stopAutoPlay, pluckString]);

  /** 清理摄像头流与帧差分析循环 */
  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    prevFrameRef.current = null;
    setCameraActive(false);
    setZoneEnergy(Array(8).fill(0));
    setCameraStatus('鼠标/触屏隔空扫弦模式已就绪');
  }, []);

  /** 启动真实摄像头并进行 8 区分帧差动感检测 */
  const handleToggleCamera = useCallback(async () => {
    if (cameraActive) {
      stopCamera();
      return;
    }

    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('当前浏览器不支持摄像头接口，请直接用鼠标或触屏在激光弦上隔空扫弦体验。');
      return;
    }

    try {
      ensureAudioContext();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 320, height: 240, facingMode: 'user' },
      });
      streamRef.current = stream;
      setCameraActive(true);
      setCameraStatus('摄像头已开启 · 挥手穿过任意激光弦即可发声');

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play().catch(() => {
          // 忽略自动播放策略提示
        });
      }

      if (!offscreenCanvasRef.current) {
        const c = document.createElement('canvas');
        c.width = 160;
        c.height = 120;
        offscreenCanvasRef.current = c;
      }

      const canvas = offscreenCanvasRef.current;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      prevFrameRef.current = null;

      let frameCounter = 0;

      const analyzeLoop = () => {
        const v = videoRef.current;
        if (!streamRef.current || !v || !ctx) return;

        if (v.readyState >= 2) {
          // 水平镜像绘制，确保挥手方向与屏幕预览完全一致
          ctx.save();
          ctx.scale(-1, 1);
          ctx.drawImage(v, -160, 0, 160, 120);
          ctx.restore();

          const current = ctx.getImageData(0, 0, 160, 120).data;
          const prev = prevFrameRef.current;

          if (prev && prev.length === current.length) {
            const sums = [0, 0, 0, 0, 0, 0, 0, 0];
            const counts = [0, 0, 0, 0, 0, 0, 0, 0];

            // 隔行隔列采样降低 CPU 占用，依然维持丝滑响应
            for (let y = 8; y < 112; y += 2) {
              for (let x = 0; x < 160; x += 2) {
                const offset = (y * 160 + x) * 4;
                const lumCur =
                  (current[offset] * 3 + current[offset + 1] * 6 + current[offset + 2]) / 10;
                const lumPrev =
                  (prev[offset] * 3 + prev[offset + 1] * 6 + prev[offset + 2]) / 10;
                const diff = Math.abs(lumCur - lumPrev);
                const zone = Math.min(7, Math.floor(x / 20));
                sums[zone] += diff;
                counts[zone] += 1;
              }
            }

            const nowMs = performance.now();
            const energies = sums.map((s, idx) => {
              const avg = counts[idx] > 0 ? s / counts[idx] : 0;
              const normalized = Math.min(100, Math.round(avg * 3.8));
              if (avg > 16.5 && nowMs - lastTriggerTimeRef.current[idx] > 280) {
                lastTriggerTimeRef.current[idx] = nowMs;
                pluckString(idx, '摄像头隔空挥手');
              }
              return normalized;
            });

            frameCounter += 1;
            if (frameCounter % 2 === 0) {
              setZoneEnergy(energies);
            }
          }

          prevFrameRef.current = new Uint8ClampedArray(current);
        }

        rafRef.current = window.requestAnimationFrame(analyzeLoop);
      };

      rafRef.current = window.requestAnimationFrame(analyzeLoop);
    } catch {
      stopCamera();
      setCameraError('未获得摄像头权限或设备无摄像头：已自动保留鼠标/触屏隔空扫弦模式，可立即体验！');
    }
  }, [cameraActive, ensureAudioContext, pluckString, stopCamera]);

  // 组件卸载时彻底释放摄像头、定时器与音频资源
  useEffect(() => {
    const timersMap = rippleTimersRef.current;
    return () => {
      stopAutoPlay();
      stopCamera();
      Object.values(timersMap).forEach((t) => window.clearTimeout(t));
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [stopAutoPlay, stopCamera]);

  const handlePointerEvent = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, isDown: boolean) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      setPointerPos({ x: relX * 100, y: relY * 100, visible: true });

      const zone = Math.min(7, Math.floor(relX * 8));
      const nowMs = performance.now();

      if (isDown) {
        lastPointerZoneRef.current = zone;
        lastTriggerTimeRef.current[zone] = nowMs;
        pluckString(zone, '鼠标/触屏点拨');
      } else if (
        zone !== lastPointerZoneRef.current &&
        nowMs - lastTriggerTimeRef.current[zone] > 120
      ) {
        lastPointerZoneRef.current = zone;
        lastTriggerTimeRef.current[zone] = nowMs;
        pluckString(zone, '鼠标/触屏隔空扫弦');
      }
    },
    [pluckString],
  );

  const currentStrings = SCALE_CONFIGS[scaleMode].strings;

  return (
    <div className="vle-root">
      <div className="sl-head vle-head-compact">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        </div>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {/* 顶部控制栏：音阶音色切换 + 摄像头开关 + 自动演奏演示 */}
      <div className="vle-toolbar">
        <div className="vle-seg-group" role="tablist" aria-label="选择音阶与音色">
          {(Object.keys(SCALE_CONFIGS) as ScaleMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={scaleMode === mode}
              className={`vle-seg-btn ${scaleMode === mode ? 'is-active' : ''}`}
              onClick={() => {
                setScaleMode(mode);
                scaleModeRef.current = mode;
              }}
            >
              <Music size={13} />
              <span>{SCALE_CONFIGS[mode].label}</span>
            </button>
          ))}
        </div>

        <div className="vle-toolbar-actions">
          <button
            type="button"
            className={`vle-btn ${isAutoPlaying ? 'vle-btn-danger' : 'vle-btn-secondary'}`}
            onClick={handleToggleAutoPlay}
          >
            {isAutoPlaying ? <Square size={13} /> : <Play size={13} />}
            <span>{isAutoPlaying ? '停止演奏' : '自动演奏《沧海一声笑》五声片段'}</span>
          </button>

          <button
            type="button"
            className={`vle-btn ${cameraActive ? 'vle-btn-emerald' : 'vle-btn-primary'}`}
            onClick={() => void handleToggleCamera()}
          >
            {cameraActive ? <CameraOff size={14} /> : <Camera size={14} />}
            <span>{cameraActive ? '关闭摄像头' : '开启摄像头隔空挥手'}</span>
          </button>
        </div>
      </div>

      {cameraError && (
        <div className="vle-alert-warn" role="status">
          <Hand size={14} />
          <span>{cameraError}</span>
        </div>
      )}

      {/* 激光竖琴交互主舞台 */}
      <div
        ref={stageRef}
        className={`vle-harp-stage ${cameraActive ? 'is-cam-live' : ''}`}
        onPointerMove={(e) => handlePointerEvent(e, false)}
        onPointerDown={(e) => handlePointerEvent(e, true)}
        onPointerLeave={() => {
          lastPointerZoneRef.current = -1;
          setPointerPos((p) => ({ ...p, visible: false }));
        }}
      >
        {/* 实时镜像摄像头背景（开启时显示） */}
        <video
          ref={videoRef}
          className={`vle-harp-video ${cameraActive ? 'is-visible' : ''}`}
          muted
          playsInline
          autoPlay
        />

        <div className="vle-harp-scrim" />

        {/* 舞台状态与实时音符读数浮层 */}
        <div className="vle-harp-hud">
          <div className="vle-harp-hud-left">
            <span className={`vle-live-dot ${cameraActive ? 'is-emerald' : ''}`} />
            <span className="vle-hud-text">{cameraStatus}</span>
          </div>
          <div className="vle-harp-readout">
            <Volume2 size={14} />
            <strong>{lastPlayed.solfege}</strong>
            <span className="vle-readout-sub">{lastPlayed.noteName}</span>
            <span className="vle-readout-hz">{lastPlayed.freq.toFixed(1)} Hz</span>
            <span className="vle-readout-src">{lastPlayed.source}</span>
          </div>
        </div>

        {/* 隔空光标光球 */}
        {pointerPos.visible && (
          <div
            className="vle-pointer-orb"
            style={{ left: `${pointerPos.x}%`, top: `${pointerPos.y}%` }}
            aria-hidden="true"
          />
        )}

        {/* 8 条竖向发光激光琴弦 */}
        <div className="vle-harp-strings">
          {currentStrings.map((str, idx) => {
            const isPlucked = Boolean(activeStrings[idx]);
            const motionPct = zoneEnergy[idx] ?? 0;
            return (
              <div
                key={str.id}
                className={`vle-string-lane ${isPlucked ? 'is-plucked' : ''}`}
                style={{ '--string-color': str.color } as React.CSSProperties}
              >
                <div className="vle-string-top-tag">{str.solfege}</div>

                <div className="vle-laser-beam">
                  <span className="vle-laser-core" />
                  <span className="vle-laser-glow" />
                  {isPlucked && <span className="vle-laser-ripple" />}
                </div>

                {/* 摄像头模式下的实时帧差能量指示 */}
                {cameraActive && (
                  <div className="vle-motion-meter" title={`动态能量 ${motionPct}%`}>
                    <div
                      className="vle-motion-fill"
                      style={{ height: `${Math.max(8, motionPct)}%` }}
                    />
                  </div>
                )}

                <div className="vle-string-bottom-tag">{str.subLabel}</div>
              </div>
            );
          })}
        </div>

        <div className="vle-harp-hint">
          <Waves size={13} />
          <span>左右滑动鼠标 / 手指直接扫过激光弦发声，或开启摄像头隔空挥手弹奏</span>
        </div>
      </div>

      {/* 3 步原理说明：Vibe Coding 如何 5 分钟做出视觉手势交互应用 */}
      <div className="vle-steps-grid">
        {VIBE_CV_STEPS.map((step) => (
          <div key={step.num} className="vle-step-card">
            <div className="vle-step-head">
              <span className="vle-step-num">{step.num}</span>
              <span className="vle-step-title">{step.title}</span>
              <Sparkles size={13} className="vle-step-ico" />
            </div>
            <p className="vle-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};

export default AirPlayLab;
