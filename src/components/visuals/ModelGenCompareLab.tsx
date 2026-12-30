import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Sparkles, Type, Layers } from 'lucide-react';
import type { ModelGenCompareLabSlideData } from '../../engine/types';
import '../../styles/visual-labs-tech.css';

interface Props {
  data: ModelGenCompareLabSlideData;
}

const CANVAS_W = 360;
const CANVAS_H = 270;
const GRID_COLS = 18;
const GRID_ROWS = 14;
const TOTAL_TOKENS = GRID_COLS * GRID_ROWS;
const TOTAL_STEPS = 20;
const PLAY_DURATION_MS = 6400;

/** 渲染带高亮词的标题 */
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

/** 确定性伪随机高斯噪点生成器，保证拖动进度条时不闪烁 */
function createDeterministicNoise(pixelCount: number): Float32Array {
  const arr = new Float32Array(pixelCount * 3);
  let seed = 133791;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < arr.length; i++) {
    // 简易 Box-Muller 近似高斯分布，范围约 [-1, 1]
    const u1 = Math.max(1e-6, nextRand());
    const u2 = nextRand();
    const g = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    arr[i] = Math.max(-1.6, Math.min(1.6, g * 0.62));
  }
  return arr;
}

/** 图片未加载完成时的保底海报绘制，防止画布出现纯黑空白 */
function drawFallbackPoster(ctx: CanvasRenderingContext2D) {
  const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
  grad.addColorStop(0, '#2a1810');
  grad.addColorStop(0.5, '#8c3b1e');
  grad.addColorStop(1, '#e69f2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  ctx.fillStyle = 'rgba(255, 224, 130, 0.28)';
  ctx.beginPath();
  ctx.arc(CANVAS_W * 0.68, CANVAS_H * 0.36, 68, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff6e0';
  ctx.font = 'bold 26px "PingFang SC", sans-serif';
  ctx.fillText('暖调手冲咖啡', 26, 78);
  ctx.font = '14px "PingFang SC", sans-serif';
  ctx.fillStyle = '#ffd782';
  ctx.fillText('AI 视觉生成范式对比靶图', 26, 106);

  ctx.fillStyle = 'rgba(20, 14, 10, 0.65)';
  ctx.fillRect(24, 168, CANVAS_W - 48, 74);
  ctx.strokeStyle = '#ffc200';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(24, 168, CANVAS_W - 48, 74);
  ctx.fillStyle = '#f4f1e9';
  ctx.font = '13px monospace';
  ctx.fillText('PROMPT: WARM ARTISAN POSTER · 4K', 38, 210);
}

const COMPARE_ROWS = [
  {
    dim: '画图方式',
    ar: '像写文章接龙一样，从左上到右下按顺序逐块精绘，对位置与字形把控极严。',
    diff: '像暗房冲印照片一样，整张画布先铺满雪花噪点，再全局同步擦出清晰光影。',
  },
  {
    dim: '拿手长板',
    ar: '极懂复杂中文长指令，海报里的中文字体排版、九宫格与多轮局部改字最听话。',
    diff: '整体光影过渡、电影氛围感与写实材质表现极强，大场景艺术上限很高。',
  },
  {
    dim: '新手怎么选',
    ar: '画面里要直接带清晰中文标题、做表情包九宫格、边聊边改细节 → 选 GPT Image。',
    diff: '做电影感分镜首帧、氛围大片、写实人像与概念插画 → 选 即梦 / Flux / Midjourney。',
  },
];

export const ModelGenCompareLab: React.FC<Props> = ({ data }) => {
  const [progress, setProgress] = useState<number>(36);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [imageReady, setImageReady] = useState<boolean>(false);

  const arCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const diffCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // 离屏缓存：原图像素、粗略模糊像素、确定性噪点
  const targetDataRef = useRef<ImageData | null>(null);
  const coarseDataRef = useRef<ImageData | null>(null);
  const sourceCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const noiseRef = useRef<Float32Array | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // 初始化噪点与目标海报图片
  useEffect(() => {
    noiseRef.current = createDeterministicNoise(CANVAS_W * CANVAS_H);

    const buildCaches = (drawSource: (ctx: CanvasRenderingContext2D) => void) => {
      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = CANVAS_W;
      srcCanvas.height = CANVAS_H;
      const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
      if (!srcCtx) return;

      drawSource(srcCtx);
      sourceCanvasRef.current = srcCanvas;
      targetDataRef.current = srcCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);

      // 生成低频模糊缓冲用于模拟扩散早期“大色块轮廓先浮现”
      const tinyCanvas = document.createElement('canvas');
      tinyCanvas.width = 24;
      tinyCanvas.height = 18;
      const tinyCtx = tinyCanvas.getContext('2d');
      const coarseCanvas = document.createElement('canvas');
      coarseCanvas.width = CANVAS_W;
      coarseCanvas.height = CANVAS_H;
      const coarseCtx = coarseCanvas.getContext('2d', { willReadFrequently: true });
      if (tinyCtx && coarseCtx) {
        tinyCtx.drawImage(srcCanvas, 0, 0, 24, 18);
        coarseCtx.imageSmoothingEnabled = true;
        coarseCtx.drawImage(tinyCanvas, 0, 0, CANVAS_W, CANVAS_H);
        coarseDataRef.current = coarseCtx.getImageData(0, 0, CANVAS_W, CANVAS_H);
      }
      setImageReady((v) => !v);
    };

    // 先绘制保底图确保首帧可用
    buildCaches(drawFallbackPoster);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      buildCaches((ctx) => {
        // 居中裁剪填充 4:3 画布（object-fit: cover 效果）
        const imgRatio = img.naturalWidth / img.naturalHeight;
        const canvasRatio = CANVAS_W / CANVAS_H;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;
        if (imgRatio > canvasRatio) {
          sw = img.naturalHeight * canvasRatio;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / canvasRatio;
          sy = (img.naturalHeight - sh) / 2;
        }
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, CANVAS_W, CANVAS_H);
      });
    };
    img.src = 'assets/visuals/poster-warm-a.webp';
  }, []);

  // 绘制左右两块画布
  const renderCanvases = useCallback((pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    const ratio = clamped / 100;

    // 1. 左侧：自回归逐块光栅扫描画布
    const arCanvas = arCanvasRef.current;
    const srcCanvas = sourceCanvasRef.current;
    if (arCanvas && srcCanvas) {
      const ctx = arCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0e0e0d';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        const cellW = CANVAS_W / GRID_COLS;
        const cellH = CANVAS_H / GRID_ROWS;

        // 绘制未生成区域的微弱 Token 网格底纹
        ctx.strokeStyle = 'rgba(244, 241, 233, 0.06)';
        ctx.lineWidth = 1;
        for (let c = 1; c < GRID_COLS; c++) {
          const x = Math.round(c * cellW) + 0.5;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, CANVAS_H);
          ctx.stroke();
        }
        for (let r = 1; r < GRID_ROWS; r++) {
          const y = Math.round(r * cellH) + 0.5;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(CANVAS_W, y);
          ctx.stroke();
        }

        const completedCount = Math.floor(ratio * TOTAL_TOKENS);

        // 逐块绘制已生成的图像 Token
        for (let i = 0; i < completedCount; i++) {
          const r = Math.floor(i / GRID_COLS);
          const c = i % GRID_COLS;
          const x = Math.floor(c * cellW);
          const y = Math.floor(r * cellH);
          const w = Math.ceil((c + 1) * cellW) - x;
          const h = Math.ceil((r + 1) * cellH) - y;
          ctx.drawImage(srcCanvas, x, y, w, h, x, y, w, h);
        }

        // 在当前正在预测的 Token 位置绘制发光金色光标
        if (completedCount < TOTAL_TOKENS) {
          const curR = Math.floor(completedCount / GRID_COLS);
          const curC = completedCount % GRID_COLS;
          const cx = Math.floor(curC * cellW);
          const cy = Math.floor(curR * cellH);
          const cw = Math.ceil((curC + 1) * cellW) - cx;
          const ch = Math.ceil((curR + 1) * cellH) - cy;

          // 扫描前沿浅色提示带
          ctx.fillStyle = 'rgba(255, 194, 0, 0.22)';
          ctx.fillRect(cx, cy, cw, ch);

          // 金色高亮外框 + 光晕
          ctx.save();
          ctx.shadowColor = '#ffc200';
          ctx.shadowBlur = 12;
          ctx.strokeStyle = '#ffc200';
          ctx.lineWidth = 2;
          ctx.strokeRect(cx + 1, cy + 1, cw - 2, ch - 2);
          ctx.restore();

          // 下一个待预测块微弱虚线框
          if (completedCount + 1 < TOTAL_TOKENS) {
            const nextR = Math.floor((completedCount + 1) / GRID_COLS);
            const nextC = (completedCount + 1) % GRID_COLS;
            ctx.strokeStyle = 'rgba(255, 194, 0, 0.42)';
            ctx.setLineDash([3, 3]);
            ctx.lineWidth = 1;
            ctx.strokeRect(
              Math.floor(nextC * cellW) + 1,
              Math.floor(nextR * cellH) + 1,
              Math.ceil(cellW) - 2,
              Math.ceil(cellH) - 2,
            );
            ctx.setLineDash([]);
          }
        }
      }
    }

    // 2. 右侧：扩散模型全局去噪画布
    const diffCanvas = diffCanvasRef.current;
    const targetData = targetDataRef.current;
    const coarseData = coarseDataRef.current;
    const noise = noiseRef.current;

    if (diffCanvas && targetData && coarseData && noise) {
      const ctx = diffCanvas.getContext('2d');
      if (ctx) {
        const out = ctx.createImageData(CANVAS_W, CANVAS_H);
        const dst = out.data;
        const src = targetData.data;
        const coarse = coarseData.data;

        // 噪点幅度随步数平滑衰减：0% 时纯雪花，100% 时零噪点
        const noiseWeight = Math.pow(1 - ratio, 1.35);
        // 细节锐化权重：前半段先浮现低频整体构图，后半段补齐高频细节
        const detailWeight = Math.min(1, Math.max(0, (ratio - 0.18) / 0.72));
        const imgWeight = 1 - noiseWeight;

        const totalPx = CANVAS_W * CANVAS_H;
        for (let p = 0; p < totalPx; p++) {
          const i4 = p * 4;
          const i3 = p * 3;

          const baseR = coarse[i4] * (1 - detailWeight) + src[i4] * detailWeight;
          const baseG = coarse[i4 + 1] * (1 - detailWeight) + src[i4 + 1] * detailWeight;
          const baseB = coarse[i4 + 2] * (1 - detailWeight) + src[i4 + 2] * detailWeight;

          const nR = 128 + noise[i3] * 118;
          const nG = 128 + noise[i3 + 1] * 118;
          const nB = 128 + noise[i3 + 2] * 118;

          dst[i4] = Math.max(0, Math.min(255, baseR * imgWeight + nR * noiseWeight));
          dst[i4 + 1] = Math.max(0, Math.min(255, baseG * imgWeight + nG * noiseWeight));
          dst[i4 + 2] = Math.max(0, Math.min(255, baseB * imgWeight + nB * noiseWeight));
          dst[i4 + 3] = 255;
        }
        ctx.putImageData(out, 0, 0);
      }
    }
  }, []);

  useEffect(() => {
    renderCanvases(progress);
  }, [progress, imageReady, renderCanvases]);

  // 播放动画循环
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    lastTimeRef.current = performance.now();
    const tick = (now: number) => {
      const dt = now - lastTimeRef.current;
      lastTimeRef.current = now;
      const deltaPct = (dt / PLAY_DURATION_MS) * 100;

      setProgress((prev) => {
        const next = prev + deltaPct;
        if (next >= 100) {
          setIsPlaying(false);
          return 100;
        }
        return next;
      });
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying]);

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (progress >= 99.5) {
        setProgress(0);
      }
      setIsPlaying(true);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const completedTokens = Math.floor((progress / 100) * TOTAL_TOKENS);
  const currentStep = Math.max(1, Math.min(TOTAL_STEPS, Math.ceil((progress / 100) * TOTAL_STEPS)));
  const noiseLevelPct = Math.round(Math.pow(1 - progress / 100, 1.35) * 100);

  return (
    <div className="vlt-root">
      <div className="sl-head vlt-head-compact">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        </div>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {/* 左右双画布实时生成对比 */}
      <div className="vlt-gen-grid">
        {/* 左栏：自回归模型 */}
        <section className="vlt-gen-card">
          <div className="vlt-gen-card-top">
            <div>
              <div className="vlt-gen-kicker">路线 A · 逐块精绘</div>
              <h3 className="vlt-gen-title">自回归生图（Autoregressive）</h3>
              <p className="vlt-gen-sub">代表：GPT Image · 中文排版与长指令极稳</p>
            </div>
            <span className="vlt-badge vlt-badge-gold">
              <Type size={12} /> 精准听话 · 文字强
            </span>
          </div>

          <div className="vlt-canvas-frame">
            <canvas
              ref={arCanvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="vlt-canvas"
            />
            <div className="vlt-canvas-hud">
              <span className="vlt-hud-pill">
                视觉区块：{completedTokens} / {TOTAL_TOKENS}
              </span>
              <span className="vlt-hud-pill is-accent">
                {progress >= 100 ? '全图绘制完成' : '按顺序逐块绘制中'}
              </span>
            </div>
          </div>
        </section>

        {/* 右栏：扩散模型 */}
        <section className="vlt-gen-card">
          <div className="vlt-gen-card-top">
            <div>
              <div className="vlt-gen-kicker">路线 B · 全局去噪</div>
              <h3 className="vlt-gen-title">扩散生图（Diffusion）</h3>
              <p className="vlt-gen-sub">代表：即梦 / Flux / Midjourney · 光影质感强</p>
            </div>
            <span className="vlt-badge vlt-badge-cyan">
              <Layers size={12} /> 氛围光影 · 质感强
            </span>
          </div>

          <div className="vlt-canvas-frame">
            <canvas
              ref={diffCanvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="vlt-canvas"
            />
            <div className="vlt-canvas-hud">
              <span className="vlt-hud-pill">
                示意步数： {progress <= 0 ? 0 : currentStep} / {TOTAL_STEPS}
              </span>
              <span className="vlt-hud-pill is-cyan">
                示意噪量：{noiseLevelPct}%
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* 播放与进度控制条 */}
      <div className="vlt-control-bar">
        <div className="vlt-control-actions">
          <button
            type="button"
            className="vlt-btn vlt-btn-primary"
            onClick={handleTogglePlay}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? '暂停' : '播放对比'}</span>
          </button>
          <button type="button" className="vlt-btn vlt-btn-ghost" onClick={handleReset}>
            <RotateCcw size={14} />
            <span>重置</span>
          </button>
        </div>

        <div className="vlt-scrubber-wrap">
          <div className="vlt-scrubber-labels">
            <span>示意进度</span>
            <span className="vlt-mono-gold">{Math.round(progress)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={0.5}
            value={progress}
            onChange={(e) => {
              setIsPlaying(false);
              setProgress(Number(e.target.value));
            }}
            className="vlt-range"
            aria-label="调整生图原理示意进度"
          />
          <div className="vlt-milestone-row">
            {[
              { label: '0% 起点', val: 0 },
              { label: '30% 中间态', val: 30 },
              { label: '70% 中间态', val: 70 },
              { label: '100% 成图', val: 100 },
            ].map((m) => (
              <button
                key={m.val}
                type="button"
                className={`vlt-milestone-btn ${Math.abs(progress - m.val) < 4 ? 'is-active' : ''}`}
                onClick={() => {
                  setIsPlaying(false);
                  setProgress(m.val);
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 三行新手一句话总结表 */}
      <div className="vlt-takeaway-card">
        <div className="vlt-takeaway-head">
          <Sparkles size={14} />
          <span>原理、现象与产品实测</span>
        </div>
        <div className="vlt-takeaway-table-wrap">
          <table className="vlt-takeaway-table">
            <thead>
              <tr>
                <th>对比维度</th>
                <th>自回归</th>
                <th>扩散</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((row) => (
                <tr key={row.dim}>
                  <td className="vlt-dim-cell">{row.dim}</td>
                  <td>{row.ar}</td>
                  <td>{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};

export default ModelGenCompareLab;
