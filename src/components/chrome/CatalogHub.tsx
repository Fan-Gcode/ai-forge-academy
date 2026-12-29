import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';
import type { CourseDefinition } from '../../engine/types';
import { downloadPromptHandbook } from '../../engine/promptExporter';
import { showToast } from '../../engine/toast';
import { DouyinFollowBanner } from './DouyinFollowBanner';

export interface CatalogHubProps {
  courses: CourseDefinition[];
  progress: Record<string, number>;
  bookmarkCount: number;
  onSelectCourse: (courseId: string) => void;
  onOpenSearch: () => void;
}

/**
 * AI搭子展帆 · 9 阶互动学习总览中心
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
    showToast('已导出全站实战指令速查册 (.md)');
    window.setTimeout(() => setExported(false), 2000);
  };

  return (
    <div className="catalog-hub">
      <div className="catalog-inner">
        <header className="catalog-hero">
          <div>
            <div className="catalog-eyebrow">
              抖音 · AI搭子展帆 · 免费原创交互指南
            </div>
            <h1 className="catalog-title">AI搭子展帆</h1>
            <p className="catalog-subtitle">
              面向零基础新手的 9 阶 AI 实战互动指南——不用背代码、不搞过时套路，从日常效率装备、四大厂商最新模型选型与 MCP 连接，一路轻松玩到音乐、视频、剪辑自动化与桌面硬件。
            </p>
            <div className="hub-quick-actions">
              <button
                type="button"
                className="hub-action-btn is-gold"
                onClick={onOpenSearch}
              >
                <Search size={14} />
                <span>
                  快速搜索 {totalPages} 页内容
                  {bookmarkCount > 0 ? ` · ${bookmarkCount} 收藏` : ''}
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
                    ? '已下载实战指令速查册 (.md)'
                    : '下载全站实战指令速查册 (.md)'}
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
            <strong>AI搭子展帆</strong> 原创制作 · 仅供零基础学习交流与免费科普分享，非商业售卖课程。学习进度与收藏仅保存在本地浏览器。
          </div>
          <div className="catalog-legal-credits">
            开源素材致谢：行业人物公开照、ESP32 芯片实拍图及 AI 视频演进 / Sora 演示片段源自 Wikimedia Commons；《晚风邮局》示例吉他音频源自 Openverse（CC-BY 许可）；课件中用于教学展示的各软件官方界面截图与商标归各自官方所有。
          </div>
        </footer>
      </div>
    </div>
  );
};
