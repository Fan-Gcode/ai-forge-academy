import React from 'react';
import type { CultivationRankingSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { BrandLogo } from '../visuals/BrandLogo';

export interface CultivationRankingSlideProps {
  data: CultivationRankingSlideData;
}

/**
 * 大模型修仙/段位实力排行榜页
 */
export const CultivationRankingSlide: React.FC<CultivationRankingSlideProps> = ({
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

      <div className="ranking-list">
        {data.tiers.map((tier, idx) => {
          const isTop = idx < 3;
          return (
            <div
              key={idx}
              className="ranking-item"
              style={
                isTop
                  ? {
                      borderColor: 'var(--line-strong)',
                      boxShadow: 'inset 3px 0 0 var(--gold)',
                    }
                  : undefined
              }
            >
              <span className="ranking-badge">{tier.rank}</span>
              {tier.brandKey && <BrandLogo brand={tier.brandKey} size={28} />}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <strong style={{ fontSize: 15, color: 'var(--paper)' }}>
                    {tier.name}
                  </strong>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      padding: '1px 7px',
                      borderRadius: 4,
                      background: isTop ? 'var(--gold)' : 'var(--gold-soft)',
                      color: isTop ? '#111' : 'var(--gold)',
                    }}
                  >
                    {tier.realm}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12.5,
                    color: 'var(--mute)',
                    marginTop: 4,
                    lineHeight: 1.45,
                  }}
                >
                  {tier.strength}
                </div>
                {tier.chinaAccess && (
                  <div
                    style={{
                      marginTop: 6,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 6,
                      fontSize: 11.5,
                      lineHeight: 1.45,
                      color: 'var(--paper-soft)',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 700,
                        padding: '1px 6px',
                        borderRadius: 4,
                        background: 'var(--bg-elev)',
                        border: '1px solid var(--line)',
                        color: 'var(--mute)',
                        flexShrink: 0,
                      }}
                    >
                      定位与备注
                    </span>
                    <span>{tier.chinaAccess}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
