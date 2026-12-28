import React from 'react';
import { Bookmark, Monitor, Search, Smartphone } from 'lucide-react';

export type EditionMode = 'desktop' | 'mobile';

export interface FloatingToolbarProps {
  edition: EditionMode;
  onToggleEdition: () => void;
  isLight: boolean;
  onToggleTheme: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  onOpenSearch: () => void;
  showBookmark?: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
}

/**
 * 右上角精简悬浮控制条 #ctl
 * 集成全站搜索（⌘K）、当前页收藏、双版本切换（电脑宽屏/手机竖屏）、主题切换、音效与动效开关
 */
export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  edition,
  onToggleEdition,
  isLight,
  onToggleTheme,
  soundOn,
  onToggleSound,
  reducedMotion,
  onToggleMotion,
  onOpenSearch,
  showBookmark,
  isBookmarked,
  onToggleBookmark,
}) => {
  return (
    <div id="ctl" className="floating-ctl" role="toolbar" aria-label="界面控制">
      <button
        type="button"
        className="ctl-pill"
        onClick={onOpenSearch}
        title="全站快速搜索、收藏夹与导出 Prompt 手册（⌘K / Ctrl+K）"
      >
        <Search size={12} aria-hidden="true" />
        <span>搜课件</span>
        <kbd className="ctl-kbd">⌘K</kbd>
      </button>

      {showBookmark && onToggleBookmark && (
        <button
          type="button"
          className={`ctl-pill ${isBookmarked ? 'is-on' : ''}`}
          onClick={onToggleBookmark}
          title={isBookmarked ? '取消收藏当前页' : '收藏当前页以便快速复查'}
        >
          <Bookmark
            size={12}
            fill={isBookmarked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>{isBookmarked ? '已藏' : '收藏'}</span>
        </button>
      )}

      <button
        type="button"
        className={`ctl-pill ctl-edition-pill ${edition === 'mobile' ? 'is-on' : ''}`}
        onClick={onToggleEdition}
        title={
          edition === 'desktop'
            ? '切换至手机竖屏独立版预览'
            : '切换回电脑宽屏 16:9 完整版'
        }
      >
        {edition === 'desktop' ? (
          <>
            <Smartphone size={12} aria-hidden="true" />
            <span>手机版</span>
          </>
        ) : (
          <>
            <Monitor size={12} aria-hidden="true" />
            <span>电脑版</span>
          </>
        )}
      </button>

      <button
        type="button"
        className="ctl-pill"
        onClick={onToggleTheme}
        title={isLight ? '切换至暗墨深色模式' : '切换至暖宣浅色模式'}
      >
        <span className="yinyang-dot" aria-hidden="true" />
        <span>{isLight ? '浅色' : '深色'}</span>
      </button>

      <button
        type="button"
        className={`ctl-pill ctl-hide-mobile ${soundOn ? 'is-on' : ''}`}
        onClick={onToggleSound}
        title={soundOn ? '关闭交互音效' : '开启交互音效'}
      >
        <span>音效 {soundOn ? '开' : '关'}</span>
      </button>

      <button
        type="button"
        className={`ctl-pill ctl-hide-mobile ${reducedMotion ? 'is-on' : ''}`}
        onClick={onToggleMotion}
        title={reducedMotion ? '恢复完整电影级动效' : '切换至极简无模糊动效'}
      >
        <span>动效 {reducedMotion ? '简' : '全'}</span>
      </button>
    </div>
  );
};
