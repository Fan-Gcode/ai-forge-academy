import { useState } from 'react';
import { modelTest, type ModelClient } from '../../data/modelPractice';

const examples = [
  { answer: '甲 9600 元，乙 9500 元，丙至少 9200 元。乙的交期不符。', note: '算出了总价，缺少推荐和丙的运费上限。' },
  { answer: '甲 9600 元、5 天，推荐甲。乙 9500 元、7 天，排除。丙 9200 元另加运费、4 天，需进一步确认。', note: '给出了可执行的建议，还可以算出丙的运费上限。' },
  { answer: '甲 9600 元、5 天，推荐甲。乙 9500 元、7 天，排除。丙 9200 元加运费、4 天，运费 ≤ 800 元才符合预算。', note: '三个评分项齐全，仍需向丙确认最终报价。' },
  { answer: '推荐已知达标的甲（9600 元、5 天）。排除乙（9500 元、7 天）。丙 4 天到货，运费 ≤ 800 元才达标，运费低于 400 元才比甲便宜。', note: '补充了改变推荐的条件。' },
];

const settings = {
  Codex: {
    model: 'GPT‑6.3 Astra',
    labels: ['Light', 'Medium', 'Pro'],
    outputs: [0, 1, 3],
    detail: '桌面端官方示例。Plus 显示 Light、Medium，Pro 示例还显示 Pro。API 固定推理强度另用 low、medium、high、xhigh、max。',
  },
  Antigravity: {
    model: 'Gemini Neon',
    labels: ['Low', 'Medium', 'High', 'Extra'],
    outputs: [0, 1, 2, 3],
    detail: 'Gemini Neon 的四档思考强度。其他模型和套餐以实际菜单为准。',
  },
};

export function EffortDemo({ client }: { client: ModelClient }) {
  const { model, labels, outputs, detail } = settings[client];
  const key = `ai-forge-effort-${client}`;
  const [index, setIndex] = useState(() => {
    try {
      const saved = Number(window.sessionStorage.getItem(key) ?? '1');
      return Number.isInteger(saved) && saved >= 0 && saved < labels.length ? saved : 1;
    } catch {
      return 1;
    }
  });
  const example = examples[outputs[index]];

  function select(next: number) {
    setIndex(next);
    try {
      window.sessionStorage.setItem(key, String(next));
    } catch {
      // 继续在当前页面演示。
    }
  }

  return (
    <section className="effort-demo" aria-label="同题调档演示">
      <h3>{client} · {model} · {labels[index]}</h3>
      <input type="range" min={0} max={labels.length - 1} step={1} value={index}
        aria-label="思考强度" aria-valuetext={labels[index]} onChange={(event) => select(event.target.valueAsNumber)} />
      <div className="effort-levels">
        {labels.map((label, i) => (
          <button key={label} type="button" aria-pressed={index === i} onClick={() => select(i)}>{label}</button>
        ))}
      </div>
      <p className="effort-fixed-question"><strong>固定题目</strong> {modelTest}</p>
      <dl aria-live="polite">
        <div><dt>答复示例</dt><dd>{example.answer}</dd></div>
        <div><dt>核对结果</dt><dd>{example.note}</dd></div>
      </dl>
      <p>{detail} 示例用于练习核对答复。实际耗时和得分可填在同题选模记录里。</p>
    </section>
  );
}
