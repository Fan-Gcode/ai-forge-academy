import React from 'react';
import type { StatementHeroSlideData } from '../../engine/types';
import { RichText } from '../chrome/RichText';

export interface StatementHeroSlideProps {
  data: StatementHeroSlideData;
}

/**
 * 极简留白宣言页（Qieman 编辑部 60% 留白美学）
 * 居中超大金句 + 核心高亮词 + 极简公式胶囊 + 无边框细线脚注栏
 */
export const StatementHeroSlide: React.FC<StatementHeroSlideProps> = ({ data }) => {
  const renderStatement = () => {
    const { bigStatement, highlightToken } = data;
    if (!highlightToken || !bigStatement.includes(highlightToken)) {
      return <RichText text={bigStatement} />;
    }

    const escaped = highlightToken.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const segments = bigStatement.split(new RegExp(`(${escaped})`, 'g'));

    return segments.map((seg, idx) =>
      seg === highlightToken ? (
        <span key={idx} className="stmt-highlight">
          {seg}
        </span>
      ) : (
        <RichText key={idx} text={seg} />
      ),
    );
  };

  const colsClass =
    data.footnotes.length <= 2 ? 'stmt-footnotes is-two' : 'stmt-footnotes is-three';

  return (
    <section className="stmt-stage">
      <div className="stmt-aura" aria-hidden="true" />

      <div className="stmt-core">
        {(data.eyebrow || data.chapterTitle) && (
          <div className="stmt-eyebrow">{data.eyebrow || data.chapterTitle}</div>
        )}

        <h2 className="stmt-big-statement">{renderStatement()}</h2>

        {data.subtitle && (
          <p className="stmt-subtitle">
            <RichText text={data.subtitle} />
          </p>
        )}

        {data.formula && (
          <div className="stmt-formula-pill">
            <span className="stmt-formula-dot" aria-hidden="true" />
            <RichText text={data.formula} />
          </div>
        )}
      </div>

      {data.footnotes.length > 0 && (
        <div className={colsClass}>
          {data.footnotes.map((fn, idx) => (
            <div key={idx} className="stmt-footnote-item">
              <div className="stmt-footnote-label">
                <span className="stmt-footnote-idx">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{fn.label}</span>
              </div>
              <p className="stmt-footnote-text">
                <RichText text={fn.text} />
              </p>
            </div>
          ))}
        </div>
      )}

      {data.tipBar && (
        <div className="sl-tip-bar stmt-tip">
          <RichText text={data.tipBar} />
        </div>
      )}
    </section>
  );
};
