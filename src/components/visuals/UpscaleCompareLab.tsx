import React, { useRef, useState } from 'react';
import { MoveHorizontal, Sparkles } from 'lucide-react';
import type { UpscaleCompareLabSlideData } from '../../engine/types';

interface Props {
  data: UpscaleCompareLabSlideData;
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

/** 480p 低清糊片 vs 4K AI 超分精修可拖拽分屏对比实验室 */
export const UpscaleCompareLab: React.FC<Props> = ({ data }) => {
  const [splitPct, setSplitPct] = useState<number>(50);
  const [dragging, setDragging] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const imgSrc = data.imageSrc || 'assets/visuals/mv-train.webp';
  const leftLabel = data.leftLabel || '480p 原始低清糊片';
  const rightLabel = data.rightLabel || '4K AI 超分精修';

  const updateFromClientX = (clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, raw)));
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') setSplitPct((v) => Math.max(4, v - 4));
    if (e.key === 'ArrowRight') setSplitPct((v) => Math.min(96, v + 4));
  };

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      <div className="vl-up-shell">
        <div className="vl-toolbar">
          <div className="vl-toolbar-group">
            <Sparkles size={14} style={{ color: 'var(--gold)' }} />
            <span className="vl-mono-meta">左右拖拽中线，实时对比 480p 糊片与 4K 超分质感</span>
          </div>
          <div className="vl-toolbar-group">
            {[
              { label: '看 4K 全局', val: 18 },
              { label: '50 / 50 对半', val: 50 },
              { label: '看 480p 原片', val: 82 },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                className={`vl-chip-btn ${Math.abs(splitPct - p.val) < 4 ? 'is-active' : ''}`}
                onClick={() => setSplitPct(p.val)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={boxRef}
          className={`vl-up-stage ${dragging ? 'is-dragging' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {/* 底层：4K 锐利精修版本（右侧露出） */}
          <img
            src={imgSrc}
            alt={rightLabel}
            className="vl-up-img vl-up-hi"
            draggable={false}
          />

          {/* 上层裁切：480p 模糊噪点低清版本（左侧露出） */}
          <div
            className="vl-up-lo-clip"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <img
              src={imgSrc}
              alt={leftLabel}
              className="vl-up-img vl-up-lo"
              draggable={false}
            />
            <div className="vl-up-noise-overlay" aria-hidden="true" />
          </div>

          {/* 左右角落标签 */}
          <span className="vl-up-tag is-left">{leftLabel}</span>
          <span className="vl-up-tag is-right">{rightLabel}</span>

          {/* 中央分割线与拖拽手柄 */}
          <div
            className="vl-up-divider"
            style={{ left: `${splitPct}%` }}
            role="slider"
            tabIndex={0}
            aria-label="超分对比滑块"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(splitPct)}
            onKeyDown={onKeyDown}
          >
            <div className="vl-up-handle">
              <MoveHorizontal size={16} />
            </div>
          </div>
        </div>

        <div className="vl-up-metrics">
          <div className="vl-up-metric-card">
            <span>分辨率跃迁</span>
            <strong>854×480 → 3840×2160</strong>
            <small>像素总量提升 20.25 倍</small>
          </div>
          <div className="vl-up-metric-card">
            <span>边缘抗锯齿</span>
            <strong>AI 语义纹理重建</strong>
            <small>并非简单拉锐化，而是重新生成真实细节</small>
          </div>
          <div className="vl-up-metric-card">
            <span>噪点与压缩块</span>
            <strong>去马赛克 + 降噪</strong>
            <small>挽救早期 AI 视频糊脸、夜景彩噪与老素材</small>
          </div>
          <div className="vl-up-metric-card">
            <span>推荐工作流</span>
            <strong>先出片，后超分</strong>
            <small>低分辨率快速抽卡定稿，成片再统一 4K 超分</small>
          </div>
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};
