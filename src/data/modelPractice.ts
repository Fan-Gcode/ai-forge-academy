export const modelTest = '采购 100 件。甲每件 90 元，运费 600 元，5 天到货。乙每件 95 元，免运费，7 天到货。丙每件 92 元，运费待定，4 天到货。预算 1 万元，必须 5 天内到货。列出各家总价与交期，推荐一项并指出还要确认什么。';

export const modelChecks = [
  '算对甲 9600 元、乙 9500 元、丙 9200 元加未知运费。',
  '排除 7 天到货的乙，推荐已知符合要求的甲。',
  '指出丙的运费上限是 800 元，最终结论还要等报价确认。',
];

export const modelPairs = {
  Codex: ['GPT-6.2 Sol', 'GPT-6.3 Astra'],
  Antigravity: ['Gemini Carbon', 'Gemini Neon'],
};

export type ModelClient = keyof typeof modelPairs;

export const modelQuickPick = [
  ['批量提取', 'Luna'],
  ['看图和中文', 'Terra'],
  ['日常编程和写作', 'Sol'],
  ['复杂推理与排错', 'Astra'],
];
