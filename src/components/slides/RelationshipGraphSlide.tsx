import React from 'react';
import type { RelationshipGraphSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { PortraitFrame } from '../chrome/PortraitFrame';
import { BrandLogo } from '../visuals/BrandLogo';

export interface RelationshipGraphSlideProps {
  data: RelationshipGraphSlideData;
}

/**
 * 1 对 N 正交金色血脉/派系关系树页
 */
export const RelationshipGraphSlide: React.FC<RelationshipGraphSlideProps> = ({
  data,
}) => {
  const branches = data.branches;
  const count = Math.max(1, branches.length);

  // 计算每条子分支在 900px 坐标系下的水平中心点
  const branchCenters = branches.map((_, i) => ((i + 0.5) / count) * 900);
  const minX = branchCenters[0] ?? 450;
  const maxX = branchCenters[branchCenters.length - 1] ?? 450;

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

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* 顶层根节点 */}
        <article
          className="ed-card"
          style={{
            width: '100%',
            maxWidth: 440,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
            borderColor: 'var(--gold)',
          }}
        >
          <PortraitFrame
            src={data.rootNode.photo}
            name={data.rootNode.name}
            style={{ width: 74, height: 82, flexShrink: 0 }}
          />
          <div>
            <div style={{ fontSize: 17, fontWeight: 900, color: 'var(--paper)' }}>
              {data.rootNode.name}
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--gold)',
                marginTop: 2,
              }}
            >
              {data.rootNode.title}
            </div>
            <div
              style={{
                fontSize: 12.5,
                color: 'var(--paper-soft)',
                lineHeight: 1.5,
                marginTop: 6,
              }}
            >
              {data.rootNode.note}
            </div>
          </div>
        </article>

        {/* 正交金色连线 SVG */}
        <svg
          viewBox="0 0 900 58"
          width="100%"
          height="58"
          preserveAspectRatio="none"
          style={{ display: 'block', maxWidth: 960 }}
          aria-hidden="true"
        >
          <line x1="450" y1="0" x2="450" y2="28" stroke="var(--gold)" strokeWidth="2" />
          {count > 1 && (
            <line
              x1={minX}
              y1="28"
              x2={maxX}
              y2="28"
              stroke="var(--gold)"
              strokeWidth="2"
            />
          )}
          {branchCenters.map((cx, i) => (
            <g key={i}>
              <line
                x1={cx}
                y1="28"
                x2={cx}
                y2="54"
                stroke="var(--gold)"
                strokeWidth="2"
              />
              <circle cx={cx} cy="54" r="4" fill="var(--gold)" />
            </g>
          ))}
        </svg>

        {/* 底层分支节点 */}
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(230px, 1fr))`,
            gap: 16,
          }}
        >
          {branches.map((branch, idx) => (
            <article key={idx} className="ed-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <PortraitFrame
                  src={branch.photo}
                  name={branch.name}
                  style={{ width: 58, height: 64, flexShrink: 0 }}
                />
                <div>
                  <h3 className="ed-card-title" style={{ fontSize: 16 }}>
                    {branch.name}
                  </h3>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 5,
                      fontSize: 12.5,
                      fontWeight: 700,
                      color: 'var(--gold)',
                    }}
                  >
                    {branch.brandKey && (
                      <BrandLogo brand={branch.brandKey} size={18} />
                    )}
                    <span>{branch.company}</span>
                  </div>
                </div>
              </div>
              <p className="ed-card-body" style={{ marginTop: 4 }}>
                {branch.philosophy}
              </p>
            </article>
          ))}
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
