import React from 'react';

export interface AnimatedCharsProps {
  text: string;
  accentWord?: string;
  as?: 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  stepDelayMs?: number;
}

/**
 * 逐字 / 逐英文词错落入场动效标题
 * 将连续英文/数字单词打包在 nowrap 容器内，彻底杜绝 "Sun / o" 这类英文单词被折断换行的排版故障
 */
export const AnimatedChars: React.FC<AnimatedCharsProps> = ({
  text,
  accentWord,
  as: Tag = 'h2',
  className,
  stepDelayMs = 16,
}) => {
  const accentStart = accentWord ? text.indexOf(accentWord) : -1;
  const accentEnd = accentStart >= 0 && accentWord ? accentStart + accentWord.length : -1;

  // 按“完整英文词/数字词”或“单个中文字符/标点/空格”切分
  const tokens: { chunk: string; startIdx: number; isWord: boolean }[] = [];
  const regex = /[A-Za-z0-9._+-]+|\s+|./gu;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const chunk = match[0];
    const isWord = /^[A-Za-z0-9._+-]{2,}$/.test(chunk);
    tokens.push({ chunk, startIdx: match.index, isWord });
  }

  let charCounter = 0;

  return (
    <Tag className={className}>
      {tokens.map((tok, tIdx) => {
        const inAccent =
          accentStart >= 0 &&
          tok.startIdx >= accentStart &&
          tok.startIdx < accentEnd;

        if (/^\s+$/.test(tok.chunk)) {
          return <React.Fragment key={tIdx}>{tok.chunk}</React.Fragment>;
        }

        if (tok.isWord) {
          const wordChars = Array.from(tok.chunk);
          return (
            <span
              key={tIdx}
              className={inAccent ? 'accent' : undefined}
              style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
            >
              {wordChars.map((ch, cIdx) => {
                const delay = Math.min(charCounter++, 28) * stepDelayMs;
                return (
                  <span
                    key={cIdx}
                    className="anim-char"
                    style={{ animationDelay: `${delay}ms` }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        }

        const delay = Math.min(charCounter++, 28) * stepDelayMs;
        return (
          <span
            key={tIdx}
            className={`anim-char${inAccent ? ' accent' : ''}`}
            style={{ animationDelay: `${delay}ms` }}
          >
            {tok.chunk}
          </span>
        );
      })}
    </Tag>
  );
};
