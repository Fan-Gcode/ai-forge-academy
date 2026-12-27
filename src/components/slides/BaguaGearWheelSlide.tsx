import React, { useEffect, useState } from 'react';
import type { BaguaGearWheelSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { BrandLogo } from '../visuals/BrandLogo';

export interface BaguaGearWheelSlideProps {
  data: BaguaGearWheelSlideData;
  onJumpToSlide?: (slideId: string) => void;
}

const ARENA_SIZE = 390;
const CENTER = ARENA_SIZE / 2;
const RADIUS = 148;

/**
 * 七星/八卦装备轮盘互动总览页
 * 点击或悬停外圈装备节点时，中心金光射线实时指向当前节点并联动左侧详情卡
 */
export const BaguaGearWheelSlide: React.FC<BaguaGearWheelSlideProps> = ({
  data,
  onJumpToSlide,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [data.id]);

  const items = data.items;
  const safeIdx = Math.min(activeIdx, Math.max(0, items.length - 1));
  const active = items[safeIdx];

  const coords = items.map((_, idx) => {
    const angle = -Math.PI / 2 + (idx / Math.max(1, items.length)) * Math.PI * 2;
    return {
      x: CENTER + Math.cos(angle) * RADIUS,
      y: CENTER + Math.sin(angle) * RADIUS,
    };
  });

  const activeCoord = coords[safeIdx] ?? { x: CENTER, y: CENTER - RADIUS };

  const handleSelect = (idx: number) => {
    if (idx !== activeIdx) {
      soundEngine.playClick();
      setActiveIdx(idx);
    }
  };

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

      <div className="wheel-layout">
        {active && (
          <div className="wheel-detail-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <BrandLogo brand={active.brandKey} size={42} />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11.5,
                    fontWeight: 800,
                    color: 'var(--gold)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {active.indexLabel}
                </div>
                <h3
                  style={{
                    margin: '2px 0 0',
                    fontSize: 22,
                    fontWeight: 900,
                    color: 'var(--paper)',
                  }}
                >
                  {active.name}
                </h3>
              </div>
            </div>

            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                color: 'var(--gold)',
              }}
            >
              {active.tagline}
            </div>

            <p
              style={{
                margin: 0,
                fontSize: 14,
                lineHeight: 1.72,
                color: 'var(--paper-soft)',
              }}
            >
              {active.detail}
            </p>

            {active.targetSlideId && onJumpToSlide && (
              <button
                type="button"
                className="cover-cta"
                style={{
                  alignSelf: 'flex-start',
                  padding: '9px 18px',
                  fontSize: 13.5,
                  marginTop: 4,
                }}
                onClick={() => {
                  soundEngine.playSlideTurn(false);
                  onJumpToSlide(active.targetSlideId!);
                }}
              >
                <span>查看「{active.name}」实操详解 →</span>
              </button>
            )}
          </div>
        )}

        <div className="wheel-arena" aria-label="装备互动轮盘">
          <div className="wheel-ring" />
          <div className="wheel-ring-inner" />

          {/* 发光金线射线层 */}
          <svg
            viewBox={`0 0 ${ARENA_SIZE} ${ARENA_SIZE}`}
            width="100%"
            height="100%"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="wheelGoldRay" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="1" />
              </linearGradient>
              <filter id="wheelGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="3.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {coords.map((pt, idx) => (
              <line
                key={idx}
                x1={CENTER}
                y1={CENTER}
                x2={pt.x}
                y2={pt.y}
                stroke="var(--line)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            ))}

            <line
              x1={CENTER}
              y1={CENTER}
              x2={activeCoord.x}
              y2={activeCoord.y}
              stroke="url(#wheelGoldRay)"
              strokeWidth="2.8"
              filter="url(#wheelGlow)"
            />
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r="5"
              fill="var(--gold)"
              filter="url(#wheelGlow)"
            />
          </svg>

          <div className="wheel-center">
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 900,
                color: 'var(--gold)',
                lineHeight: 1.25,
                padding: '0 8px',
              }}
            >
              {data.centerLabel}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10.5,
                color: 'var(--mute)',
                marginTop: 4,
              }}
            >
              {safeIdx + 1} / {items.length}
            </span>
          </div>

          {items.map((item, idx) => {
            const pt = coords[idx];
            const isActive = idx === safeIdx;
            return (
              <button
                key={item.id}
                type="button"
                className={`wheel-node ${isActive ? 'is-active' : ''}`}
                style={{
                  left: `${(pt.x / ARENA_SIZE) * 100}%`,
                  top: `${(pt.y / ARENA_SIZE) * 100}%`,
                }}
                onClick={() => handleSelect(idx)}
                onMouseEnter={() => handleSelect(idx)}
                aria-pressed={isActive}
              >
                <BrandLogo brand={item.brandKey} size={26} />
                <span className="wheel-node-label">{item.name.split(/\s+/)[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
