import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';
import type { CourseDefinition } from '../../engine/types';
import { downloadPromptHandbook } from '../../engine/promptExporter';

export interface CatalogHubProps {
  courses: CourseDefinition[];
  progress: Record<string, number>;
  bookmarkCount: number;
  onSelectCourse: (courseId: string) => void;
  onOpenSearch: () => void;
}

/**
 * 9 门课程暗金总览目录中心
 * 展示全套课程总览、统计指标、快捷搜索/手册导出与每门课的本地学习进度
 */
export const CatalogHub: React.FC<CatalogHubProps> = ({
  courses,
  progress,
  bookmarkCount,
  onSelectCourse,
  onOpenSearch,
}) => {
  const [exported, setExported] = useState(false);
  const totalPages = courses.reduce((acc, c) => acc + c.slides.length, 0);

  const handleExport = () => {
    downloadPromptHandbook(courses);
    setExported(true);
    window.setTimeout(() => setExported(false), 2000);
  };

  return (
    <div className="catalog-hub">
      <div className="catalog-inner">
        <header className="catalog-hero">
          <div>
            <div className="catalog-eyebrow">AI FORGE ACADEMY · 九阶全链路原创交互课件</div>
            <h1 className="catalog-title">AI 实战工坊</h1>
            <p className="catalog-subtitle">
              从零号数字装备、前沿大模型版图，到多模态音视频工坊、自媒体自动化矩阵与智能体硬件开发，九门循序渐进的交互式实战课件带你打通 AI 全链路。
            </p>
            <div className="hub-quick-actions">
              <button type="button" className="hub-action-btn is-gold" onClick={onOpenSearch}>
                <Search size={14} />
                <span>
                  全站快搜 {totalPages} 页{bookmarkCount > 0 ? ` · ${bookmarkCount} 收藏` : ''}（⌘K）
                </span>
              </button>
              <button type="button" className="hub-action-btn" onClick={handleExport}>
                <Download size={14} />
                <span>{exported ? '已下载全站 Prompt 手册 (.md)' : '导出全站 Prompt 速查手册 (.md)'}</span>
              </button>
            </div>
          </div>

          <div className="catalog-stats">
            <div className="catalog-stat-pill">
              <span className="catalog-stat-num">{courses.length} 门课</span>
              <span className="catalog-stat-label">完整九阶路线</span>
            </div>
            <div className="catalog-stat-pill">
              <span className="catalog-stat-num">{totalPages} 页</span>
              <span className="catalog-stat-label">交互演示课件</span>
            </div>
            <div className="catalog-stat-pill">
              <span className="catalog-stat-num">16 个</span>
              <span className="catalog-stat-label">交互实验室</span>
            </div>
          </div>
        </header>

        <section className="catalog-grid" aria-label="课程列表">
          {courses.map((course) => {
            const total = course.slides.length;
            const saved = progress[course.id];
            const hasStarted = typeof saved === 'number' && saved >= 0;
            const viewedPages = hasStarted ? Math.min(saved + 1, total) : 0;

            return (
              <button
                key={course.id}
                type="button"
                className="catalog-card"
                onClick={() => onSelectCourse(course.id)}
              >
                <div className="catalog-card-top">
                  <span className="catalog-stage-badge">{course.stageBadge}</span>
                  <span className="catalog-pages-count">共 {total} 页</span>
                </div>

                <h2 className="catalog-card-title">{course.fullTitle}</h2>
                <p className="catalog-card-desc">{course.summary}</p>

                <div className="catalog-tags">
                  {course.tags.map((tag) => (
                    <span key={tag} className="catalog-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="catalog-card-footer">
                  <span className="catalog-progress-text">
                    {hasStarted
                      ? `已看 ${viewedPages} / ${total} 页`
                      : `尚未开始 · 0 / ${total} 页`}
                  </span>
                  <span className="catalog-enter">
                    {hasStarted && viewedPages > 1 ? '继续学习 →' : '进入课程 →'}
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
};
