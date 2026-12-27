import React from 'react';
import type { ComparisonTableSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { BrandLogo } from '../visuals/BrandLogo';

export interface ComparisonTableSlideProps {
  data: ComparisonTableSlideData;
}

/**
 * 无边框横线对比表格页
 * 首列自动匹配品牌 Logo，高亮推荐行并在底部呈现选型结论栏
 */
export const ComparisonTableSlide: React.FC<ComparisonTableSlideProps> = ({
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

      <div className="cmp-table-wrap">
        <table className="cmp-table">
          <thead>
            <tr>
              {data.columns.map((col) => (
                <th
                  key={col.key}
                  style={col.highlight ? { color: 'var(--gold)' } : undefined}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, rowIdx) => (
              <tr key={rowIdx} className={row.recommended ? 'is-rec' : ''}>
                {data.columns.map((col, colIdx) => {
                  const val = row.cells[col.key] ?? '';
                  if (colIdx === 0) {
                    return (
                      <td key={col.key}>
                        <span className="cmp-brand-cell">
                          {row.brandKey && (
                            <BrandLogo brand={row.brandKey} size={22} />
                          )}
                          <span>{val}</span>
                          {row.recommended && (
                            <span
                              style={{
                                fontSize: 10.5,
                                fontWeight: 800,
                                padding: '2px 7px',
                                borderRadius: 4,
                                background: 'var(--gold)',
                                color: '#111',
                                whiteSpace: 'nowrap',
                                flexShrink: 0,
                              }}
                            >
                              推荐
                            </span>
                          )}
                        </span>
                      </td>
                    );
                  }
                  return (
                    <td
                      key={col.key}
                      style={
                        col.highlight
                          ? { fontWeight: 700, color: 'var(--paper)' }
                          : undefined
                      }
                    >
                      {val}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.verdict && (
        <div
          style={{
            marginTop: 20,
            padding: '13px 18px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--line-strong)',
            background: 'var(--panel)',
            fontSize: 13.5,
            lineHeight: 1.65,
            color: 'var(--paper)',
          }}
        >
          <strong style={{ color: 'var(--gold)', marginRight: 8 }}>选型结论</strong>
          <span>{data.verdict}</span>
        </div>
      )}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
