import React, { useState } from 'react';
import { Check, Copy, Pause, Play, Video } from 'lucide-react';
import type { CameraMotionLabSlideData } from '../../engine/types';

interface Props {
  data: CameraMotionLabSlideData;
}

interface MotionSpec {
  id: 'push-in' | 'pull-out' | 'pan-left' | 'track' | 'static' | 'aerial';
  zh: string;
  en: string;
  focal: string;
  feeling: string;
  beginnerExplain: string;
  promptZh: string;
  promptEn: string;
  vectorHint: string;
}

const MOTIONS: MotionSpec[] = [
  {
    id: 'push-in',
    zh: '推进',
    en: 'Push In',
    focal: '50mm → 85mm',
    feeling: '聚焦情绪 · 强调关键细节',
    beginnerExplain: '摄影机稳稳朝主体靠近，让观众注意力立刻锁死在人物眼神或核心物体上，适合金句、反转前夕。',
    promptZh: '电影感缓慢推进镜头，稳定器平滑靠近主体细节，景深渐浅，柔和自然光',
    promptEn: 'Slow cinematic dolly push-in towards the subject, smooth gimbal motion, shallow depth of field, warm film lighting',
    vectorHint: '画面向中心放大推进',
  },
  {
    id: 'pull-out',
    zh: '拉远',
    en: 'Pull Out',
    focal: '50mm → 24mm',
    feeling: '交代环境 · 情绪抽离收尾',
    beginnerExplain: '镜头缓缓向后退开，从局部慢慢露出整个大环境，常用于故事结尾或「原来如此」的格局展开。',
    promptZh: '电影感缓慢拉远镜头，从主体后退展现完整环境空间，大气宽广，胶片质感',
    promptEn: 'Slow cinematic dolly pull-out revealing the full surrounding environment, smooth backward camera movement, wide establishing reveal',
    vectorHint: '画面由近及远展开空间',
  },
  {
    id: 'pan-left',
    zh: '左摇',
    en: 'Pan Left',
    focal: '35mm Fixed',
    feeling: '横向巡视 · 展示空间广度',
    beginnerExplain: '机位原地不动，像人转头一样平稳向左扫视，适合交代桌面陈设、街景风光或两个角色的视线呼应。',
    promptZh: '固定机位平稳向左摇镜，匀速扫过场景细节，无畸变电影构图',
    promptEn: 'Smooth horizontal camera pan left on tripod, steady cinema sweep across the scene, balanced composition',
    vectorHint: '机位水平向左平移扫视',
  },
  {
    id: 'track',
    zh: '跟拍',
    en: 'Track',
    focal: '35mm Gimbal',
    feeling: '强临场感 · 与主角同行',
    beginnerExplain: '摄影机与移动中的主体保持同步速度并行跟随，让观众像并肩同行一样身临其境。',
    promptZh: '侧向平滑轨道跟拍，稳定器与前景主体同速移动，背景产生明显视差流动',
    promptEn: 'Smooth side tracking shot following the moving subject at matching speed, cinematic parallax background motion, steadicam feel',
    vectorHint: '轨道并行跟随 + 视差流动',
  },
  {
    id: 'static',
    zh: '固定',
    en: 'Static',
    focal: '35mm Tripod',
    feeling: '克制高级 · 突出画面自身运动',
    beginnerExplain: '机位纹丝不动，把全部舞台交给风吹草动、光影变化与人物表演，是最容易出大片的「偷懒神技」。',
    promptZh: '三脚架完全固定机位，画面稳定构图对称，仅保留自然光影与微风细节律动',
    promptEn: 'Locked-off static tripod shot, rock-steady symmetrical framing, subtle ambient motion in lighting and atmosphere only',
    vectorHint: '三脚架锁定 · 零晃动',
  },
  {
    id: 'aerial',
    zh: '航拍上升',
    en: 'Aerial',
    focal: '24mm Drone',
    feeling: '史诗开篇 · 宏大俯瞰视角',
    beginnerExplain: '无人机垂直拉升并微微俯视，迅速拉高空间维度，特别适合开篇定调、旅行大片或结尾升华。',
    promptZh: '无人机航拍缓慢垂直拉升并微俯视角，展现壮阔光影与纵深层次，电影航拍大片',
    promptEn: 'Cinematic drone aerial crane-up shot slowly ascending with a gentle downward tilt, grand expansive perspective, golden hour glow',
    vectorHint: '垂直拉升 · 俯瞰全局',
  },
];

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

/** 16:9 电影取景器与 6 大AI视频运镜交互实验室 */
export const CameraMotionLab: React.FC<Props> = ({ data }) => {
  const [activeId, setActiveId] = useState<MotionSpec['id']>('push-in');
  const [playing, setPlaying] = useState(true);
  const [copied, setCopied] = useState(false);

  const current = MOTIONS.find((m) => m.id === activeId) || MOTIONS[0];
  const sceneSrc = data.sceneImage || 'assets/visuals/camera-scene.webp';
  const combinedPrompt = `${current.promptZh}\n${current.promptEn}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(combinedPrompt).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      <div className="vl-cam-layout">
        {/* 左侧 16:9 电影取景器 */}
        <div className="vl-cam-stage-col">
          <div className="vl-cam-viewport">
            <img
              key={`${current.id}-${playing ? 'play' : 'pause'}`}
              src={sceneSrc}
              alt="运镜模拟场景"
              className={`vl-cam-img motion-${current.id} ${playing ? 'is-running' : 'is-paused'}`}
            />

            {/* 电影取景器 SVG HUD 覆盖层 */}
            <svg className="vl-cam-hud" viewBox="0 0 640 360" preserveAspectRatio="none" aria-hidden="true">
              {/* 三分法辅助线 */}
              <line x1="213" y1="0" x2="213" y2="360" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="426" y1="0" x2="426" y2="360" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="120" x2="640" y2="120" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="0" y1="240" x2="640" y2="240" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 4" />

              {/* 四角安全框 */}
              <path d="M24 48 V24 H48 M592 24 H616 V48 M616 312 V336 H592 M48 336 H24 V312" stroke="#ffc200" strokeWidth="2.2" fill="none" />
              {/* 中心对焦十字 */}
              <path d="M306 180 H334 M320 166 V194" stroke="rgba(255,194,0,0.85)" strokeWidth="1.6" />
              <rect x="296" y="156" width="48" height="48" rx="4" stroke="rgba(255,194,0,0.55)" strokeWidth="1.2" fill="none" />

              {/* 运镜矢量方向指示 */}
              {current.id === 'push-in' && (
                <g stroke="#ffc200" strokeWidth="2" fill="none">
                  <path d="M120 90 L165 120 M520 90 L475 120 M120 270 L165 240 M520 270 L475 240" />
                </g>
              )}
              {current.id === 'pull-out' && (
                <g stroke="#38bdf8" strokeWidth="2" fill="none">
                  <path d="M175 125 L125 92 M465 125 L515 92 M175 235 L125 268 M465 235 L515 268" />
                </g>
              )}
              {(current.id === 'pan-left' || current.id === 'track') && (
                <g stroke="#38c98a" strokeWidth="2.5" fill="none">
                  <path d="M405 312 H235 M252 302 L235 312 L252 322" />
                </g>
              )}
              {current.id === 'aerial' && (
                <g stroke="#ffc200" strokeWidth="2.5" fill="none">
                  <path d="M580 240 V120 M570 136 L580 120 L590 136" />
                </g>
              )}
            </svg>

            <div className="vl-cam-hud-top">
              <span className="vl-rec-pill">
                <i className="vl-rec-dot" />
                REC · {current.zh} {current.en}
              </span>
              <span className="vl-cam-telemetry">{current.focal} · 24FPS · 1/48s</span>
            </div>

            <div className="vl-cam-hud-bottom">
              <span className="vl-cam-vector">{current.vectorHint}</span>
              <button
                type="button"
                className="vl-hud-btn"
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
                <span>{playing ? '暂停运镜' : '播放运镜'}</span>
              </button>
            </div>
          </div>

          {/* 6 运镜选择按钮组 */}
          <div className="vl-cam-btn-grid">
            {MOTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`vl-cam-pill ${activeId === m.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveId(m.id);
                  setPlaying(true);
                }}
              >
                <strong>{m.zh}</strong>
                <span>{m.en}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 右侧讲解与双语提示词 */}
        <div className="vl-cam-info-col">
          <div className="vl-cam-card">
            <div className="vl-cam-card-head">
              <Video size={16} />
              <span>{current.zh} · {current.en}</span>
            </div>
            <div className="vl-cam-feeling">{current.feeling}</div>
            <p className="vl-cam-desc">{current.beginnerExplain}</p>
          </div>

          <div className="vl-cam-prompt-card">
            <div className="vl-cam-prompt-head">
              <span>可直接复制的 AI 视频提示词</span>
              <button type="button" className="copy-mini-btn" onClick={handleCopy}>
                {copied ? <Check size={12} /> : <Copy size={12} />}
                <span style={{ marginLeft: 4 }}>{copied ? '已复制' : '一键复制'}</span>
              </button>
            </div>
            <div className="vl-prompt-block">
              <span className="vl-lang-tag">中文</span>
              <p>{current.promptZh}</p>
            </div>
            <div className="vl-prompt-block">
              <span className="vl-lang-tag is-en">EN</span>
              <p className="vl-mono-text">{current.promptEn}</p>
            </div>
          </div>
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};
