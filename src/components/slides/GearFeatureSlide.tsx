import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn } from 'lucide-react';
import type { GearFeatureSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { showToast } from '../../engine/toast';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';
import { BrandLogo } from '../visuals/BrandLogo';

export interface GearFeatureSlideProps {
  data: GearFeatureSlideData;
}

/**
 * 装备与核心特性双栏讲解页
 * 标题旁自动呈现品牌 Logo，右侧支持官方真实界面预览（含交互式视觉标注热点 + 点击放大）、
 * 金句引用、一键复制提示词与实操要点
 */
export const GearFeatureSlide: React.FC<GearFeatureSlideProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeAnnIdx, setActiveAnnIdx] = useState(0);

  useEffect(() => {
    setCopied(false);
    setLightboxOpen(false);
    setActiveAnnIdx(0);
  }, [data.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [lightboxOpen]);

  const handleCopy = () => {
    if (!data.promptExample) return;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(data.promptExample.content).catch(() => {});
    }
    soundEngine.playClick();
    setCopied(true);
    showToast('已复制示例内容，可直接粘贴使用');
    window.setTimeout(() => setCopied(false), 1600);
  };

  const openLightbox = () => {
    if (!data.screenshot) return;
    soundEngine.playClick();
    setLightboxOpen(true);
  };

  const shotAlt = data.screenshotCaption || data.headline;
  const annotations = data.annotations ?? [];
  const hasAnnotations = annotations.length > 0;
  const safeAnnIdx = Math.min(activeAnnIdx, Math.max(0, annotations.length - 1));
  const activeAnn = annotations[safeAnnIdx];

  const selectAnnotation = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    soundEngine.playClick();
    setActiveAnnIdx(idx);
  };

  const renderAnnotationLayer = (isLightbox = false) => {
    if (!hasAnnotations) return null;
    return (
      <div className="shot-ann-layer">
        {annotations.map((ann, idx) => {
          const tone = ann.tone || 'gold';
          const isBox = ann.w !== undefined && ann.h !== undefined;
          const isActive = idx === safeAnnIdx;
          const isDimmed = !isActive;
          const pillBelow = ann.y < 14;
          const pillRight = ann.x > 64;

          if (isBox) {
            return (
              <button
                key={`${ann.num}-${idx}`}
                type="button"
                className={`shot-ann-box is-tone-${tone} ${isActive ? 'is-active' : ''} ${
                  isDimmed ? 'is-dimmed' : ''
                } ${isLightbox ? 'is-lightbox' : ''}`}
                style={{
                  left: `${ann.x}%`,
                  top: `${ann.y}%`,
                  width: `${ann.w}%`,
                  height: `${ann.h}%`,
                }}
                onClick={(e) => selectAnnotation(e, idx)}
                aria-label={`标注 ${ann.num}：${ann.label}`}
              >
                <span className="shot-ann-badge">{ann.num}</span>
                <span
                  className={`shot-ann-pill ${pillBelow ? 'is-below' : ''} ${
                    pillRight ? 'is-align-right' : ''
                  }`}
                >
                  {ann.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={`${ann.num}-${idx}`}
              type="button"
              className={`shot-ann-beacon is-tone-${tone} ${isActive ? 'is-active' : ''} ${
                isDimmed ? 'is-dimmed' : ''
              } ${isLightbox ? 'is-lightbox' : ''}`}
              style={{
                left: `${ann.x}%`,
                top: `${ann.y}%`,
              }}
              onClick={(e) => selectAnnotation(e, idx)}
              aria-label={`热点 ${ann.num}：${ann.label}`}
            >
              <span className="shot-ann-pulse-ring" aria-hidden="true" />
              <span className="shot-ann-dot">{ann.num}</span>
              <span
                className={`shot-ann-pill is-point ${
                  pillRight ? 'is-align-right' : ''
                }`}
              >
                {ann.label}
              </span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <section>
      <header className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div className="sl-title-row">
          {data.brandKey && <BrandLogo brand={data.brandKey} size={40} />}
          <AnimatedChars
            as="h2"
            className="sl-headline"
            text={data.headline}
            accentWord={data.accentWord}
          />
        </div>
        {data.subtitle && (
          <p className="sl-subtitle">
            <RichText text={data.subtitle} />
          </p>
        )}
      </header>

      <div className="gear-layout">
        <div className="gear-list">
          {data.features.map((feat, idx) => (
            <div key={idx} className="gear-row">
              <span className="gear-row-idx">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div style={{ flex: 1 }}>
                <div className="gear-row-title">
                  {feat.brandKey && <BrandLogo brand={feat.brandKey} size={20} />}
                  <span>
                    <RichText text={feat.title} />
                  </span>
                  {feat.badge && (
                    <span
                      style={{
                        fontSize: 11,
                        padding: '2px 7px',
                        borderRadius: 4,
                        background: 'var(--gold-soft)',
                        color: 'var(--gold)',
                        fontWeight: 700,
                      }}
                    >
                      {feat.badge}
                    </span>
                  )}
                </div>
                <div className="gear-row-desc">
                  <RichText text={feat.description} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="gear-side">
          {data.screenshot && (
            <div className="real-shot-frame is-compact">
              <div className="real-shot-bar">
                <div className="real-shot-bar-left">
                  <span className="t-dot" style={{ background: '#ff5f56' }} />
                  <span className="t-dot" style={{ background: '#ffbd2e' }} />
                  <span className="t-dot" style={{ background: '#27c93f' }} />
                  <span className="real-shot-badge">真实官方界面</span>
                </div>
                <button
                  type="button"
                  className="real-shot-zoom-btn"
                  onClick={openLightbox}
                >
                  <ZoomIn size={12} />
                  <span>放大查看</span>
                </button>
              </div>
              <div
                role="button"
                tabIndex={0}
                className={`real-shot-media ${hasAnnotations ? 'has-annotations' : ''}`}
                onClick={openLightbox}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox();
                  }
                }}
                aria-label="点击放大查看官方界面截图"
              >
                <div className="shot-stage-wrap">
                  <img
                    className="real-shot-img"
                    src={data.screenshot}
                    alt={shotAlt}
                  />
                  {renderAnnotationLayer(false)}
                </div>
                <span className="real-shot-hover-hint">
                  <ZoomIn size={13} />
                  <span>点击放大查看原图</span>
                </span>
              </div>

              {/* 交互式热点解析读数条 */}
              {hasAnnotations && activeAnn && (
                <div className="shot-ann-readout">
                  <div className="shot-ann-readout-tabs">
                    {annotations.map((ann, idx) => (
                      <button
                        key={`${ann.num}-${idx}`}
                        type="button"
                        className={`shot-ann-chip is-tone-${ann.tone || 'gold'} ${
                          idx === safeAnnIdx ? 'is-active' : ''
                        }`}
                        onClick={(e) => selectAnnotation(e, idx)}
                      >
                        <span>{ann.num}</span>
                      </button>
                    ))}
                    <span className="shot-ann-readout-label">
                      {activeAnn.label}
                    </span>
                  </div>
                  {activeAnn.detail && (
                    <div className="shot-ann-readout-detail">
                      <RichText text={activeAnn.detail} />
                    </div>
                  )}
                </div>
              )}

              {data.screenshotCaption && (
                <div className="real-shot-caption">
                  <RichText text={data.screenshotCaption} />
                </div>
              )}
            </div>
          )}

          {data.rightQuote && (
            <blockquote className="gear-quote-box" style={{ margin: 0 }}>
              “<RichText text={data.rightQuote} />”
            </blockquote>
          )}

          {data.promptExample && (
            <div className="prompt-copy-box">
              <div className="prompt-copy-head">
                <span>{data.promptExample.label}</span>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={handleCopy}
                >
                  {copied ? '已复制 ✓' : '一键复制'}
                </button>
              </div>
              <pre className="prompt-copy-pre">{data.promptExample.content}</pre>
            </div>
          )}

          {data.chinaNote && (
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 'var(--radius-md)',
                border: '1px dashed var(--line-strong)',
                background: 'var(--panel)',
                fontSize: 13,
                lineHeight: 1.6,
                color: 'var(--paper-soft)',
              }}
            >
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 800,
                  color: 'var(--gold)',
                  marginBottom: 4,
                  letterSpacing: '0.06em',
                }}
              >
                实操要点
              </div>
              <div>
                <RichText text={data.chinaNote} />
              </div>
            </div>
          )}
        </div>
      </div>

      {data.tipBar && (
        <div className="sl-tip-bar">
          <RichText text={data.tipBar} />
        </div>
      )}

      {lightboxOpen &&
        data.screenshot &&
        createPortal(
          <div
            className="real-lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={shotAlt}
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="real-lightbox-dialog"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="real-lightbox-bar">
                <div className="real-shot-bar-left">
                  <span className="t-dot" style={{ background: '#ff5f56' }} />
                  <span className="t-dot" style={{ background: '#ffbd2e' }} />
                  <span className="t-dot" style={{ background: '#27c93f' }} />
                  <span className="real-shot-badge">真实官方界面</span>
                  <span className="real-lightbox-title">{data.headline}</span>
                </div>
                <button
                  type="button"
                  className="real-lightbox-close"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="关闭大图预览"
                >
                  <X size={16} />
                  <span>关闭</span>
                </button>
              </div>
              <div className="real-lightbox-body">
                <div className="shot-stage-wrap is-lightbox">
                  <img
                    className="real-lightbox-img"
                    src={data.screenshot}
                    alt={shotAlt}
                  />
                  {renderAnnotationLayer(true)}
                </div>
              </div>
              {(activeAnn || data.screenshotCaption) && (
                <div className="real-lightbox-caption">
                  {hasAnnotations && activeAnn ? (
                    <div className="lightbox-step-sync">
                      <span className="lightbox-step-pill">
                        {activeAnn.num} · {activeAnn.label}
                      </span>
                      <span>
                        <RichText
                          text={activeAnn.detail || data.screenshotCaption || ''}
                        />
                      </span>
                    </div>
                  ) : (
                    <RichText text={data.screenshotCaption || ''} />
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
