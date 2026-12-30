import { useState } from 'react';

const levels = [
  { label: '轻度', task: '从报价单里提取三家公司的总价。', check: '先核对金额和单位。', time: '较短', usage: '较少' },
  { label: '中', task: '比较三份报价，列出费用差异。', check: '逐项对照税费、运费和服务期。', time: '适中', usage: '中等' },
  { label: '高', task: '预算 1 万元，哪家能在 5 天内交货？', check: '同时核算总价和交期，指出未知条件。', time: '较长', usage: '较多' },
  { label: '极高', task: '按采购 50 件和 200 件分别算总价。', check: '复核阶梯折扣和临界采购量。', time: '更长', usage: '更多' },
  { label: '最高', task: '复查三份合同，找出会改变推荐的隐藏条款。', check: '逐条引用原文，列出反例和待确认事项。', time: '最长', usage: '最高' },
];

export function EffortDemo() {
  const [index, setIndex] = useState(1);
  const level = levels[index];
  return (
    <section className="effort-demo" aria-label="同一模型的思考强度演示">
      <h3>GPT‑6.3 Astra · {level.label}</h3>
      <input type="range" min={0} max={levels.length - 1} step={1} value={index}
        aria-label="思考强度" aria-valuetext={level.label} onChange={(event) => setIndex(event.target.valueAsNumber)} />
      <div className="effort-levels">
        {levels.map((item, i) => (
          <button key={item.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>{item.label}</button>
        ))}
      </div>
      <dl aria-live="polite">
        <div><dt>试着问</dt><dd>{level.task}</dd></div>
        <div><dt>验收</dt><dd>{level.check}</dd></div>
        <div><dt>等待时间</dt><dd>{level.time}</dd></div>
        <div><dt>用量</dt><dd>{level.usage}</dd></div>
      </dl>
      <p>这里演示相对变化。实际等待和用量取决于任务和服务状态。桌面端可选档位随套餐变化，先用当前可见的默认档。</p>
    </section>
  );
}
