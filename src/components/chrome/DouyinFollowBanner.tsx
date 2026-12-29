import React, { useState } from 'react';
import { Check, Copy, Users } from 'lucide-react';
import { soundEngine } from '../../engine/sound';
import { showToast } from '../../engine/toast';

export interface DouyinFollowBannerProps {
  compact?: boolean;
}

const DOUYIN_NAME = 'AI搭子展帆';
const DOUYIN_ID = '91746587348';

/**
 * 抖音个人 IP「AI搭子展帆」（抖音号：91746587348）专属引流关注条
 * 展示真实头像、昵称、精确数字抖音号与主页粉丝群提示，支持一键复制数字抖音号（新号搜索 100% 精准直达）
 */
export const DouyinFollowBanner: React.FC<DouyinFollowBannerProps> = ({
  compact = false,
}) => {
  const [copiedKey, setCopiedKey] = useState<'id' | 'name' | null>(null);

  const handleCopy = (key: 'id' | 'name', val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    soundEngine.playClick();
    setCopiedKey(key);
    showToast(
      key === 'id'
        ? `已复制抖音号 ${DOUYIN_ID}，打开抖音搜索即可关注`
        : `已复制昵称「${DOUYIN_NAME}」`,
    );
    window.setTimeout(() => setCopiedKey(null), 2200);
  };

  return (
    <div className={`dy-follow-card ${compact ? 'is-compact' : ''}`}>
      <div className="dy-follow-left">
        <img
          src="assets/avatar-zhanfan.webp"
          alt="AI搭子展帆"
          className="dy-avatar-img"
        />
        <div className="dy-follow-meta">
          <div className="dy-follow-title-row">
            <span className="dy-platform-pill">抖音关注</span>
            <strong className="dy-handle-name">{DOUYIN_NAME}</strong>
            <span className="dy-id-chip">抖音号：{DOUYIN_ID}</span>
          </div>
          <p className="dy-follow-desc">
            {compact
              ? '本节通关！抖音搜号码 91746587348 关注「AI搭子展帆」，主页可直接进 AI 行业交流粉丝群。'
              : '全套 9 阶互动课件免费开放！抖音搜「AI搭子展帆」或精准搜抖音号 91746587348，主页可进粉丝群领更新与交流。'}
          </p>
        </div>
      </div>

      <div className="dy-btn-group">
        <button
          type="button"
          className="dy-copy-btn"
          onClick={() => handleCopy('id', DOUYIN_ID)}
        >
          {copiedKey === 'id' ? <Check size={14} /> : <Copy size={14} />}
          <span>
            {copiedKey === 'id'
              ? '已复制 91746587348，去抖音搜索'
              : '复制抖音号（精准直达）'}
          </span>
        </button>

        {!compact && (
          <button
            type="button"
            className="dy-copy-btn is-ghost"
            onClick={() => handleCopy('name', DOUYIN_NAME)}
          >
            {copiedKey === 'name' ? <Check size={14} /> : <Users size={14} />}
            <span>{copiedKey === 'name' ? '已复制昵称' : '复制昵称进群'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
