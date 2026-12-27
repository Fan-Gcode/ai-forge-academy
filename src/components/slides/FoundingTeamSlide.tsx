import React from 'react';
import type { FoundingTeamSlideData } from '../../engine/types';
import { AnimatedChars } from '../chrome/AnimatedChars';
import { PortraitFrame } from '../chrome/PortraitFrame';

export interface FoundingTeamSlideProps {
  data: FoundingTeamSlideData;
}

/**
 * 关键人物群像卡片页
 * 使用 PortraitFrame 渲染真实照片，并附带角色标签与演进轨迹
 */
export const FoundingTeamSlide: React.FC<FoundingTeamSlideProps> = ({ data }) => {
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
        {data.subtitle && <p className="sl-subtitle">{data.subtitle}</p>}
      </header>

      <div className="team-grid">
        {data.members.map((member, idx) => (
          <article key={idx} className="team-card">
            <PortraitFrame src={member.photo} name={member.name} />
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 6,
                  flexWrap: 'wrap',
                  marginBottom: 4,
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontSize: 16.5,
                    fontWeight: 800,
                    color: 'var(--paper)',
                  }}
                >
                  {member.name}
                </h3>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '2px 7px',
                    borderRadius: 4,
                    background: 'var(--gold-soft)',
                    color: 'var(--gold)',
                  }}
                >
                  {member.role}
                </span>
              </div>
              <p
                style={{
                  margin: '6px 0 0',
                  fontSize: 13,
                  lineHeight: 1.55,
                  color: 'var(--paper-soft)',
                }}
              >
                {member.tagline}
              </p>
            </div>
            <div
              style={{
                marginTop: 'auto',
                paddingTop: 8,
                borderTop: '1px dashed var(--line)',
                fontSize: 12,
                lineHeight: 1.5,
                color: 'var(--mute)',
              }}
            >
              {member.trajectory}
            </div>
          </article>
        ))}
      </div>

      {data.tipBar && <div className="sl-tip-bar">{data.tipBar}</div>}
    </section>
  );
};
