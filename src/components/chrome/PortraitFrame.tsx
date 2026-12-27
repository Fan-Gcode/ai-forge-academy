import React, { useState } from 'react';

export interface PortraitFrameProps {
  src?: string;
  name: string;
  className?: string;
  style?: React.CSSProperties;
}

/** 提取人物姓名首字/首字母用于图片加载失败时的优雅降级 */
function extractInitials(name: string): string {
  const clean = name.trim();
  if (!clean) return 'AI';
  // 英文名取前两个词的首字母
  if (/^[A-Za-z\s.-]+$/.test(clean)) {
    const parts = clean.split(/[\s.-]+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }
  // 中文或混合名取前 1~2 个字符
  return Array.from(clean).slice(0, 2).join('');
}

/**
 * 人物肖像画框
 * 优先渲染真实照片，图片缺失或加载失败时自动展示暗金首字母徽章
 */
export const PortraitFrame: React.FC<PortraitFrameProps> = ({
  src,
  name,
  className = '',
  style,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showFallback = !src || imgFailed;

  return (
    <div
      className={`portrait-frame ${className}`.trim()}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      {showFallback ? (
        <div
          aria-label={name}
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            background:
              'radial-gradient(circle at 30% 25%, rgba(255, 194, 0, 0.22), rgba(20, 19, 16, 0.96) 72%)',
            color: 'var(--gold)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 900,
            fontSize: 'clamp(22px, 3vw, 34px)',
            letterSpacing: '0.06em',
            userSelect: 'none',
          }}
        >
          <span>{extractInitials(name)}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      )}
    </div>
  );
};
