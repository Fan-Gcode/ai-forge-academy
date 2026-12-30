import { useState } from 'react';
import type { CodexModelsSlideData } from '../../engine/types';

export function CodexModelsSlide({ data }: { data: CodexModelsSlideData }) {
  const [selected, setSelected] = useState<string>();
  return (
    <section className="codex-models">
      <div className="sl-eyebrow">{data.eyebrow}</div>
      <h2 className="sl-headline">{data.headline}</h2>
      <div className="codex-model-grid">
        {data.models.map((model) => (
          <article key={model.name} className="codex-model" data-model={model.name} data-open={selected === model.name}>
            <div className="codex-model-art" style={{ backgroundImage: "url(./assets/visuals/codex-models.webp)" }}>
              <strong>{model.version}</strong>
              <span>{model.symbol}</span>
            </div>
            <div className="codex-model-body">
              <h3>{model.name}<small>{model.badge}</small></h3>
              <strong>{model.use}</strong>
              <button type="button" className="model-example" aria-expanded={selected === model.name}
                onClick={() => setSelected(selected === model.name ? undefined : model.name)}>
                {selected === model.name ? '收起' : '看例子'}
              </button>
              <p>{model.example}</p>
              <div className="codex-model-price">
                <span>标准 API 单价<small>以 Luna 为基准</small></span>
                <b>{model.ratio}×</b>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="codex-model-note">
        {data.tipBar}{' '}
        <a href="https://developers.openai.com/api/docs/pricing" target="_blank" rel="noreferrer">查看官方定价 ↗</a>
      </p>
    </section>
  );
}
