import React from 'react';
import { modelQuickPick } from '../../data/modelPractice';
import type { ComparisonTableSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';
import { BrandLogo } from '../visuals/BrandLogo';

export interface ComparisonTableSlideProps {
  data: ComparisonTableSlideData;
}

const SELECTABLE_COL_RE = /工具|平台|方案|模式|模型|版本|套餐|路线/;
const NON_SELECTABLE_COL_RE = /维度|项目|质检|规格|特性|区别/;

/**
 * 无边框横线对比表格页
 * 首列自动匹配品牌 Logo，高亮推荐行；仅当首列代表可选工具/方案/模型时渲染「推荐」金标
 */
export const ComparisonTableSlide: React.FC<ComparisonTableSlideProps> = ({
  data,
}) => {
  const firstColLabel = data.columns[0]?.label ?? '';
  const isSelectableFirstCol =
    SELECTABLE_COL_RE.test(firstColLabel) &&
    !NON_SELECTABLE_COL_RE.test(firstColLabel);

  return (
    <section className={['c2-09', 'c2-22'].includes(data.id) ? 'model-guide' : undefined}>
      <header className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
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
      </header>

      {data.id === 'c2-09' && (
        <dl className="model-quick-pick" aria-label="Codex 四款模型速查">
          {modelQuickPick.map(([task, model]) => <div key={model}><dt>{task}</dt><dd>{model}</dd></div>)}
        </dl>
      )}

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
            {data.rows.map((row, rowIdx) => {
              const showRecBadge =
                Boolean(row.recommended) &&
                (Boolean(row.brandKey) || isSelectableFirstCol);

              return (
                <tr key={rowIdx} className={row.recommended ? 'is-rec' : ''}>
                  {data.columns.map((col, colIdx) => {
                    const val = row.cells[col.key] ?? '';
                    if (colIdx === 0) {
                      return (
                        <td key={col.key} data-label={col.label}>
                          <span className="cmp-brand-cell">
                            {row.brandKey && (
                              <BrandLogo brand={row.brandKey} size={22} />
                            )}
                            <span>
                              <RichText text={val} />
                            </span>
                            {showRecBadge && (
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
                        data-label={col.label}
                        style={
                          col.highlight
                            ? { fontWeight: 700, color: 'var(--paper)' }
                            : undefined
                        }
                      >
                        <RichText text={val} />
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {data.verdict && (
        <div
          className="cmp-verdict"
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
          <RichText text={data.verdict} />
        </div>
      )}

      {data.tipBar && (
        <div className="sl-tip-bar">
          <RichText text={data.tipBar} />
        </div>
      )}
    </section>
  );
};
