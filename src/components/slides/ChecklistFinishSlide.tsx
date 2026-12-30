import React, { useEffect, useState } from 'react';
import type { ChecklistFinishSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { DouyinFollowBanner } from '../chrome/DouyinFollowBanner';
import { ModelComparison } from './ModelComparison';
import { RichText } from '../chrome/RichText';

export interface ChecklistFinishSlideProps {
  data: ChecklistFinishSlideData;
  onSelectCourse?: (courseId: string) => void;
}

/**
 * 关卡结业互动清单页
 * 支持逐项勾选打钩、实时完成度进度条、课后实战作业卡与下一关直达按钮
 */
export const ChecklistFinishSlide: React.FC<ChecklistFinishSlideProps> = ({
  data,
  onSelectCourse,
}) => {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setChecked({});
  }, [data.id]);

  const total = data.items.length;
  const doneCount = Object.values(checked).filter(Boolean).length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  const toggleItem = (idx: number) => {
    setChecked((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      const nextDone = Object.values(next).filter(Boolean).length;
      if (next[idx] && nextDone === total) {
        soundEngine.playChime();
      } else {
        soundEngine.playClick();
      }
      return next;
    });
  };

  return (
    <section>
      <header className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <AnimatedChars
            as="h2"
            className="sl-headline"
            text={data.headline}
            accentWord={data.accentWord}
          />
          <div
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              border: '1px solid var(--line-strong)',
              background: 'var(--gold-soft)',
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              fontWeight: 800,
              color: 'var(--gold)',
            }}
          >
            已完成 {doneCount} / {total}（{pct}%）
          </div>
        </div>
        {data.subtitle && (
          <p className="sl-subtitle">
            <RichText text={data.subtitle} />
          </p>
        )}
      </header>

      {data.id === 'c2-26' && <ModelComparison />}

      <div
        style={{
          width: '100%',
          height: 4,
          borderRadius: 99,
          background: 'var(--line)',
          overflow: 'hidden',
          marginBottom: 22,
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: 'linear-gradient(90deg, var(--zhu), var(--gold))',
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      <div className={data.homework ? 'gear-layout' : undefined}>
        <div className="gear-list">
          {data.items.map((item, idx) => {
            const isDone = Boolean(checked[idx]);
            return (
              <button
                key={idx}
                type="button"
                className="gear-row"
                onClick={() => toggleItem(idx)}
                style={{
                  textAlign: 'left',
                  width: '100%',
                  borderColor: isDone ? 'var(--gold)' : 'var(--line)',
                  background: isDone ? 'var(--gold-soft)' : 'var(--panel)',
                  transition: 'all 0.2s ease',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    border: `1.5px solid ${isDone ? 'var(--gold)' : 'var(--line-strong)'}`,
                    background: isDone ? 'var(--gold)' : 'transparent',
                    color: '#111',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: 13,
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  {isDone ? '✓' : ''}
                </span>
                <div style={{ flex: 1 }}>
                  <div
                    className="gear-row-title"
                    style={{
                      textDecoration: isDone ? 'line-through' : 'none',
                      opacity: isDone ? 0.78 : 1,
                    }}
                  >
                    <span>
                      <RichText text={item.title} />
                    </span>
                    {item.category && (
                      <span
                        style={{
                          fontSize: 11,
                          padding: '2px 7px',
                          borderRadius: 999,
                          border: '1px solid var(--line)',
                          color: 'var(--gold)',
                          fontWeight: 700,
                        }}
                      >
                        {item.category}
                      </span>
                    )}
                  </div>
                  <div className="gear-row-desc">
                    <RichText text={item.detail} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="gear-side">
          {data.homework && (
            <div className="gear-quote-box">
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: '0.1em',
                  color: 'var(--gold)',
                  marginBottom: 10,
                }}
              >
                课后实战作业 · {data.homework.title}
              </div>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontSize: 13.5,
                  lineHeight: 1.65,
                  color: 'var(--paper-soft)',
                }}
              >
                {data.homework.tasks.map((task, idx) => (
                  <li key={idx}>
                    <RichText text={task} />
                  </li>
                ))}
              </ol>
            </div>
          )}

          {data.nextCourseId && onSelectCourse && (
            <button
              type="button"
              className="cover-cta"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => {
                soundEngine.playChime();
                onSelectCourse(data.nextCourseId!);
              }}
            >
              <span>{data.nextCourseLabel || '进入下一关 →'}</span>
            </button>
          )}
        </div>
      </div>

      {data.tipBar && (
        <div className="sl-tip-bar">
          <RichText text={data.tipBar} />
        </div>
      )}

      <div style={{ marginTop: 18 }}>
        <DouyinFollowBanner compact />
      </div>
    </section>
  );
};
