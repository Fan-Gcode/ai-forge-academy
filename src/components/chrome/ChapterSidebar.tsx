import { PRACTICES } from '../../data/practice';
import React, { useEffect, useMemo, useState } from 'react';
import type { CourseDefinition, SlideData } from '../../engine/types';

export interface ChapterSidebarProps {
  courses: CourseDefinition[];
  activeCourse: CourseDefinition;
  currentSlideIndex: number;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onSelectCourse: (courseId: string) => void;
  onSelectSlide: (index: number) => void;
  onGoHub: () => void;
}

interface ChapterGroup {
  chapterId: string;
  chapterTitle: string;
  items: { slide: SlideData; index: number }[];
}

/**
 * 左侧可折叠导航目录栏 #rail
 * 支持课程单行下拉切换、返回 9 门课总览、章节手风琴树与页码统计
 */
export const ChapterSidebar: React.FC<ChapterSidebarProps> = ({
  courses,
  activeCourse,
  currentSlideIndex,
  collapsed,
  onToggleCollapse,
  onSelectCourse,
  onSelectSlide,
  onGoHub,
}) => {
  const chapters = useMemo<ChapterGroup[]>(() => {
    const map = new Map<string, ChapterGroup>();
    activeCourse.slides.forEach((slide, index) => {
      const existing = map.get(slide.chapterId);
      if (existing) {
        existing.items.push({ slide, index });
      } else {
        map.set(slide.chapterId, {
          chapterId: slide.chapterId,
          chapterTitle: slide.chapterTitle,
          items: [{ slide, index }],
        });
      }
    });
    return Array.from(map.values());
  }, [activeCourse]);

  const currentChapterId = activeCourse.slides[currentSlideIndex]?.chapterId ?? '';

  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>({});

  // 当前页切换到新章节时，自动展开对应章节
  useEffect(() => {
    if (!currentChapterId) return;
    setExpandedChapters((prev) => ({
      ...prev,
      [currentChapterId]: true,
    }));
  }, [currentChapterId, activeCourse.id]);

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const totalSlides = activeCourse.slides.length;

  return (
    <>
      {!collapsed && (
        <div
          className="rail-scrim"
          onClick={onToggleCollapse}
          aria-hidden="true"
        />
      )}

      <aside
        id="rail"
        className={`rail ${collapsed ? 'is-collapsed' : ''}`}
        aria-label="课程章节导航"
      >
        <div className="rail-top">
          <div className="rail-brand-row">
            <button
              type="button"
              className="rail-brand-btn"
              onClick={onGoHub}
              title="返回 AI搭子展帆 9 阶总览"
            >
              <img
                src="assets/avatar-zhanfan.webp"
                alt="AI搭子展帆"
                className="rail-avatar-dot"
              />
              <span className="rail-brand-text">
                <span className="rail-brand-title">AI搭子展帆</span>
                <span className="rail-brand-sub">抖音号 91746587348</span>
              </span>
            </button>

            <button
              type="button"
              className="rail-collapse-btn"
              onClick={onToggleCollapse}
              title="收起目录栏"
              aria-label="收起目录栏"
            >
              «
            </button>
          </div>

          <select
            className="rail-course-select"
            aria-label="快速切换课程"
            value={activeCourse.id}
            onChange={(e) => onSelectCourse(e.target.value)}
          >
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.stageBadge} · {course.shortTitle}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="rail-hub-link"
            onClick={onGoHub}
          >
            <span>← 返回 9 门课目录</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>ESC</span>
          </button>
        </div>

        <nav className="rail-tree">
          {chapters.map((chapter) => {
            const isCurrentChapter = chapter.chapterId === currentChapterId;
            const isExpanded = Boolean(expandedChapters[chapter.chapterId]);
            return (
              <div key={chapter.chapterId} className="rail-chapter">
                <button
                  type="button"
                  className={`rail-chapter-btn ${isCurrentChapter ? 'is-active' : ''}`}
                  onClick={() => toggleChapter(chapter.chapterId)}
                  aria-expanded={isExpanded}
                >
                  <span>{chapter.chapterTitle}</span>
                  <span style={{ fontSize: 11, opacity: 0.7 }}>
                    {isExpanded ? '▾' : '▸'}
                  </span>
                </button>

                {isExpanded && (
                  <div className="rail-slide-list">
                    {chapter.items.map(({ slide, index }) => {
                      const isCurrent = index === currentSlideIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          className={`rail-slide-btn ${isCurrent ? 'is-current' : ''}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={() => onSelectSlide(index)}
                        >
                          <span className="rail-slide-idx">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span>{PRACTICES[slide.id]?.title ?? slide.slideTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="rail-footer">
          <span>{activeCourse.stageBadge}</span>
          <span>
            {currentSlideIndex + 1} / {totalSlides}
          </span>
        </div>
      </aside>

      {collapsed && (
        <button
          type="button"
          className="rail-mini-edge"
          onClick={onToggleCollapse}
          title="展开左侧课程目录"
          aria-label="展开左侧课程目录"
        >
          <span style={{ fontSize: 14, fontWeight: 800 }}>»</span>
          <span className="rail-mini-num">
            {currentSlideIndex + 1}/{totalSlides}
          </span>
        </button>
      )}
    </>
  );
};
