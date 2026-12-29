import React, { useState } from 'react';
import type { Practice } from '../../data/practice';
import type { SlideData } from '../../engine/types';
import { showToast } from '../../engine/toast';
import { RichText } from '../chrome/RichText';
import { PracticeAudio } from './PracticeAudio';
import { PracticeImage } from './PracticeImage';

const waveform = [22, 46, 28, 54, 38, 66, 47, 50, 72, 39, 60, 44, 24, 54, 35, 66, 54, 75, 44, 60, 38, 58, 31, 20];

function PracticeWave({ compare }: { compare: boolean }) {
  return (
    <div className="practice-wave" aria-label={compare ? '原版与候选波形对照示意' : '从 00:12 到 00:17 的波形选区示意'}>
      <div className="practice-wave-scale"><span>00:10</span><span>00:12</span><span>00:17</span><span>00:19</span></div>
      {(compare ? ['原版', '候选'] : ['选区']).map((label, row) => (
        <div key={label} className="practice-wave-row">
          <small>{label}</small>
          <div className="practice-wave-track" aria-hidden="true">
            {waveform.map((height, i) => (
              <i key={i} className={i >= 5 && i < 19 ? 'is-selected' : undefined}
                style={{ '--wave-height': `${row && i >= 5 && i < 19 ? height * 0.77 + i % 4 * 9 : height}%` } as React.CSSProperties} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

interface PracticeSlideProps {
  slide: SlideData;
  practice: Practice;
  stepIndex: number;
  onSelectStep: (index: number) => void;
  children?: React.ReactNode;
}

export function PracticeSlide({ slide, practice, stepIndex, onSelectStep, children }: PracticeSlideProps) {
  const routeKey = `ai-forge-route:${slide.id}`;
  const [routeIndex, setRouteIndex] = useState(() => {
    try {
      const saved = Number(window.sessionStorage.getItem(routeKey));
      return Number.isInteger(saved) && saved >= 0 && saved < (practice.routes?.length ?? 0) ? saved : 0;
    } catch {
      return 0;
    }
  });
  const route = practice.routes?.[routeIndex];
  const step = (stepIndex === 0 ? route?.firstStep : undefined) ?? practice.steps[stepIndex] ?? practice.steps[0];
  const source = route?.source ?? practice.source;
  const copyText = step.copy;
  const landmarks = step.path.split(' → ');

  function selectRoute(index: number) {
    setRouteIndex(index);
    onSelectStep(0);
    try {
      window.sessionStorage.setItem(routeKey, String(index));
    } catch {
      // 切换仍可在当前页面正常使用。
    }
  }

  async function copyExample() {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      showToast('已复制练习内容');
    } catch {
      showToast('复制未成功，可以选中示例文字手动复制', 'info');
    }
  }

  return (
    <section className="practice-slide" aria-labelledby="practice-title">
      <header>
        <h2 id="practice-title">{practice.title ?? slide.slideTitle}</h2>
        <p>{practice.scenario}</p>
      </header>

      {practice.routes && (
        <div className="practice-route" role="group" aria-label="选择跟练客户端">
          {practice.routes.map((option, index) => (
            <button key={option.label} type="button" aria-pressed={index === routeIndex}
              onClick={() => selectRoute(index)}>{option.label}</button>
          ))}
        </div>
      )}

      <div className="practice-steps" role="group" aria-label="跟做步骤">
        {practice.steps.map(({ label }, index) => (
          <button type="button" key={index} aria-current={index === stepIndex ? 'step' : undefined}
            onClick={() => onSelectStep(index)}>
            <span>{index + 1}</span> {label}
          </button>
        ))}
      </div>

      <div className="practice-work" aria-live="polite">
        <div className="practice-action">
          <h3>{step.label}</h3>
          <p><RichText text={step.action} /></p>
          {step.recover && (
            <details className="practice-recover">
              <summary>卡住时</summary>
              <p>{step.recover}</p>
            </details>
          )}
          {copyText && (
            <details className="practice-copy">
              <summary>查看可复制示例</summary>
              <pre>{copyText}</pre>
              <button type="button" onClick={copyExample}>复制示例</button>
            </details>
          )}
        </div>
        <div className="practice-location">
          <h3>操作位置</h3>
          <ol aria-label="操作路径">
            {landmarks.map((landmark, index) => (
              <li key={index} data-target={index === landmarks.length - 1 || undefined}>{landmark}</li>
            ))}
          </ol>
          {step.image && <PracticeImage key={step.image.src} image={step.image} />}
          {step.visual && (
            <div className="practice-visual" aria-label={step.visual.kind}>
              <div className="practice-visual-heading"><strong>{step.visual.title}</strong><small>{step.visual.kind}</small></div>
              {step.visual.wave && <PracticeWave compare={step.visual.wave === 'comparison'} />}
              <dl>
                {step.visual.rows.map((row) => (
                  <div key={row.label} data-focus={row.focus || undefined}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          <p className="practice-result"><strong>完成时应看到</strong> <RichText text={step.result} /></p>
        </div>
      </div>

      {(practice.files || source) && (
        <div className="practice-resources">
          {practice.files?.map((file) => <a key={file.path} href={file.path} download>{file.label}</a>)}
          {source && <a href={source} target="_blank" rel="noreferrer">{practice.sourceLabel ?? '查看官方操作说明'} ↗</a>}
        </div>
      )}
      {practice.audio && (slide.id === 'c6b-04' || slide.id === 'c6b-09'
        ? <PracticeAudio src={practice.audio} suggested={step.clip} cue={step.cue} />
        : <audio className="practice-audio" controls preload="none" src={practice.audio} aria-label="练习原音" />)}
      {children}
    </section>
  );
}
