import React, { useState } from 'react';
import type { TerminalIntroSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';

export interface TerminalIntroSlideProps {
  data: TerminalIntroSlideData;
}

const TONE_COLOR: Record<string, string> = {
  gold: '#ffc200',
  green: '#4ade80',
  mute: '#9ca3af',
  paper: '#f3f4f6',
};

/**
 * 终端命令行导入页
 * 渲染暗黑仿真终端窗口 + 3 项关键指标卡片
 */
export const TerminalIntroSlide: React.FC<TerminalIntroSlideProps> = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(data.command).catch(() => {});
    }
    soundEngine.playClick();
    setCopied(true);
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

      <div className="terminal-window" style={{ marginBottom: 20 }}>
        <div className="terminal-bar" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span className="t-dot" style={{ background: '#ff5f56' }} />
            <span className="t-dot" style={{ background: '#ffbd2e' }} />
            <span className="t-dot" style={{ background: '#27c93f' }} />
            <span style={{ marginLeft: 8 }}>zsh — ai-forge-workspace</span>
          </div>
          <button
            type="button"
            className="copy-mini-btn"
            onClick={handleCopy}
          >
            {copied ? '已复制 ✓' : '复制命令'}
          </button>
        </div>

        <div className="terminal-body">
          <div style={{ marginBottom: 10, color: '#ffc200', fontWeight: 700 }}>
            <span style={{ color: '#4ade80', marginRight: 8 }}>➜</span>
            <span>{data.command}</span>
          </div>
          {data.lines.map((line, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                gap: 10,
                color: TONE_COLOR[line.tone || 'paper'],
                marginTop: 4,
              }}
            >
              <span style={{ opacity: 0.72, flexShrink: 0 }}>{line.prefix}</span>
              <span style={{ wordBreak: 'break-word' }}>{line.text}</span>
            </div>
          ))}
        </div>
      </div>

      {data.callouts.length > 0 && (
        <div className="card-grid-wrap cols-3">
          {data.callouts.map((c, idx) => (
            <div key={idx} className="ed-card" style={{ gap: 6 }}>
              <div
                style={{
                  fontSize: 12,
                  color: 'var(--mute)',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                }}
              >
                {c.label}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 24,
                  fontWeight: 900,
                  color: 'var(--gold)',
                }}
              >
                {c.value}
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--paper-soft)' }}>
                {c.note}
              </div>
            </div>
          ))}
        </div>
      )}

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
