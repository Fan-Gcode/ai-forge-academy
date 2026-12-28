import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { FlowDiagramSlideData } from '../../engine/types';
import { soundEngine } from '../../engine/sound';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { RichText } from '../chrome/RichText';
import { BrandLogo } from '../visuals/BrandLogo';

export interface FlowDiagramSlideProps {
  data: FlowDiagramSlideData;
}

/**
 * 可视化系统架构流向图页
 * 桌面端横向流水线 + 发光 SVG 流向箭头与协议标签，移动端自动切换垂直流水线；
 * 点击任意节点高亮联动并在底部放大展示架构细节栏
 */
export const FlowDiagramSlide: React.FC<FlowDiagramSlideProps> = ({ data }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    setActiveIdx(0);
  }, [data.id]);

  const nodes = data.nodes;
  const safeIdx = Math.min(activeIdx, Math.max(0, nodes.length - 1));
  const activeNode = nodes[safeIdx];

  // 自动兼容两种协议标注习惯：挂在出发节点或挂在目标节点
  const useIncomingProtocol =
    nodes.length > 1 &&
    !nodes[0]?.protocol &&
    nodes.slice(1).some((n) => Boolean(n.protocol));

  const selectNode = (idx: number) => {
    if (idx < 0 || idx >= nodes.length) return;
    if (idx !== activeIdx) {
      soundEngine.playClick();
      setActiveIdx(idx);
    }
  };

  return (
    <section>
      <header className="sl-head">
        {data.eyebrow && <div className="sl-eyebrow">{data.eyebrow}</div>}
        <AnimatedChars
          as="h2"
          className="sl-headline"
          text={data.headline}
          accentWord={data.accentWord}
        />
        {data.subtitle && (
          <p className="sl-subtitle">
            <RichText text={data.subtitle} />
          </p>
        )}
      </header>

      <div className="flow-stage">
        <div
          className="flow-pipeline"
          role="tablist"
          aria-label="系统架构流程节点"
        >
          {nodes.map((node, idx) => {
            const isActive = idx === safeIdx;
            const isPassed = idx < safeIdx;
            const isLast = idx === nodes.length - 1;
            const connectorProtocol = !isLast
              ? useIncomingProtocol
                ? nodes[idx + 1]?.protocol
                : node.protocol
              : undefined;
            const connectorActive = idx === safeIdx || idx === safeIdx - 1;

            return (
              <React.Fragment key={idx}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`flow-node-card ${isActive ? 'is-active' : ''} ${
                    isPassed ? 'is-passed' : ''
                  }`}
                  onClick={() => selectNode(idx)}
                >
                  <div className="flow-node-top">
                    <span className="flow-node-num">{node.num}</span>
                    {node.badge && (
                      <span className="flow-node-badge">{node.badge}</span>
                    )}
                    {node.brandKey && (
                      <span className="flow-node-brand">
                        <BrandLogo brand={node.brandKey} size={22} />
                      </span>
                    )}
                  </div>

                  <div className="flow-node-title">{node.title}</div>
                  <div className="flow-node-role">
                    <RichText text={node.role} />
                  </div>

                  {isLast && !useIncomingProtocol && node.protocol && (
                    <div className="flow-node-tail-proto">{node.protocol}</div>
                  )}
                </button>

                {!isLast && (
                  <div
                    className={`flow-connector ${connectorActive ? 'is-lit' : ''}`}
                    aria-hidden="true"
                  >
                    {connectorProtocol && (
                      <span className="flow-proto-label">
                        {connectorProtocol}
                      </span>
                    )}

                    {/* 桌面端横向发光箭头 */}
                    <svg
                      className="flow-arrow-h"
                      viewBox="0 0 64 24"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <line
                        x1="2"
                        y1="12"
                        x2="52"
                        y2="12"
                        className="flow-arrow-track"
                      />
                      <line
                        x1="2"
                        y1="12"
                        x2="52"
                        y2="12"
                        className="flow-arrow-pulse"
                      />
                      <path
                        d="M47 6 L57 12 L47 18"
                        className="flow-arrow-head"
                      />
                    </svg>

                    {/* 移动端纵向发光箭头 */}
                    <svg
                      className="flow-arrow-v"
                      viewBox="0 0 24 44"
                      fill="none"
                    >
                      <line
                        x1="12"
                        y1="2"
                        x2="12"
                        y2="34"
                        className="flow-arrow-track"
                      />
                      <line
                        x1="12"
                        y1="2"
                        x2="12"
                        y2="34"
                        className="flow-arrow-pulse"
                      />
                      <path
                        d="M6 29 L12 39 L18 29"
                        className="flow-arrow-head"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* 底部架构细节放大解析栏 */}
        {activeNode && (
          <div className="flow-detail-bar" role="tabpanel">
            <div className="flow-detail-head">
              <div className="flow-detail-identity">
                <span className="flow-detail-step">
                  NODE {activeNode.num}
                </span>
                {activeNode.brandKey && (
                  <BrandLogo brand={activeNode.brandKey} size={26} />
                )}
                <h3 className="flow-detail-title">{activeNode.title}</h3>
                {activeNode.badge && (
                  <span className="flow-detail-badge">{activeNode.badge}</span>
                )}
                {activeNode.protocol && (
                  <span className="flow-detail-proto">
                    协议 · {activeNode.protocol}
                  </span>
                )}
              </div>

              <div className="flow-detail-nav">
                <button
                  type="button"
                  className="flow-step-btn"
                  disabled={safeIdx === 0}
                  onClick={() => selectNode(safeIdx - 1)}
                  aria-label="上一节点"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="flow-step-idx">
                  {safeIdx + 1} / {nodes.length}
                </span>
                <button
                  type="button"
                  className="flow-step-btn"
                  disabled={safeIdx === nodes.length - 1}
                  onClick={() => selectNode(safeIdx + 1)}
                  aria-label="下一节点"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            <div className="flow-detail-role">
              <RichText text={activeNode.role} />
            </div>

            <p className="flow-detail-body">
              <RichText text={activeNode.detail} />
            </p>
          </div>
        )}

        {data.summaryNote && (
          <div className="flow-summary-note">
            <strong className="flow-summary-kicker">架构总览</strong>
            <span>
              <RichText text={data.summaryNote} />
            </span>
          </div>
        )}
      </div>

      {data.tipBar && (
        <div className="sl-tip-bar">
          <RichText text={data.tipBar} />
        </div>
      )}
    </section>
  );
};
