import React from 'react';
import type { SectionDividerSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';

export interface SectionDividerSlideProps {
  data: SectionDividerSlideData;
}

/** 章节装饰几何纹样 */
const DividerMotif: React.FC<{ motif?: SectionDividerSlideData['motif'] }> = ({
  motif = 'halo',
}) => {
  return (
    <div className="divider-halo" aria-hidden="true">
      {motif === 'wireframe' && (
        <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ opacity: 0.45 }}>
          <polygon
            points="100,18 175,60 175,140 100,182 25,140 25,60"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1"
          />
          <line x1="100" y1="18" x2="100" y2="182" stroke="var(--gold)" strokeWidth="0.6" />
          <line x1="25" y1="60" x2="175" y2="140" stroke="var(--gold)" strokeWidth="0.6" />
          <line x1="175" y1="60" x2="25" y2="140" stroke="var(--gold)" strokeWidth="0.6" />
        </svg>
      )}
      {motif === 'wave' && (
        <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ opacity: 0.45 }}>
          <path
            d="M 16 100 Q 58 40, 100 100 T 184 100"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="1.2"
          />
          <path
            d="M 16 100 Q 58 160, 100 100 T 184 100"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.8"
            strokeDasharray="4 4"
          />
        </svg>
      )}
      {motif === 'circuit' && (
        <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ opacity: 0.45 }}>
          <rect x="64" y="64" width="72" height="72" rx="10" fill="none" stroke="var(--gold)" strokeWidth="1" />
          <circle cx="100" cy="30" r="4" fill="var(--gold)" />
          <circle cx="170" cy="100" r="4" fill="var(--gold)" />
          <circle cx="100" cy="170" r="4" fill="var(--gold)" />
          <circle cx="30" cy="100" r="4" fill="var(--gold)" />
          <line x1="100" y1="34" x2="100" y2="64" stroke="var(--gold)" strokeWidth="1" />
          <line x1="136" y1="100" x2="166" y2="100" stroke="var(--gold)" strokeWidth="1" />
          <line x1="100" y1="136" x2="100" y2="166" stroke="var(--gold)" strokeWidth="1" />
          <line x1="34" y1="100" x2="64" y2="100" stroke="var(--gold)" strokeWidth="1" />
        </svg>
      )}
      {motif === 'film' && (
        <svg viewBox="0 0 200 200" width="100%" height="100%" style={{ opacity: 0.45 }}>
          <rect x="44" y="54" width="112" height="92" rx="6" fill="none" stroke="var(--gold)" strokeWidth="1" />
          <line x1="62" y1="54" x2="62" y2="146" stroke="var(--gold)" strokeWidth="0.8" />
          <line x1="138" y1="54" x2="138" y2="146" stroke="var(--gold)" strokeWidth="0.8" />
        </svg>
      )}
    </div>
  );
};

/**
 * 章节过场大号镂空序幕页
 */
export const SectionDividerSlide: React.FC<SectionDividerSlideProps> = ({ data }) => {
  return (
    <section className="divider-stage">
      <DividerMotif motif={data.motif} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 820 }}>
        <div className="sl-eyebrow">{data.eyebrow || data.sectionTag}</div>
        <div className="divider-big-num">{data.sectionIndex}</div>

        <AnimatedChars
          as="h2"
          className="sl-headline"
          text={data.headline}
          accentWord={data.accentWord}
        />

        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}

        {data.summaryPoints && data.summaryPoints.length > 0 && (
          <div className="divider-points">
            {data.summaryPoints.map((pt, idx) => (
              <div key={idx} className="divider-point">
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--gold)',
                    fontWeight: 800,
                    marginRight: 8,
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{pt}</span>
              </div>
            ))}
          </div>
        )}

        {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
      </div>
    </section>
  );
};
