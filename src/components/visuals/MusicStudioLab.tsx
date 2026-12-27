import React, { useEffect, useRef, useState } from 'react';
import { Music2, Play, Square, Volume2 } from 'lucide-react';
import type { MusicStudioLabSlideData } from '../../engine/types';

interface Props {
  data: MusicStudioLabSlideData;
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

type EraId = 'midi' | 'daw' | 'algo' | 'suno';

interface EraSpec {
  id: EraId;
  year: string;
  title: string;
  subtitle: string;
  tech: string;
  desc: string;
  color: string;
}

const ERAS: EraSpec[] = [
  {
    id: 'midi',
    year: '1980s',
    title: 'MIDI 电子指令时代',
    subtitle: '红白机方波 / 硬件合成器',
    tech: '音符事件序列',
    desc: '音乐被编码为「音高 + 时值」指令，机器只能播放单薄的方波与三角波，像 8-bit 电子游戏原声。',
    color: '#f59e0b',
  },
  {
    id: 'daw',
    year: '2000s',
    title: 'DAW 数字编曲工作站',
    subtitle: 'Logic / Cubase / 采样音源库',
    tech: '多轨采样 + 效果链',
    desc: '电脑能挂接真实钢琴与鼓组采样，但仍需要专业编曲师逐轨弹奏、修音、混音数天才能出成品。',
    color: '#38bdf8',
  },
  {
    id: 'algo',
    year: '2020',
    title: '音频算法拼接期',
    subtitle: '早期 AI 伴奏 / Loop 生成',
    tech: '小节循环与滤波',
    desc: '算法可以自动生成背景节奏和短循环，但缺乏真实人声情绪起伏，更像循环播放的电子 BGM。',
    color: '#a855f7',
  },
  {
    id: 'suno',
    year: '2024–2026',
    title: 'Suno 全轨端到端生成',
    subtitle: '人声 + 乐器 + 混音 30 秒直出',
    tech: '音频大模型 Token 生成',
    desc: '输入几句中文歌词和风格词，直接端到端生成广播级主唱、和声、吉他、贝斯与鼓组完整歌曲。',
    color: '#38c98a',
  },
];

type StemId = 'vocals' | 'guitar' | 'drums' | 'bass';

interface StemSpec {
  id: StemId;
  zh: string;
  en: string;
  color: string;
  role: string;
}

const STEMS: StemSpec[] = [
  { id: 'vocals', zh: '人声主旋律', en: 'Vocals', color: '#ffc200', role: '承载歌词与情绪记忆点' },
  { id: 'guitar', zh: '分解吉他', en: 'Guitar', color: '#38bdf8', role: '编织和弦色彩与空气感' },
  { id: 'drums', zh: '律动鼓组', en: 'Drums', color: '#f43f5e', role: '驱动节拍与副歌爆发力' },
  { id: 'bass', zh: '暖厚贝斯', en: 'Bass', color: '#38c98a', role: '锚定低频根音与厚重质感' },
];

function createAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

/** AI 音乐演进史合成器 + 4 轨真实 Web Audio 分轨混音台 */
export const MusicStudioLab: React.FC<Props> = ({ data }) => {
  // History 模式状态
  const [playingEra, setPlayingEra] = useState<EraId | null>(null);
  const eraTimerRef = useRef<number | null>(null);
  const eraCtxRef = useRef<AudioContext | null>(null);

  // Stems 模式状态
  const [mixerPlaying, setMixerPlaying] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [muted, setMuted] = useState<Record<StemId, boolean>>({
    vocals: false,
    guitar: false,
    drums: false,
    bass: false,
  });
  const [solo, setSolo] = useState<Record<StemId, boolean>>({
    vocals: false,
    guitar: false,
    drums: false,
    bass: false,
  });

  const mixerCtxRef = useRef<AudioContext | null>(null);
  const mixerTimerRef = useRef<number | null>(null);
  const mutedRef = useRef(muted);
  const soloRef = useRef(solo);
  mutedRef.current = muted;
  soloRef.current = solo;

  const stopEraAudio = () => {
    if (eraTimerRef.current !== null) {
      window.clearInterval(eraTimerRef.current);
      eraTimerRef.current = null;
    }
    if (eraCtxRef.current) {
      eraCtxRef.current.close().catch(() => {});
      eraCtxRef.current = null;
    }
    setPlayingEra(null);
  };

  const stopMixerAudio = () => {
    if (mixerTimerRef.current !== null) {
      window.clearInterval(mixerTimerRef.current);
      mixerTimerRef.current = null;
    }
    if (mixerCtxRef.current) {
      mixerCtxRef.current.close().catch(() => {});
      mixerCtxRef.current = null;
    }
    setMixerPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopEraAudio();
      stopMixerAudio();
    };
  }, []);

  /** 播放四个不同时代的程序化 Web Audio 示范音色 */
  const toggleEraDemo = (era: EraId) => {
    if (playingEra === era) {
      stopEraAudio();
      return;
    }
    stopEraAudio();

    const ctx = createAudioCtx();
    if (!ctx) return;
    eraCtxRef.current = ctx;
    setPlayingEra(era);

    let step = 0;
    const playStep = () => {
      if (!eraCtxRef.current) return;
      const now = ctx.currentTime;

      if (era === 'midi') {
        // 80s 8-bit 方波琶音
        const notes = [261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        gain.gain.setValueAtTime(0.065, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      } else if (era === 'daw') {
        // 2000s DAW：锯齿和弦 + 底鼓
        const chord = step % 8 < 4 ? [261.63, 329.63, 392.0] : [220.0, 261.63, 329.63];
        if (step % 2 === 0) {
          chord.forEach((f) => {
            const osc = ctx.createOscillator();
            const lp = ctx.createBiquadFilter();
            const g = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(f, now);
            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(1100, now);
            g.gain.setValueAtTime(0.032, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
            osc.connect(lp);
            lp.connect(g);
            g.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.36);
          });
        }
        // Kick
        if (step % 2 === 0) {
          const k = ctx.createOscillator();
          const kg = ctx.createGain();
          k.type = 'sine';
          k.frequency.setValueAtTime(135, now);
          k.frequency.exponentialRampToValueAtTime(42, now + 0.11);
          kg.gain.setValueAtTime(0.16, now);
          kg.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          k.connect(kg);
          kg.connect(ctx.destination);
          k.start(now);
          k.stop(now + 0.14);
        }
      } else if (era === 'algo') {
        // 2020 电子滤波律动切片
        const seq = [196, 220, 261.63, 220, 293.66, 261.63, 220, 196];
        const osc = ctx.createOscillator();
        const bp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(seq[step % seq.length], now);
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(700 + (step % 4) * 340, now);
        bp.Q.setValueAtTime(3.2, now);
        g.gain.setValueAtTime(0.09, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      } else {
        // 2024-2026 Suno 全轨丰满和声 + 铃音旋律 + 温暖低音
        const root = step % 8 < 4 ? 130.81 : 110.0;
        const melody = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0];
        // 温暖 Pad 和弦
        if (step % 4 === 0) {
          [root * 2, root * 2.5, root * 3].forEach((f) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now);
            g.gain.setValueAtTime(0.04, now);
            g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
            osc.connect(g);
            g.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.75);
          });
        }
        // 主旋律铃音
        const lead = ctx.createOscillator();
        const lg = ctx.createGain();
        lead.type = 'sine';
        lead.frequency.setValueAtTime(melody[step % melody.length], now);
        lg.gain.setValueAtTime(0.075, now);
        lg.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        lead.connect(lg);
        lg.connect(ctx.destination);
        lead.start(now);
        lead.stop(now + 0.3);
        // 律动 Sub Bass
        if (step % 2 === 0) {
          const b = ctx.createOscillator();
          const bg = ctx.createGain();
          b.type = 'sine';
          b.frequency.setValueAtTime(root, now);
          bg.gain.setValueAtTime(0.11, now);
          bg.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          b.connect(bg);
          bg.connect(ctx.destination);
          b.start(now);
          b.stop(now + 0.27);
        }
      }

      step += 1;
      if (step >= 16) {
        stopEraAudio();
      }
    };

    playStep();
    eraTimerRef.current = window.setInterval(playStep, era === 'suno' ? 210 : 185);
  };

  /** 判断某条音轨在 M/S 规则下是否发声 */
  const isTrackAudible = (id: StemId, m = muted, s = solo) => {
    const anySolo = Object.values(s).some(Boolean);
    if (anySolo) return s[id];
    return !m[id];
  };

  /** 4 轨实时 Web Audio 混音器调度器（112 BPM 8 分音符） */
  const toggleMixer = () => {
    if (mixerPlaying) {
      stopMixerAudio();
      return;
    }

    const ctx = createAudioCtx();
    if (!ctx) return;
    mixerCtxRef.current = ctx;
    setMixerPlaying(true);

    // 预生成白噪缓冲给军鼓与踩镲使用
    const noiseLen = Math.floor(ctx.sampleRate * 0.12);
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      ch[i] = Math.random() * 2 - 1;
    }

    let step = 0;
    const vocalNotes = [523.25, 0, 587.33, 659.25, 783.99, 0, 659.25, 587.33, 523.25, 0, 440.0, 523.25, 587.33, 0, 493.88, 0];
    const guitarArp = [261.63, 329.63, 392.0, 523.25, 220.0, 261.63, 329.63, 440.0, 174.61, 220.0, 261.63, 349.23, 196.0, 246.94, 293.66, 392.0];
    const bassLine = [130.81, 0, 130.81, 0, 110.0, 0, 110.0, 0, 87.31, 0, 87.31, 0, 98.0, 0, 98.0, 123.47];

    const trigger = () => {
      if (!mixerCtxRef.current) return;
      const now = ctx.currentTime;
      const i = step % 16;
      setStepIdx(i);

      const m = mutedRef.current;
      const s = soloRef.current;

      // 1. Vocals 人声主旋律（带轻柔共振峰滤波）
      if (isTrackAudible('vocals', m, s) && vocalNotes[i] > 0) {
        const osc = ctx.createOscillator();
        const bp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(vocalNotes[i], now);
        bp.type = 'peaking';
        bp.frequency.setValueAtTime(1150, now);
        bp.gain.setValueAtTime(5, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.095, now + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.34);
      }

      // 2. Guitar 分解吉他（清脆拨弦包络）
      if (isTrackAudible('guitar', m, s)) {
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(guitarArp[i], now);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(2200, now);
        lp.frequency.exponentialRampToValueAtTime(550, now + 0.22);
        g.gain.setValueAtTime(0.055, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
        osc.connect(lp);
        lp.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      }

      // 3. Drums 律动鼓组（底鼓 + 军鼓 + 踩镲）
      if (isTrackAudible('drums', m, s)) {
        if (i % 4 === 0) {
          const k = ctx.createOscillator();
          const kg = ctx.createGain();
          k.type = 'sine';
          k.frequency.setValueAtTime(140, now);
          k.frequency.exponentialRampToValueAtTime(42, now + 0.11);
          kg.gain.setValueAtTime(0.22, now);
          kg.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          k.connect(kg);
          kg.connect(ctx.destination);
          k.start(now);
          k.stop(now + 0.14);
        }
        if (i % 4 === 2) {
          const sn = ctx.createBufferSource();
          const hp = ctx.createBiquadFilter();
          const sg = ctx.createGain();
          sn.buffer = noiseBuf;
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(1200, now);
          sg.gain.setValueAtTime(0.09, now);
          sg.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
          sn.connect(hp);
          hp.connect(sg);
          sg.connect(ctx.destination);
          sn.start(now);
        } else if (i % 2 === 1) {
          const hh = ctx.createBufferSource();
          const hp = ctx.createBiquadFilter();
          const hg = ctx.createGain();
          hh.buffer = noiseBuf;
          hp.type = 'highpass';
          hp.frequency.setValueAtTime(5500, now);
          hg.gain.setValueAtTime(0.035, now);
          hg.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
          hh.connect(hp);
          hp.connect(hg);
          hg.connect(ctx.destination);
          hh.start(now);
        }
      }

      // 4. Bass 暖厚低音贝斯
      if (isTrackAudible('bass', m, s) && bassLine[i] > 0) {
        const b = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const bg = ctx.createGain();
        b.type = 'sawtooth';
        b.frequency.setValueAtTime(bassLine[i], now);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(340, now);
        bg.gain.setValueAtTime(0.14, now);
        bg.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        b.connect(lp);
        lp.connect(bg);
        bg.connect(ctx.destination);
        b.start(now);
        b.stop(now + 0.36);
      }

      step += 1;
    };

    trigger();
    mixerTimerRef.current = window.setInterval(trigger, 268);
  };

  const toggleMute = (id: StemId) => {
    setMuted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSolo = (id: StemId) => {
    setSolo((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {/* 模式 A：4 时代音乐技术演进与 Web Audio 试听 */}
      {data.mode === 'history' && (
        <div className="vl-era-grid">
          {ERAS.map((era, idx) => {
            const isPlaying = playingEra === era.id;
            return (
              <div key={era.id} className={`vl-era-card ${isPlaying ? 'is-playing' : ''}`}>
                <div className="vl-era-top">
                  <span className="vl-era-year" style={{ color: era.color }}>
                    0{idx + 1} · {era.year}
                  </span>
                  <span className="vl-mini-badge">{era.tech}</span>
                </div>
                <h3 className="vl-era-title">{era.title}</h3>
                <div className="vl-era-sub">{era.subtitle}</div>
                <p className="vl-era-desc">{era.desc}</p>

                <div className="vl-era-bars" aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, bi) => (
                    <span
                      key={bi}
                      className={`vl-bar-col ${isPlaying ? 'is-anim' : ''}`}
                      style={{
                        background: era.color,
                        height: `${24 + ((bi * 19 + idx * 13) % 68)}%`,
                        animationDelay: `${bi * 0.07}s`,
                      }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className={`vl-btn vl-era-btn ${isPlaying ? 'is-primary' : ''}`}
                  onClick={() => toggleEraDemo(era.id)}
                >
                  {isPlaying ? <Square size={13} /> : <Play size={13} />}
                  <span>{isPlaying ? '停止试听' : '试听该时代音色'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 模式 B：4 轨真实 Web Audio 分轨混音台 */}
      {data.mode === 'stems' && (
        <div className="vl-mixer-shell">
          <div className="vl-toolbar">
            <div className="vl-toolbar-group">
              <button
                type="button"
                className={`vl-btn ${mixerPlaying ? 'is-danger' : 'is-primary'}`}
                onClick={toggleMixer}
              >
                {mixerPlaying ? <Square size={14} /> : <Play size={14} />}
                <span>{mixerPlaying ? '停止分轨合奏' : '播放 4 轨实时合奏'}</span>
              </button>
              <span className="vl-mono-meta">
                <Music2 size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                112 BPM · C 大调 · 真实 Web Audio 实时合成
              </span>
            </div>

            <div className="vl-toolbar-group">
              <Volume2 size={14} style={{ color: 'var(--gold)' }} />
              <span className="vl-mono-meta">
                点 <strong>M</strong> 静音单轨 · 点 <strong>S</strong> 独奏监听
              </span>
            </div>
          </div>

          <div className="vl-stem-list">
            {STEMS.map((stem, sIdx) => {
              const audible = isTrackAudible(stem.id);
              const isMuted = muted[stem.id];
              const isSolo = solo[stem.id];

              return (
                <div
                  key={stem.id}
                  className={`vl-stem-row ${audible ? 'is-audible' : 'is-silenced'}`}
                >
                  <div className="vl-stem-meta">
                    <div className="vl-stem-title-row">
                      <span className="vl-dot" style={{ background: stem.color }} />
                      <strong>{stem.zh}</strong>
                      <span className="vl-stem-en">{stem.en}</span>
                    </div>
                    <div className="vl-stem-role">{stem.role}</div>
                  </div>

                  <div className="vl-stem-controls">
                    <button
                      type="button"
                      className={`vl-ms-btn ${isMuted ? 'is-mute-on' : ''}`}
                      onClick={() => toggleMute(stem.id)}
                      title="静音该音轨"
                    >
                      M
                    </button>
                    <button
                      type="button"
                      className={`vl-ms-btn ${isSolo ? 'is-solo-on' : ''}`}
                      onClick={() => toggleSolo(stem.id)}
                      title="独奏该音轨"
                    >
                      S
                    </button>
                  </div>

                  <div className="vl-stem-wave" aria-hidden="true">
                    {Array.from({ length: 28 }).map((_, bi) => {
                      const activeCol = mixerPlaying && audible && bi % 16 === stepIdx;
                      const baseH = 22 + ((bi * 23 + sIdx * 17) % 66);
                      return (
                        <span
                          key={bi}
                          className={`vl-wave-bar ${
                            mixerPlaying && audible ? 'is-live' : ''
                          } ${activeCol ? 'is-beat' : ''}`}
                          style={{
                            height: `${audible ? baseH : 16}%`,
                            background: audible ? stem.color : 'var(--line)',
                            animationDelay: `${(bi % 8) * 0.08}s`,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};
