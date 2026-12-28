import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, RotateCcw } from 'lucide-react';
import type { RevealDeckSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';

export interface RevealDeckSlideProps {
  data: RevealDeckSlideData;
}

/**
 * 互动盲盒翻转卡组页（? 悬念提问 → 点击 3D 翻开揭晓洞察）
 * 支持单卡翻转、键盘回车翻转与右上角「全部翻开 / 全部合上」一键切换
 */
export const RevealDeckSlide: React.FC<RevealDeckSlideProps> = ({ data }) => {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setFlipped({});
  }, [data.id]);

  const total = data.cards.length;
  const flippedCount = Object.values(flipped).filter(Boolean).length;
  const allRevealed = total > 0 && flippedCount === total;

  const toggleCard = (idx: number) => {
    setFlipped((prev) => {
      const nextVal = !prev[idx];
      const next = { ...prev, [idx]: nextVal };
      const nextCount = Object.values(next).filter(Boolean).length;
      if (nextVal && nextCount === total) {
        soundEngine.playChime();
      } else {
        soundEngine.playClick();
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allRevealed) {
      soundEngine.playClick();
      setFlipped({});
    } else {
      soundEngine.playChime();
      const next: Record<number, boolean> = {};
      data.cards.forEach((_, idx) => {
        next[idx] = true;
      });
      setFlipped(next);
    }
  };

  const gridColsClass =
    total === 2
      ? 'reveal-deck-grid cols-2'
      : total === 4
        ? 'reveal-deck-grid cols-4'
        : 'reveal-deck-grid cols-3';

  return (
    <section>
      <header className="sl-head reveal-head-row">
        <div className="reveal-head-main">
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
        </div>

        <div className="reveal-head-actions">
          <span className="reveal-counter">
            已揭晓 {flippedCount} / {total}
          </span>
          <button
            type="button"
            className={`reveal-toggle-all ${allRevealed ? 'is-open' : ''}`}
            onClick={toggleAll}
          >
            {allRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
            <span>{allRevealed ? '全部合上' : '全部翻开'}</span>
          </button>
        </div>
      </header>

      <div className={gridColsClass}>
        {data.cards.map((card, idx) => {
          const isFlipped = Boolean(flipped[idx]);
          return (
            <button
              key={idx}
              type="button"
              className={`reveal-card ${isFlipped ? 'is-flipped' : ''}`}
              aria-pressed={isFlipped}
              aria-label={`${card.question} — ${isFlipped ? '点击合上卡片' : '点击翻开查看答案'}`}
              onClick={() => toggleCard(idx)}
            >
              <div className="reveal-card-inner">
                {/* 正面：悬念盲盒 */}
                <div className="reveal-face reveal-face-front">
                  <div className="reveal-front-top">
                    <span className="reveal-num">{card.num}</span>
                    <span className="reveal-tap-cue">点击揭晓</span>
                  </div>

                  <div className="reveal-q-mark" aria-hidden="true">
                    ?
                  </div>

                  <h3 className="reveal-question">
                    <RichText text={card.question} />
                  </h3>

                  {card.hint && (
                    <div className="reveal-hint">
                      <RichText text={card.hint} />
                    </div>
                  )}
                </div>

                {/* 背面：真相答案 */}
                <div className="reveal-face reveal-face-back">
                  <div className="reveal-back-top">
                    <span className="reveal-num is-back">{card.num}</span>
                    {card.tag && <span className="reveal-tag">{card.tag}</span>}
                  </div>

                  <h3 className="reveal-answer-title">
                    <RichText text={card.answerTitle} />
                  </h3>

                  <div className="reveal-answer-detail">
                    <RichText text={card.answerDetail} />
                  </div>

                  <div className="reveal-back-foot">
                    <RotateCcw size={12} />
                    <span>再次点击合上</span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {data.tipBar && (
        <div className="sl-tip-bar">
          <RichText text={data.tipBar} />
        </div>
      )}
    </section>
  );
};
