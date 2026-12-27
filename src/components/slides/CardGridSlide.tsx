import React from 'react';
import type { CardGridSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { BrandLogo } from '../visuals/BrandLogo';

export interface CardGridSlideProps {
  data: CardGridSlideData;
}

/**
 * 暗金编辑风编号卡片网格页（支持 2 列 / 3 列自适应布局）
 */
export const CardGridSlide: React.FC<CardGridSlideProps> = ({ data }) => {
  const cols =
    data.columns ?? (data.cards.length === 2 || data.cards.length === 4 ? 2 : 3);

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

      <div className={`card-grid-wrap ${cols === 2 ? 'cols-2' : 'cols-3'}`}>
        {data.cards.map((card, idx) => (
          <article key={idx} className="ed-card">
            <div className="ed-card-head">
              <span className="ed-card-num">{card.num}</span>
              <span className="ed-card-tag">{card.tag}</span>
              {card.brandKey && (
                <span style={{ marginLeft: 'auto' }}>
                  <BrandLogo brand={card.brandKey} size={24} />
                </span>
              )}
            </div>
            <h3 className="ed-card-title">{card.title}</h3>
            <p className="ed-card-body">{card.body}</p>
            {card.caution && (
              <div className="ed-card-caution">
                <strong>注意</strong>
                <span>{card.caution}</span>
              </div>
            )}
          </article>
        ))}
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
