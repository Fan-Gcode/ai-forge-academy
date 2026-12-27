import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ZoomIn } from 'lucide-react';
import type { GearFeatureSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { BrandLogo } from '../visuals/BrandLogo';

export interface GearFeatureSlideProps {
  data: GearFeatureSlideData;
}

/**
 * 装备与核心特性双栏讲解页
 * 标题旁自动呈现品牌 Logo，右侧支持官方真实界面预览（点击放大）、金句引用、一键复制提示词与实操要点
 */
export const GearFeatureSlide: React.FC<GearFeatureSlideProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setCopied(false);
    setLightboxOpen(false);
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
    window.setTimeout(() => setCopied(false), 1600);
  };

  const openLightbox = () => {
    if (!data.screenshot) return;
    soundEngine.playClick();
    setLightboxOpen(true);
  };

  const shotAlt = data.screenshotCaption || data.headline;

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
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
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
                  <span>{feat.title}</span>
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
                <div className="gear-row-desc">{feat.description}</div>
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
                className="real-shot-media"
                onClick={openLightbox}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox();
                  }
                }}
                aria-label="点击放大查看官方界面截图"
              >
                <img
                  className="real-shot-img"
                  src={data.screenshot}
                  alt={shotAlt}
                />
                <span className="real-shot-hover-hint">
                  <ZoomIn size={13} />
                  <span>点击放大查看原图</span>
                </span>
              </div>
              {data.screenshotCaption && (
                <div className="real-shot-caption">{data.screenshotCaption}</div>
              )}
            </div>
          )}

          {data.rightQuote && (
            <blockquote
              className="gear-quote-box"
              style={{ margin: 0 }}
            >
              “{data.rightQuote}”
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
              <div>{data.chinaNote}</div>
            </div>
          )}
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}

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
                <img
                  className="real-lightbox-img"
                  src={data.screenshot}
                  alt={shotAlt}
                />
              </div>
              {data.screenshotCaption && (
                <div className="real-lightbox-caption">
                  {data.screenshotCaption}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
