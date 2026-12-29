import React, { useState } from 'react';
import type { CodexShowcaseSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { showToast } from '../../engine/toast';
import { AnimatedChars } from '../chrome/AnimatedChars';

export interface CodexShowcaseSlideProps {
  data: CodexShowcaseSlideData;
}

/**
 * 工作区拆解与代码/命令展示双栏页
 */
export const CodexShowcaseSlide: React.FC<CodexShowcaseSlideProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(data.codeBlock).catch(() => {});
    }
    soundEngine.playClick();
    setCopied(true);
    showToast('已复制对话指令，可直接粘贴试试');
    window.setTimeout(() => setCopied(false), 1600);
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

      <div className="walk-layout">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: 'var(--gold)',
              letterSpacing: '0.06em',
            }}
          >
            {data.leftTitle}
          </div>
          <div className="gear-list">
            {data.leftItems.map((item, idx) => (
              <div key={idx} className="gear-row">
                <span className="gear-row-idx">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="gear-row-title">{item.label}</div>
                  <div className="gear-row-desc">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="terminal-window" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="terminal-bar" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span className="t-dot" style={{ background: '#ff5f56' }} />
                <span className="t-dot" style={{ background: '#ffbd2e' }} />
                <span className="t-dot" style={{ background: '#27c93f' }} />
                <span style={{ marginLeft: 6 }}>{data.rightTitle}</span>
              </div>
              <button type="button" className="copy-mini-btn" onClick={handleCopy}>
                {copied ? '已复制 ✓' : '一键复制'}
              </button>
            </div>
            <div className="terminal-body" style={{ flex: 1, overflowX: 'auto' }}>
              <pre
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  lineHeight: 1.7,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  color: '#e5e7eb',
                }}
              >
                {data.codeBlock}
              </pre>
            </div>
            {data.outputHint && (
              <div
                style={{
                  padding: '10px 16px',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  background: 'rgba(255, 194, 0, 0.08)',
                  fontSize: 12.5,
                  color: '#ffd65a',
                }}
              >
                预期效果：{data.outputHint}
              </div>
            )}
          </div>
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
