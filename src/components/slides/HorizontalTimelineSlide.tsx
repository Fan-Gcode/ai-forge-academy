import React from 'react';
import type { HorizontalTimelineSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';

export interface HorizontalTimelineSlideProps {
  data: HorizontalTimelineSlideData;
}

/**
 * 横向里程碑演进时间轴
 * 支持高亮标志性转折点节点（highlight）
 */
export const HorizontalTimelineSlide: React.FC<HorizontalTimelineSlideProps> = ({
  data,
}) => {
  return (
    <section>
      <header className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <AnimatedChars
          as="h2"
          className="sl-headline"
          text={data.headline}
          accentWord={data.accentWord}
        />
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </header>

      <div className="timeline-track">
        {data.events.map((ev, idx) => (
          <article
            key={idx}
            className={`timeline-node ${ev.highlight ? 'is-hi' : ''}`}
          >
            <span className="timeline-dot" aria-hidden="true" />
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 16,
                  fontWeight: 900,
                  color: 'var(--gold)',
                }}
              >
                {ev.year}
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '2px 7px',
                  borderRadius: 4,
                  background: ev.highlight ? 'var(--gold)' : 'var(--gold-soft)',
                  color: ev.highlight ? '#111' : 'var(--gold)',
                }}
              >
                {ev.tag}
              </span>
            </div>
            <h3
              style={{
                margin: '0 0 6px',
                fontSize: 15.5,
                fontWeight: 800,
                color: 'var(--paper)',
              }}
            >
              {ev.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 13,
                lineHeight: 1.6,
                color: 'var(--paper-soft)',
              }}
            >
              {ev.summary}
            </p>
          </article>
        ))}
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
