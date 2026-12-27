import React, { useState } from 'react';
import type { InkCoverSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';

export interface InkCoverSlideProps {
  data: InkCoverSlideData;
  onNext?: () => void;
}

const TONE_GLOW: Record<NonNullable<InkCoverSlideData['bgTone']>, string> = {
  obsidian: 'rgba(255, 194, 0, 0.16)',
  crimson: 'rgba(207, 74, 60, 0.22)',
  indigo: 'rgba(56, 189, 248, 0.18)',
  emerald: 'rgba(56, 201, 138, 0.18)',
  amber: 'rgba(245, 158, 11, 0.22)',
};

/**
 * 全出血水墨电影感封面页
 * 支持 Ken Burns 背景缩放、印章盖印动画、核心亮点标签与主行动按钮
 */
export const InkCoverSlide: React.FC<InkCoverSlideProps> = ({ data, onNext }) => {
  const [imgError, setImgError] = useState(false);
  const glow = data.bgTone ? TONE_GLOW[data.bgTone] : TONE_GLOW.obsidian;

  return (
    <section
      className="cover-stage"
      style={{
        backgroundImage: `radial-gradient(circle at 76% 28%, ${glow}, transparent 54%)`,
      }}
    >
      {data.coverImage && !imgError && (
        <img
          src={data.coverImage}
          alt=""
          className="cover-bg-img"
          onError={() => setImgError(true)}
        />
      )}
      <div className="cover-scrim" aria-hidden="true" />

      <div className="cover-content">
        <div className="cover-stage-row">
          <span className="cover-num">{data.stageNum}</span>
          <span className="cover-tag">{data.stageTag}</span>
          {data.sealText && <span className="cover-seal">{data.sealText}</span>}
        </div>

        <AnimatedChars
          as="h1"
          className="cover-h1"
          text={data.headline}
          accentWord={data.accentWord}
        />

        {data.subtitle && <p className="cover-lead">{data.subtitle}</p>}

        {data.highlights.length > 0 && (
          <div className="cover-highlights">
            {data.highlights.map((item, idx) => (
              <span key={idx} className="cover-chip">
                {item}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          className="cover-cta"
          onClick={() => {
            soundEngine.playSlideTurn(true);
            onNext?.();
          }}
        >
          <span>{data.ctaText || '开始本关学习 →'}</span>
        </button>

        {data.tipBar && (
          <div className="sl-tip-bar" style={{ marginTop: 28, maxWidth: 640 }}>
            {data.tipBar}
          </div>
        )}
      </div>
    </section>
  );
};
