import React from 'react';
import type { CompanyGridSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { BrandLogo } from '../visuals/BrandLogo';

export interface CompanyGridSlideProps {
  data: CompanyGridSlideData;
}

/**
 * AI 头部阵营与核心实验室格局卡片页
 */
export const CompanyGridSlide: React.FC<CompanyGridSlideProps> = ({ data }) => {
  return (
    <section className={data.id === 'c2-03' ? 'course-companies' : undefined}>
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

      <div className="card-grid-wrap cols-2">
        {data.companies.map((company, idx) => (
          <article key={idx} className="ed-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {company.brandKey && (
                  <BrandLogo brand={company.brandKey} size={32} />
                )}
                <h3 className="ed-card-title" style={{ fontSize: 19 }}>
                  {company.name}
                </h3>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: 6,
                  background: 'var(--gold-soft)',
                  color: 'var(--gold)',
                }}
              >
                {company.founded}
              </span>
            </div>

            <div
              style={{
                fontSize: 13,
                color: 'var(--gold)',
                fontWeight: 700,
              }}
            >
              旗舰代表：{company.flagship}
            </div>

            <p className="ed-card-body">{company.trait}</p>

            <div className="ed-card-caution">
              <strong>战略路线</strong>
              <span>{company.stance}</span>
            </div>
          </article>
        ))}
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
