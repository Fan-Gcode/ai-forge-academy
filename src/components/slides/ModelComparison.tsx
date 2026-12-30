import { useEffect, useState } from 'react';
import { modelChecks, modelPairs, modelTest, type ModelClient } from '../../data/modelPractice';
import { showToast } from '../../engine/toast';

interface Trial {
  model: string;
  seconds: string;
  checks: boolean[];
  notes: string;
}

type TrialPair = [Trial, Trial];

function loadTrials(client: ModelClient): TrialPair {
  const models = modelPairs[client];
  const empty = (model: string): Trial => ({ model, seconds: '', checks: [false, false, false], notes: '' });
  const defaults: TrialPair = [empty(models[0]), empty(models[1])];
  try {
    const saved = window.localStorage.getItem(`ai-forge-model-trials-${client}`);
    if (!saved) return defaults;
    const records = JSON.parse(saved) as TrialPair;
    if (client === 'Antigravity' && records[0]?.model === models[1] && records[1]?.model === models[0]) {
      return [records[1], records[0]];
    }
    return records;
  } catch {
    return defaults;
  }
}

function TrialFields({ trial, index, onChange }: { trial: Trial; index: number; onChange: (trial: Trial) => void }) {
  const points = trial.checks.filter(Boolean).length;
  return (
    <fieldset>
      <legend>{index === 0 ? '日常模型' : '旗舰模型'}</legend>
      <label>型号<input value={trial.model} onChange={(e) => onChange({ ...trial, model: e.target.value })} /></label>
      <label>用时（秒）<input type="number" min="0" inputMode="decimal" value={trial.seconds}
        onChange={(e) => onChange({ ...trial, seconds: e.target.value })} /></label>
      <output aria-label="得分">{points} / 3 分</output>
      <div className="model-trial-checks">
        {modelChecks.map((check, i) => (
          <label key={check}>
            <input type="checkbox" checked={trial.checks[i]}
              onChange={(e) => onChange({ ...trial, checks: trial.checks.map((value, at) => at === i ? e.target.checked : value) })} />
            <span>{check}</span>
          </label>
        ))}
      </div>
      <label>漏项或备注<textarea rows={2} value={trial.notes} onChange={(e) => onChange({ ...trial, notes: e.target.value })} /></label>
    </fieldset>
  );
}

export function ModelComparison({ client: selectedClient }: { client?: ModelClient }) {
  const [client, setClient] = useState<ModelClient>(() => {
    try {
      return selectedClient ?? (window.localStorage.getItem('ai-forge-model-trial-client') === 'Antigravity' ? 'Antigravity' : 'Codex');
    } catch {
      return selectedClient ?? 'Codex';
    }
  });
  return (
    <section className="model-trials" aria-label="同题选模记录">
      <h3>同题选模记录</h3>
      {!selectedClient && (
        <div className="practice-route" role="group" aria-label="选择对比客户端">
          {(['Codex', 'Antigravity'] as const).map((name) => (
            <button key={name} type="button" aria-pressed={client === name} onClick={() => setClient(name)}>{name}</button>
          ))}
        </div>
      )}
      <ModelTrials key={client} client={client} />
    </section>
  );
}

function ModelTrials({ client }: { client: ModelClient }) {
  const [trials, setTrials] = useState(() => loadTrials(client));
  useEffect(() => {
    try {
      window.localStorage.setItem(`ai-forge-model-trials-${client}`, JSON.stringify(trials));
      window.localStorage.setItem('ai-forge-model-trial-client', client);
    } catch {
      // 表单仍可在当前页面填写。
    }
  }, [client, trials]);

  async function copyQuestion() {
    try {
      await navigator.clipboard.writeText(modelTest);
      showToast('已复制报价题');
    } catch {
      showToast('可选中文字手动复制', 'info');
    }
  }

  return (
    <>
      <p>{modelTest}</p>
      <button className="model-trial-copy" type="button" onClick={copyQuestion}>复制报价题</button>
      <p>按答复勾选得分项。两款都满分时比较用时。</p>
      <div className="model-trial-grid">
        <TrialFields index={0} trial={trials[0]} onChange={(trial) => setTrials((prev) => [trial, prev[1]])} />
        <TrialFields index={1} trial={trials[1]} onChange={(trial) => setTrials((prev) => [prev[0], trial])} />
      </div>
    </>
  );
}
