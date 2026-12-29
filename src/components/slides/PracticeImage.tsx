import { useLayoutEffect, useRef, useState } from 'react';

export interface PracticeImageData {
  src: string;
  alt: string;
  mark?: [number, number, number, number];
}

export function PracticeImage({ image }: { image: PracticeImageData }) {
  const [zoom, setZoom] = useState(1);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const enlarged = useRef<HTMLImageElement>(null);
  const mark = image.mark;

  function centerMark() {
    const panel = viewport.current;
    const photo = enlarged.current;
    if (!panel || !photo || !dialog.current?.open) return;
    const x = mark ? (mark[0] + mark[2] / 2) / 100 : 0.5;
    const y = mark ? (mark[1] + mark[3] / 2) / 100 : 0.5;
    panel.scrollTo({
      left: photo.clientWidth * x - panel.clientWidth / 2,
      top: photo.clientHeight * y - panel.clientHeight / 2,
    });
  }

  useLayoutEffect(() => {
    centerMark();
  }, [zoom, image]);

  function openImage() {
    dialog.current?.showModal();
    setZoom(mark ? 2 : 1);
    requestAnimationFrame(centerMark);
  }

  const renderMark = () => mark && (
    <span className="practice-image-mark" aria-hidden="true"
      style={{ left: `${mark[0]}%`, top: `${mark[1]}%`, width: `${mark[2]}%`, height: `${mark[3]}%` }} />
  );

  return (
    <figure className="practice-image">
      <button type="button" className="practice-zoom-trigger" aria-label="放大查看操作截图" onClick={openImage}>
        <span className="practice-image-frame">
          <img src={image.src} alt={image.alt} />
          {renderMark()}
        </span>
      </button>
      <figcaption>{image.alt}</figcaption>
      <dialog ref={dialog} className="practice-zoom" aria-label="操作截图"
        onKeyDown={(event) => event.stopPropagation()}>
        <div className="practice-zoom-tools" role="group" aria-label="截图缩放">
          <button type="button" onClick={() => setZoom(1)} aria-pressed={zoom === 1}>全图</button>
          <button type="button" onClick={() => { setZoom(2); centerMark(); }}>看标注</button>
          <button type="button" aria-label="缩小截图" disabled={zoom <= 1} onClick={() => setZoom(Math.max(1, zoom - 1))}>−</button>
          <output aria-live="polite">{zoom * 100}%</output>
          <button type="button" aria-label="放大截图" disabled={zoom >= 4} onClick={() => setZoom(Math.min(4, zoom + 1))}>+</button>
          <button type="button" onClick={() => dialog.current?.close()}>关闭截图</button>
        </div>
        <div ref={viewport} className="practice-zoom-viewport" tabIndex={0} aria-label="截图，可滚动查看局部">
          <span className="practice-zoom-image" style={{ width: `${zoom * 100}%` }}>
            <img ref={enlarged} src={image.src} alt={image.alt} onLoad={centerMark} />
            {renderMark()}
          </span>
        </div>
        <p>{image.alt}</p>
      </dialog>
    </figure>
  );
}
