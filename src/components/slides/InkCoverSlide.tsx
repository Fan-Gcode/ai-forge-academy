import React, { useState } from 'react';
import type { CoverMotif, InkCoverSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';

export interface InkCoverSlideProps {
  data: InkCoverSlideData;
  onNext?: () => void;
}

const TONE_GLOW: Record<NonNullable<InkCoverSlideData['bgTone']>, string> = {
  obsidian: 'rgba(255, 194, 0, 0.16)',
  crimson: 'rgba(207, 74, 60, 0.22)',
  indigo: 'rgba(56, 189, 248, 0.18)',
  emerald: 'rgba(56, 201, 138, 0.18)',
  amber: 'rgba(245, 158, 11, 0.22)',
};

/** 若数据未显式指定 coverMotif，根据 slide.id 前缀智能匹配 9 门课程专属艺术主视觉 */
function resolveCoverMotif(data: InkCoverSlideData): CoverMotif {
  if (data.coverMotif) return data.coverMotif;
  const id = (data.id || '').toLowerCase();
  if (id.startsWith('c3a')) return 'vinyl';
  if (id.startsWith('c3b')) return 'mv';
  if (id.startsWith('c6a')) return 'timeline';
  if (id.startsWith('c6b')) return 'slice';
  if (id.startsWith('c6c')) return 'radar';
  if (id.startsWith('c2')) return 'codex';
  if (id.startsWith('c4')) return 'cinema';
  if (id.startsWith('c7')) return 'hardware';
  return 'forge';
}

/** 9 门课程专属 SVG/CSS 艺术书封面主视觉构件 */
const CoverCenterpieceArt: React.FC<{ motif: CoverMotif }> = ({ motif }) => {
  switch (motif) {
    /* 1. C1 暗金八卦工坊星环 + 青铜锻造余烬 */
    case 'forge': {
      const ticks = Array.from({ length: 36 }, (_, i) => i * 10);
      const trigrams = Array.from({ length: 8 }, (_, i) => i * 45);
      return (
        <div className="art-piece art-forge" aria-hidden="true">
          <div className="art-forge-ember" />
          <svg viewBox="0 0 360 360" className="art-svg">
            <defs>
              <radialGradient id="forgeAura" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.34" />
                <stop offset="52%" stopColor="var(--zhu)" stopOpacity="0.14" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="forgeGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--gold)" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            <circle cx="180" cy="180" r="154" fill="url(#forgeAura)" />

            {/* 外环刻度星轨 */}
            <g className="art-spin-slow">
              <circle
                cx="180"
                cy="180"
                r="148"
                fill="none"
                stroke="var(--line-strong)"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
              {ticks.map((deg) => (
                <line
                  key={deg}
                  x1="180"
                  y1={deg % 30 === 0 ? 24 : 29}
                  x2="180"
                  y2="37"
                  stroke="var(--gold)"
                  strokeOpacity={deg % 30 === 0 ? 0.85 : 0.32}
                  strokeWidth={deg % 30 === 0 ? 1.8 : 1}
                  transform={`rotate(${deg} 180 180)`}
                />
              ))}
            </g>

            {/* 八卦卦象星环 */}
            <g className="art-spin-rev">
              <circle
                cx="180"
                cy="180"
                r="116"
                fill="none"
                stroke="url(#forgeGold)"
                strokeWidth="1.2"
                strokeOpacity="0.65"
              />
              {trigrams.map((deg, idx) => (
                <g key={deg} transform={`rotate(${deg} 180 180)`}>
                  <line
                    x1="166"
                    y1="52"
                    x2="194"
                    y2="52"
                    stroke="var(--gold)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  {idx % 2 === 0 ? (
                    <>
                      <line x1="166" y1="59" x2="177" y2="59" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
                      <line x1="183" y1="59" x2="194" y2="59" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
                    </>
                  ) : (
                    <line x1="166" y1="59" x2="194" y2="59" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
                  )}
                  <line
                    x1="169"
                    y1="66"
                    x2="191"
                    y2="66"
                    stroke="var(--gold)"
                    strokeOpacity="0.65"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>

            {/* 内环铸火核心 */}
            <polygon
              points="180,98 242,139 242,221 180,262 118,221 118,139"
              fill="rgba(255, 194, 0, 0.05)"
              stroke="var(--gold)"
              strokeWidth="1.2"
              strokeOpacity="0.55"
            />
            <circle
              cx="180"
              cy="180"
              r="52"
              fill="var(--panel)"
              fillOpacity="0.86"
              stroke="var(--gold)"
              strokeWidth="1.8"
            />
            <polygon
              points="180,144 206,180 180,216 154,180"
              fill="var(--gold-soft)"
              stroke="var(--gold)"
              strokeWidth="1.6"
            />
            <circle cx="180" cy="180" r="8" fill="var(--gold)" className="art-pulse-dot" />
            <text
              x="180"
              y="246"
              textAnchor="middle"
              fill="var(--gold)"
              fontSize="10"
              fontWeight="800"
              letterSpacing="3"
              fontFamily="var(--font-mono)"
            >
              AI FORGE · 01
            </text>
          </svg>
        </div>
      );
    }

    /* 2. C2 透视终端窗口 + USB-C MCP 节点星图 */
    case 'codex': {
      const nodes = [
        { x: 64, y: 74, label: 'FS' },
        { x: 296, y: 68, label: 'WEB' },
        { x: 312, y: 214, label: 'DB' },
        { x: 256, y: 298, label: 'GIT' },
        { x: 68, y: 276, label: 'API' },
      ];
      return (
        <div className="art-piece art-codex" aria-hidden="true">
          <svg viewBox="0 0 360 340" className="art-svg">
            {/* MCP 协议连线 */}
            {nodes.map((n, i) => (
              <g key={n.label}>
                <line
                  x1="180"
                  y1="178"
                  x2={n.x}
                  y2={n.y}
                  stroke="var(--cyan)"
                  strokeOpacity="0.34"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  className="art-flow-dash"
                  style={{ animationDelay: `${i * 0.25}s` }}
                />
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="20"
                  fill="var(--panel)"
                  stroke="var(--line-strong)"
                  strokeWidth="1.3"
                />
                <circle cx={n.x} cy={n.y} r="3.5" fill="var(--cyan)" />
                <text
                  x={n.x}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill="var(--paper)"
                  fontSize="9.5"
                  fontWeight="800"
                  fontFamily="var(--font-mono)"
                >
                  {n.label}
                </text>
              </g>
            ))}

            {/* 中心透视代码终端 */}
            <g transform="translate(86, 102)">
              <rect
                x="0"
                y="0"
                width="188"
                height="132"
                rx="12"
                fill="rgba(14, 16, 20, 0.94)"
                stroke="var(--gold)"
                strokeWidth="1.5"
              />
              <rect x="0" y="0" width="188" height="24" rx="12" fill="rgba(255,255,255,0.06)" />
              <circle cx="14" cy="12" r="3.5" fill="#ff5f56" />
              <circle cx="26" cy="12" r="3.5" fill="#ffbd2e" />
              <circle cx="38" cy="12" r="3.5" fill="#27c93f" />
              <text
                x="52"
                y="15"
                fill="#9ca3af"
                fontSize="8.5"
                fontFamily="var(--font-mono)"
              >
                mcp-agent.sh
              </text>
              <text x="14" y="46" fill="var(--gold)" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700">
                $ agent --mcp usb-c
              </text>
              <text x="14" y="66" fill="#38bdf8" fontSize="9.5" fontFamily="var(--font-mono)">
                ✓ 5 servers linked
              </text>
              <text x="14" y="84" fill="#38c98a" fontSize="9.5" fontFamily="var(--font-mono)">
                ✓ SKILL.md loaded
              </text>
              <text x="14" y="104" fill="#e5e7eb" fontSize="9.5" fontFamily="var(--font-mono)">
                ▸ ready to execute
              </text>
              <rect x="128" y="95" width="7" height="11" fill="var(--gold)" className="art-blink" />
            </g>

            {/* 底部 USB-C 徽标 */}
            <rect
              x="138"
              y="246"
              width="84"
              height="24"
              rx="12"
              fill="var(--gold-soft)"
              stroke="var(--gold)"
              strokeWidth="1.3"
            />
            <text
              x="180"
              y="261.5"
              textAnchor="middle"
              fill="var(--gold)"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="var(--font-mono)"
              letterSpacing="1"
            >
              USB-C · MCP
            </text>
          </svg>
        </div>
      );
    }

    /* 3. C3A 慢速旋转黑胶唱片 + 叠层专辑封套 + 动态 EQ 频谱柱 */
    case 'vinyl': {
      const eqHeights = [22, 46, 32, 58, 40, 64, 34, 52, 26, 44, 30, 18];
      return (
        <div className="art-piece art-vinyl" aria-hidden="true">
          <div className="art-vinyl-stage">
            {/* 叠层专辑封套 */}
            <div className="art-sleeve art-sleeve-back" />
            <div className="art-sleeve art-sleeve-front">
              <div className="art-sleeve-top">SIDE A · STEREO</div>
              <div className="art-sleeve-title">SUNO</div>
              <div className="art-sleeve-sub">AI AUDIO LAB</div>
              <div className="art-sleeve-rule" />
            </div>

            {/* 慢速旋转黑胶盘 */}
            <div className="art-vinyl-disc">
              <div className="art-vinyl-grooves" />
              <div className="art-vinyl-sheen" />
              <div className="art-vinyl-label">
                <span>33⅓</span>
                <strong>AI LP</strong>
                <i className="art-vinyl-spindle" />
              </div>
            </div>
          </div>

          {/* 动态金色 EQ 频率柱 */}
          <div className="art-eq-bars">
            {eqHeights.map((h, i) => (
              <span
                key={i}
                className="art-eq-bar"
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 0.11}s`,
                }}
              />
            ))}
          </div>
        </div>
      );
    }

    /* 4. C3B 宽银幕电影胶片带 + 齿孔 + 4 枚发光分镜画框 */
    case 'mv': {
      const shots = [
        { code: '01 WIDE', title: '开场定调', accent: 'var(--gold)' },
        { code: '02 TRACK', title: '跟拍推进', accent: 'var(--cyan)' },
        { code: '03 BEAT', title: '鼓点卡帧', accent: 'var(--zhu)' },
        { code: '04 CLIMAX', title: '副歌爆发', accent: 'var(--gold)' },
      ];
      return (
        <div className="art-piece art-mv" aria-hidden="true">
          <div className="art-filmstrip">
            <div className="art-sprocket-row">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="art-sprocket" />
              ))}
            </div>

            <div className="art-shot-grid">
              {shots.map((shot, idx) => (
                <div key={shot.code} className="art-shot-cell">
                  <div className="art-shot-head">
                    <span>{shot.code}</span>
                    <i style={{ background: shot.accent }} />
                  </div>
                  <svg viewBox="0 0 120 56" className="art-shot-svg">
                    {idx === 0 && (
                      <>
                        <circle cx="88" cy="20" r="10" fill="var(--gold)" fillOpacity="0.45" />
                        <path d="M0 46 Q35 28 68 40 T120 34 L120 56 L0 56 Z" fill="var(--gold)" fillOpacity="0.22" />
                        <line x1="0" y1="36" x2="120" y2="36" stroke="var(--gold)" strokeOpacity="0.5" strokeDasharray="3 3" />
                      </>
                    )}
                    {idx === 1 && (
                      <>
                        <rect x="20" y="14" width="80" height="28" rx="4" fill="none" stroke="var(--cyan)" strokeOpacity="0.65" />
                        <line x1="12" y1="28" x2="108" y2="28" stroke="var(--cyan)" strokeWidth="1.2" />
                        <circle cx="60" cy="28" r="7" fill="var(--cyan)" fillOpacity="0.45" />
                      </>
                    )}
                    {idx === 2 && (
                      <>
                        <path d="M6 34 L22 34 L30 14 L40 44 L52 10 L64 46 L76 18 L86 38 L98 26 L114 34" fill="none" stroke="var(--zhu)" strokeWidth="2" />
                      </>
                    )}
                    {idx === 3 && (
                      <>
                        <circle cx="60" cy="28" r="16" fill="var(--gold)" fillOpacity="0.26" />
                        <line x1="60" y1="4" x2="60" y2="52" stroke="var(--gold)" strokeWidth="1.4" />
                        <line x1="20" y1="28" x2="100" y2="28" stroke="var(--gold)" strokeWidth="1.4" />
                        <circle cx="60" cy="28" r="5" fill="var(--gold)" />
                      </>
                    )}
                  </svg>
                  <div className="art-shot-caption">{shot.title}</div>
                </div>
              ))}
            </div>

            <div className="art-sprocket-row">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="art-sprocket" />
              ))}
            </div>
          </div>

          <div className="art-mv-beatbar">
            <span className="art-mv-bpm">120 BPM · BEAT SYNC</span>
            <div className="art-mv-track">
              <span className="art-mv-playhead" />
            </div>
          </div>
        </div>
      );
    }

    /* 5. C4 复古电影 CRT 取景器 + 金色 24FPS 时间码 + 十字准星 + 光圈镜头 */
    case 'cinema': {
      const blades = Array.from({ length: 8 }, (_, i) => i * 45);
      return (
        <div className="art-piece art-cinema" aria-hidden="true">
          <div className="art-crt-frame">
            <div className="art-crt-scanlines" />
            <div className="art-crt-top">
              <span className="art-rec-pill">
                <i className="art-rec-dot" /> REC
              </span>
              <span className="art-crt-fps">24.00 FPS · 2.39:1</span>
            </div>

            <svg viewBox="0 0 280 200" className="art-svg art-crt-svg">
              {/* 四角取景 L 框 */}
              <path d="M18 34 V16 H38" fill="none" stroke="var(--gold)" strokeWidth="2" />
              <path d="M242 16 H262 V34" fill="none" stroke="var(--gold)" strokeWidth="2" />
              <path d="M18 166 V184 H38" fill="none" stroke="var(--gold)" strokeWidth="2" />
              <path d="M242 184 H262 V166" fill="none" stroke="var(--gold)" strokeWidth="2" />

              {/* 十字准星 */}
              <line x1="140" y1="24" x2="140" y2="176" stroke="var(--gold)" strokeOpacity="0.24" strokeDasharray="3 4" />
              <line x1="36" y1="100" x2="244" y2="100" stroke="var(--gold)" strokeOpacity="0.24" strokeDasharray="3 4" />

              {/* 发光光圈叶片 */}
              <g className="art-spin-slow" style={{ transformOrigin: '140px 100px' }}>
                <circle cx="140" cy="100" r="56" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeOpacity="0.7" />
                {blades.map((deg) => (
                  <line
                    key={deg}
                    x1="140"
                    y1="44"
                    x2="174"
                    y2="82"
                    stroke="var(--gold)"
                    strokeWidth="1.4"
                    strokeOpacity="0.65"
                    transform={`rotate(${deg} 140 100)`}
                  />
                ))}
              </g>

              <circle cx="140" cy="100" r="24" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.6" />
              <circle cx="140" cy="100" r="5" fill="var(--gold)" />
            </svg>

            <div className="art-crt-bottom">
              <span>TC 00:01:24:18</span>
              <span>ISO 800 · f/1.4</span>
            </div>
          </div>
        </div>
      );
    }

    /* 6. C6A 多轨非线性剪辑时间线 + 悬浮 <Composition /> TSX 玻璃卡 */
    case 'timeline': {
      return (
        <div className="art-piece art-timeline" aria-hidden="true">
          <div className="art-tsx-glass">
            <div className="art-tsx-head">
              <span className="art-tsx-pill">Remotion.tsx</span>
              <span className="art-tsx-fps">30 FPS</span>
            </div>
            <pre className="art-tsx-code">
{`<Composition
  id="ForgeIntro"
  fps={30}
  durationInFrames={180}
/>`}
            </pre>
          </div>

          <div className="art-nle-board">
            <div className="art-nle-ruler">
              <span>00:00</span>
              <span>00:02</span>
              <span>00:04</span>
              <span>00:06</span>
            </div>
            <div className="art-nle-tracks">
              <div className="art-nle-playhead" />
              <div className="art-nle-row">
                <span className="art-track-id">V2</span>
                <div className="art-track-lane">
                  <span className="art-clip is-gold" style={{ left: '16%', width: '48%' }}>Title Spring</span>
                </div>
              </div>
              <div className="art-nle-row">
                <span className="art-track-id">V1</span>
                <div className="art-track-lane">
                  <span className="art-clip is-cyan" style={{ left: '2%', width: '42%' }}>Scene A</span>
                  <span className="art-clip is-cyan" style={{ left: '47%', width: '49%' }}>Scene B</span>
                </div>
              </div>
              <div className="art-nle-row">
                <span className="art-track-id">FX</span>
                <div className="art-track-lane">
                  <span className="art-clip is-zhu" style={{ left: '34%', width: '32%' }}>Glow Wipe</span>
                </div>
              </div>
              <div className="art-nle-row">
                <span className="art-track-id">A1</span>
                <div className="art-track-lane">
                  <span className="art-clip is-jade" style={{ left: '0%', width: '96%' }}>BGM · 118 BPM</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    /* 7. C6B 9:16 爆款竖屏切片框 + 安全区参考线 + 五站质检环 */
    case 'slice': {
      const stations = ['01 粗剪', '02 钩子', '03 节奏', '04 字幕', '05 封面'];
      return (
        <div className="art-piece art-slice" aria-hidden="true">
          <div className="art-slice-ring" />
          <div className="art-phone-916">
            <div className="art-phone-safe">
              <span className="art-safe-tag">9:16 SAFE ZONE</span>
              <div className="art-safe-hook">HOOK · 0–3s</div>
              <div className="art-safe-wave">
                <span style={{ height: '42%' }} />
                <span style={{ height: '86%' }} />
                <span style={{ height: '64%' }} />
                <span style={{ height: '94%' }} />
                <span style={{ height: '55%' }} />
                <span style={{ height: '78%' }} />
              </div>
              <div className="art-safe-sub">高留存动态字幕区</div>
            </div>
          </div>

          <div className="art-stations-col">
            {stations.map((st, i) => (
              <div key={st} className={`art-station-pill ${i === 1 ? 'is-hot' : ''}`}>
                <span className="art-station-dot" />
                <span>{st}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    /* 8. C6C 发光情绪峰值曲线 + 热点雷达扫描扇面 */
    case 'radar': {
      return (
        <div className="art-piece art-radar" aria-hidden="true">
          <svg viewBox="0 0 360 320" className="art-svg">
            <defs>
              <linearGradient id="radarFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--gold)" stopOpacity="0.34" />
                <stop offset="100%" stopColor="var(--gold)" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="radarSweepGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--cyan)" stopOpacity="0.36" />
                <stop offset="100%" stopColor="var(--cyan)" stopOpacity="0.02" />
              </radialGradient>
            </defs>

            {/* 雷达同心圈与十字坐标 */}
            <circle cx="180" cy="156" r="124" fill="none" stroke="var(--line)" strokeWidth="1" />
            <circle cx="180" cy="156" r="86" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="180" cy="156" r="46" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
            <line x1="56" y1="156" x2="304" y2="156" stroke="var(--line)" strokeWidth="1" />
            <line x1="180" y1="32" x2="180" y2="280" stroke="var(--line)" strokeWidth="1" />

            {/* 旋转雷达扫描扇区 */}
            <g className="art-radar-sweep" style={{ transformOrigin: '180px 156px' }}>
              <path
                d="M180 156 L180 32 A124 124 0 0 1 286 92 Z"
                fill="url(#radarSweepGrad)"
              />
              <line x1="180" y1="156" x2="180" y2="32" stroke="var(--cyan)" strokeWidth="1.6" />
            </g>

            {/* 情绪峰值曲线 */}
            <path
              d="M36 226 C72 220, 88 180, 118 178 C144 176, 158 106, 186 96 C214 86, 228 164, 256 146 C278 132, 296 72, 326 84 L326 244 L36 244 Z"
              fill="url(#radarFill)"
            />
            <path
              d="M36 226 C72 220, 88 180, 118 178 C144 176, 158 106, 186 96 C214 86, 228 164, 256 146 C278 132, 296 72, 326 84"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="2.6"
              strokeLinecap="round"
            />

            {/* 高光爆点 Blips */}
            <circle cx="186" cy="96" r="5" fill="var(--gold)" className="art-pulse-dot" />
            <circle cx="312" cy="84" r="5.5" fill="var(--zhu)" className="art-pulse-dot" />
            <rect x="148" y="64" width="76" height="20" rx="10" fill="var(--panel)" stroke="var(--gold)" strokeWidth="1" />
            <text x="186" y="77.5" textAnchor="middle" fill="var(--gold)" fontSize="9" fontWeight="800" fontFamily="var(--font-mono)">
              PEAK 98%
            </text>
            <text x="180" y="298" textAnchor="middle" fill="var(--mute)" fontSize="9.5" fontFamily="var(--font-mono)" letterSpacing="2">
              HOTSPOT RADAR · LIVE
            </text>
          </svg>
        </div>
      );
    }

    /* 9. C7 金色 PCB 电路走线 + 戴斗笠的极简球形机器人 + VIBE CODING 建筑水印 */
    case 'hardware': {
      return (
        <div className="art-piece art-hardware" aria-hidden="true">
          <div className="art-vibe-watermark">
            <span>VIBE</span>
            <span>CODING</span>
          </div>

          <svg viewBox="0 0 360 340" className="art-svg">
            {/* 正交金色 PCB 电路走线 */}
            <g stroke="var(--gold)" strokeOpacity="0.52" strokeWidth="1.5" fill="none">
              <path d="M26 92 H88 L112 116 H140" />
              <path d="M26 244 H82 L106 220 H134" />
              <path d="M334 102 H274 L250 126 H222" />
              <path d="M334 236 H276 L252 212 H224" />
              <path d="M180 28 V68" />
              <path d="M180 272 V314" />
            </g>
            {/* PCB 焊盘与节点 */}
            {[
              [26, 92],
              [26, 244],
              [334, 102],
              [334, 236],
              [180, 28],
              [180, 314],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="5.5" fill="var(--panel)" stroke="var(--gold)" strokeWidth="1.8" />
                <circle cx={cx} cy={cy} r="2" fill="var(--jade)" />
              </g>
            ))}

            {/* 戴斗笠的极简球形机器人轮廓 */}
            <g className="art-bot-float">
              {/* 底部悬浮微光阴影 */}
              <ellipse cx="180" cy="264" rx="52" ry="9" fill="var(--gold)" fillOpacity="0.16" />

              {/* 球形机身 */}
              <circle
                cx="180"
                cy="188"
                r="62"
                fill="var(--panel)"
                stroke="var(--gold)"
                strokeWidth="2.2"
              />
              {/* 暗色面罩屏幕 */}
              <rect
                x="136"
                y="164"
                width="88"
                height="42"
                rx="21"
                fill="#0b0d10"
                stroke="var(--line-strong)"
                strokeWidth="1.2"
              />
              {/* 发光双眼 */}
              <circle cx="163" cy="185" r="7" fill="var(--jade)" className="art-pulse-dot" />
              <circle cx="197" cy="185" r="7" fill="var(--jade)" className="art-pulse-dot" />
              {/* 微笑弧线 */}
              <path d="M174 195 Q180 201 186 195" fill="none" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" />

              {/* 经典竹编斗笠（圆锥笠帽 + 笠檐高光） */}
              <path
                d="M84 142 L180 86 L276 142 Q180 158 84 142 Z"
                fill="var(--panel-2)"
                stroke="var(--gold)"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M112 136 Q180 148 248 136"
                fill="none"
                stroke="var(--gold)"
                strokeOpacity="0.5"
                strokeWidth="1.2"
              />
              <line x1="180" y1="86" x2="142" y2="143" stroke="var(--gold)" strokeOpacity="0.34" strokeWidth="1" />
              <line x1="180" y1="86" x2="180" y2="147" stroke="var(--gold)" strokeOpacity="0.34" strokeWidth="1" />
              <line x1="180" y1="86" x2="218" y2="143" stroke="var(--gold)" strokeOpacity="0.34" strokeWidth="1" />
              <circle cx="180" cy="84" r="4" fill="var(--gold)" />
            </g>

            <text
              x="180"
              y="294"
              textAnchor="middle"
              fill="var(--gold)"
              fontSize="9.5"
              fontWeight="800"
              fontFamily="var(--font-mono)"
              letterSpacing="2.4"
            >
              ESP32-S3 · AI HARDWARE
            </text>
          </svg>
        </div>
      );
    }
  }
};

/**
 * 杂志艺术书双栏水墨封面页
 * 左侧：关卡印章、主标题、精炼导语、亮点标签与主行动按钮
 * 右侧：按课程主题定制的 SVG/CSS 视觉艺术主构件
 */
export const InkCoverSlide: React.FC<InkCoverSlideProps> = ({ data, onNext }) => {
  const [imgError, setImgError] = useState(false);
  const glow = data.bgTone ? TONE_GLOW[data.bgTone] : TONE_GLOW.obsidian;
  const motif = resolveCoverMotif(data);

  return (
    <section
      className="cover-stage cover-editorial-stage"
      style={{
        backgroundImage: `radial-gradient(circle at 76% 32%, ${glow}, transparent 56%)`,
      }}
    >
      {data.coverImage && !imgError && (
        <img
          src={data.coverImage}
          alt=""
          className="cover-bg-img"
          onError={() => setImgError(true)}
        />
      )}
      <div className="cover-scrim" aria-hidden="true" />

      <div className="cover-editorial-grid">
        <div className="cover-content">
          <div className="cover-stage-row">
            <span className="cover-num">{data.stageNum}</span>
            <span className="cover-tag">{data.stageTag}</span>
            {data.sealText && <span className="cover-seal">{data.sealText}</span>}
          </div>

          <AnimatedChars
            as="h1"
            className="cover-h1"
            text={data.headline}
            accentWord={data.accentWord}
          />

          {data.subtitle && (
            <p className="cover-lead">
              <RichText text={data.subtitle} />
            </p>
          )}

          {data.highlights.length > 0 && (
            <div className="cover-highlights">
              {data.highlights.map((item, idx) => (
                <span key={idx} className="cover-chip">
                  <RichText text={item} />
                </span>
              ))}
            </div>
          )}

          <button
            type="button"
            className="cover-cta"
            onClick={() => {
              soundEngine.playSlideTurn(true);
              onNext?.();
            }}
          >
            <span>{data.ctaText || '开始本关学习 →'}</span>
          </button>

          {data.tipBar && (
            <div className="sl-tip-bar" style={{ marginTop: 26, maxWidth: 640 }}>
              <RichText text={data.tipBar} />
            </div>
          )}
        </div>

        <div className="cover-art-col">
          <CoverCenterpieceArt motif={motif} />
        </div>
      </div>
    </section>
  );
};
