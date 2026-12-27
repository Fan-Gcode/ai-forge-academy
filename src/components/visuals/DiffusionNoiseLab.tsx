import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import type { DiffusionNoiseLabSlideData } from '../../engine/types';

interface Props {
  data: DiffusionNoiseLabSlideData;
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

/** 确定性 Box-Muller 高斯电视雪花噪声缓冲，避免滑块拖动时卡顿或闪屏 */
function buildGaussianNoiseBuffer(pixelCount: number): Float32Array {
  const buf = new Float32Array(pixelCount * 3);
  let seed = 133742;
  const nextRand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed + 1) / 4294967297;
  };
  for (let i = 0; i < buf.length; i += 2) {
    const u1 = Math.max(1e-7, nextRand());
    const u2 = nextRand();
    const mag = Math.sqrt(-2.0 * Math.log(u1));
    const z0 = mag * Math.cos(2.0 * Math.PI * u2);
    const z1 = mag * Math.sin(2.0 * Math.PI * u2);
    buf[i] = z0;
    if (i + 1 < buf.length) buf[i + 1] = z1;
  }
  return buf;
}

/** 将源图像按上部居中裁切（sy = (img.height - sh) * 0.14）渲染并叠加高斯雪花噪声 */
function renderNoisyCat(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  noiseRatio: number,
  noiseBuf: Float32Array
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  const targetAspect = w / h;
  const imgAspect = img.width / img.height;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgAspect > targetAspect) {
    sw = img.height * targetAspect;
    sx = (img.width - sw) * 0.5;
  } else {
    sh = img.width / targetAspect;
    // 关键构图：上部偏中裁切，确保橘猫眼睛与脸部完美居中
    sy = (img.height - sh) * 0.14;
  }

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);

  if (noiseRatio <= 0.002) return;

  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const alpha = Math.min(1, Math.max(0, noiseRatio));
  // 模拟真实扩散方差调度：信号按 sqrt(1 - a^2) 衰减，噪声按 a 增强
  const signalScale = Math.sqrt(Math.max(0, 1 - alpha * alpha));
  const noiseScale = alpha * 78;
  const totalPixels = w * h;

  for (let p = 0; p < totalPixels; p++) {
    const idx = p * 4;
    const nIdx = (p * 3) % (noiseBuf.length - 3);
    const r0 = d[idx];
    const g0 = d[idx + 1];
    const b0 = d[idx + 2];

    const r = 128 * (1 - signalScale) + r0 * signalScale + noiseBuf[nIdx] * noiseScale;
    const g = 128 * (1 - signalScale) + g0 * signalScale + noiseBuf[nIdx + 1] * noiseScale;
    const b = 128 * (1 - signalScale) + b0 * signalScale + noiseBuf[nIdx + 2] * noiseScale;

    d[idx] = r < 0 ? 0 : r > 255 ? 255 : r;
    d[idx + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
    d[idx + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
  }

  ctx.putImageData(imgData, 0, 0);
}

/** 扩散模型加噪训练 / 去噪生成实时交互实验室 */
export const DiffusionNoiseLab: React.FC<Props> = ({ data }) => {
  const isGenerate = data.mode === 'generate';
  // sliderProgress 始终 0..100 从左到右表示本页叙事进度
  const [sliderProgress, setSliderProgress] = useState<number>(isGenerate ? 20 : 35);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [imgReady, setImgReady] = useState<boolean>(false);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const mainCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const thumbCanvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  // 真实噪声比例：训练模式 0→100%，生成模式 100%→0%
  const noisePercent = isGenerate ? 100 - sliderProgress : sliderProgress;

  const mainNoiseBuf = useMemo(() => buildGaussianNoiseBuffer(420 * 320), []);
  const thumbNoiseBuf = useMemo(() => buildGaussianNoiseBuffer(96 * 74), []);

  const thumbLevels = useMemo(
    () => (isGenerate ? [100, 75, 50, 25, 0] : [0, 25, 50, 75, 100]),
    [isGenerate]
  );

  // 加载橘猫素材
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = 'assets/visuals/diffusion-cat.webp';
    img.onload = () => {
      imgRef.current = img;
      setImgReady(true);
    };
  }, []);

  // 渲染主 Canvas
  useEffect(() => {
    if (!imgReady || !imgRef.current || !mainCanvasRef.current) return;
    renderNoisyCat(mainCanvasRef.current, imgRef.current, noisePercent / 100, mainNoiseBuf);
  }, [imgReady, noisePercent, mainNoiseBuf]);

  // 渲染 5 个缩略图 Canvas
  useEffect(() => {
    if (!imgReady || !imgRef.current) return;
    thumbLevels.forEach((lvl, idx) => {
      const c = thumbCanvasRefs.current[idx];
      if (c && imgRef.current) {
        renderNoisyCat(c, imgRef.current, lvl / 100, thumbNoiseBuf);
      }
    });
  }, [imgReady, thumbLevels, thumbNoiseBuf]);

  // 自动演示动画
  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setSliderProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 55);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const stageCaption = useMemo(() => {
    if (!isGenerate) {
      if (noisePercent < 15) return '原始高清橘猫照片：毛发纹理、瞳孔高光全部清晰完好。';
      if (noisePercent < 45) return '轻度加噪阶段：画面浮现细微颗粒，模型开始记录「细微噪声」长什么样。';
      if (noisePercent < 78) return '中度加噪阶段：主体轮廓被雪花吞噬，但毛色分布和头部结构仍隐约可辨。';
      return '纯高斯雪花态：像素彻底化为随机白噪，模型已背熟从清晰到雪花的全部退化规律。';
    }
    if (noisePercent > 82) return '第 1 步（纯噪声起点）：AI 面前只有一块随机电视雪花，等待文字提示词指明方向。';
    if (noisePercent > 52) return '中期去噪（轮廓浮现）：AI 依据提示词一步步擦掉多余雪花，橘猫的耳朵与脸型现身。';
    if (noisePercent > 18) return '精修去噪（质感重建）：眼神高光、虎斑花纹与景深虚化逐渐清晰。';
    return '最终成图（0% 噪声）：一张从未在现实世界拍过的全新橘猫高清作品诞生！';
  }, [isGenerate, noisePercent]);

  // 计算当前最接近哪个缩略图节点
  const nearestThumbIdx = thumbLevels.reduce((bestIdx, lvl, idx) => {
    return Math.abs(lvl - noisePercent) < Math.abs(thumbLevels[bestIdx] - noisePercent)
      ? idx
      : bestIdx;
  }, 0);

  return (
    <div className="vl-root">
      <div className="vl-head-with-rail">
        <div className="sl-head" style={{ marginBottom: 0 }}>
          {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
          <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
          {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
        </div>

        <div className="vl-concept-rail" aria-label="视觉核心三要素">
          <span className="vl-rail-pill is-current">主体</span>
          <span className="vl-rail-dash">—</span>
          <span className="vl-rail-pill">一致性</span>
          <span className="vl-rail-dash">—</span>
          <span className="vl-rail-pill">镜头</span>
        </div>
      </div>

      <div className="vl-diff-grid">
        {/* 左侧实时 Canvas 预览 */}
        <div className="vl-diff-stage">
          <canvas
            ref={mainCanvasRef}
            width={420}
            height={320}
            className="vl-diff-canvas"
          />
          <span className="vl-gold-pill">{data.stageTag}</span>
          <span className="vl-noise-readout">
            雪花噪声 {Math.round(noisePercent)}%
          </span>
        </div>

        {/* 右侧控制与 5 步拆解 */}
        <div className="vl-diff-panel">
          <div className="vl-diff-slider-card">
            <div className="vl-diff-slider-labels">
              <span>{isGenerate ? '全是雪花 (100%)' : '清楚原图 (0%)'}</span>
              <strong className="vl-gold-text">
                {isGenerate
                  ? `去噪进度 ${Math.round(sliderProgress)}%`
                  : `加噪强度 ${Math.round(noisePercent)}%`}
              </strong>
              <span>{isGenerate ? '清楚成图 (0%)' : '全是雪花 (100%)'}</span>
            </div>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={Math.round(sliderProgress)}
              onChange={(e) => {
                setAutoPlay(false);
                setSliderProgress(Number(e.target.value));
              }}
              className="vl-range"
              aria-label="控制扩散雪花噪声滑块"
            />

            <div className="vl-diff-actions">
              <button
                type="button"
                className={`vl-btn ${autoPlay ? 'is-primary' : ''}`}
                onClick={() => setAutoPlay((p) => !p)}
              >
                {autoPlay ? <Pause size={14} /> : <Play size={14} />}
                <span>{autoPlay ? '暂停演示' : '自动演示'}</span>
              </button>
              <button
                type="button"
                className="vl-btn"
                onClick={() => {
                  setAutoPlay(false);
                  setSliderProgress(0);
                }}
              >
                <RotateCcw size={14} />
                <span>回到起点</span>
              </button>
            </div>
          </div>

          {/* 5 步迷你缩略图链 */}
          <div className="vl-thumb-chain">
            {thumbLevels.map((lvl, idx) => {
              const targetProgress = isGenerate ? 100 - lvl : lvl;
              const active = idx === nearestThumbIdx;
              return (
                <React.Fragment key={lvl}>
                  <button
                    type="button"
                    className={`vl-thumb-node ${active ? 'is-active' : ''}`}
                    onClick={() => {
                      setAutoPlay(false);
                      setSliderProgress(targetProgress);
                    }}
                  >
                    <canvas
                      ref={(el) => {
                        thumbCanvasRefs.current[idx] = el;
                      }}
                      width={96}
                      height={74}
                      className="vl-thumb-canvas"
                    />
                    <span className="vl-thumb-lbl">{lvl}% 噪声</span>
                  </button>
                  {idx < thumbLevels.length - 1 && (
                    <span className="vl-thumb-arrow" aria-hidden="true">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* 阶段解说 + 专业术语卡片 */}
          <div className="vl-diff-caption-box">
            <p className="vl-diff-caption">{stageCaption}</p>
            <div className="vl-term-row">
              <span className="vl-term-badge">{data.footerTerm}</span>
              <span className="vl-term-explain">{data.footerExplain}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
