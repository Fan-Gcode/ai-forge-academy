import React, { useRef } from 'react';
import type { Practice } from '../../data/practice';
import type { SlideData } from '../../engine/types';
import { showToast } from '../../engine/toast';
import { RichText } from '../chrome/RichText';

interface PracticeSlideProps {
  slide: SlideData;
  practice: Practice;
  stepIndex: number;
  onSelectStep: (index: number) => void;
  children?: React.ReactNode;
}

export function PracticeSlide({ slide, practice, stepIndex, onSelectStep, children }: PracticeSlideProps) {
  const step = practice.steps[stepIndex] ?? practice.steps[0];
  const copyText = step.copy;
  const mark = step.image?.mark;
  const zoomDialog = useRef<HTMLDialogElement>(null);
  const renderImage = () => step.image && (
    <span className="practice-image-frame">
      <img src={step.image.src} alt={step.image.alt} />
      {mark && <span className="practice-image-mark" aria-hidden="true"
        style={{ left: `${mark[0]}%`, top: `${mark[1]}%`, width: `${mark[2]}%`, height: `${mark[3]}%` }} />}
    </span>
  );
  const landmarks = step.path.split(' → ');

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
          {step.image && (
            <figure className="practice-image">
              <button type="button" className="practice-zoom-trigger"
                aria-label="放大查看操作截图" onClick={() => zoomDialog.current?.showModal()}>
                {renderImage()}
              </button>
              <figcaption>{step.image.alt}</figcaption>
            </figure>
          )}
          <p className="practice-result"><strong>完成时应看到</strong> <RichText text={step.result} /></p>
        </div>
      </div>

      {(practice.files || practice.source) && (
        <div className="practice-resources">
          {practice.files?.map((file) => <a key={file.path} href={file.path} download>{file.label}</a>)}
          {practice.source && <a href={practice.source} target="_blank" rel="noreferrer">查看官方操作说明 ↗</a>}
        </div>
      )}
      {practice.audio && <audio className="practice-audio" controls preload="none" src={practice.audio} aria-label="练习原音" />}
      {children}
      {step.image && (
        <dialog ref={zoomDialog} className="practice-zoom" aria-label="操作截图"
          onKeyDown={(event) => event.stopPropagation()}>
          <button type="button" className="practice-close" onClick={() => zoomDialog.current?.close()}>关闭截图</button>
          {renderImage()}
          <p>{step.image.alt}</p>
        </dialog>
      )}
    </section>
  );
}
