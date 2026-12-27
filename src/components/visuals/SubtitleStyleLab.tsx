import React, { useState } from 'react';
import { Check, Copy, Eye, Smartphone } from 'lucide-react';
import type { SubtitleStyleLabSlideData } from '../../engine/types';

interface Props {
  data: SubtitleStyleLabSlideData;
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

interface SubStyleSpec {
  id: 'clean-white' | 'serif-quote' | 'warm-hand' | 'red-impact';
  name: string;
  scene: string;
  bgImage: string;
  fontSpec: string;
  sizeSpec: string;
  strokeSpec: string;
  safeZone: string;
  keyTip: string;
  presetSummary: string;
}

const STYLES: SubStyleSpec[] = [
  {
    id: 'clean-white',
    name: '白字淡入·知识口播',
    scene: '干货教程 / 商业认知 / 工具测评',
    bgImage: 'assets/visuals/camera-scene.webp',
    fontSpec: '思源黑体 Medium / 苹方中黑',
    sizeSpec: '1080×1920 画布下 54–62px，行宽 ≤ 12 字',
    strokeSpec: '纯白 #FFFFFF + 1.5px 暗灰投影（不加厚黑边）',
    safeZone: '距底部 22%–26%（完美避开抖音文案区）',
    keyTip: '去掉花哨弹跳动画，只用 0.12s 淡入，让观众注意力完全聚焦在观点本身。',
    presetSummary: '字体：思源黑体 Medium｜字号：58px｜颜色：#FFFFFF｜阴影：0 2px 8px rgba(0,0,0,0.65)｜位置：Y=-24%',
  },
  {
    id: 'serif-quote',
    name: '留白宋体·治愈金句',
    scene: '读书书单 / 成长随笔 / 电影解说',
    bgImage: 'assets/visuals/mv-water.webp',
    fontSpec: '思源宋体 SemiBold / 霞鹜文楷',
    sizeSpec: '主句 50–56px + 字间距 +4%，配英文小字副标',
    strokeSpec: '暖米白 #F6F0E4 + 极轻柔阴影，绝不加粗描边',
    safeZone: '居中偏下 30% 留白区，上下保持呼吸感',
    keyTip: '字数越少越高级，每屏控制在 8–10 个字，配合慢镜空镜立刻拉出电影质感。',
    presetSummary: '字体：思源宋体 SemiBold｜字号：52px｜字距：+4%｜颜色：#F6F0E4｜动画：渐显 0.35s',
  },
  {
    id: 'warm-hand',
    name: '暖双色手写·情绪共鸣',
    scene: 'Vlog 日常 / 职场共鸣 / 故事讲述',
    bgImage: 'assets/visuals/mv-train.webp',
    fontSpec: '站酷快乐体 / 得意黑 / 手写圆体',
    sizeSpec: '常规字 56px，情绪关键词放大 1.2× 标琥珀金',
    strokeSpec: '暖白 #FFFDF7 + 关键词 #FFC200 + 深棕柔和描边',
    safeZone: '距底部 24%，右侧预留 14% 避开点赞头像列',
    keyTip: '一句话只高亮 2–4 个情绪动词，双色反差能让划屏用户 0.5 秒扫懂重点。',
    presetSummary: '字体：得意黑 / 手写体｜双色：#FFFDF7 + #FFC200｜描边：#2B1E14 3px｜关键词放大 120%',
  },
  {
    id: 'red-impact',
    name: '红白叠字·高能切片',
    scene: '直播高光切片 / 反转打脸 / 痛点钩子',
    bgImage: 'assets/visuals/mv-anime.webp',
    fontSpec: '阿里巴巴普惠体 Heavy / 庞门正道标题体',
    sizeSpec: '主标题 76–88px 居中强冲击，底栏辅以短白字',
    strokeSpec: '朱红底块 #D93829 + 纯白粗字 + 黑色硬边投影',
    safeZone: '黄金前 3 秒放在视觉中心偏上 36%，随后下移至 25%',
    keyTip: '专门用于前 3 秒抓眼球与反转金句爆点，全片高频轰炸会疲劳，只在峰值使用！',
    presetSummary: '字体：普惠体 Heavy｜字号：80px｜高亮块：#D93829 + #FFFFFF｜硬阴影：3px 3px 0 #000',
  },
];

/** 4 款爆款短视频 9:16 字幕样式手机框预览与规范实验室 */
export const SubtitleStyleLab: React.FC<Props> = ({ data }) => {
  const [activeId, setActiveId] = useState<SubStyleSpec['id']>('clean-white');
  const [showSafeGuide, setShowSafeGuide] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);

  const current = STYLES.find((s) => s.id === activeId) || STYLES[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(current.presetSummary).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="vl-root">
      <div className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <h2 className="sl-headline">{renderHeadline(data.headline, data.accentWord)}</h2>
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </div>

      <div className="vl-sub-shell">
        <div className="vl-toolbar">
          <div className="vl-toolbar-group">
            <Smartphone size={14} style={{ color: 'var(--gold)' }} />
            <span className="vl-mono-meta">点击任意 9:16 手机样机查看完整字体、字号与安全区参数</span>
          </div>
          <button
            type="button"
            className={`vl-btn ${showSafeGuide ? 'is-active' : ''}`}
            onClick={() => setShowSafeGuide((v) => !v)}
          >
            <Eye size={14} />
            <span>{showSafeGuide ? '平台安全区辅助线：开' : '平台安全区辅助线：关'}</span>
          </button>
        </div>

        {/* 4 台 9:16 竖屏手机预览 */}
        <div className="vl-phone-grid">
          {STYLES.map((style) => {
            const active = style.id === activeId;
            return (
              <button
                key={style.id}
                type="button"
                className={`vl-phone-card ${active ? 'is-active' : ''}`}
                onClick={() => setActiveId(style.id)}
              >
                <div className="vl-phone-screen">
                  <img src={style.bgImage} alt={style.name} className="vl-phone-bg" />
                  <div className="vl-phone-scrim" />

                  {/* 顶部听筒 */}
                  <div className="vl-phone-notch" />

                  {/* 安全区遮罩（模拟抖音/小红书右侧点赞列 + 底部文案区） */}
                  {showSafeGuide && (
                    <>
                      <div className="vl-safe-right" title="右侧点赞/评论遮挡区">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="vl-safe-bottom">底部标题 & 音乐栏遮挡区</div>
                    </>
                  )}

                  {/* 4 种真实排版预览 */}
                  {style.id === 'clean-white' && (
                    <div className="vl-sub-preview is-clean">
                      <p>别再硬背复杂提示词</p>
                      <p>记住这三步结构就够了</p>
                    </div>
                  )}

                  {style.id === 'serif-quote' && (
                    <div className="vl-sub-preview is-serif">
                      <p>慢慢来，反而比较快</p>
                      <span>SLOW DOWN TO GO FAR</span>
                    </div>
                  )}

                  {style.id === 'warm-hand' && (
                    <div className="vl-sub-preview is-warm">
                      <p>
                        把繁琐交给<em>AI 助手</em>
                      </p>
                      <p>把时间留给真正的创作</p>
                    </div>
                  )}

                  {style.id === 'red-impact' && (
                    <div className="vl-sub-preview is-impact">
                      <span className="vl-impact-kicker">90% 新手都踩坑</span>
                      <strong>30 秒反超付费版！</strong>
                    </div>
                  )}
                </div>

                <div className="vl-phone-caption">
                  <strong>{style.name}</strong>
                  <span>{style.scene}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 底部当前选中样式的排版参数规范栏 */}
        <div className="vl-sub-spec-panel">
          <div className="vl-sub-spec-head">
            <div>
              <span className="vl-mini-badge">当前参数规范</span>
              <strong className="vl-sub-spec-title">{current.name}</strong>
            </div>
            <button type="button" className="copy-mini-btn" onClick={handleCopy}>
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span style={{ marginLeft: 4 }}>{copied ? '已复制参数' : '复制剪映参数'}</span>
            </button>
          </div>

          <div className="vl-sub-spec-grid">
            <div className="vl-spec-cell">
              <span>推荐字体</span>
              <strong>{current.fontSpec}</strong>
            </div>
            <div className="vl-spec-cell">
              <span>字号与字数</span>
              <strong>{current.sizeSpec}</strong>
            </div>
            <div className="vl-spec-cell">
              <span>描边与阴影</span>
              <strong>{current.strokeSpec}</strong>
            </div>
            <div className="vl-spec-cell">
              <span>安全区位置</span>
              <strong>{current.safeZone}</strong>
            </div>
          </div>

          <div className="vl-sub-tip">
            <strong>设计心法：</strong>
            <span>{current.keyTip}</span>
          </div>
        </div>
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </div>
  );
};
