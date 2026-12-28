import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { soundEngine } from '../../engine/sound';

export interface DouyinFollowBannerProps {
  compact?: boolean;
}

const DOUYIN_HANDLE = '展帆启航AI搭子';

/**
 * 抖音个人 IP「展帆启航AI搭子」专属引流关注条
 * 支持手机/电脑一键复制抖音号名，风格与暗墨/暖宣纸高度融合
 */
export const DouyinFollowBanner: React.FC<DouyinFollowBannerProps> = ({
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(DOUYIN_HANDLE).catch(() => {});
    soundEngine.playClick();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className={`dy-follow-card ${compact ? 'is-compact' : ''}`}>
      <div className="dy-follow-left">
        <span className="dy-music-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
            <path
              d="M15.4 3v9.7a3.9 3.9 0 1 1-3.1-3.82v2.45a1.55 1.55 0 1 0 1.05 1.47V3h2.05c.25 1.75 1.56 3.22 3.3 3.65v2.2a5.8 5.8 0 0 1-3.3-1.15Z"
              fill="#25F4EE"
              transform="translate(-0.7,-0.5)"
            />
            <path
              d="M15.4 3v9.7a3.9 3.9 0 1 1-3.1-3.82v2.45a1.55 1.55 0 1 0 1.05 1.47V3h2.05c.25 1.75 1.56 3.22 3.3 3.65v2.2a5.8 5.8 0 0 1-3.3-1.15Z"
              fill="#FE2C55"
              transform="translate(0.7,0.5)"
            />
            <path
              d="M15.4 3v9.7a3.9 3.9 0 1 1-3.1-3.82v2.45a1.55 1.55 0 1 0 1.05 1.47V3h2.05c.25 1.75 1.56 3.22 3.3 3.65v2.2a5.8 5.8 0 0 1-3.3-1.15Z"
              fill="#ffffff"
            />
          </svg>
        </span>
        <div className="dy-follow-meta">
          <div className="dy-follow-title-row">
            <span className="dy-platform-pill">抖音搜索关注</span>
            <strong className="dy-handle-name">{DOUYIN_HANDLE}</strong>
          </div>
          <p className="dy-follow-desc">
            {compact
              ? '本节学完啦！抖音搜「展帆启航AI搭子」，获取后续新工具测评与实操更新。'
              : '全套 9 阶互动课件免费开放给粉丝学习，抖音搜索关注获取新工具拆解、最新 Prompt 与实操更新。'}
          </p>
        </div>
      </div>

      <button type="button" className="dy-copy-btn" onClick={handleCopy}>
        {copied ? <Check size={14} /> : <Copy size={14} />}
        <span>{copied ? '已复制抖音号，去抖音粘贴搜索' : '一键复制抖音号'}</span>
      </button>
    </div>
  );
};
