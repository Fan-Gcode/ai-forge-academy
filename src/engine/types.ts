/**
 * AI 实战工坊 · 全链路原创交互课件核心类型契约
 * 统一规范 9 门大课、26 种幻灯片模板与 13 大交互式可视化实验室的数据结构
 */

export type SlideTemplate =
  // 基础与叙事模板
  | 'ink-cover'
  | 'section-divider'
  | 'bagua-gear-wheel'
  | 'gear-feature'
  | 'card-grid'
  | 'comparison-table'
  | 'guided-walkthrough'
  | 'checklist-finish'
  | 'statement-hero'
  | 'reveal-deck'
  | 'flow-diagram'
  // 行业、架构与时间线模板
  | 'terminal-intro'
  | 'cultivation-ranking'
  | 'company-grid'
  | 'horizontal-timeline'
  | 'founding-team'
  | 'relationship-graph'
  | 'codex-showcase'
  | 'codex-models'
  // 13 大交互式可视化实验室模板
  | 'fps-filmstrip-lab'
  | 'diffusion-noise-lab'
  | 'camera-motion-lab'
  | 'layered-matte-lab'
  | 'visual-showcase'
  | 'music-studio-lab'
  | 'voice-clone-flow-lab'
  | 'upscale-compare-lab'
  | 'subtitle-style-lab'
  | 'model-gen-compare-lab'
  | 'agent-harness-lab'
  | 'hardware-iot-lab'
  | 'air-play-lab'
  | 'mcp-pet-lab'
  | 'video-package-lab';

export interface BaseSlide {
  id: string;
  chapterId: string;
  chapterTitle: string;
  slideTitle: string;
  template: SlideTemplate;
  eyebrow?: string;
  headline: string;
  accentWord?: string;
  subtitle?: string;
  tipBar?: string;
  sources?: { label: string; url: string }[];
  deepTransition?: boolean;
}

export type CoverMotif =
  | 'forge'
  | 'codex'
  | 'vinyl'
  | 'mv'
  | 'cinema'
  | 'timeline'
  | 'slice'
  | 'radar'
  | 'hardware';

export interface InkCoverSlideData extends BaseSlide {
  template: 'ink-cover';
  stageTag: string;
  stageNum: string;
  sealText: string;
  coverImage?: string;
  coverMotif?: CoverMotif;
  bgTone?: 'obsidian' | 'crimson' | 'indigo' | 'emerald' | 'amber';
  highlights: string[];
  ctaText?: string;
}

export interface SectionDividerSlideData extends BaseSlide {
  template: 'section-divider';
  sectionIndex: string;
  sectionTag: string;
  motif?: 'halo' | 'wireframe' | 'wave' | 'circuit' | 'film';
  summaryPoints?: string[];
}

export interface GearWheelItem {
  id: string;
  indexLabel: string;
  brandKey: string;
  name: string;
  tagline: string;
  detail: string;
  targetSlideId?: string;
  chinaAlt?: string;
}

export interface BaguaGearWheelSlideData extends BaseSlide {
  template: 'bagua-gear-wheel';
  centerLabel: string;
  items: GearWheelItem[];
}

export interface GearFeatureItem {
  badge?: string;
  title: string;
  description: string;
  brandKey?: string;
}

export interface ScreenshotAnnotation {
  stepIndex?: number;
  num: string;
  label: string;
  detail?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  tone?: 'gold' | 'red' | 'cyan';
}

export interface GearFeatureSlideData extends BaseSlide {
  template: 'gear-feature';
  brandKey?: string;
  rightQuote?: string;
  screenshot?: string;
  screenshotCaption?: string;
  annotations?: ScreenshotAnnotation[];
  features: GearFeatureItem[];
  promptExample?: {
    label: string;
    content: string;
  };
  chinaNote?: string;
}

export interface EditorialCardItem {
  num: string;
  tag: string;
  title: string;
  body: string;
  caution?: string;
  brandKey?: string;
}

export interface CardGridSlideData extends BaseSlide {
  template: 'card-grid';
  columns?: 2 | 3;
  variant?: 'cards' | 'editorial-columns';
  cards: EditorialCardItem[];
}

export interface ComparisonColumn {
  key: string;
  label: string;
  highlight?: boolean;
}

export interface ComparisonRow {
  brandKey?: string;
  cells: Record<string, string>;
  recommended?: boolean;
}

export interface ComparisonTableSlideData extends BaseSlide {
  template: 'comparison-table';
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
  verdict?: string;
}

export type MockupKind =
  | 'browser-profile'
  | 'gmail-inbox'
  | 'translate-bilingual'
  | 'voice-input'
  | 'screenshot-pin'
  | 'tingwu-panel'
  | 'bot-schedule'
  | 'folder-tree'
  | 'skill-file'
  | 'mcp-bridge'
  | 'suno-simple'
  | 'suno-custom'
  | 'mv-storyboard'
  | 'video-prompt'
  | 'remotion-code'
  | 'clip-table'
  | 'hotspot-radar'
  | 'publish-pipeline'
  | 'vibe-code-ide'
  | 'hardware-bom';

export interface WalkthroughStep {
  title: string;
  detail: string;
  tip?: string;
  focusLabel?: string;
  copyText?: string;
}

export interface GuidedWalkthroughSlideData extends BaseSlide {
  template: 'guided-walkthrough';
  brandKey?: string;
  mockupKind: MockupKind;
  mockupCaption?: string;
  screenshot?: string;
  screenshotCaption?: string;
  annotations?: ScreenshotAnnotation[];
  steps: WalkthroughStep[];
}

export interface StatementHeroSlideData extends BaseSlide {
  template: 'statement-hero';
  bigStatement: string;
  highlightToken?: string;
  formula?: string;
  footnotes: { label: string; text: string }[];
}

export interface RevealCardItem {
  num: string;
  question: string;
  hint?: string;
  answerTitle: string;
  answerDetail: string;
  tag?: string;
}

export interface RevealDeckSlideData extends BaseSlide {
  template: 'reveal-deck';
  cards: RevealCardItem[];
}

export interface FlowNodeItem {
  num: string;
  title: string;
  role: string;
  detail: string;
  protocol?: string;
  badge?: string;
  brandKey?: string;
}

export interface FlowDiagramSlideData extends BaseSlide {
  template: 'flow-diagram';
  nodes: FlowNodeItem[];
  summaryNote?: string;
}

export interface ChecklistItem {
  title: string;
  detail: string;
  category?: string;
}

export interface ChecklistFinishSlideData extends BaseSlide {
  template: 'checklist-finish';
  items: ChecklistItem[];
  homework?: {
    title: string;
    tasks: string[];
  };
  nextCourseId?: string;
  nextCourseLabel?: string;
}

export interface TerminalIntroSlideData extends BaseSlide {
  template: 'terminal-intro';
  command: string;
  lines: { prefix: string; text: string; tone?: 'gold' | 'green' | 'mute' | 'paper' }[];
  callouts: { label: string; value: string; note: string }[];
}

export interface RankingTier {
  rank: string;
  name: string;
  brandKey?: string;
  realm: string;
  strength: string;
  chinaAccess: string;
}

export interface CultivationRankingSlideData extends BaseSlide {
  template: 'cultivation-ranking';
  tiers: RankingTier[];
}

export interface CodexModelsSlideData extends BaseSlide {
  template: 'codex-models';
  models: {
    name: string;
    version: string;
    symbol: string;
    ratio: number;
    badge: string;
    use: string;
    example: string;
  }[];
}

export interface CompanyCard {
  name: string;
  brandKey?: string;
  founded: string;
  flagship: string;
  trait: string;
  stance: string;
}

export interface CompanyGridSlideData extends BaseSlide {
  template: 'company-grid';
  companies: CompanyCard[];
}

export interface TimelineEvent {
  year: string;
  tag: string;
  title: string;
  summary: string;
  highlight?: boolean;
}

export interface HorizontalTimelineSlideData extends BaseSlide {
  template: 'horizontal-timeline';
  events: TimelineEvent[];
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
  tagline: string;
  trajectory: string;
}

export interface FoundingTeamSlideData extends BaseSlide {
  template: 'founding-team';
  members: TeamMember[];
}

export interface RelationBranch {
  name: string;
  photo: string;
  company: string;
  brandKey?: string;
  philosophy: string;
}

export interface RelationshipGraphSlideData extends BaseSlide {
  template: 'relationship-graph';
  rootNode: {
    name: string;
    photo: string;
    title: string;
    note: string;
  };
  branches: RelationBranch[];
}

export interface CodexShowcaseSlideData extends BaseSlide {
  template: 'codex-showcase';
  leftTitle: string;
  leftItems: { label: string; detail: string }[];
  rightTitle: string;
  codeBlock: string;
  outputHint: string;
}

// ===== 13 大交互式可视化实验室类型 =====

export interface FpsFilmstripLabSlideData extends BaseSlide {
  template: 'fps-filmstrip-lab';
  note?: string;
}

export interface DiffusionNoiseLabSlideData extends BaseSlide {
  template: 'diffusion-noise-lab';
  mode: 'train' | 'generate';
  stageTag: string;
  footerTerm: string;
  footerExplain: string;
}

export interface CameraMotionLabSlideData extends BaseSlide {
  template: 'camera-motion-lab';
  sceneImage?: string;
}

export interface LayeredMatteLabSlideData extends BaseSlide {
  template: 'layered-matte-lab';
  subjectText?: string;
  backTitle?: string;
}

export interface VisualShowcaseSlideData extends BaseSlide {
  template: 'visual-showcase';
  mode: 'evolution' | 'posters' | 'mv-grid' | 'emotion-chart';
  caption?: string;
}

export interface MusicStudioLabSlideData extends BaseSlide {
  template: 'music-studio-lab';
  mode: 'history' | 'stems';
}

export interface VoiceCloneFlowLabSlideData extends BaseSlide {
  template: 'voice-clone-flow-lab';
  mode: 'principle' | 'voices';
}

export interface UpscaleCompareLabSlideData extends BaseSlide {
  template: 'upscale-compare-lab';
  imageSrc?: string;
  leftLabel?: string;
  rightLabel?: string;
}

export interface SubtitleStyleLabSlideData extends BaseSlide {
  template: 'subtitle-style-lab';
}

export interface ModelGenCompareLabSlideData extends BaseSlide {
  template: 'model-gen-compare-lab';
}

export interface AgentHarnessLabSlideData extends BaseSlide {
  template: 'agent-harness-lab';
  mode: 'harness' | 'vram';
}

export interface HardwareIoTLabSlideData extends BaseSlide {
  template: 'hardware-iot-lab';
  mode: 'piano' | 'esp32';
}

export interface AirPlayLabSlideData extends BaseSlide {
  template: 'air-play-lab';
}

export interface McpPetLabSlideData extends BaseSlide {
  template: 'mcp-pet-lab';
  mode: 'didi-mcp' | 'desktop-pet';
}

export interface VideoPackageLabSlideData extends BaseSlide {
  template: 'video-package-lab';
  mode: 'live-clip' | 'mv-player';
  videoSrc?: string;
  audioSrc?: string;
}

export type SlideData =
  | InkCoverSlideData
  | SectionDividerSlideData
  | BaguaGearWheelSlideData
  | GearFeatureSlideData
  | CardGridSlideData
  | ComparisonTableSlideData
  | GuidedWalkthroughSlideData
  | ChecklistFinishSlideData
  | StatementHeroSlideData
  | RevealDeckSlideData
  | FlowDiagramSlideData
  | TerminalIntroSlideData
  | CultivationRankingSlideData
  | CompanyGridSlideData
  | HorizontalTimelineSlideData
  | FoundingTeamSlideData
  | RelationshipGraphSlideData
  | CodexShowcaseSlideData
  | CodexModelsSlideData
  | FpsFilmstripLabSlideData
  | DiffusionNoiseLabSlideData
  | CameraMotionLabSlideData
  | LayeredMatteLabSlideData
  | VisualShowcaseSlideData
  | MusicStudioLabSlideData
  | VoiceCloneFlowLabSlideData
  | UpscaleCompareLabSlideData
  | SubtitleStyleLabSlideData
  | ModelGenCompareLabSlideData
  | AgentHarnessLabSlideData
  | HardwareIoTLabSlideData
  | AirPlayLabSlideData
  | McpPetLabSlideData
  | VideoPackageLabSlideData;

export type CourseThemeSkin = 'ink' | 'terminal' | 'vinyl' | 'cinema' | 'studio' | 'hardware';

export interface CourseDefinition {
  id: string;
  stageBadge: string;
  shortTitle: string;
  fullTitle: string;
  summary: string;
  tags: string[];
  accentHue?: string;
  themeSkin?: CourseThemeSkin;
  slides: SlideData[];
}
