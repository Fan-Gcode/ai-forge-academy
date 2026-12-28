import React from 'react';
import type { SectionDividerSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';

export interface SectionDividerSlideProps {
  data: SectionDividerSlideData;
}

/** 章节大气背景主题纹样（halo / wireframe / wave / circuit / film） */
const DividerMotif: React.FC<{ motif?: SectionDividerSlideData['motif'] }> = ({
  motif = 'halo',
}) => {
  if (motif === 'wireframe') {
    return (
      <div className="divider-backdrop divider-motif-wireframe" aria-hidden="true">
        <svg viewBox="0 0 420 340" className="divider-motif-svg">
          {/* 2.5D 倾斜透视网格平面 */}
          <g transform="translate(210 175) skewX(-24) scale(1, 0.56) translate(-150 -150)">
            {Array.from({ length: 7 }).map((_, i) => (
              <React.Fragment key={i}>
                <line
                  x1={i * 50}
                  y1="0"
                  x2={i * 50}
                  y2="300"
                  stroke="var(--gold)"
                  strokeOpacity={i === 3 ? 0.52 : 0.22}
                  strokeWidth={i === 3 ? 1.4 : 1}
                />
                <line
                  x1="0"
                  y1={i * 50}
                  x2="300"
                  y2={i * 50}
                  stroke="var(--gold)"
                  strokeOpacity={i === 3 ? 0.52 : 0.22}
                  strokeWidth={i === 3 ? 1.4 : 1}
                />
              </React.Fragment>
            ))}
            <rect
              x="100"
              y="100"
              width="100"
              height="100"
              fill="var(--gold)"
              fillOpacity="0.08"
              stroke="var(--gold)"
              strokeWidth="1.5"
            />
          </g>
          {/* 悬浮立体框线 */}
          <g transform="translate(210 120) skewX(-24) scale(0.65, 0.36) translate(-150 -150)">
            <rect
              x="70"
              y="70"
              width="160"
              height="160"
              fill="none"
              stroke="var(--cyan)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </g>
          <circle cx="210" cy="120" r="4" fill="var(--gold)" />
          <line x1="210" y1="120" x2="210" y2="175" stroke="var(--gold)" strokeOpacity="0.4" strokeDasharray="3 3" />
        </svg>
      </div>
    );
  }

  if (motif === 'wave') {
    return (
      <div className="divider-backdrop divider-motif-wave" aria-hidden="true">
        <svg viewBox="0 0 400 360" className="divider-motif-svg">
          {/* 同心声波弧 */}
          {[54, 92, 130, 168].map((r, i) => (
            <path
              key={r}
              d={`M ${240 - r * 0.72} ${180 - r * 0.7} A ${r} ${r} 0 0 1 ${240 - r * 0.72} ${180 + r * 0.7}`}
              fill="none"
              stroke="var(--gold)"
              strokeOpacity={0.55 - i * 0.11}
              strokeWidth={i === 0 ? 1.8 : 1.2}
              strokeDasharray={i % 2 === 1 ? '6 6' : undefined}
              className="divider-wave-arc"
              style={{ animationDelay: `${i * 0.35}s` }}
            />
          ))}
          {/* 谐波正弦波带 */}
          <path
            d="M 24 180 Q 108 100, 192 180 T 360 180"
            fill="none"
            stroke="var(--gold)"
            strokeOpacity="0.48"
            strokeWidth="1.5"
          />
          <path
            d="M 24 180 Q 108 250, 192 180 T 360 180"
            fill="none"
            stroke="var(--gold)"
            strokeOpacity="0.28"
            strokeWidth="1.1"
            strokeDasharray="4 5"
          />
          <circle cx="240" cy="180" r="6" fill="var(--gold)" fillOpacity="0.7" />
        </svg>
      </div>
    );
  }

  if (motif === 'circuit') {
    return (
      <div className="divider-backdrop divider-motif-circuit" aria-hidden="true">
        <svg viewBox="0 0 380 340" className="divider-motif-svg">
          <g stroke="var(--gold)" strokeWidth="1.3" fill="none" strokeOpacity="0.42">
            {/* 中央芯片 */}
            <rect x="148" y="128" width="84" height="84" rx="12" fill="var(--gold)" fillOpacity="0.06" strokeOpacity="0.65" />
            <rect x="166" y="146" width="48" height="48" rx="6" strokeDasharray="4 4" />
            {/* 正交金色走线 */}
            <path d="M190 128 V70 H258 V46" />
            <path d="M170 128 V86 H96 V58" />
            <path d="M232 154 H304 V112 H344" />
            <path d="M232 186 H292 V246 H338" />
            <path d="M190 212 V276 H244 V304" />
            <path d="M148 170 H76 V228 H36" />
          </g>
          {[
            [258, 46],
            [96, 58],
            [344, 112],
            [338, 246],
            [244, 304],
            [36, 228],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="5" fill="var(--bg)" stroke="var(--gold)" strokeWidth="1.6" strokeOpacity="0.7" />
              <circle cx={cx} cy={cy} r="2" fill="var(--gold)" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (motif === 'film') {
    return (
      <div className="divider-backdrop divider-motif-film" aria-hidden="true">
        <svg viewBox="0 0 340 380" className="divider-motif-svg">
          {/* 竖向电影胶片双轨与齿孔 */}
          <rect x="86" y="14" width="168" height="352" rx="8" fill="none" stroke="var(--gold)" strokeOpacity="0.34" strokeWidth="1.2" />
          <line x1="114" y1="14" x2="114" y2="366" stroke="var(--gold)" strokeOpacity="0.32" strokeWidth="1" />
          <line x1="226" y1="14" x2="226" y2="366" stroke="var(--gold)" strokeOpacity="0.32" strokeWidth="1" />
          {Array.from({ length: 11 }).map((_, i) => (
            <React.Fragment key={i}>
              <rect x="95" y={28 + i * 31} width="11" height="16" rx="2" fill="none" stroke="var(--gold)" strokeOpacity="0.45" />
              <rect x="234" y={28 + i * 31} width="11" height="16" rx="2" fill="none" stroke="var(--gold)" strokeOpacity="0.45" />
            </React.Fragment>
          ))}
          {[62, 152, 242].map((y, idx) => (
            <g key={y}>
              <rect
                x="124"
                y={y}
                width="92"
                height="72"
                rx="4"
                fill={idx === 1 ? 'var(--gold)' : 'none'}
                fillOpacity={idx === 1 ? 0.08 : 0}
                stroke="var(--gold)"
                strokeOpacity={idx === 1 ? 0.65 : 0.28}
              />
              <text
                x="132"
                y={y + 15}
                fill="var(--gold)"
                fillOpacity="0.55"
                fontSize="8.5"
                fontFamily="var(--font-mono)"
              >
                2{4 + idx}A
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  /* 默认 'halo'：旋转虚线八卦星环 */
  return (
    <div className="divider-backdrop divider-motif-halo" aria-hidden="true">
      <svg viewBox="0 0 360 360" className="divider-motif-svg art-spin-slow">
        <circle
          cx="180"
          cy="180"
          r="156"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle
          cx="180"
          cy="180"
          r="116"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="1"
        />
        <circle
          cx="180"
          cy="180"
          r="74"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.24"
          strokeDasharray="3 5"
        />
        {Array.from({ length: 8 }, (_, i) => i * 45).map((deg) => (
          <g key={deg} transform={`rotate(${deg} 180 180)`}>
            <line x1="168" y1="36" x2="192" y2="36" stroke="var(--gold)" strokeOpacity="0.55" strokeWidth="1.8" />
            <line x1="172" y1="43" x2="188" y2="43" stroke="var(--gold)" strokeOpacity="0.35" strokeWidth="1.4" />
          </g>
        ))}
      </svg>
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

        {data.subtitle && (
          <p className="sl-subtitle">
            <RichText text={data.subtitle} />
          </p>
        )}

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
                <RichText text={pt} />
              </div>
            ))}
          </div>
        )}

        {data.tipBar && (
          <div className="sl-tip-bar">
            <RichText text={data.tipBar} />
          </div>
        )}
      </div>
    </section>
  );
};
