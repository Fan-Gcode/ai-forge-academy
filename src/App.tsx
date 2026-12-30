import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Menu, Monitor, Search } from 'lucide-react';
import { COURSES } from './data';
import { PRACTICES } from './data/practice';
import { SlideRenderer } from './engine/SlideRenderer';
import { soundEngine } from './engine/sound';
import { showToast, subscribeToast, type ToastPayload } from './engine/toast';
import { AmbientOverlays } from './components/chrome/AmbientOverlays';
import { CatalogHub } from './components/chrome/CatalogHub';
import { ChapterSidebar } from './components/chrome/ChapterSidebar';
import { CommandPaletteModal } from './components/chrome/CommandPaletteModal';
import { FloatingToolbar, type EditionMode } from './components/chrome/FloatingToolbar';
import { MartialProgressBar } from './components/chrome/MartialProgressBar';

const PROGRESS_STORAGE_KEY = 'ai-forge-progress-v2';
const BOOKMARKS_STORAGE_KEY = 'ai-forge-bookmarks-v1';
const MOBILE_BREAKPOINT = 860;

type AppView = 'hub' | 'course';

function isMobileViewport(): boolean {
  return typeof window !== 'undefined' && window.innerWidth <= MOBILE_BREAKPOINT;
}

/** 识别初始版本模式：URL ?mode > window.__INITIAL_EDITION__ > 屏幕宽度 */
function detectInitialEdition(): EditionMode {
  if (typeof window === 'undefined') return 'desktop';
  try {
    const params = new URLSearchParams(window.location.search);
    const queryMode = params.get('mode');
    if (queryMode === 'mobile' || queryMode === 'desktop') {
      return queryMode;
    }
  } catch {
    // 忽略 URL 参数解析异常
  }
  const injected = (
    window as unknown as { __INITIAL_EDITION__?: EditionMode }
  ).__INITIAL_EDITION__;
  if (injected === 'mobile' || injected === 'desktop') {
    return injected;
  }
  return isMobileViewport() ? 'mobile' : 'desktop';
}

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

/** 兼容课件旧链接，并允许链接指向跟练模式与页内步骤。 */
function parseCourseFromHash(hash = window.location.hash): {
  courseId?: string;
  slideId?: string;
  tab?: 'lesson' | 'practice';
  stepIndex?: number;
  route?: string;
} {
  const clean = hash.replace(/^#/, '').trim();
  if (!clean) return {};
  const parts = clean.split('/');
  const [courseId, slideId, seg3, seg4] = parts;
  const matched = COURSES.find((c) => c.id === courseId);
  if (!matched) return {};
  const isPracticeSeg = seg3 === 'practice';
  const stepToken = isPracticeSeg ? seg4 : seg3;
  const routeToken = isPracticeSeg ? parts[4] : seg4;
  const stepNumber = /^step-([1-9]\d*)$/.exec(stepToken ?? '');
  const stepIndex = stepNumber ? Number(stepNumber[1]) - 1 : undefined;
  const route =
    slideId
      ? PRACTICES[slideId]?.routes?.find(
          (option) => option.label.toLowerCase() === routeToken,
        )?.label
      : undefined;
  const tab: 'lesson' | 'practice' =
    isPracticeSeg || stepIndex !== undefined || route !== undefined
      ? 'practice'
      : 'lesson';
  return { courseId: matched.id, slideId, tab, stepIndex, route };
}

function stepHash(
  courseId: string,
  slideId: string,
  tab: 'lesson' | 'practice',
  index: number,
  route?: string,
) {
  if (tab === 'lesson') {
    return `#${courseId}/${slideId}`;
  }
  const step = `/practice/step-${index + 1}`;
  const client = route ? `/${route.toLowerCase()}` : '';
  return `#${courseId}/${slideId}${step}${client}`;
}

function resumeHash(courseId: string, slideId: string) {
  try {
    const saved = window.localStorage.getItem(`ai-forge-step:${courseId}`);
    const parsed = parseCourseFromHash(saved ?? '');
    if (saved && parsed.courseId === courseId && parsed.slideId === slideId) return saved;
  } catch {
    // 浏览器禁用存储时仍可直接打开课件。
  }
  return `#${courseId}/${slideId}`;
}

/**
 * AI 实战工坊主应用容器
 * 完整支持桌面端沉浸双栏与移动端抽屉目录、拇指底栏及左右滑动切页手势
 */
export const App: React.FC = () => {
  const initialHash = useMemo(() => {
    const parsed = parseCourseFromHash();
    if (!parsed.courseId || parsed.slideId) return parsed;
    const course = COURSES.find((item) => item.id === parsed.courseId);
    const slide = course?.slides[loadSavedProgress()[parsed.courseId] ?? 0];
    return slide ? parseCourseFromHash(resumeHash(parsed.courseId, slide.id)) : parsed;
  }, []);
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

  const [edition, setEdition] = useState<EditionMode>(() => detectInitialEdition());
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  // 手机版或窄屏下默认收起抽屉目录，避免首次进入课程被侧栏遮挡正文
  const [railCollapsed, setRailCollapsed] = useState<boolean>(
    () => detectInitialEdition() === 'mobile' || isMobileViewport(),
  );
  const [isLight, setIsLight] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [stepSelection, setStepSelection] = useState<{
    slideId?: string;
    tab: 'lesson' | 'practice';
    index: number;
    route?: string;
  }>(() => ({
    slideId: initialHash.slideId,
    tab: initialHash.tab ?? 'lesson',
    index: initialHash.stepIndex ?? 0,
    route: initialHash.route,
  }));
  const [toast, setToast] = useState<ToastPayload | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return subscribeToast((payload) => {
      setToast(payload);
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 2200);
    });
  }, []);

  const isMobileMode = useCallback(
    () => edition === 'mobile' || isMobileViewport(),
    [edition],
  );

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const swipeRef = useRef<{ x: number; y: number; time: number; blocked: boolean } | null>(null);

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
  const practice = currentSlide ? PRACTICES[currentSlide.id] : undefined;
  const slideTab: 'lesson' | 'practice' =
    practice && stepSelection.slideId === currentSlide?.id && stepSelection.tab === 'practice'
      ? 'practice'
      : 'lesson';
  const selectedRoute =
    stepSelection.slideId === currentSlide?.id ? stepSelection.route : undefined;
  const activePracticeRoute =
    practice?.routes?.find((option) => option.label === selectedRoute) ??
    practice?.routes?.[0];
  const practiceStepsLen =
    activePracticeRoute?.steps.length ?? practice?.steps.length ?? 0;
  const lessonWalkStepsLen =
    currentSlide?.template === 'guided-walkthrough' ? currentSlide.steps.length : 0;
  const stepCount = slideTab === 'practice' ? practiceStepsLen : 0;
  const stepIndex =
    stepSelection.slideId === currentSlide?.id
      ? Math.min(
          stepSelection.index,
          Math.max(
            0,
            (slideTab === 'practice' ? practiceStepsLen : lessonWalkStepsLen) - 1,
          ),
        )
      : 0;
  const hasNextStep = slideTab === 'practice' && stepIndex + 1 < stepCount;

  const handleChangeSlideTab = useCallback(
    (nextTab: 'lesson' | 'practice') => {
      if (!activeCourse || !currentSlide) return;
      soundEngine.playClick();
      const hash = stepHash(activeCourse.id, currentSlide.id, nextTab, 0, selectedRoute);
      if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
      setStepSelection({
        slideId: currentSlide.id,
        tab: nextTab,
        index: 0,
        route: selectedRoute,
      });
      viewportRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activeCourse, currentSlide, selectedRoute],
  );

  const moveToStep = useCallback(
    (index: number, route = selectedRoute) => {
      if (!activeCourse || !currentSlide) return;
      const maxLen = slideTab === 'practice' ? practiceStepsLen : lessonWalkStepsLen;
      if (index >= 0 && index < maxLen) {
        const hash = stepHash(activeCourse.id, currentSlide.id, slideTab, index, route);
        if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
        setStepSelection({
          slideId: currentSlide.id,
          tab: slideTab,
          index,
          route,
        });
        if (slideTab === 'practice' && viewportRef.current && viewportRef.current.scrollTop > 0) {
          viewportRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
      }
    },
    [activeCourse, currentSlide, slideTab, practiceStepsLen, lessonWalkStepsLen, selectedRoute],
  );
  const currentBookmarkKey =
    activeCourse && currentSlide ? `${activeCourse.id}:${currentSlide.id}` : '';
  const isCurrentBookmarked = Boolean(
    currentBookmarkKey && bookmarks.includes(currentBookmarkKey),
  );

  // 同步当前版本模式至 <html data-edition="desktop|mobile">
  useEffect(() => {
    document.documentElement.dataset.edition = edition;
  }, [edition]);

  // 同步深浅色主题类名与浏览器状态栏 theme-color
  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#f4f1e9' : '#0b0b0b');
    }
  }, [isLight]);

  // 同步简动效模式类名至 <html>
  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // 同步全局音效开关
  useEffect(() => {
    soundEngine.enabled = soundOn;
  }, [soundOn]);

  useEffect(() => {
    if (view !== 'course' || !activeCourse || !currentSlide) return;
    const hash = stepHash(activeCourse.id, currentSlide.id, slideTab, stepIndex, selectedRoute);
    try {
      window.localStorage.setItem(`ai-forge-step:${activeCourse.id}`, hash);
    } catch {
      // 地址栏仍保留当前步骤。
    }
  }, [view, activeCourse, currentSlide, slideTab, stepIndex, selectedRoute]);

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

  useEffect(() => {
    viewportRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeCourseId, safeSlideIndex, view]);

  // 同时响应直接修改地址与浏览器前进、后退。
  useEffect(() => {
    const onLocationChange = () => {
      const parsed = parseCourseFromHash();
      const targetCourse = COURSES.find((course) => course.id === parsed.courseId);
      if (!targetCourse) {
        setView('hub');
        return;
      }
      const fromLink = targetCourse.slides.findIndex((slide) => slide.id === parsed.slideId);
      const target = fromLink >= 0 ? fromLink : (loadSavedProgress()[targetCourse.id] ?? 0);
      setActiveCourseId(targetCourse.id);
      setSlideIndex(Math.min(target, targetCourse.slides.length - 1));
      const selection = fromLink >= 0 ? parsed : parseCourseFromHash(
        resumeHash(targetCourse.id, targetCourse.slides[Math.min(target, targetCourse.slides.length - 1)].id),
      );
      setStepSelection({
        slideId: selection.slideId,
        tab: selection.tab ?? 'lesson',
        index: selection.stepIndex ?? 0,
        route: selection.route,
      });
      if (isMobileMode()) setRailCollapsed(true);
      setView('course');
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, [isMobileMode]);

  const handleToggleEdition = useCallback(() => {
    soundEngine.playClick();
    setEdition((prev) => {
      const next: EditionMode = prev === 'mobile' ? 'desktop' : 'mobile';
      if (next === 'mobile') {
        setRailCollapsed(true);
      } else if (!isMobileViewport()) {
        setRailCollapsed(false);
      }
      return next;
    });
  }, []);

  const handleGoHub = useCallback(() => {
    soundEngine.playClick();
    if (isMobileMode()) setRailCollapsed(true);
    setView('hub');
    setStepSelection({ slideId: undefined, tab: 'lesson', index: 0, route: undefined });
    if (window.location.hash) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, [isMobileMode]);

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
      const hash = resumeHash(target.id, target.slides[clamped].id);
      const selection = parseCourseFromHash(hash);
      setStepSelection({
        slideId: selection.slideId,
        tab: selection.tab ?? 'lesson',
        index: selection.stepIndex ?? 0,
        route: selection.route,
      });
      setView('course');
      if (isMobileMode()) setRailCollapsed(true);
      window.history.pushState(null, '', hash);
    },
    [progress, isMobileMode],
  );

  const handleSearchNavigate = useCallback(
    (courseId: string, nextIndex: number) => {
      const target = COURSES.find((c) => c.id === courseId);
      if (!target) return;
      const clamped = Math.min(Math.max(0, nextIndex), Math.max(0, target.slides.length - 1));
      soundEngine.playSlideTurn(true);
      setActiveCourseId(target.id);
      setDirection('forward');
      setSlideIndex(clamped);
      setStepSelection({ slideId: undefined, tab: 'lesson', index: 0, route: undefined });
      setView('course');
      if (isMobileMode()) setRailCollapsed(true);
      const slideId = target.slides[clamped]?.id;
      window.history.pushState(null, '', slideId ? `#${target.id}/${slideId}` : `#${target.id}`);
    },
    [isMobileMode],
  );

  const handleToggleBookmark = useCallback(() => {
    if (!currentBookmarkKey) return;
    soundEngine.playClick();
    setBookmarks((prev) => {
      const exists = prev.includes(currentBookmarkKey);
      const next = exists
        ? prev.filter((k) => k !== currentBookmarkKey)
        : [...prev, currentBookmarkKey];
      showToast(
        exists ? '已取消本页收藏' : '已收藏本页，可在顶部「搜索」随时回看',
        exists ? 'info' : 'success',
      );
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
      if (isMobileMode()) setRailCollapsed(true);
      if (clamped === safeSlideIndex) return;
      setDirection(clamped > safeSlideIndex ? 'forward' : 'back');
      setSlideIndex(clamped);
      setStepSelection({ slideId: undefined, tab: 'lesson', index: 0, route: undefined });
      const targetSlide = activeCourse.slides[clamped];
      window.history.pushState(null, '', `#${activeCourse.id}/${targetSlide.id}`);
      soundEngine.playSlideTurn(Boolean(targetSlide.deepTransition));
    },
    [activeCourse, safeSlideIndex, isMobileMode],
  );

  const handleNext = useCallback(() => {
    if (hasNextStep) {
      moveToStep(stepIndex + 1);
    } else if (safeSlideIndex < totalSlides - 1) {
      handleSelectSlide(safeSlideIndex + 1);
    }
  }, [hasNextStep, moveToStep, stepIndex, safeSlideIndex, totalSlides, handleSelectSlide]);

  const handlePrev = useCallback(() => {
    if (slideTab === 'practice' && stepIndex > 0) {
      moveToStep(stepIndex - 1);
    } else if (safeSlideIndex > 0) {
      handleSelectSlide(safeSlideIndex - 1);
    }
  }, [slideTab, stepIndex, moveToStep, safeSlideIndex, handleSelectSlide]);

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

  // 手机端左右轻滑翻页手势（自动避开滑块、480p↔4K 拖拽、激光琴弦、钢琴键、横向滚动表格）
  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) {
      swipeRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    const blocked = Boolean(
      target?.closest(
        'input, textarea, button, a, summary, pre, .practice-steps, .vl-up-stage, .vle-harp-stage, .vlt-piano-bed, .cmp-table-wrap, canvas, video, audio, [role="dialog"]',
      ),
    );
    const t = e.touches[0];
    swipeRef.current = { x: t.clientX, y: t.clientY, time: Date.now(), blocked: blocked || t.clientX < 22 };
  }, []);

  const clearSwipe = useCallback(() => {
    swipeRef.current = null;
    viewportRef.current?.style.removeProperty('--page-drag');
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    const start = swipeRef.current;
    if (!start || start.blocked || e.touches.length !== 1 || reducedMotion) return;
    const touch = e.touches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
      clearSwipe();
    } else if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      viewportRef.current?.style.setProperty('--page-drag', `${Math.max(-26, Math.min(26, dx * 0.22))}px`);
    }
  }, [clearSwipe, reducedMotion]);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = swipeRef.current;
      clearSwipe();
      if (!start || start.blocked || e.changedTouches.length !== 1) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const dt = Date.now() - start.time;
      if (dt < 550 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        if (dx < 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    },
    [clearSwipe, handleNext, handlePrev],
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

      if (document.querySelector('dialog[open], [role="dialog"]')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        handleGoHub();
        return;
      }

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
      className={`app-shell ${view === 'course' ? 'is-course-view' : 'is-hub-view'}`}
      data-course-skin={view === 'course' ? activeCourse?.themeSkin || 'ink' : 'ink'}
    >
      <AmbientOverlays reducedMotion={reducedMotion} />

      <FloatingToolbar
        edition={edition}
        onToggleEdition={handleToggleEdition}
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
            {/* 手机端专属精简顶栏（桌面端通过 CSS 隐藏） */}
            <header className="mobile-topbar" aria-label="移动端课程导航栏">
              <button
                type="button"
                className="mob-top-btn"
                onClick={() => {
                  soundEngine.playClick();
                  setRailCollapsed((v) => !v);
                }}
                aria-label="打开章节目录"
              >
                <Menu size={16} />
                <span>目录</span>
              </button>

              <button
                type="button"
                className="mob-top-title"
                onClick={() => {
                  soundEngine.playClick();
                  setRailCollapsed(false);
                }}
                title="点击切换课程或章节"
              >
                <span className="mob-top-badge">{activeCourse.stageBadge}</span>
                <span className="mob-top-name">{activeCourse.shortTitle}</span>
              </button>

              <div className="mob-top-actions">
                <button
                  type="button"
                  className="mob-icon-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    setSearchOpen(true);
                  }}
                  aria-label="搜索全站课件"
                >
                  <Search size={15} />
                </button>
                <button
                  type="button"
                  className={`mob-icon-btn ${isCurrentBookmarked ? 'is-on' : ''}`}
                  onClick={handleToggleBookmark}
                  aria-label={isCurrentBookmarked ? '取消收藏' : '收藏本页'}
                >
                  <Bookmark
                    size={15}
                    fill={isCurrentBookmarked ? 'currentColor' : 'none'}
                  />
                </button>
                <button
                  type="button"
                  className="mob-icon-btn"
                  onClick={() => {
                    soundEngine.playClick();
                    setIsLight((v) => !v);
                  }}
                  aria-label="切换深浅色主题"
                >
                  <span className="yinyang-dot" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="mob-icon-btn mob-edition-btn"
                  onClick={handleToggleEdition}
                  title="切换至电脑宽屏 16:9 版"
                  aria-label="切换至电脑版"
                >
                  <Monitor size={15} />
                </button>
              </div>
            </header>

            <div
              ref={viewportRef}
              className="slides-viewport"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={clearSwipe}
            >
              <SlideRenderer
                slide={currentSlide}
                practice={practice}
                slideTab={slideTab}
                onChangeSlideTab={handleChangeSlideTab}
                stepIndex={stepIndex}
                selectedRoute={selectedRoute}
                onSelectStep={moveToStep}
                direction={direction}
                onNext={handleNext}
                onJumpToSlide={handleJumpToSlide}
                onSelectCourse={handleSelectCourse}
              />
            </div>

            <div id="nav" className={`slide-nav-dock ${currentSlide.template === 'ink-cover' ? 'is-cover-nav' : ''}`} aria-label="翻页控制">
              <button
                type="button"
                className="nav-circle-btn"
                onClick={handlePrev}
                disabled={safeSlideIndex <= 0 && !(slideTab === 'practice' && stepIndex > 0)}
                title={slideTab === 'practice' && stepIndex > 0 ? '上一步（← / PageUp）' : '上一页（← / PageUp）'}
                aria-label={slideTab === 'practice' && stepIndex > 0 ? '上一步' : '上一页'}
              >
                <span aria-hidden="true">←</span>
                <span className="nav-mob-label">{slideTab === 'practice' && stepIndex > 0 ? '上一步' : '上一页'}</span>
              </button>

              <button
                type="button"
                className="nav-counter-btn"
                onClick={() => {
                  if (isMobileMode()) {
                    soundEngine.playClick();
                    setRailCollapsed(false);
                  }
                }}
                aria-label={`当前第 ${safeSlideIndex + 1} 页，共 ${totalSlides} 页`}
              >
                <span className="nav-counter">
                  {safeSlideIndex + 1} <span>/ {totalSlides}</span>
                  {stepCount > 0 && <small className="nav-step-progress">步骤 {stepIndex + 1}/{stepCount}</small>}
                </span>
              </button>

              <button
                type="button"
                className="nav-circle-btn nav-next-btn"
                onClick={handleNext}
                disabled={safeSlideIndex >= totalSlides - 1 && !hasNextStep}
                title={hasNextStep ? '下一步（→ / PageDown / Space）' : '下一页（→ / PageDown / Space）'}
                aria-label={hasNextStep ? '下一步' : '下一页'}
              >
                <span className="nav-desktop-next-label">{hasNextStep ? '下一步' : '下一页'}</span>
                <span className="nav-mob-label">{hasNextStep ? '下一步' : '下一页'}</span>
                <span aria-hidden="true">→</span>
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

      {toast && (
        <div
          className={`human-toast ${toast.tone === 'info' ? 'is-info' : 'is-success'}`}
          role="status"
          aria-live="polite"
        >
          <span className="human-toast-dot" aria-hidden="true">
            {toast.tone === 'info' ? 'i' : '✓'}
          </span>
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
};

export default App;
