import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';
import type { CourseDefinition } from '../../engine/types';
import { downloadPromptHandbook } from '../../engine/promptExporter';
import { DouyinFollowBanner } from './DouyinFollowBanner';

export interface CatalogHubProps {
  courses: CourseDefinition[];
  progress: Record<string, number>;
  bookmarkCount: number;
  onSelectCourse: (courseId: string) => void;
  onOpenSearch: () => void;
}

/**
 * 展帆启航AI搭子 · 9 阶互动学习总览中心
 * 展示个人 IP 品牌、抖音关注引流条、全套 9 阶进度卡片与开源素材合规致谢页脚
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
            <div className="catalog-eyebrow">
              抖音 · 展帆启航AI搭子 · 免费原创交互指南
            </div>
            <h1 className="catalog-title">展帆启航AI搭子</h1>
            <p className="catalog-subtitle">
              零基础也能听懂、直接上手玩的 9 阶 AI 全链路实战互动课件——从效率工作台、编程与 MCP、音乐与 MV、AI 视频、剪辑切片自动化，一路打通到自造 Agent 与智能硬件。
            </p>
            <div className="hub-quick-actions">
              <button
                type="button"
                className="hub-action-btn is-gold"
                onClick={onOpenSearch}
              >
                <Search size={14} />
                <span>
                  全站快搜 {totalPages} 页
                  {bookmarkCount > 0 ? ` · ${bookmarkCount} 收藏` : ''}（⌘K）
                </span>
              </button>
              <button
                type="button"
                className="hub-action-btn"
                onClick={handleExport}
              >
                <Download size={14} />
                <span>
                  {exported
                    ? '已下载全站 Prompt 手册 (.md)'
                    : '免费导出全站 Prompt 速查手册 (.md)'}
                </span>
              </button>
            </div>
          </div>

          <div className="catalog-stats">
            <div className="catalog-stat-pill">
              <span className="catalog-stat-num">{courses.length} 阶</span>
              <span className="catalog-stat-label">零基础进阶路线</span>
            </div>
            <div className="catalog-stat-pill">
              <span className="catalog-stat-num">{totalPages} 页</span>
              <span className="catalog-stat-label">互动演示课件</span>
            </div>
            <div className="catalog-stat-pill">
              <span className="catalog-stat-num">16 个</span>
              <span className="catalog-stat-label">可玩实验室</span>
            </div>
          </div>
        </header>

        <DouyinFollowBanner />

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
                    {hasStarted && viewedPages > 1 ? '继续学习 →' : '开始学习 →'}
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        <footer className="catalog-legal-footer" aria-label="开源素材致谢与使用声明">
          <div className="catalog-legal-lead">
            <strong>展帆启航AI搭子</strong> 原创制作 · 仅供零基础学习交流与免费科普分享，非商业售卖课程。学习进度与收藏仅保存在本地浏览器。
          </div>
          <div className="catalog-legal-credits">
            开源素材致谢：行业人物公开照、ESP32 芯片实拍图及 AI 视频演进 / Sora 演示片段源自 Wikimedia Commons；《晚风邮局》示例吉他音频源自 Openverse（CC-BY 许可）；课件中用于教学展示的各软件官方界面截图与商标归各自官方所有。
          </div>
        </footer>
      </div>
    </div>
  );
};
