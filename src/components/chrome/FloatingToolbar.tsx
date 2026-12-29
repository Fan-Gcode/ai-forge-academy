import React, { useEffect, useRef, useState } from 'react';
import { Bookmark, Monitor, MoreHorizontal, Search, Smartphone, Sparkles, Volume2, VolumeX } from 'lucide-react';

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
 * 右上角极简舒适悬浮控制条 #ctl
 * 默认仅保留高频核心操作（搜索、收藏、双端切换、深浅护眼），次级偏好收进「⋯」菜单，降低新手视觉负担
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
  const [moreOpen, setMoreOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [moreOpen]);

  return (
    <div ref={wrapRef} id="ctl" className="floating-ctl" role="toolbar" aria-label="界面控制">
      <button
        type="button"
        className="ctl-pill"
        onClick={onOpenSearch}
        title="搜索全部课件内容与收藏夹（⌘K / Ctrl+K）"
      >
        <Search size={13} aria-hidden="true" />
        <span>搜索</span>
      </button>

      {showBookmark && onToggleBookmark && (
        <button
          type="button"
          className={`ctl-pill ${isBookmarked ? 'is-on' : ''}`}
          onClick={onToggleBookmark}
          title={isBookmarked ? '取消收藏当前页' : '收藏当前页以便随时回看'}
        >
          <Bookmark
            size={13}
            fill={isBookmarked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
          <span>{isBookmarked ? '已收藏' : '收藏'}</span>
        </button>
      )}

      <button
        type="button"
        className={`ctl-pill ctl-edition-pill ${edition === 'mobile' ? 'is-on' : ''}`}
        onClick={onToggleEdition}
        title={
          edition === 'desktop'
            ? '切换至手机竖屏浏览视图'
            : '切换回电脑宽屏 16:9 视图'
        }
      >
        {edition === 'desktop' ? (
          <>
            <Smartphone size={13} aria-hidden="true" />
            <span>手机版</span>
          </>
        ) : (
          <>
            <Monitor size={13} aria-hidden="true" />
            <span>电脑版</span>
          </>
        )}
      </button>

      <button
        type="button"
        className="ctl-pill"
        onClick={onToggleTheme}
        title={isLight ? '切换至深色护眼模式' : '切换至暖白纸感模式'}
      >
        <span className="yinyang-dot" aria-hidden="true" />
        <span>{isLight ? '暖白' : '深色'}</span>
      </button>

      <div className="ctl-more-wrap ctl-hide-mobile">
        <button
          type="button"
          className={`ctl-pill ctl-icon-only ${moreOpen ? 'is-open' : ''}`}
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
          aria-label="更多阅读偏好"
          title="音效与动效偏好"
        >
          <MoreHorizontal size={14} aria-hidden="true" />
        </button>

        {moreOpen && (
          <div className="ctl-more-popover" role="menu" aria-label="阅读偏好设置">
            <button
              type="button"
              role="menuitem"
              className="ctl-menu-item"
              onClick={onToggleSound}
            >
              {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>轻柔按键音效</span>
              <span className={`ctl-state-tag ${soundOn ? 'is-on' : ''}`}>
                {soundOn ? '已开' : '关闭'}
              </span>
            </button>
            <button
              type="button"
              role="menuitem"
              className="ctl-menu-item"
              onClick={onToggleMotion}
            >
              <Sparkles size={14} />
              <span>页面过渡动效</span>
              <span className={`ctl-state-tag ${!reducedMotion ? 'is-on' : ''}`}>
                {reducedMotion ? '极简' : '标准'}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
