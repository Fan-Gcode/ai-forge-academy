import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Bookmark, Download, FlaskConical, Search, Sparkles, X } from 'lucide-react';
import type { CourseDefinition } from '../../engine/types';
import {
  buildSearchIndex,
  downloadPromptHandbook,
  type SearchEntry,
} from '../../engine/promptExporter';

export interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  courses: CourseDefinition[];
  bookmarks: string[];
  onNavigate: (courseId: string, slideIndex: number) => void;
}

type FilterKind = 'all' | 'bookmarks' | 'labs' | 'prompts';

/**
 * 全站 Cmd/Ctrl + K 快速检索、收藏书签与全站 Prompt 速查手册导出面板
 */
export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  open,
  onClose,
  courses,
  bookmarks,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterKind>('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const [exported, setExported] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const index = useMemo(() => buildSearchIndex(courses), [courses]);
  const bookmarkSet = useMemo(() => new Set(bookmarks), [bookmarks]);

  const results = useMemo<SearchEntry[]>(() => {
    const terms = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return index.filter((item) => {
      if (filter === 'bookmarks' && !bookmarkSet.has(`${item.courseId}:${item.slideId}`)) {
        return false;
      }
      if (filter === 'labs' && !item.isLab) return false;
      if (filter === 'prompts' && !item.hasPrompt) return false;
      if (terms.length === 0) return true;
      return terms.every((t) => item.searchBlob.includes(t));
    });
  }, [index, query, filter, bookmarkSet]);

  useEffect(() => {
    if (open) {
      setActiveIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      setQuery('');
      setFilter('all');
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, filter]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && results[activeIdx]) {
        e.preventDefault();
        const hit = results[activeIdx];
        onNavigate(hit.courseId, hit.slideIndex);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, results, activeIdx, onNavigate, onClose]);

  if (!open) return null;

  const handleExport = () => {
    downloadPromptHandbook(courses);
    setExported(true);
    window.setTimeout(() => setExported(false), 2000);
  };

  return createPortal(
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全站快捷检索"
      onClick={onClose}
    >
      <div className="cmdk-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmdk-input-row">
          <Search size={17} className="cmdk-icon" />
          <input
            ref={inputRef}
            type="text"
            className="cmdk-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜遍 9 门课 236 页：如 MCP、Remotion、ESP32、Suno、PixPin、隔空弹奏..."
          />
          <button
            type="button"
            className="cmdk-close-btn"
            onClick={onClose}
            aria-label="关闭搜索"
          >
            <X size={16} />
          </button>
        </div>

        <div className="cmdk-filter-bar">
          <div className="cmdk-pills">
            {(
              [
                { id: 'all', label: `全部 (${index.length})` },
                { id: 'labs', label: '交互实验室', icon: <FlaskConical size={12} /> },
                { id: 'prompts', label: '含提示词/代码', icon: <Sparkles size={12} /> },
                {
                  id: 'bookmarks',
                  label: `我的收藏 (${bookmarks.length})`,
                  icon: <Bookmark size={12} />,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`cmdk-pill ${filter === tab.id ? 'is-active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {'icon' in tab && tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="cmdk-export-btn"
            onClick={handleExport}
            title="一键导出全站 9 门课所有 Prompt 与命令为 Markdown 文档"
          >
            <Download size={13} />
            <span>{exported ? '已导出速查手册 (.md)' : '导出全站 Prompt 手册'}</span>
          </button>
        </div>

        <div className="cmdk-results">
          {results.length === 0 ? (
            <div className="cmdk-empty">
              {filter === 'bookmarks'
                ? '还没有收藏页面——浏览任意课件时点右上角「收藏」即可加入此处。'
                : '没有找到匹配的页面，试试换个更简短的关键词（如 MCP、Suno、ESP32）。'}
            </div>
          ) : (
            results.slice(0, 60).map((item, idx) => {
              const isBookmarked = bookmarkSet.has(`${item.courseId}:${item.slideId}`);
              return (
                <button
                  key={`${item.courseId}-${item.slideId}`}
                  type="button"
                  className={`cmdk-item ${idx === activeIdx ? 'is-selected' : ''}`}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    onNavigate(item.courseId, item.slideIndex);
                    onClose();
                  }}
                >
                  <div className="cmdk-item-top">
                    <span className="cmdk-item-badge">{item.courseBadge}</span>
                    <span className="cmdk-item-title">{item.slideTitle}</span>
                    <span className="cmdk-item-tags">
                      {item.isLab && <span className="cmdk-mini-tag is-lab">实验室</span>}
                      {item.hasPrompt && <span className="cmdk-mini-tag">Prompt</span>}
                      {isBookmarked && <span className="cmdk-mini-tag is-star">★</span>}
                    </span>
                    <span className="cmdk-item-page">P{String(item.slideIndex + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="cmdk-item-sub">
                    {item.headline}
                    {item.snippet && item.snippet !== item.headline ? ` · ${item.snippet}` : ''}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="cmdk-foot">
          <span>↑↓ 选择 · Enter 直达跳转 · Esc 关闭</span>
          <span>共命中 {results.length} 页</span>
        </div>
      </div>
    </div>,
    document.body,
  );
};
