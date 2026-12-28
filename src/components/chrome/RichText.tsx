import React from 'react';

export interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * 轻量富文本行内渲染器
 * 自动将正文中的 `code` 反引号渲染为精致的行内代码胶囊，彻底消除原始 Markdown 符号外露
 */
export const RichText: React.FC<RichTextProps> = ({ text, className }) => {
  if (!text || !text.includes('`')) {
    return className ? <span className={className}>{text}</span> : <>{text}</>;
  }

  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={idx} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
