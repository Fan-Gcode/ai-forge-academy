import { PRACTICES, type Practice } from '../data/practice';
import type { CourseDefinition, SlideData } from './types';

export interface SearchEntry {
  courseId: string;
  courseBadge: string;
  courseTitle: string;
  slideIndex: number;
  slideId: string;
  chapterTitle: string;
  slideTitle: string;
  headline: string;
  snippet: string;
  searchBlob: string;
  isLab: boolean;
  hasPrompt: boolean;
}

const LAB_TEMPLATES = new Set([
  'fps-filmstrip-lab',
  'diffusion-noise-lab',
  'camera-motion-lab',
  'layered-matte-lab',
  'visual-showcase',
  'music-studio-lab',
  'voice-clone-flow-lab',
  'upscale-compare-lab',
  'subtitle-style-lab',
  'model-gen-compare-lab',
  'agent-harness-lab',
  'hardware-iot-lab',
  'air-play-lab',
  'mcp-pet-lab',
  'video-package-lab',
]);

function practiceSteps(practice: Practice) {
  return practice.routes
    ? [...practice.routes.map((route) => route.firstStep), ...practice.steps.slice(1)]
    : practice.steps;
}

/** 提取单页内可供检索的纯文本与 Prompt 标记 */
function extractSlideText(slide: SlideData): { text: string; hasPrompt: boolean } {
  const parts: string[] = [
    slide.chapterTitle,
    slide.slideTitle,
    slide.headline,
    slide.subtitle || '',
    slide.tipBar || '',
  ];
  let hasPrompt = false;

  const practice = PRACTICES[slide.id];
  if (practice) {
    if (!practice.keepLesson) parts.splice(1);
    parts.push(practice.title ?? slide.slideTitle, practice.scenario, practice.sourceLabel ?? '');
    practice.links?.forEach((link) => parts.push(link.label, link.url));
    practice.files?.forEach((file) => parts.push(file.label, file.path));
    practice.routes?.forEach((route) => parts.push(route.label));
    for (const step of practiceSteps(practice)) {
      parts.push(step.label, step.path, step.action, step.result, step.recover ?? '', step.image?.alt ?? '');
      if (step.copy) {
        hasPrompt = true;
        parts.push(step.copy);
      }
      if (step.visual) {
        parts.push(step.visual.title);
        step.visual.rows.forEach((row) => parts.push(row.label, row.value));
      }
    }
    if (!practice.keepLesson) return { text: parts.filter(Boolean).join(' '), hasPrompt };
  }

  switch (slide.template) {
    case 'gear-feature':
      slide.features.forEach((f) => parts.push(f.title, f.description));
      if (slide.promptExample) {
        hasPrompt = true;
        parts.push(slide.promptExample.label, slide.promptExample.content);
      }
      if (slide.chinaNote) parts.push(slide.chinaNote);
      break;
    case 'card-grid':
      slide.cards.forEach((c) => parts.push(c.tag, c.title, c.body, c.caution || ''));
      break;
    case 'guided-walkthrough':
      slide.steps.forEach((s) => {
        parts.push(s.title, s.detail, s.tip || '');
        if (s.copyText) {
          hasPrompt = true;
          parts.push(s.copyText);
        }
      });
      break;
    case 'comparison-table':
      slide.rows.forEach((r) => parts.push(...Object.values(r.cells)));
      if (slide.verdict) parts.push(slide.verdict);
      break;
    case 'bagua-gear-wheel':
      slide.items.forEach((it) => parts.push(it.name, it.tagline, it.detail));
      break;
    case 'codex-showcase':
      hasPrompt = true;
      parts.push(slide.leftTitle, slide.rightTitle, slide.codeBlock, slide.outputHint);
      slide.leftItems.forEach((it) => parts.push(it.label, it.detail));
      break;
    case 'terminal-intro':
      hasPrompt = true;
      parts.push(slide.command);
      slide.lines.forEach((l) => parts.push(l.text));
      break;
    case 'codex-models':
      slide.models.forEach((model) => parts.push(
        model.name, model.version, `${model.version} ${model.name}`, model.use, model.example, model.symbol,
      ));
      break;
    case 'cultivation-ranking':
      slide.tiers.forEach((t) => parts.push(t.name, t.realm, t.strength, t.chinaAccess));
      break;
    case 'company-grid':
      slide.companies.forEach((c) => parts.push(c.name, c.flagship, c.trait, c.stance));
      break;
    case 'horizontal-timeline':
      slide.events.forEach((ev) => parts.push(ev.year, ev.title, ev.summary));
      break;
    case 'founding-team':
      slide.members.forEach((m) => parts.push(m.name, m.role, m.tagline, m.trajectory));
      break;
    case 'checklist-finish':
      slide.items.forEach((it) => parts.push(it.title, it.detail));
      if (slide.homework) parts.push(slide.homework.title, ...slide.homework.tasks);
      break;
    default:
      break;
  }

  return { text: parts.filter(Boolean).join(' '), hasPrompt };
}

/** 构建全站瞬时检索索引 */
export function buildSearchIndex(courses: CourseDefinition[]): SearchEntry[] {
  const list: SearchEntry[] = [];
  courses.forEach((course) => {
    course.slides.forEach((slide, idx) => {
      const { text, hasPrompt } = extractSlideText(slide);
      const practice = PRACTICES[slide.id];
      const snippet = (practice?.scenario || slide.subtitle || slide.tipBar || text).slice(0, 96);
      list.push({
        courseId: course.id,
        courseBadge: course.stageBadge,
        courseTitle: course.shortTitle,
        slideIndex: idx,
        slideId: slide.id,
        chapterTitle: slide.chapterTitle,
        slideTitle: practice?.title ?? slide.slideTitle,
        headline: practice?.steps[0].action ?? slide.headline,
        snippet,
        searchBlob: `${course.stageBadge} ${course.shortTitle} ${text}`.toLowerCase(),
        isLab: LAB_TEMPLATES.has(slide.template),
        hasPrompt,
      });
    });
  });
  return list;
}

/** 汇总全站 9 门课程中所有可复制实战指令与话术配方，导出为 Markdown 速查册 */
export function buildPromptHandbookMarkdown(courses: CourseDefinition[]): string {
  const lines: string[] = [
    '# AI搭子展帆 · 全站 AI 实战指令与工作流速查册',
    '',
    `> 抖音搜索「**AI搭子展帆**」（抖音号：**91746587348**）获取更多零基础 AI 实战更新｜自动汇总自全套 ${courses.length} 阶互动学习指南。`,
    '',
  ];

  let totalSnippets = 0;

  courses.forEach((course) => {
    const courseItems: string[] = [];
    course.slides.forEach((slide, idx) => {
      const pageTag = `P${String(idx + 1).padStart(2, '0')}`;
      const practice = PRACTICES[slide.id];
      if (practice) {
        const copies = practiceSteps(practice).filter((step) => step.copy);
        if (copies.length) {
          courseItems.push(`### ${pageTag} · ${practice.title ?? slide.slideTitle}`, '');
          for (const step of copies) {
            totalSnippets++;
            courseItems.push(`**${step.label}**`, '', '```text', step.copy!.trim(), '```', '');
          }
        }
        if (!practice.keepLesson) return;
      }
      if (slide.template === 'gear-feature' && slide.promptExample) {
        totalSnippets++;
        courseItems.push(
          `### ${pageTag} · ${slide.slideTitle} — ${slide.promptExample.label}`,
          '',
          '```text',
          slide.promptExample.content.trim(),
          '```',
          '',
        );
      } else if (slide.template === 'guided-walkthrough') {
        const copies = slide.steps.filter((s) => s.copyText);
        if (copies.length > 0) {
          courseItems.push(`### ${pageTag} · ${slide.slideTitle}`, '');
          copies.forEach((s) => {
            totalSnippets++;
            courseItems.push(
              `**${s.title}**`,
              '',
              '```text',
              (s.copyText || '').trim(),
              '```',
              '',
            );
          });
        }
      } else if (slide.template === 'codex-showcase' && slide.codeBlock) {
        totalSnippets++;
        courseItems.push(
          `### ${pageTag} · ${slide.slideTitle} — ${slide.rightTitle}`,
          '',
          '```text',
          slide.codeBlock.trim(),
          '```',
          '',
        );
      } else if (slide.template === 'terminal-intro' && slide.command) {
        totalSnippets++;
        courseItems.push(
          `### ${pageTag} · ${slide.slideTitle}`,
          '',
          '```bash',
          slide.command.trim(),
          '```',
          '',
        );
      }
    });

    if (courseItems.length > 0) {
      lines.push(`## ${course.stageBadge} · ${course.shortTitle}`, '', ...courseItems);
    }
  });

  lines.splice(3, 0, `> 共收录 **${totalSnippets}** 条即拿即用的实战对话指令、Skill 归纳话术与创作配方。`, '');
  lines.push(
    '---',
    '',
    '> 整理出品：抖音搜索「**AI搭子展帆**」（抖音号：**91746587348**）｜免费科普学习资料，欢迎分享给一起学 AI 的朋友。',
    '',
  );
  return lines.join('\n');
}

/** 触发浏览器直接下载全站 Prompt 速查手册 (.md) */
export function downloadPromptHandbook(courses: CourseDefinition[]) {
  const md = buildPromptHandbookMarkdown(courses);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'AI搭子展帆-全站实战指令速查册.md';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
