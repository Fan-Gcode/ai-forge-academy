import { useState } from 'react';
import { showToast } from '../../engine/toast';
import { modelTest, type ModelClient } from '../../data/modelPractice';

const directQuestion = '请直接心算并用文字回答，不执行任何命令，不使用工具。' + modelTest;

type EffortModel = 'Codex' | 'Neon' | 'Carbon';

const settings: Record<EffortModel, {
  model: string;
  labels: string[];
  commands: Record<string, string>;
  sampleNotes: Record<string, string>;
  detail: string;
}> = {
  Codex: {
    model: 'GPT‑6.3 Astra',
    labels: ['Light', 'Medium', 'Pro'],
    commands: {
      Light: 'codex exec --ephemeral --sandbox read-only --model gpt-6.3-astra --effort low',
      Medium: 'codex exec --ephemeral --sandbox read-only --model gpt-6.3-astra --effort medium',
    },
    sampleNotes: {
      Light: '确认甲的 5 天交期，并指出丙运费低于 400 元时比甲便宜。',
      Medium: '额外列出不含运费的商品小计，并指出丙运费不超过 400 元时总价不高于甲。',
    },
    detail: 'Codex 桌面选模器中固定 GPT-6.3 Astra。官方示例中，Plus 显示 Light、Medium，Pro 套餐另外显示 Pro。示例里 Light 对应 CLI 的 low，Medium 对应 medium。',
  },
  Neon: {
    model: 'Gemini Neon',
    labels: ['Low', 'Medium', 'High', 'Extra'],
    commands: {
      Low: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-neon-low --print',
      Medium: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-neon-medium --print',
      High: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-neon-high --print',
      Extra: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-neon-xhigh --print',
    },
    sampleNotes: {
      Low: '提示核对运费是否包括送货上门、装卸，并确认到货的起算日。',
      Extra: '整理成报价与交期对照表，指出甲是当前唯一已确认满足预算及交期的方案。',
    },
    detail: 'Antigravity 的模型菜单选 Gemini Neon，强度选 Low、Medium、High 或 Extra。CLI 模型名中的 xhigh 对应 Extra。',
  },
  Carbon: {
    model: 'Gemini Carbon',
    labels: ['Low', 'Medium', 'High'],
    commands: {
      Low: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-carbon-low --print',
      Medium: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-carbon-medium --print',
      High: 'agy --no-server --sandbox --disable-slash-commands --model gemini-4-carbon-high --print',
    },
    sampleNotes: {
      Low: '把丙的运费分成低于 400 元、400 至 800 元、高于 800 元三种情况。',
      High: '另说明丙运费恰好 400 元时，价格与甲持平，交期提前一天。',
    },
    detail: 'Carbon 用于复杂推理和复核。当前 Antigravity 菜单示例提供 Low、Medium、High。CLI 对应 gemini-4-carbon-low、medium、high。',
  },
};

export function EffortDemo({ client }: { client: ModelClient }) {
  const [gemini, setGemini] = useState<'Neon' | 'Carbon'>(() => {
    try {
      return window.sessionStorage.getItem('ai-forge-effort-gemini-model') === 'Carbon' ? 'Carbon' : 'Neon';
    } catch {
      return 'Neon';
    }
  });
  const selected = client === 'Codex' ? 'Codex' : gemini;

  function chooseGemini(model: 'Neon' | 'Carbon') {
    setGemini(model);
    try {
      window.sessionStorage.setItem('ai-forge-effort-gemini-model', model);
    } catch {
      // 在当前页面仍可切换模型。
    }
  }

  return (
    <section className="effort-demo" aria-label="同题调档演示">
      {client === 'Antigravity' && (
        <div className="practice-route" role="group" aria-label="调档演示模型">
          <button type="button" aria-pressed={gemini === 'Neon'} onClick={() => chooseGemini('Neon')}>Neon · 日常主力</button>
          <button type="button" aria-pressed={gemini === 'Carbon'} onClick={() => chooseGemini('Carbon')}>Carbon · 复杂推理</button>
        </div>
      )}
      <EffortPanel key={selected} client={client} selected={selected} />
    </section>
  );
}

function EffortPanel({ client, selected }: { client: ModelClient; selected: EffortModel }) {
  const { model, labels, commands, sampleNotes, detail } = settings[selected];
  const key = selected === 'Carbon' ? 'ai-forge-effort-Antigravity-Carbon' : `ai-forge-effort-${client}`;
  const [index, setIndex] = useState(() => {
    try {
      const saved = Number(window.sessionStorage.getItem(key) ?? '1');
      return Number.isInteger(saved) && saved >= 0 && saved < labels.length ? saved : 1;
    } catch {
      return 1;
    }
  });
  const label = labels[index];
  const sample = sampleNotes[label];
  const command = commands[label] ? `${commands[label]} '${directQuestion}'` : undefined;

  async function copyCommand() {
    if (!command) return;
    try {
      await navigator.clipboard.writeText(command);
      showToast('已复制当前档位的终端命令');
    } catch {
      showToast('可选中命令手动复制', 'info');
    }
  }

  function select(next: number) {
    setIndex(next);
    try {
      window.sessionStorage.setItem(key, String(next));
    } catch {
      // 继续在当前页面演示。
    }
  }

  return (
    <>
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
        <div><dt>实测结果</dt><dd>{sample ? '3 / 3 分。推荐甲，排除乙，丙的运费上限为 800 元。' : '此档位可按下方方法自行试跑。'}</dd></div>
        {sample && <div><dt>回答特点</dt><dd>{sample}</dd></div>}
      </dl>
      <p>{detail}</p>
      <p>{selected === 'Codex' ? '本次 Light 和 Medium 都得 3 分。' : selected === 'Neon' ? '本次 Low 和 Extra 都得 3 分。' : '本次 Low 和 High 都得 3 分。'} 用你收到的答复核对评分项，记录得分和用时。</p>
      {command && (
        <details className="practice-copy effort-command">
          <summary>用终端复现这一档</summary>
          <pre>{command}</pre>
          <button type="button" onClick={copyCommand}>复制当前档位命令</button>
        </details>
      )}
    </>
  );
}
