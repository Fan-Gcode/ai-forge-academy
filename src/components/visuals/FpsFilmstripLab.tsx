import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import type { FpsFilmstripLabSlideData } from '../../engine/types';

interface Props {
  data: FpsFilmstripLabSlideData;
}

interface LaneSpec {
  fps: number;
  label: string;
  badge: string;
  desc: string;
  color: string;
  glow: string;
}

const LANES: LaneSpec[] = [
  {
    fps: 12,
    label: '12 FPS',
    badge: '定格手绘感',
    desc: '一拍二动画 / 复古定格，跳跃感明显',
    color: '#f59e0b',
    glow: 'rgba(245, 158, 11, 0.45)',
  },
  {
    fps: 24,
    label: '24 FPS',
    badge: '电影标准',
    desc: '大银幕经典帧率，带有自然动态模糊韵味',
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.45)',
  },
  {
    fps: 60,
    label: '60 FPS',
    badge: '丝滑游戏 / Vlog',
    desc: '极度顺滑清晰，适合快节奏口播与动作镜头',
    color: '#38c98a',
    glow: 'rgba(56, 201, 138, 0.48)',
  },
];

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

/** 实时 12 / 24 / 60 FPS 动态灯笼与 5 帧胶片拆解实验室 */
export const FpsFilmstripLab: React.FC<Props> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState<number>(1);
  const [showTrail, setShowTrail] = useState(true);
  const [selectedFps, setSelectedFps] = useState<number>(24);
  const [elapsedSec, setElapsedSec] = useState(0);

  const timeRef = useRef(0);
  const lastRafRef = useRef<number | null>(null);

  useEffect(() => {
    let rafId = 0;

    const draw = (now: number) => {
      if (lastRafRef.current === null) {
        lastRafRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastRafRef.current) / 1000);
      lastRafRef.current = now;

      if (playing) {
        timeRef.current += dt * speed;
      }
      const t = timeRef.current;
      // 约每 80ms 更新一次读数即可，避免高频 React 重渲染
      if (Math.floor(now / 80) !== Math.floor((now - dt * 1000) / 80)) {
        setElapsedSec(t);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const cssW = canvas.clientWidth || 860;
          const cssH = canvas.clientHeight || 290;
          if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
            canvas.width = Math.round(cssW * dpr);
            canvas.height = Math.round(cssH * dpr);
          }

          ctx.save();
          ctx.scale(dpr, dpr);

          // 舞台深色背景
          const isLight = document.documentElement.classList.contains('light');
          ctx.fillStyle = isLight ? '#1a1714' : '#0d0d0c';
          ctx.fillRect(0, 0, cssW, cssH);

          // 背景微弱标尺网格
          ctx.strokeStyle = 'rgba(244, 241, 233, 0.06)';
          ctx.lineWidth = 1;
          for (let gx = 40; gx < cssW; gx += 40) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, cssH);
            ctx.stroke();
          }

          const padX = 160;
          const rightPad = 36;
          const trackW = Math.max(200, cssW - padX - rightPad);
          const laneH = cssH / LANES.length;
          const cycleSec = 2.6;

          LANES.forEach((lane, idx) => {
            const cy = laneH * idx + laneH * 0.5;

            // 分隔线
            if (idx > 0) {
              ctx.strokeStyle = 'rgba(244, 241, 233, 0.1)';
              ctx.beginPath();
              ctx.moveTo(14, laneH * idx);
              ctx.lineTo(cssW - 14, laneH * idx);
              ctx.stroke();
            }

            // 选中高亮背景
            if (lane.fps === selectedFps) {
              ctx.fillStyle = 'rgba(255, 194, 0, 0.05)';
              ctx.fillRect(0, laneH * idx, cssW, laneH);
            }

            // 左侧标签
            ctx.fillStyle = lane.color;
            ctx.font = '800 15px "SF Mono", Menlo, monospace';
            ctx.fillText(lane.label, 18, cy - 4);
            ctx.fillStyle = 'rgba(244, 241, 233, 0.72)';
            ctx.font = '600 11.5px "PingFang SC", sans-serif';
            ctx.fillText(lane.badge, 18, cy + 15);

            // 轨道基线
            ctx.strokeStyle = 'rgba(244, 241, 233, 0.16)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(padX, cy);
            ctx.lineTo(padX + trackW, cy);
            ctx.stroke();

            // 离散量化到目标帧率
            const quantizedT = Math.floor(t * lane.fps) / lane.fps;
            const phase = (quantizedT % cycleSec) / cycleSec;
            const pingPong = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
            // 平滑正弦缓动，模拟真实物理往复
            const eased = 0.5 - 0.5 * Math.cos(pingPong * Math.PI);
            const ballX = padX + eased * trackW;

            // 绘制残影轨迹（按该帧率的前 4 帧）
            if (showTrail) {
              for (let step = 4; step >= 1; step--) {
                const prevT = Math.max(0, quantizedT - step / lane.fps);
                const pPhase = (prevT % cycleSec) / cycleSec;
                const pPP = pPhase < 0.5 ? pPhase * 2 : (1 - pPhase) * 2;
                const pEased = 0.5 - 0.5 * Math.cos(pPP * Math.PI);
                const px = padX + pEased * trackW;
                ctx.beginPath();
                ctx.arc(px, cy, 13 - step * 1.4, 0, Math.PI * 2);
                ctx.fillStyle = lane.color;
                ctx.globalAlpha = 0.08 * (5 - step);
                ctx.fill();
              }
              ctx.globalAlpha = 1;
            }

            // 光晕
            const grad = ctx.createRadialGradient(ballX, cy, 2, ballX, cy, 28);
            grad.addColorStop(0, '#fff9db');
            grad.addColorStop(0.35, lane.color);
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(ballX, cy, 28, 0, Math.PI * 2);
            ctx.fill();

            // 发光灯笼核心球体
            ctx.fillStyle = lane.color;
            ctx.beginPath();
            ctx.arc(ballX, cy, 12.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#fffef5';
            ctx.beginPath();
            ctx.arc(ballX - 3.5, cy - 3.5, 4, 0, Math.PI * 2);
            ctx.fill();

            // 当前累计帧编号
            const frameNum = Math.floor(t * lane.fps);
            ctx.fillStyle = 'rgba(244, 241, 233, 0.45)';
            ctx.font = '600 10.5px "SF Mono", monospace';
            ctx.fillText(`F#${String(frameNum).padStart(4, '0')}`, cssW - 76, laneH * idx + 19);
          });

          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      lastRafRef.current = null;
    };
  }, [playing, speed, showTrail, selectedFps]);

  const activeLane = LANES.find((l) => l.fps === selectedFps) || LANES[1];
  // 5 帧胶片定格分解（固定 0.4s 窗口内该帧率的抽样位置）
  const stripFrames = [0, 1, 2, 3, 4].map((idx) => {
    const stepMs = Math.round((1000 / activeLane.fps) * (idx + 1));
    const progress =
      activeLane.fps === 12
        ? 14 + idx * 18
        : activeLane.fps === 24
        ? 22 + idx * 14
        : 32 + idx * 9;
    return { idx: idx + 1, stepMs, progress };
  });

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      <div className="vl-fps-shell">
        <div className="vl-toolbar">
          <div className="vl-toolbar-group">
            <button
              type="button"
              className={`vl-btn ${playing ? 'is-primary' : ''}`}
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause size={14} /> : <Play size={14} />}
              <span>{playing ? '暂停对比' : '继续播放'}</span>
            </button>
            <button
              type="button"
              className={`vl-btn ${showTrail ? 'is-active' : ''}`}
              onClick={() => setShowTrail((v) => !v)}
            >
              <Sparkles size={14} />
              <span>{showTrail ? '动态残影：开' : '动态残影：关'}</span>
            </button>
          </div>

          <div className="vl-toolbar-group">
            <span className="vl-mono-meta">速度倍率</span>
            {[0.5, 1, 1.5].map((s) => (
              <button
                key={s}
                type="button"
                className={`vl-chip-btn ${speed === s ? 'is-active' : ''}`}
                onClick={() => setSpeed(s)}
              >
                {s}×
              </button>
            ))}
            <span className="vl-timecode">T = {elapsedSec.toFixed(1)}s</span>
          </div>
        </div>

        <div className="vl-fps-canvas-wrap">
          <canvas ref={canvasRef} className="vl-fps-canvas" />
        </div>

        {/* 5 帧胶片拆解条 */}
        <div className="vl-filmstrip-panel">
          <div className="vl-filmstrip-head">
            <div className="vl-filmstrip-tabs">
              {LANES.map((lane) => (
                <button
                  key={lane.fps}
                  type="button"
                  className={`vl-lane-tab ${selectedFps === lane.fps ? 'is-active' : ''}`}
                  onClick={() => setSelectedFps(lane.fps)}
                >
                  <span className="vl-dot" style={{ background: lane.color }} />
                  <strong>{lane.label}</strong>
                  <span>{lane.badge}</span>
                </button>
              ))}
            </div>
            <span className="vl-filmstrip-hint">
              每帧间隔 <strong>{Math.round(1000 / activeLane.fps)} ms</strong> · {activeLane.desc}
            </span>
          </div>

          <div className="vl-filmstrip-row">
            {stripFrames.map((f) => (
              <div key={f.idx} className="vl-film-frame">
                <div className="vl-film-perf" />
                <div className="vl-film-viewport">
                  <div
                    className="vl-film-orb"
                    style={{
                      left: `${f.progress}%`,
                      background: activeLane.color,
                      boxShadow: `0 0 14px ${activeLane.glow}`,
                    }}
                  />
                </div>
                <div className="vl-film-meta">
                  <span>第 {f.idx} 帧</span>
                  <span>+{f.stepMs}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {(data.note || data.tipBar) && (
        <div className="sl-tip-bar">{data.note || data.tipBar}</div>
      )}
    </div>
  );
};
