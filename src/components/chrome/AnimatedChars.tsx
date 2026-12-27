import React from 'react';

export interface AnimatedCharsProps {
  text: string;
  accentWord?: string;
  as?: 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  delayStart?: number;
}

/**
 * 逐字入场标题组件
 * 支持高亮指定关键词（.accent），避免标题标签嵌套
 */
export const AnimatedChars: React.FC<AnimatedCharsProps> = ({
  text,
  accentWord,
  as = 'h2',
  className,
  delayStart = 0,
}) => {
  const Tag = as;
  const trimmedAccent = accentWord?.trim();

  // 将文案切分为普通片段与高亮片段
  const segments: { content: string; isAccent: boolean }[] = [];
  if (trimmedAccent && text.includes(trimmedAccent)) {
    const parts = text.split(trimmedAccent);
    parts.forEach((part, idx) => {
      if (part) {
        segments.push({ content: part, isAccent: false });
      }
      if (idx < parts.length - 1) {
        segments.push({ content: trimmedAccent, isAccent: true });
      }
    });
  } else {
    segments.push({ content: text, isAccent: false });
  }

  let charCursor = 0;

  return (
    <Tag className={className}>
      {segments.map((seg, segIdx) => {
        const chars = Array.from(seg.content).map((ch) => {
          const currentIdx = charCursor++;
          return (
            <span
              key={currentIdx}
              className="anim-char"
              style={{ animationDelay: `${delayStart + currentIdx * 20}ms` }}
            >
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          );
        });

        if (seg.isAccent) {
          return (
            <span key={`seg-${segIdx}`} className="accent">
              {chars}
            </span>
          );
        }

        return <React.Fragment key={`seg-${segIdx}`}>{chars}</React.Fragment>;
      })}
    </Tag>
  );
};
