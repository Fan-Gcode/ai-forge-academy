import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Clapperboard,
  Film,
  Grid,
  Layers,
  Music2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { VideoPackageLabSlideData } from '../../engine/types';

interface Props {
  data: VideoPackageLabSlideData;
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
// 模式 1：真实视频「裸奔原片 vs AI 自动包装成片」实时对比剧场
// ============================================================
interface TimedCaption {
  startRatio: number;
  endRatio: number;
  prefix: string;
  keyword: string;
  suffix: string;
}

const LIVE_CLIP_CAPTIONS: TimedCaption[] = [
  {
    startRatio: 0,
    endRatio: 0.28,
    prefix: '还在手动逐帧打字幕？',
    keyword: '3 秒自动切片',
    suffix: '已经接管粗剪',
  },
  {
    startRatio: 0.28,
    endRatio: 0.56,
    prefix: 'Remotion 代码渲染：',
    keyword: '黄金钩子 + 关键词弹跳',
    suffix: '一键套版',
  },
  {
    startRatio: 0.56,
    endRatio: 0.82,
    prefix: '人声响起自动触发',
    keyword: 'BGM 闪避 -24dB',
    suffix: '，听感秒变专业',
  },
  {
    startRatio: 0.82,
    endRatio: 1.01,
    prefix: '同一条原片，',
    keyword: '包装完播率提升 3.4 倍',
    suffix: '！',
  },
];

const PACKAGE_LAYERS = [
  { name: '顶部钩子标题条', desc: '黄金 3 秒定调留人，避免滑走' },
  { name: '动态卡点关键词字幕', desc: '随时间轴自动高亮核心卖点词' },
  { name: 'BGM 自动闪避 -24dB', desc: '识别人声轨自动压低背景配乐' },
  { name: '9:16 竖屏安全区校准', desc: '避开抖音/视频号右侧与底部遮挡' },
];

const LiveClipTheater: React.FC<{ videoSrc: string }> = ({ videoSrc }) => {
  const [packaged, setPackaged] = useState<boolean>(true);
  const [showSafeGrid, setShowSafeGrid] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(8);
  const [duckLevel, setDuckLevel] = useState<number>(68);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    void v.play().catch(() => {
      setIsPlaying(false);
    });
  }, [videoSrc]);

  // 动态呼吸式的 BGM 闪避能量表
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setDuckLevel(42 + Math.floor(Math.random() * 48));
    }, 180);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !isMuted;
    v.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    const val = Number(e.target.value);
    if (v && Number.isFinite(val)) {
      v.currentTime = val;
      setCurrentTime(val);
    }
  };

  const ratio = duration > 0 ? (currentTime % duration) / duration : 0;
  const activeCaption =
    LIVE_CLIP_CAPTIONS.find((c) => ratio >= c.startRatio && ratio < c.endRatio) ??
    LIVE_CLIP_CAPTIONS[0];

  return (
    <div className="vle-clip-wrap">
      {/* 顶部模式切换器：原片裸奔 vs AI 自动包装成片 */}
      <div className="vle-toolbar">
        <div className="vle-seg-group" role="tablist" aria-label="切换视频包装模式">
          <button
            type="button"
            role="tab"
            aria-selected={!packaged}
            className={`vle-seg-btn ${!packaged ? 'is-active' : ''}`}
            onClick={() => setPackaged(false)}
          >
            <Film size={13} />
            <span>原片裸奔（未包装）</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={packaged}
            className={`vle-seg-btn ${packaged ? 'is-active is-gold-tab' : ''}`}
            onClick={() => setPackaged(true)}
          >
            <Sparkles size={13} />
            <span>AI 自动包装成片（Remotion / 切片引擎）</span>
          </button>
        </div>

        <div className="vle-toolbar-actions">
          <button
            type="button"
            className={`vle-btn ${showSafeGrid ? 'vle-btn-secondary' : 'vle-btn-ghost'}`}
            onClick={() => setShowSafeGrid((v) => !v)}
          >
            <Grid size={13} />
            <span>9:16 竖屏安全区网格</span>
          </button>
        </div>
      </div>

      {/* 主体：左侧实播视频剧场 + 右侧自动包装图层清单 */}
      <div className="vle-clip-grid">
        <div className="vle-video-card">
          <div className="vle-video-viewport">
            <video
              ref={videoRef}
              className="vle-real-video"
              src={videoSrc}
              loop
              muted={isMuted}
              playsInline
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                  setDuration(e.currentTarget.duration);
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {/* 原片裸奔角标 */}
            {!packaged && (
              <div className="vle-raw-watermark">RAW · 未包装裸奔原片（无标题 / 无字幕 / 无混音）</div>
            )}

            {/* AI 自动包装实时叠加层 */}
            {packaged && (
              <div className="vle-pack-overlay">
                {/* 顶部爆款金字钩子条 */}
                <div className="vle-hook-banner">
                  <span className="vle-hook-pill">AUTO-PACK</span>
                  <span className="vle-hook-title">3 秒看懂 AI 剪辑自动化真相</span>
                </div>

                {/* 右上角实时 BGM 闪避计量表 */}
                <div className="vle-ducking-widget" aria-label="BGM 音频闪避表">
                  <div className="vle-duck-label">
                    <span>BGM 闪避</span>
                    <strong>-24dB</strong>
                  </div>
                  <div className="vle-duck-bars">
                    {[0.65, 1, 0.8, 0.45, 0.9, 0.55].map((scale, idx) => (
                      <span
                        key={idx}
                        className="vle-duck-bar"
                        style={{
                          height: `${Math.max(18, Math.round(duckLevel * scale))}%`,
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* 底部卡点动态关键词字幕 */}
                <div className="vle-kinetic-sub" key={activeCaption.keyword}>
                  <span>{activeCaption.prefix}</span>
                  <strong className="vle-kinetic-kw">{activeCaption.keyword}</strong>
                  <span>{activeCaption.suffix}</span>
                </div>
              </div>
            )}

            {/* 9:16 竖屏安全区网格覆盖层 */}
            {showSafeGrid && (
              <div className="vle-safe-grid" aria-hidden="true">
                <div className="vle-safe-frame">
                  <span className="vle-safe-top-tag">9:16 竖屏裁切安全区</span>
                  <div className="vle-safe-right-ui">
                    <span>♡</span>
                    <span>💬</span>
                    <span>★</span>
                  </div>
                  <span className="vle-safe-bottom-tag">底部文案避让线</span>
                </div>
              </div>
            )}
          </div>

          {/* 播放器控制底栏 */}
          <div className="vle-player-bar">
            <button
              type="button"
              className="vle-icon-btn"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? '暂停视频' : '播放视频'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>

            <input
              type="range"
              className="vle-scrub"
              min={0}
              max={duration || 8}
              step={0.05}
              value={Math.min(currentTime, duration || 8)}
              onChange={handleSeek}
              aria-label="视频播放进度"
            />

            <span className="vle-time-code">
              {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
            </span>

            <button
              type="button"
              className="vle-icon-btn"
              onClick={handleToggleMute}
              aria-label={isMuted ? '取消静音' : '静音'}
            >
              {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          </div>
        </div>

        {/* 右侧：自动包装引擎状态面板 */}
        <div className="vle-pack-sidebar">
          <div className="vle-panel-header">
            <div className="vle-panel-title">
              <Layers size={15} />
              <span>Remotion 自动包装流水线</span>
            </div>
            <span className={`vle-badge ${packaged ? 'vle-badge-gold' : 'vle-badge-mute'}`}>
              {packaged ? '已注入 4 层包装' : '当前为裸奔原片'}
            </span>
          </div>

          <div className="vle-layer-list">
            {PACKAGE_LAYERS.map((layer, idx) => (
              <div key={layer.name} className={`vle-layer-item ${packaged ? 'is-on' : 'is-off'}`}>
                <span className="vle-layer-idx">L{idx + 1}</span>
                <div className="vle-layer-copy">
                  <strong>{layer.name}</strong>
                  <span>{layer.desc}</span>
                </div>
                <span className="vle-layer-pill">{packaged ? 'ON' : 'OFF'}</span>
              </div>
            ))}
          </div>

          <div className="vle-pack-kpi">
            <div>
              <span>包装渲染耗时</span>
              <strong>~18 秒 / 条</strong>
            </div>
            <div>
              <span>前 3 秒留存对比</span>
              <strong className="vle-text-gold">{packaged ? '64%（+39%）' : '25%（基线）'}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 模式 2：原创《晚风邮局》实时视听 MV 联动剧场 (mode === 'mv-player')
// ============================================================
interface MvShot {
  id: number;
  label: string;
  timeRange: string;
  startSec: number;
  image: string;
  motionClass: string;
  lyric: string;
  cameraNote: string;
}

const MV_SHOTS: MvShot[] = [
  {
    id: 0,
    label: '镜 01 · 黄昏水岸',
    timeRange: '00:00 – 00:05',
    startSec: 0,
    image: 'assets/visuals/mv-water.webp',
    motionClass: 'is-kb-zoom-in',
    lyric: '晚风吹过旧渡口，把未寄出的信折进黄昏',
    cameraNote: '缓慢推进 · 水面逆光',
  },
  {
    id: 1,
    label: '镜 02 · 暮色列车',
    timeRange: '00:05 – 00:10',
    startSec: 5,
    image: 'assets/visuals/mv-train.webp',
    motionClass: 'is-kb-pan-right',
    lyric: '绿皮列车穿过长隧道，窗外星火落成行邮戳',
    cameraNote: '跟拍横移 · 电影浅景深',
  },
  {
    id: 2,
    label: '镜 03 · 月台回眸',
    timeRange: '00:10 – 00:15',
    startSec: 10,
    image: 'assets/visuals/mv-anime.webp',
    motionClass: 'is-kb-zoom-out',
    lyric: '你站在月台暖灯下，说山海之间总会有回信',
    cameraNote: '人物特写 · 暖金柔光',
  },
  {
    id: 3,
    label: '镜 04 · 水墨远山',
    timeRange: '00:15 – 00:20',
    startSec: 15,
    image: 'assets/visuals/mv-ink.webp',
    motionClass: 'is-kb-pan-left',
    lyric: '把所有牵挂研成水墨远山，寄给十年后的自己',
    cameraNote: '航拍拉远 · 国风留白',
  },
  {
    id: 4,
    label: '镜 05 · 副歌光晕',
    timeRange: '00:20 – 00:25',
    startSec: 20,
    image: 'assets/visuals/mv-water.webp',
    motionClass: 'is-kb-pan-right',
    lyric: '吉他扫弦响起那一秒，每帧慢镜都长出金光',
    cameraNote: '踩点快切 · 情绪抬升',
  },
  {
    id: 5,
    label: '镜 06 · 晚风落款',
    timeRange: '00:25 – 00:30',
    startSec: 25,
    image: 'assets/visuals/mv-train.webp',
    motionClass: 'is-kb-zoom-in',
    lyric: '晚风邮局永不打烊，音画合一便是创作的答案',
    cameraNote: '定格淡出 · 片尾落款',
  },
];

const BAR_COUNT = 24;

function createAudioCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  return Ctor ? new Ctor() : null;
}

const MvSyncTheater: React.FC<{ audioSrc: string; videoSrc?: string }> = ({
  audioSrc,
  videoSrc,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [useVideoLayer, setUseVideoLayer] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30);
  const [activeShotIdx, setActiveShotIdx] = useState(0);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: BAR_COUNT }, (_, i) => 16 + ((i * 7) % 24)),
  );

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bgVideoRef = useRef<HTMLVideoElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceConnectedRef = useRef<boolean>(false);
  const rafRef = useRef<number | null>(null);

  const initAnalyser = useCallback(() => {
    const audioEl = audioRef.current;
    if (!audioEl || sourceConnectedRef.current) return;
    try {
      const ctx = audioCtxRef.current ?? createAudioCtx();
      if (!ctx) return;
      audioCtxRef.current = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;
      const source = ctx.createMediaElementSource(audioEl);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      analyserRef.current = analyser;
      sourceConnectedRef.current = true;
    } catch {
      // 若浏览器受限于音频源连接策略，自动降级至律动动画
    }
  }, []);

  // 实时频谱动画循环
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const freqData = new Uint8Array(32);
    let tick = 0;

    const renderBars = () => {
      const analyser = analyserRef.current;
      tick += 0.14;
      if (analyser) {
        analyser.getByteFrequencyData(freqData);
        const sum = freqData.reduce((acc, v) => acc + v, 0);
        if (sum > 0) {
          const nextBars = Array.from({ length: BAR_COUNT }, (_, idx) => {
            const bin = freqData[idx % freqData.length] ?? 0;
            return Math.max(12, Math.min(100, Math.round((bin / 255) * 100)));
          });
          setBars(nextBars);
        } else {
          // 柔和节拍律动兜底
          setBars(
            Array.from({ length: BAR_COUNT }, (_, idx) =>
              Math.round(24 + Math.abs(Math.sin(tick + idx * 0.42)) * 68),
            ),
          );
        }
      } else {
        setBars(
          Array.from({ length: BAR_COUNT }, (_, idx) =>
            Math.round(24 + Math.abs(Math.sin(tick + idx * 0.42)) * 68),
          ),
        );
      }
      rafRef.current = window.requestAnimationFrame(renderBars);
    };

    rafRef.current = window.requestAnimationFrame(renderBars);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying]);

  // 卸载清理
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  // 同步当前时间对应的分镜下标（30 秒 6 镜循环）
  useEffect(() => {
    const cycleSec = currentTime % 30;
    const idx = Math.min(5, Math.floor(cycleSec / 5));
    setActiveShotIdx(idx);
  }, [currentTime]);

  const handleTogglePlay = async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (audioEl.paused) {
      initAnalyser();
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume().catch(() => {});
      }
      await audioEl.play().catch(() => {});
      if (bgVideoRef.current && useVideoLayer) {
        void bgVideoRef.current.play().catch(() => {});
      }
      setIsPlaying(true);
    } else {
      audioEl.pause();
      if (bgVideoRef.current) {
        bgVideoRef.current.pause();
      }
      setIsPlaying(false);
    }
  };

  const handleJumpShot = (shot: MvShot) => {
    setActiveShotIdx(shot.id);
    const audioEl = audioRef.current;
    if (audioEl) {
      const target = duration > 0 ? Math.min(shot.startSec, Math.max(0, duration - 0.5)) : shot.startSec;
      audioEl.currentTime = target;
      setCurrentTime(target);
      if (audioEl.paused) {
        void handleTogglePlay();
      }
    }
  };

  const handleToggleMute = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    const next = !isMuted;
    audioEl.muted = next;
    setIsMuted(next);
  };

  const activeShot = MV_SHOTS[activeShotIdx] ?? MV_SHOTS[0];

  return (
    <div className="vle-mv-wrap">
      <audio
        ref={audioRef}
        src={audioSrc}
        loop
        crossOrigin="anonymous"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
            setDuration(e.currentTarget.duration);
          }
        }}
        onEnded={() => setIsPlaying(false)}
      />

      {/* 顶部联动横幅 */}
      <div className="vle-toolbar">
        <div className="vle-mv-bridge">
          <span className="vle-badge vle-badge-gold">
            <Music2 size={12} />
            <span>3A 原创音乐 · 民谣吉他实播</span>
          </span>
          <span className="vle-bridge-arrow">⇄</span>
          <span className="vle-badge vle-badge-cyan">
            <Clapperboard size={12} />
            <span>3B 分镜 MV · 6 镜音画同步</span>
          </span>
        </div>

        <div className="vle-toolbar-actions">
          {videoSrc && (
            <button
              type="button"
              className={`vle-btn vle-btn-xs ${useVideoLayer ? 'vle-btn-secondary' : 'vle-btn-ghost'}`}
              onClick={() => setUseVideoLayer((v) => !v)}
            >
              <Film size={12} />
              <span>{useVideoLayer ? '切回 4 镜高清剧照' : '切换实拍动态视频'}</span>
            </button>
          )}
          <button
            type="button"
            className="vle-btn vle-btn-primary"
            onClick={() => void handleTogglePlay()}
          >
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            <span>{isPlaying ? '暂停《晚风邮局》MV' : '播放《晚风邮局》音画联动'}</span>
          </button>
          <button
            type="button"
            className="vle-icon-btn"
            onClick={handleToggleMute}
            aria-label={isMuted ? '取消静音' : '静音'}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>

      {/* 16:9 银幕主舞台 */}
      <div className="vle-mv-stage">
        {useVideoLayer && videoSrc ? (
          <video
            ref={bgVideoRef}
            className="vle-mv-bg-video"
            src={videoSrc}
            loop
            muted
            playsInline
            autoPlay={isPlaying}
          />
        ) : (
          MV_SHOTS.map((shot) => (
            <img
              key={shot.id}
              src={shot.image}
              alt={shot.label}
              className={`vle-mv-still ${shot.motionClass} ${
                shot.id === activeShotIdx ? 'is-visible' : ''
              }`}
            />
          ))
        )}

        <div className="vle-mv-vignette" />

        {/* 左上角电影场记信息 */}
        <div className="vle-mv-slate">
          <strong>《晚风邮局》</strong>
          <span>{activeShot.label}</span>
          <span className="vle-mv-cam-note">{activeShot.cameraNote}</span>
        </div>

        {/* 右上角实时声波频谱柱 */}
        <div className="vle-mv-viz" aria-label="实时 Web Audio 音频频谱">
          {bars.map((h, idx) => (
            <span
              key={idx}
              className={`vle-mv-viz-bar ${isPlaying ? 'is-live' : ''}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        {/* 底部同步滚动电影歌词 */}
        <div className="vle-mv-lyric-dock">
          <div className="vle-mv-lyric-prev">
            {MV_SHOTS[(activeShotIdx + MV_SHOTS.length - 1) % MV_SHOTS.length]?.lyric}
          </div>
          <div className="vle-mv-lyric-now" key={activeShot.id}>
            {activeShot.lyric}
          </div>
        </div>
      </div>

      {/* 底部 6 镜交互式分镜时间轴 */}
      <div className="vle-storyboard-bar" role="tablist" aria-label="6 镜分镜时间轴">
        {MV_SHOTS.map((shot) => {
          const isCurrent = shot.id === activeShotIdx;
          return (
            <button
              key={shot.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              className={`vle-shot-chip ${isCurrent ? 'is-active' : ''}`}
              onClick={() => handleJumpShot(shot)}
            >
              <img src={shot.image} alt="" className="vle-shot-thumb" />
              <div className="vle-shot-info">
                <strong>{shot.label}</strong>
                <span>{shot.timeRange}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const VideoPackageLab: React.FC<Props> = ({ data }) => {
  const resolvedVideo = data.videoSrc || 'assets/visuals/will-smith-veo3.webm';
  const resolvedAudio = data.audioSrc || 'assets/videos/folk-demo.mp3';

  return (
    <div className="vle-root">
      <div className="sl-head vle-head-compact">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        </div>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {data.mode === 'live-clip' ? (
        <LiveClipTheater videoSrc={resolvedVideo} />
      ) : (
        <MvSyncTheater audioSrc={resolvedAudio} videoSrc={data.videoSrc} />
      )}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};

export default VideoPackageLab;
