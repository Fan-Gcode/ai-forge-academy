import React, { useState } from 'react';
import { Eye, EyeOff, Layers, Monitor, Smartphone } from 'lucide-react';
import type { LayeredMatteLabSlideData } from '../../engine/types';

interface Props {
  data: LayeredMatteLabSlideData;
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

/** CSS 3D 三明治分层实验室：拆解「人后大字」遮罩合成原理 */
export const LayeredMatteLab: React.FC<Props> = ({ data }) => {
  const [exploded, setExploded] = useState(true);
  const [aspect, setAspect] = useState<'9:16' | '16:9'>('9:16');
  const [showBg, setShowBg] = useState(true);
  const [showText, setShowText] = useState(true);
  const [showSubject, setShowSubject] = useState(true);

  const bigTitle = data.backTitle || '破局 2026';
  const subjectLabel = data.subjectText || '创作者前景抠像';

  const layerItems = [
    {
      id: 'fg',
      num: 'Layer 3',
      name: '人物抠像前景层',
      role: '最顶层 · 透明背景 PNG / 智能抠像',
      detail: '用 AI 智能抠像（剪映/即梦/Remotion）去掉背景，只保留人物本体盖在巨幅文字上方。',
      color: '#38c98a',
      visible: showSubject,
      toggle: () => setShowSubject((v) => !v),
    },
    {
      id: 'mid',
      num: 'Layer 2',
      name: '巨幅文字层',
      role: '夹心层 · 视觉冲击核心',
      detail: '高饱和金/白特粗大字夹在中间，被前景肩膀与头部自然遮挡 20%–35%，立刻产生纵深立体感。',
      color: '#ffc200',
      visible: showText,
      toggle: () => setShowText((v) => !v),
    },
    {
      id: 'bg',
      num: 'Layer 1',
      name: '氛围背景层',
      role: '最底层 · 光影与景深托底',
      detail: '原始视频轨或暗调虚化底图，负责统一色调并衬托前景人物边缘轮廓光。',
      color: '#38bdf8',
      visible: showBg,
      toggle: () => setShowBg((v) => !v),
    },
  ];

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      <div className="vl-matte-layout">
        {/* 左侧 3D 舞台 */}
        <div className="vl-matte-stage-card">
          <div className="vl-toolbar" style={{ marginBottom: 14 }}>
            <div className="vl-toolbar-group">
              <button
                type="button"
                className={`vl-btn ${exploded ? 'is-primary' : ''}`}
                onClick={() => setExploded((v) => !v)}
              >
                <Layers size={14} />
                <span>{exploded ? '合并预览' : '展开 3D 分层'}</span>
              </button>
            </div>
            <div className="vl-toolbar-group">
              <button
                type="button"
                className={`vl-chip-btn ${aspect === '9:16' ? 'is-active' : ''}`}
                onClick={() => setAspect('9:16')}
              >
                <Smartphone size={12} style={{ marginRight: 4 }} />
                9:16 竖屏
              </button>
              <button
                type="button"
                className={`vl-chip-btn ${aspect === '16:9' ? 'is-active' : ''}`}
                onClick={() => setAspect('16:9')}
              >
                <Monitor size={12} style={{ marginRight: 4 }} />
                16:9 横屏
              </button>
            </div>
          </div>

          <div className="vl-matte-scene">
            <div
              className={`vl-matte-stack ${exploded ? 'is-exploded' : ''} ${
                aspect === '16:9' ? 'is-wide' : 'is-tall'
              }`}
            >
              {/* Layer 1: 背景层 */}
              <div className={`vl-matte-layer vl-layer-bg ${showBg ? '' : 'is-hidden'}`}>
                <img
                  src="assets/visuals/camera-scene.webp"
                  alt="底层环境背景"
                  className="vl-layer-bg-img"
                />
                <div className="vl-layer-bg-scrim" />
                {exploded && <span className="vl-layer-callout is-bg">L1 背景层</span>}
              </div>

              {/* Layer 2: 巨幅文字层 */}
              <div className={`vl-matte-layer vl-layer-text ${showText ? '' : 'is-hidden'}`}>
                <div className="vl-giant-back-title">
                  <span className="vl-giant-kicker">AI VISUAL LAB</span>
                  <strong>{bigTitle}</strong>
                </div>
                {exploded && <span className="vl-layer-callout is-mid">L2 巨幅文字层</span>}
              </div>

              {/* Layer 3: 人物抠像前景层 */}
              <div className={`vl-matte-layer vl-layer-fg ${showSubject ? '' : 'is-hidden'}`}>
                <svg
                  className="vl-subject-svg"
                  viewBox="0 0 220 300"
                  fill="none"
                  aria-label={subjectLabel}
                >
                  <defs>
                    <linearGradient id="vlSubjCoat" x1="110" y1="110" x2="110" y2="300" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#2c2a27" />
                      <stop offset="100%" stopColor="#121110" />
                    </linearGradient>
                    <linearGradient id="vlSubjRim" x1="30" y1="60" x2="195" y2="260" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#ffc200" stopOpacity="0.95" />
                      <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#ffc200" stopOpacity="0.85" />
                    </linearGradient>
                    <radialGradient id="vlSubjFace" cx="50%" cy="42%" r="55%">
                      <stop offset="0%" stopColor="#f3d4b8" />
                      <stop offset="100%" stopColor="#cfa07b" />
                    </radialGradient>
                  </defs>
                  {/* 头部与发丝轮廓 */}
                  <ellipse cx="110" cy="88" rx="34" ry="40" fill="url(#vlSubjFace)" stroke="url(#vlSubjRim)" strokeWidth="2.2" />
                  <path d="M76 84 C74 44, 146 40, 145 84 C135 66, 118 60, 98 63 C85 65, 79 73, 76 84 Z" fill="#181614" />
                  {/* 颈部 */}
                  <rect x="97" y="122" width="26" height="24" rx="8" fill="#d4a682" />
                  {/* 极简风衣肩颈剪影 */}
                  <path
                    d="M32 300 L46 186 C50 156, 74 142, 97 142 H123 C146 142, 170 156, 174 186 L188 300 Z"
                    fill="url(#vlSubjCoat)"
                    stroke="url(#vlSubjRim)"
                    strokeWidth="2.4"
                  />
                  {/* 领口微光 */}
                  <path d="M93 143 L110 184 L127 143" stroke="#ffc200" strokeOpacity="0.7" strokeWidth="2" fill="#1d1b18" />
                  {/* 极简眼镜反光，强化人物主体存在感 */}
                  <rect x="87" y="83" width="19" height="11" rx="4" stroke="#181614" strokeWidth="2.2" fill="rgba(255,255,255,0.22)" />
                  <rect x="114" y="83" width="19" height="11" rx="4" stroke="#181614" strokeWidth="2.2" fill="rgba(255,255,255,0.22)" />
                  <line x1="106" y1="88" x2="114" y2="88" stroke="#181614" strokeWidth="2" />
                </svg>
                <span className="vl-subject-tag">{subjectLabel}</span>
                {exploded && <span className="vl-layer-callout is-fg">L3 人物前景抠像</span>}
              </div>
            </div>
          </div>
        </div>

        {/* 右侧图层控制面板 */}
        <div className="vl-matte-controls">
          <div className="vl-matte-panel-title">
            三层三明治结构 · 点击眼睛单独开关图层
          </div>
          {layerItems.map((layer) => (
            <div
              key={layer.id}
              className={`vl-matte-layer-row ${layer.visible ? 'is-on' : 'is-off'}`}
            >
              <div className="vl-matte-layer-meta">
                <div className="vl-matte-layer-head">
                  <span className="vl-layer-badge" style={{ background: layer.color }}>
                    {layer.num}
                  </span>
                  <strong>{layer.name}</strong>
                </div>
                <div className="vl-matte-layer-role">{layer.role}</div>
                <p className="vl-matte-layer-desc">{layer.detail}</p>
              </div>
              <button
                type="button"
                className={`vl-eye-btn ${layer.visible ? 'is-on' : ''}`}
                onClick={layer.toggle}
                aria-label={`${layer.visible ? '隐藏' : '显示'}${layer.name}`}
              >
                {layer.visible ? <Eye size={16} /> : <EyeOff size={16} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};
