import React, { Suspense, lazy } from 'react';
import { BookOpen, Sparkles } from 'lucide-react';
import type { SlideData } from './types';
import type { Practice } from '../data/practice';
import { PracticeSlide } from '../components/slides/PracticeSlide';

// 基础与叙事、行业架构类幻灯片组件（首屏常驻，毫秒级切页）
import { InkCoverSlide } from '../components/slides/InkCoverSlide';
import { SectionDividerSlide } from '../components/slides/SectionDividerSlide';
import { BaguaGearWheelSlide } from '../components/slides/BaguaGearWheelSlide';
import { GearFeatureSlide } from '../components/slides/GearFeatureSlide';
import { CardGridSlide } from '../components/slides/CardGridSlide';
import { CodexModelsSlide } from '../components/slides/CodexModelsSlide';
import { ComparisonTableSlide } from '../components/slides/ComparisonTableSlide';
import { GuidedWalkthroughSlide } from '../components/slides/GuidedWalkthroughSlide';
import { ChecklistFinishSlide } from '../components/slides/ChecklistFinishSlide';
import { StatementHeroSlide } from '../components/slides/StatementHeroSlide';
import { RevealDeckSlide } from '../components/slides/RevealDeckSlide';
import { FlowDiagramSlide } from '../components/slides/FlowDiagramSlide';
import { TerminalIntroSlide } from '../components/slides/TerminalIntroSlide';
import { CultivationRankingSlide } from '../components/slides/CultivationRankingSlide';
import { CompanyGridSlide } from '../components/slides/CompanyGridSlide';
import { HorizontalTimelineSlide } from '../components/slides/HorizontalTimelineSlide';
import { FoundingTeamSlide } from '../components/slides/FoundingTeamSlide';
import { RelationshipGraphSlide } from '../components/slides/RelationshipGraphSlide';
import { CodexShowcaseSlide } from '../components/slides/CodexShowcaseSlide';

// 15 个交互式可视化实验室组件按需懒加载，大幅压缩公网首屏 JS 体积
const FpsFilmstripLab = lazy(() =>
  import('../components/visuals/FpsFilmstripLab').then((m) => ({ default: m.FpsFilmstripLab })),
);
const DiffusionNoiseLab = lazy(() =>
  import('../components/visuals/DiffusionNoiseLab').then((m) => ({ default: m.DiffusionNoiseLab })),
);
const CameraMotionLab = lazy(() =>
  import('../components/visuals/CameraMotionLab').then((m) => ({ default: m.CameraMotionLab })),
);
const LayeredMatteLab = lazy(() =>
  import('../components/visuals/LayeredMatteLab').then((m) => ({ default: m.LayeredMatteLab })),
);
const VisualShowcaseSlide = lazy(() =>
  import('../components/visuals/VisualShowcaseSlide').then((m) => ({ default: m.VisualShowcaseSlide })),
);
const MusicStudioLab = lazy(() =>
  import('../components/visuals/MusicStudioLab').then((m) => ({ default: m.MusicStudioLab })),
);
const VoiceCloneFlowLab = lazy(() =>
  import('../components/visuals/VoiceCloneFlowLab').then((m) => ({ default: m.VoiceCloneFlowLab })),
);
const UpscaleCompareLab = lazy(() =>
  import('../components/visuals/UpscaleCompareLab').then((m) => ({ default: m.UpscaleCompareLab })),
);
const SubtitleStyleLab = lazy(() =>
  import('../components/visuals/SubtitleStyleLab').then((m) => ({ default: m.SubtitleStyleLab })),
);
const ModelGenCompareLab = lazy(() =>
  import('../components/visuals/ModelGenCompareLab').then((m) => ({ default: m.ModelGenCompareLab })),
);
const AgentHarnessLab = lazy(() =>
  import('../components/visuals/AgentHarnessLab').then((m) => ({ default: m.AgentHarnessLab })),
);
const HardwareIoTLab = lazy(() =>
  import('../components/visuals/HardwareIoTLab').then((m) => ({ default: m.HardwareIoTLab })),
);
const AirPlayLab = lazy(() =>
  import('../components/visuals/AirPlayLab').then((m) => ({ default: m.AirPlayLab })),
);
const McpPetLab = lazy(() =>
  import('../components/visuals/McpPetLab').then((m) => ({ default: m.McpPetLab })),
);
const VideoPackageLab = lazy(() =>
  import('../components/visuals/VideoPackageLab').then((m) => ({ default: m.VideoPackageLab })),
);

export interface SlideRendererProps {
  slide: SlideData;
  practice?: Practice;
  slideTab?: 'lesson' | 'practice';
  onChangeSlideTab?: (tab: 'lesson' | 'practice') => void;
  stepIndex: number;
  selectedRoute?: string;
  onSelectStep: (index: number, route?: string) => void;
  direction?: 'forward' | 'back';
  onNext?: () => void;
  onJumpToSlide?: (slideId: string) => void;
  onSelectCourse?: (courseId: string) => void;
}

const LabLoadingFallback: React.FC = () => (
  <div className="lab-suspense-fallback" role="status" aria-live="polite">
    <span className="lab-suspense-dot" />
    <span>正在载入交互实验室模块…</span>
  </div>
);

/**
 * 统一幻灯片分发渲染引擎
 * 基础模板即时渲染，15 个重交互实验室组件通过 React.lazy 按需分包加载
 */
export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  practice,
  slideTab = 'lesson',
  onChangeSlideTab,
  stepIndex,
  selectedRoute,
  onSelectStep,
  direction = 'forward',
  onNext,
  onJumpToSlide,
  onSelectCourse,
}) => {
  const isFullbleed = slide.template === 'ink-cover';
  const animClass = slide.deepTransition
    ? 'slide-enter-deep'
    : direction === 'back'
      ? 'slide-enter-back'
      : 'slide-enter-forward';

  const renderContent = () => {
    switch (slide.template) {
      case 'ink-cover':
        return <InkCoverSlide data={slide} onNext={onNext} />;
      case 'section-divider':
        return <SectionDividerSlide data={slide} />;
      case 'bagua-gear-wheel':
        return (
          <BaguaGearWheelSlide data={slide} onJumpToSlide={onJumpToSlide} />
        );
      case 'gear-feature':
        return <GearFeatureSlide data={slide} />;
      case 'card-grid':
        return <CardGridSlide data={slide} />;
      case 'comparison-table':
        return <ComparisonTableSlide data={slide} />;
      case 'guided-walkthrough':
        return <GuidedWalkthroughSlide data={slide} activeStep={stepIndex} setActiveStep={onSelectStep} />;
      case 'checklist-finish':
        return (
          <ChecklistFinishSlide data={slide} onSelectCourse={onSelectCourse} />
        );
      case 'statement-hero':
        return <StatementHeroSlide data={slide} />;
      case 'reveal-deck':
        return <RevealDeckSlide data={slide} />;
      case 'flow-diagram':
        return <FlowDiagramSlide data={slide} />;
      case 'terminal-intro':
        return <TerminalIntroSlide data={slide} />;
      case 'codex-models':
        return <CodexModelsSlide data={slide} />;
      case 'cultivation-ranking':
        return <CultivationRankingSlide data={slide} />;
      case 'company-grid':
        return <CompanyGridSlide data={slide} />;
      case 'horizontal-timeline':
        return <HorizontalTimelineSlide data={slide} />;
      case 'founding-team':
        return <FoundingTeamSlide data={slide} />;
      case 'relationship-graph':
        return <RelationshipGraphSlide data={slide} />;
      case 'codex-showcase':
        return <CodexShowcaseSlide data={slide} />;
      case 'fps-filmstrip-lab':
        return <FpsFilmstripLab data={slide} />;
      case 'diffusion-noise-lab':
        return <DiffusionNoiseLab data={slide} />;
      case 'camera-motion-lab':
        return <CameraMotionLab data={slide} />;
      case 'layered-matte-lab':
        return <LayeredMatteLab data={slide} />;
      case 'visual-showcase':
        return <VisualShowcaseSlide data={slide} />;
      case 'music-studio-lab':
        return <MusicStudioLab data={slide} />;
      case 'voice-clone-flow-lab':
        return <VoiceCloneFlowLab data={slide} />;
      case 'upscale-compare-lab':
        return <UpscaleCompareLab data={slide} />;
      case 'subtitle-style-lab':
        return <SubtitleStyleLab data={slide} />;
      case 'model-gen-compare-lab':
        return <ModelGenCompareLab data={slide} />;
      case 'agent-harness-lab':
        return <AgentHarnessLab data={slide} />;
      case 'hardware-iot-lab':
        return <HardwareIoTLab data={slide} />;
      case 'air-play-lab':
        return <AirPlayLab data={slide} />;
      case 'mcp-pet-lab':
        return <McpPetLab data={slide} />;
      case 'video-package-lab':
        return <VideoPackageLab data={slide} />;
      default: {
        const exhaustive: never = slide;
        return exhaustive;
      }
    }
  };

  const hasFiles = Boolean(practice?.files && practice.files.length > 0);
  const practiceStepTotal = practice?.steps.length ?? 0;

  return (
    <div
      key={slide.id}
      className={`slide-canvas ${isFullbleed ? 'is-fullbleed' : ''} ${animClass}`}
    >
      <Suspense fallback={<LabLoadingFallback />}>
        {practice && onChangeSlideTab && (
          <div className="lesson-mode-bar" role="tablist" aria-label="视图模式切换">
            <button
              type="button"
              role="tab"
              aria-selected={slideTab === 'lesson'}
              className={`lesson-mode-tab ${slideTab === 'lesson' ? 'is-active' : ''}`}
              onClick={() => onChangeSlideTab('lesson')}
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>图文精讲</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={slideTab === 'practice'}
              className={`lesson-mode-tab ${slideTab === 'practice' ? 'is-active' : ''}`}
              onClick={() => onChangeSlideTab('practice')}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>
                动手跟练
                {practiceStepTotal > 0 ? `（${practiceStepTotal} 步` : ''}
                {practiceStepTotal > 0
                  ? hasFiles
                    ? ' · 含素材包）'
                    : '）'
                  : ''}
              </span>
            </button>
          </div>
        )}

        {practice && slideTab === 'practice' ? (
          <PracticeSlide
            key={slide.id}
            slide={slide}
            practice={practice}
            stepIndex={stepIndex}
            selectedRoute={selectedRoute}
            onSelectStep={onSelectStep}
          />
        ) : (
          renderContent()
        )}

        {slide.sources && (
          <nav className="slide-source-links" aria-label="官方参考资料">
            {slide.sources.map(({ label, url }) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {label} ↗
              </a>
            ))}
          </nav>
        )}
      </Suspense>
    </div>
  );
};
