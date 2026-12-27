import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { COURSES } from './data';
import { SlideRenderer } from './engine/SlideRenderer';
import { soundEngine } from './engine/sound';
import { AmbientOverlays } from './components/chrome/AmbientOverlays';
import { CatalogHub } from './components/chrome/CatalogHub';
import { ChapterSidebar } from './components/chrome/ChapterSidebar';
import { CommandPaletteModal } from './components/chrome/CommandPaletteModal';
import { FloatingToolbar } from './components/chrome/FloatingToolbar';
import { MartialProgressBar } from './components/chrome/MartialProgressBar';

const PROGRESS_STORAGE_KEY = 'ai-forge-progress-v2';
const BOOKMARKS_STORAGE_KEY = 'ai-forge-bookmarks-v1';

type AppView = 'hub' | 'course';

/** 读取本地缓存的各门课程学习进度 */
function loadSavedProgress(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      const result: Record<string, number> = {};
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
          result[k] = Math.floor(v);
        }
      }
      return result;
    }
  } catch {
    // 忽略本地存储读取异常
  }
  return {};
}

/** 读取本地收藏书签（格式：`${courseId}:${slideId}`） */
function loadSavedBookmarks(): string[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // 忽略读取异常
  }
  return [];
}

/** 解析当前 URL Hash（支持 #c1 或 #c1/slide-id） */
function parseCourseFromHash(): { courseId?: string; slideId?: string } {
  const clean = window.location.hash.replace(/^#/, '').trim();
  if (!clean) return {};
  const [courseId, slideId] = clean.split('/');
  const matched = COURSES.find((c) => c.id === courseId);
  if (!matched) return {};
  return { courseId: matched.id, slideId };
}

/**
 * AI 实战工坊主应用容器
 * 管理 9 门课程目录中心（hub）、沉浸式双栏课件播放（course）、Cmd+K 全站搜索与重点收藏
 */
export const App: React.FC = () => {
  const initialHash = useMemo(() => parseCourseFromHash(), []);
  const [progress, setProgress] = useState<Record<string, number>>(() =>
    loadSavedProgress(),
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadSavedBookmarks());
  const [searchOpen, setSearchOpen] = useState(false);

  const [view, setView] = useState<AppView>(() =>
    initialHash.courseId ? 'course' : 'hub',
  );
  const [activeCourseId, setActiveCourseId] = useState<string>(
    () => initialHash.courseId || COURSES[0]?.id || '',
  );
  const [slideIndex, setSlideIndex] = useState<number>(() => {
    const cid = initialHash.courseId || COURSES[0]?.id || '';
    const course = COURSES.find((c) => c.id === cid);
    if (!course) return 0;
    if (initialHash.slideId) {
      const found = course.slides.findIndex((s) => s.id === initialHash.slideId);
      if (found >= 0) return found;
    }
    const saved = loadSavedProgress()[cid];
    if (typeof saved === 'number') {
      return Math.min(Math.max(0, saved), Math.max(0, course.slides.length - 1));
    }
    return 0;
  });

  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [railCollapsed, setRailCollapsed] = useState(false);
  const [isLight, setIsLight] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);

  const activeCourse = useMemo(
    () => COURSES.find((c) => c.id === activeCourseId) ?? COURSES[0],
    [activeCourseId],
  );

  const totalSlides = activeCourse ? activeCourse.slides.length : 0;
  const safeSlideIndex = Math.min(
    Math.max(0, slideIndex),
    Math.max(0, totalSlides - 1),
  );
  const currentSlide = activeCourse?.slides[safeSlideIndex];
  const currentBookmarkKey =
    activeCourse && currentSlide ? `${activeCourse.id}:${currentSlide.id}` : '';
  const isCurrentBookmarked = Boolean(
    currentBookmarkKey && bookmarks.includes(currentBookmarkKey),
  );

  // 同步深浅色主题类名至 <html>
  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight);
  }, [isLight]);

  // 同步简动效模式类名至 <html>
  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  // 同步全局音效开关
  useEffect(() => {
    soundEngine.enabled = soundOn;
  }, [soundOn]);

  // 持久化当前课程学习进度至 localStorage
  useEffect(() => {
    if (view !== 'course' || !activeCourse) return;
    setProgress((prev) => {
      if (prev[activeCourse.id] === safeSlideIndex) return prev;
      const next = { ...prev, [activeCourse.id]: safeSlideIndex };
      try {
        window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // 忽略存储配额异常
      }
      return next;
    });
  }, [view, activeCourse, safeSlideIndex]);

  // 切换页面后自动将右侧视口滚动回顶部，并释放残留按钮焦点防止误触 Space
  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
    const active = document.activeElement as HTMLElement | null;
    if (active && active.tagName === 'BUTTON') {
      active.blur();
    }
  }, [activeCourseId, safeSlideIndex, view]);

  // 监听浏览器地址栏 Hash 变化
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseCourseFromHash();
      if (!parsed.courseId) {
        setView('hub');
        return;
      }
      const targetCourse = COURSES.find((c) => c.id === parsed.courseId);
      if (!targetCourse) return;
      setActiveCourseId(targetCourse.id);
      if (parsed.slideId) {
        const idx = targetCourse.slides.findIndex((s) => s.id === parsed.slideId);
        if (idx >= 0) setSlideIndex(idx);
      } else {
        const saved = progress[targetCourse.id] ?? 0;
        setSlideIndex(
          Math.min(Math.max(0, saved), Math.max(0, targetCourse.slides.length - 1)),
        );
      }
      setView('course');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [progress]);

  const handleGoHub = useCallback(() => {
    soundEngine.playClick();
    setView('hub');
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleSelectCourse = useCallback(
    (courseId: string) => {
      const target = COURSES.find((c) => c.id === courseId);
      if (!target) return;
      soundEngine.playSlideTurn(true);
      setActiveCourseId(target.id);
      const saved = progress[target.id] ?? 0;
      const clamped = Math.min(
        Math.max(0, saved),
        Math.max(0, target.slides.length - 1),
      );
      setDirection('forward');
      setSlideIndex(clamped);
      setView('course');
      window.history.replaceState(null, '', `#${target.id}`);
    },
    [progress],
  );

  const handleSearchNavigate = useCallback((courseId: string, nextIndex: number) => {
    const target = COURSES.find((c) => c.id === courseId);
    if (!target) return;
    const clamped = Math.min(Math.max(0, nextIndex), Math.max(0, target.slides.length - 1));
    soundEngine.playSlideTurn(true);
    setActiveCourseId(target.id);
    setDirection('forward');
    setSlideIndex(clamped);
    setView('course');
    const slideId = target.slides[clamped]?.id;
    window.history.replaceState(null, '', slideId ? `#${target.id}/${slideId}` : `#${target.id}`);
  }, []);

  const handleToggleBookmark = useCallback(() => {
    if (!currentBookmarkKey) return;
    soundEngine.playClick();
    setBookmarks((prev) => {
      const exists = prev.includes(currentBookmarkKey);
      const next = exists
        ? prev.filter((k) => k !== currentBookmarkKey)
        : [...prev, currentBookmarkKey];
      try {
        window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // 忽略存储异常
      }
      return next;
    });
  }, [currentBookmarkKey]);

  const handleSelectSlide = useCallback(
    (nextIndex: number) => {
      if (!activeCourse) return;
      const clamped = Math.min(
        Math.max(0, nextIndex),
        Math.max(0, activeCourse.slides.length - 1),
      );
      if (clamped === safeSlideIndex) return;
      setDirection(clamped > safeSlideIndex ? 'forward' : 'back');
      setSlideIndex(clamped);
      const targetSlide = activeCourse.slides[clamped];
      soundEngine.playSlideTurn(Boolean(targetSlide?.deepTransition));
    },
    [activeCourse, safeSlideIndex],
  );

  const handleNext = useCallback(() => {
    if (safeSlideIndex < totalSlides - 1) {
      handleSelectSlide(safeSlideIndex + 1);
    }
  }, [safeSlideIndex, totalSlides, handleSelectSlide]);

  const handlePrev = useCallback(() => {
    if (safeSlideIndex > 0) {
      handleSelectSlide(safeSlideIndex - 1);
    }
  }, [safeSlideIndex, handleSelectSlide]);

  const handleJumpToSlide = useCallback(
    (slideId: string) => {
      if (!activeCourse) return;
      const idx = activeCourse.slides.findIndex((s) => s.id === slideId);
      if (idx >= 0) {
        handleSelectSlide(idx);
      }
    },
    [activeCourse, handleSelectSlide],
  );

  // 全局键盘快捷键：Cmd/Ctrl+K 搜索，←/→/PageUp/PageDown 翻页，Space 仅在非控件焦点时翻页
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
        return;
      }

      if (searchOpen || view !== 'course') return;

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName ?? '';
      const isEditable =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        Boolean(target?.isContentEditable);

      if (isEditable) return;

      // 如果当前处于任意弹窗（如大图灯箱）中，不触发翻页或返回目录
      if (document.querySelector('[role="dialog"]')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        handleGoHub();
        return;
      }

      // 方向键与翻页键在任何非输入态都可顺滑翻页（排除 range 滑块本身的方向键调节）
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
        return;
      }

      // 空格键仅在焦点未停留在按钮/链接/交互控件上时翻页，彻底避免双击按钮冲突
      if (e.key === ' ') {
        const interactiveAncestor = target?.closest(
          'button, a, summary, [role="button"], [tabindex]:not([tabindex="-1"]), video, audio',
        );
        if (!interactiveAncestor) {
          e.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [view, searchOpen, handleNext, handlePrev, handleGoHub]);

  return (
    <div
      className="app-shell"
      data-course-skin={view === 'course' ? activeCourse?.themeSkin || 'ink' : 'ink'}
    >
      <AmbientOverlays reducedMotion={reducedMotion} />

      <FloatingToolbar
        isLight={isLight}
        onToggleTheme={() => {
          soundEngine.playClick();
          setIsLight((v) => !v);
        }}
        soundOn={soundOn}
        onToggleSound={() => {
          const next = !soundOn;
          soundEngine.enabled = next;
          setSoundOn(next);
          if (next) soundEngine.playChime();
        }}
        reducedMotion={reducedMotion}
        onToggleMotion={() => {
          soundEngine.playClick();
          setReducedMotion((v) => !v);
        }}
        onOpenSearch={() => {
          soundEngine.playClick();
          setSearchOpen(true);
        }}
        showBookmark={view === 'course' && Boolean(currentSlide)}
        isBookmarked={isCurrentBookmarked}
        onToggleBookmark={handleToggleBookmark}
      />

      <CommandPaletteModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        courses={COURSES}
        bookmarks={bookmarks}
        onNavigate={handleSearchNavigate}
      />

      {view === 'hub' || !activeCourse || !currentSlide ? (
        <CatalogHub
          courses={COURSES}
          progress={progress}
          bookmarkCount={bookmarks.length}
          onSelectCourse={handleSelectCourse}
          onOpenSearch={() => {
            soundEngine.playClick();
            setSearchOpen(true);
          }}
        />
      ) : (
        <>
          <ChapterSidebar
            courses={COURSES}
            activeCourse={activeCourse}
            currentSlideIndex={safeSlideIndex}
            collapsed={railCollapsed}
            onToggleCollapse={() => {
              soundEngine.playClick();
              setRailCollapsed((v) => !v);
            }}
            onSelectCourse={handleSelectCourse}
            onSelectSlide={handleSelectSlide}
            onGoHub={handleGoHub}
          />

          <main className="stage">
            <div ref={viewportRef} className="slides-viewport">
              <SlideRenderer
                slide={currentSlide}
                direction={direction}
                onNext={handleNext}
                onJumpToSlide={handleJumpToSlide}
                onSelectCourse={handleSelectCourse}
              />
            </div>

            <div id="nav" className="slide-nav-dock" aria-label="翻页控制">
              <button
                type="button"
                className="nav-circle-btn"
                onClick={handlePrev}
                disabled={safeSlideIndex <= 0}
                title="上一页（← / PageUp）"
                aria-label="上一页"
              >
                ←
              </button>

              <div className="nav-counter">
                {safeSlideIndex + 1} <span>/ {totalSlides}</span>
              </div>

              <button
                type="button"
                className="nav-circle-btn"
                onClick={handleNext}
                disabled={safeSlideIndex >= totalSlides - 1}
                title="下一页（→ / PageDown）"
                aria-label="下一页"
              >
                →
              </button>
            </div>

            <MartialProgressBar
              current={safeSlideIndex}
              total={totalSlides}
              railCollapsed={railCollapsed}
            />
          </main>
        </>
      )}
    </div>
  );
};

export default App;
