import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX, X } from 'lucide-react';
import type { VisualShowcaseSlideData } from '../../engine/types';

interface Props {
  data: VisualShowcaseSlideData;
}

function renderHeadline(headline: string, accentWord?: string) {
  if (!accentWord || !headline.includes(accentWord)) return headline;
  const parts = headline.split(accentWord);
  return (
    <>
      {parts[0]}
      <span className="accent">{accentWord}</span>
      {parts.slice(1).join(accentWord)}
    </>
  );
}

interface PosterItem {
  id: string;
  src: string;
  title: string;
  styleTag: string;
  swatches: string[];
  rationale: string;
}

const POSTER_ITEMS: PosterItem[] = [
  {
    id: 'warm-a',
    src: 'assets/visuals/poster-warm-a.webp',
    title: '暖调故事海报 · 情绪氛围派',
    styleTag: '暖金电影感',
    swatches: ['#E8A948', '#B8522E', '#2B1D14', '#F6E8D5'],
    rationale: '暖琥珀主光配合暗角景深，第一时间建立情绪温度，适合播客封面、课程主视觉与情感故事宣发。',
  },
  {
    id: 'modern-b',
    src: 'assets/visuals/poster-modern-b.webp',
    title: '现代极简海报 · 商业科技派',
    styleTag: '高反差网格',
    swatches: ['#111827', '#38BDF8', '#FFC200', '#F4F1E9'],
    rationale: '大留白 + 强几何对齐，3 秒内突出核心卖点与日期信息，适合发布会、AI 工具测评与干货专栏。',
  },
  {
    id: 'reuse-c',
    src: 'assets/visuals/poster-reuse-c.webp',
    title: '多端复用模版 · 系列化封面',
    styleTag: '可套版结构',
    swatches: ['#CF4A3C', '#1F1B18', '#F2E7D3', '#D4A017'],
    rationale: '固定标题栏与底部角标位置，换图不换版式，一套提示词即可批量产出 30 期统一视觉矩阵。',
  },
];

interface MvItem {
  id: string;
  src: string;
  title: string;
  tag: string;
  formula: string;
}

const MV_ITEMS: MvItem[] = [
  {
    id: 'water',
    src: 'assets/visuals/mv-water.webp',
    title: '治愈水彩插画风',
    tag: '抒情民谣 / 晚安电台',
    formula: '透明水彩晕染 + 柔焦晨光 + 缓慢推镜 + 柔和纸张颗粒',
  },
  {
    id: 'train',
    src: 'assets/visuals/mv-train.webp',
    title: '电影胶片纪实风',
    tag: '城市旅行 / 叙事 MV',
    formula: '35mm 柯达胶片 + 黄金时刻侧逆光 + 车窗跟拍视差 + 电影宽银幕',
  },
  {
    id: 'anime',
    src: 'assets/visuals/mv-anime.webp',
    title: '新海诚系二次元风',
    tag: '燃向古风 / 青春流行',
    formula: '通透云层丁达尔光 + 高饱和天青紫霞 + 镜头缓慢拉远 + 精细线稿',
  },
  {
    id: 'ink',
    src: 'assets/visuals/mv-ink.webp',
    title: '东方留白水墨风',
    tag: '国风戏腔 / 文化专题',
    formula: '宣纸泼墨渲染 + 朱砂点睛 + 云雾慢涌动态 + 固定禅意机位',
  },
];

interface EmotionNode {
  id: string;
  time: string;
  label: string;
  x: number;
  y: number;
  score: number;
  retention: string;
  clipDuration: string;
  strategy: string;
  hookSample: string;
}

const EMOTION_NODES: EmotionNode[] = [
  {
    id: 'hook',
    time: '02:30',
    label: '开场钩子',
    x: 68,
    y: 96,
    score: 82,
    retention: '前 3 秒留存 74%',
    clipDuration: '18–25 秒切片',
    strategy: '直接把整场直播最具冲击力的结果演示剪到最前面，省去一切寒暄。',
    hookSample: '「别急着写提示词，我用这一招 30 秒直接出了 4K 电影镜头！」',
  },
  {
    id: 'pain',
    time: '14:00',
    label: '痛点共鸣',
    x: 196,
    y: 124,
    score: 71,
    retention: '评论互动率 +3.1×',
    clipDuration: '30–40 秒切片',
    strategy: '精准说出新手踩坑时的挫败感，让观众在弹幕刷「太真实了」，触发平台推荐。',
    hookSample: '「为什么你生成的视频人物一转身就变脸？90% 的人都漏掉了这一个开关。」',
  },
  {
    id: 'twist',
    time: '28:30',
    label: '反转打脸',
    x: 348,
    y: 54,
    score: 94,
    retention: '完播率峰值 62%',
    clipDuration: '25–35 秒切片',
    strategy: '先展示常见错误做法的翻车效果，再一秒切换正确参数前后对比，制造强烈爽感。',
    hookSample: '「都说免费工具不能商用？把这俩参数改完，效果直接反超付费版。」',
  },
  {
    id: 'value',
    time: '42:00',
    label: '干货峰值',
    x: 492,
    y: 66,
    score: 90,
    retention: '收藏率 18.6%',
    clipDuration: '45–60 秒切片',
    strategy: '配合屏幕清清楚楚的 3 步清单 + 高亮字幕，让观众忍不住点赞收藏「留着以后抄」。',
    hookSample: '「记住这套万能公式：主体 + 动作 + 运镜 + 光影，截图保存立刻能用。」',
  },
  {
    id: 'cta',
    time: '55:30',
    label: '转化收尾',
    x: 616,
    y: 108,
    score: 77,
    retention: '主页点击率 9.4%',
    clipDuration: '15–20 秒切片',
    strategy: '情绪回落后给出低门槛行动指令（领模板/进群/关注下期），承接高意向流量。',
    hookSample: '「完整提示词表已经打包放进置顶笔记，评论区扣 1 直接带走。」',
  },
];

const EVO_TIMELINE = [
  { year: '2023', title: 'ModelScope 鬼畜糊脸期', note: '2 秒低清、五官融化、无声音' },
  { year: '2024', title: 'Sora / 可灵物理涌现', note: '1080p 5–10 秒、光影连贯、仍无原生音轨' },
  { year: '2025', title: 'Veo 3 音画同步爆发', note: '原生对白、环境音效与唇形一次性生成' },
  { year: '2026', title: '导演级多镜可控时代', note: '角色一致 + 精准运镜 + 首尾帧编排成片' },
];

/** 四模态视觉陈列实验室：视频演进 / 海报画廊 / MV风格 / 直播情绪曲线 */
export const VisualShowcaseSlide: React.FC<Props> = ({ data }) => {
  const v1Ref = useRef<HTMLVideoElement | null>(null);
  const v2Ref = useRef<HTMLVideoElement | null>(null);
  const [vidPlaying, setVidPlaying] = useState(false);
  const [vidMuted, setVidMuted] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; detail: string } | null>(null);
  const [activeNodeId, setActiveNodeId] = useState<string>('twist');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleSyncPlay = () => {
    const a = v1Ref.current;
    const b = v2Ref.current;
    if (!a || !b) return;
    if (vidPlaying) {
      a.pause();
      b.pause();
      setVidPlaying(false);
    } else {
      a.play().catch(() => {});
      b.play().catch(() => {});
      setVidPlaying(true);
    }
  };

  const restartSync = () => {
    const a = v1Ref.current;
    const b = v2Ref.current;
    if (!a || !b) return;
    a.currentTime = 0;
    b.currentTime = 0;
    a.play().catch(() => {});
    b.play().catch(() => {});
    setVidPlaying(true);
  };

  const toggleMute = () => {
    const next = !vidMuted;
    setVidMuted(next);
    if (v1Ref.current) v1Ref.current.muted = next;
    if (v2Ref.current) v2Ref.current.muted = next;
  };

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
  };

  const activeNode = EMOTION_NODES.find((n) => n.id === activeNodeId) || EMOTION_NODES[2];

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      {/* 模式 1：视频演进双播放器对比 */}
      {data.mode === 'evolution' && (
        <div className="vl-evo-shell">
          <div className="vl-toolbar">
            <div className="vl-toolbar-group">
              <button type="button" className="vl-btn is-primary" onClick={toggleSyncPlay}>
                {vidPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{vidPlaying ? '同步暂停' : '同步播放对比'}</span>
              </button>
              <button type="button" className="vl-btn" onClick={restartSync}>
                <RotateCcw size={14} />
                <span>重头同步</span>
              </button>
            </div>
            <button type="button" className="vl-btn" onClick={toggleMute}>
              {vidMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              <span>{vidMuted ? '已静音（点击开启原声）' : '原声已开启'}</span>
            </button>
          </div>

          <div className="vl-evo-grid">
            <div className="vl-evo-card">
              <div className="vl-evo-head">
                <span className="vl-evo-year is-old">2023</span>
                <strong>ModelScope · 鬼畜糊脸期</strong>
              </div>
              <div className="vl-video-box">
                <video
                  ref={v1Ref}
                  src="assets/visuals/will-smith-2023.webm#t=0.5"
                  poster="assets/visuals/will-smith-2023-poster.webp"
                  muted={vidMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onClick={toggleSyncPlay}
                />
              </div>
              <p className="vl-evo-desc">
                早期文生视频代表：面部结构剧烈扭曲、帧间闪烁、纯无声片段。
              </p>
            </div>

            <div className="vl-evo-card is-highlight">
              <div className="vl-evo-head">
                <span className="vl-evo-year is-new">2025 / 2026</span>
                <strong>Google Veo 3 · 影院音画同步期</strong>
              </div>
              <div className="vl-video-box">
                <video
                  ref={v2Ref}
                  src="assets/visuals/will-smith-veo3.webm#t=0.5"
                  poster="assets/visuals/will-smith-veo3-poster.webp"
                  muted={vidMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onClick={toggleSyncPlay}
                />
              </div>
              <p className="vl-evo-desc">
                电影级光照质感、手指与咀嚼物理细节自然，且原生自带环境音与对白。
              </p>
            </div>
          </div>

          <div className="vl-evo-timeline">
            {EVO_TIMELINE.map((item, idx) => (
              <div key={item.year} className={`vl-evo-step ${idx === 3 ? 'is-latest' : ''}`}>
                <span className="vl-evo-step-yr">{item.year}</span>
                <strong>{item.title}</strong>
                <span>{item.note}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 模式 2：3×3:4 海报画廊 */}
      {data.mode === 'posters' && (
        <div className="vl-poster-grid">
          {POSTER_ITEMS.map((item) => (
            <div key={item.id} className="vl-poster-card">
              <button
                type="button"
                className="vl-poster-frame"
                onClick={() =>
                  setLightbox({ src: item.src, title: item.title, detail: item.rationale })
                }
              >
                <img src={item.src} alt={item.title} />
                <span className="vl-zoom-pill">
                  <Maximize2 size={12} /> 放大查看
                </span>
              </button>
              <div className="vl-poster-body">
                <div className="vl-poster-title-row">
                  <strong>{item.title}</strong>
                  <span className="vl-mini-badge">{item.styleTag}</span>
                </div>
                <div className="vl-swatch-row">
                  {item.swatches.map((hex) => {
                    const key = `${item.id}-${hex}`;
                    return (
                      <button
                        key={hex}
                        type="button"
                        className="vl-swatch-chip"
                        onClick={() => copyText(key, hex)}
                        title={`点击复制色值 ${hex}`}
                      >
                        <i style={{ background: hex }} />
                        <span>{copiedId === key ? '已复制' : hex}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="vl-poster-rationale">{item.rationale}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 模式 3：4×16:9 MV 风格矩阵 */}
      {data.mode === 'mv-grid' && (
        <div className="vl-mv-grid">
          {MV_ITEMS.map((item) => (
            <div key={item.id} className="vl-mv-card">
              <button
                type="button"
                className="vl-mv-frame"
                onClick={() =>
                  setLightbox({ src: item.src, title: item.title, detail: `风格提示词公式：${item.formula}` })
                }
              >
                <img src={item.src} alt={item.title} />
                <span className="vl-zoom-pill">
                  <Maximize2 size={12} /> 大图预览
                </span>
              </button>
              <div className="vl-mv-info">
                <div className="vl-poster-title-row">
                  <strong>{item.title}</strong>
                  <span className="vl-mini-badge">{item.tag}</span>
                </div>
                <div className="vl-mv-formula-row">
                  <span className="vl-mv-formula">{item.formula}</span>
                  <button
                    type="button"
                    className="copy-mini-btn"
                    onClick={() => copyText(item.id, item.formula)}
                  >
                    {copiedId === item.id ? <Check size={11} /> : <Copy size={11} />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 模式 4：互动直播情绪峰值曲线 */}
      {data.mode === 'emotion-chart' && (
        <div className="vl-emo-shell">
          <div className="vl-emo-chart-card">
            <div className="vl-emo-chart-head">
              <strong>60 分钟直播情绪波动 & 爆款切片黄金打点</strong>
              <span className="vl-mono-meta">点击曲线上任意高亮节点查看切片策略</span>
            </div>

            <svg className="vl-emo-svg" viewBox="0 0 680 220" role="img" aria-label="直播情绪峰值曲线">
              <defs>
                <linearGradient id="vlEmoArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffc200" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="#ffc200" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* 水平参考网格 */}
              {[48, 96, 144, 188].map((gy) => (
                <line
                  key={gy}
                  x1="34"
                  y1={gy}
                  x2="656"
                  y2={gy}
                  stroke="var(--line)"
                  strokeDasharray={gy === 144 ? '4 4' : undefined}
                />
              ))}

              {/* 区域填充 */}
              <path
                d="M34 176 C48 152, 54 114, 68 96 C98 58, 134 156, 162 146 C178 140, 184 128, 196 124 C232 112, 268 164, 298 138 C322 116, 332 62, 348 54 C374 42, 412 138, 444 122 C464 112, 476 74, 492 66 C526 50, 558 140, 584 130 C598 124, 606 112, 616 108 C634 102, 646 132, 656 144 L656 188 L34 188 Z"
                fill="url(#vlEmoArea)"
              />

              {/* 主折线 */}
              <path
                d="M34 176 C48 152, 54 114, 68 96 C98 58, 134 156, 162 146 C178 140, 184 128, 196 124 C232 112, 268 164, 298 138 C322 116, 332 62, 348 54 C374 42, 412 138, 444 122 C464 112, 476 74, 492 66 C526 50, 558 140, 584 130 C598 124, 606 112, 616 108 C634 102, 646 132, 656 144"
                fill="none"
                stroke="var(--gold)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* X 轴时间刻度 */}
              {['00:00', '15:00', '30:00', '45:00', '60:00'].map((t, i) => (
                <text
                  key={t}
                  x={34 + i * 155}
                  y="208"
                  fill="var(--mute)"
                  fontSize="11"
                  fontFamily="monospace"
                  textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}
                >
                  {t}
                </text>
              ))}

              {/* 5 个可点击情绪高光节点 */}
              {EMOTION_NODES.map((node) => {
                const isAct = node.id === activeNode.id;
                return (
                  <g
                    key={node.id}
                    className="vl-emo-node"
                    onClick={() => setActiveNodeId(node.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    {isAct && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="16"
                        fill="var(--gold)"
                        fillOpacity="0.22"
                      />
                    )}
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isAct ? 7.5 : 5.5}
                      fill={isAct ? 'var(--gold)' : 'var(--panel)'}
                      stroke="var(--gold)"
                      strokeWidth="2.5"
                    />
                    <text
                      x={node.x}
                      y={node.y - 16}
                      textAnchor="middle"
                      fill={isAct ? 'var(--gold)' : 'var(--paper)'}
                      fontSize="11.5"
                      fontWeight={isAct ? '800' : '600'}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="vl-emo-tabs">
              {EMOTION_NODES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`vl-chip-btn ${n.id === activeNode.id ? 'is-active' : ''}`}
                  onClick={() => setActiveNodeId(n.id)}
                >
                  {n.time} · {n.label}
                </button>
              ))}
            </div>
          </div>

          <div className="vl-emo-detail-card">
            <div className="vl-emo-detail-top">
              <div>
                <span className="vl-mini-badge">{activeNode.time} 高光节点</span>
                <h3 className="vl-emo-title">{activeNode.label}</h3>
              </div>
              <div className="vl-emo-metrics">
                <div className="vl-emo-stat">
                  <span>情绪指数</span>
                  <strong>{activeNode.score} / 100</strong>
                </div>
                <div className="vl-emo-stat">
                  <span>核心指标</span>
                  <strong>{activeNode.retention}</strong>
                </div>
                <div className="vl-emo-stat">
                  <span>建议时长</span>
                  <strong>{activeNode.clipDuration}</strong>
                </div>
              </div>
            </div>
            <p className="vl-emo-strategy">{activeNode.strategy}</p>
            <div className="vl-emo-hook">
              <strong>黄金开篇话术示例：</strong>
              <span>{activeNode.hookSample}</span>
            </div>
          </div>
        </div>
      )}

      {(data.caption || data.tipBar) && (
        <div className="sl-tip-bar">{data.caption || data.tipBar}</div>
      )}

      {/* 大图灯箱 Modal */}
      {lightbox && (
        <div className="vl-lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <div className="vl-lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="vl-lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="关闭大图预览"
            >
              <X size={18} />
            </button>
            <img src={lightbox.src} alt={lightbox.title} className="vl-lightbox-img" />
            <div className="vl-lightbox-meta">
              <strong>{lightbox.title}</strong>
              <p>{lightbox.detail}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
