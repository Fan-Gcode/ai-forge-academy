import { useState } from 'react';

const endpoint = 'https://mcp.deepwiki.com/mcp';
const repository = 'reactjs/react.dev';
const tool = 'read_wiki_structure';
const protocolVersion = '2025-03-26';

interface RpcResponse {
  id?: number;
  error?: unknown;
  result?: {
    isError?: boolean;
    content?: Array<{ type: string; text?: string }>;
  };
}

function parseResponse(text: string, contentType: string, id: number): RpcResponse {
  if (!contentType.includes('text/event-stream')) return JSON.parse(text) as RpcResponse;
  const frames = text.split(/\r?\n\r?\n/);
  for (const frame of frames) {
    const data = frame.split(/\r?\n/).filter((line) => line.startsWith('data:'))
      .map((line) => line.slice(5).trimStart()).join('\n');
    if (data) {
      const response = JSON.parse(data) as RpcResponse;
      if (response.id === id) return response;
    }
  }
  throw new Error('DeepWiki 未返回本次查询的结果。');
}

async function callDeepWiki() {
  const signal = AbortSignal.timeout(18000);
  const response = await fetch(endpoint, {
    method: 'POST',
    credentials: 'omit',
    signal,
    headers: {
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json',
      'MCP-Protocol-Version': protocolVersion,
    },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'tools/call',
      params: { name: tool, arguments: { repoName: repository } },
    }),
  });
  if (!response.ok) throw new Error(`服务返回 HTTP ${response.status}，可以重试或用下一页的公开文档练习。`);
  const rpc = parseResponse(await response.text(), response.headers.get('Content-Type') ?? '', 1);
  const text = rpc.result?.content?.find((item) => item.type === 'text')?.text;
  if (rpc.error || rpc.result?.isError || !text) {
    throw new Error('服务没有返回目录，可以重试或用下一页的公开文档练习。');
  }
  return text.trim().split(/\r?\n/).slice(0, 14).join('\n');
}

export function DeepWikiReceipt() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [result, setResult] = useState('');

  async function run() {
    setStatus('loading');
    setResult('');
    try {
      setResult(await callDeepWiki());
      setStatus('done');
    } catch (error) {
      const message = error instanceof Error && error.message.includes('练习')
        ? error.message : '连接未完成。请检查网络后重试，或用下一页的公开文档练习。';
      setResult(message);
      setStatus('error');
    }
  }

  return (
    <section className="effort-demo mcp-receipt" aria-label="DeepWiki 公开仓库实测">
      <h3>在网页上查一次公开仓库</h3>
      <p>电脑和手机都可用。只发送仓库名 reactjs/react.dev。回执验证 DeepWiki 服务，桌面连接请按下方步骤在 Codex 确认。</p>
      <button type="button" className="model-trial-copy" onClick={run} disabled={status === 'loading'}>
        {status === 'loading' ? '正在查询…' : '查询公开目录'}
      </button>
      <div role="status" aria-live="polite">
        {status === 'error' && <p>{result} <a href="#c2/c2-20">打开公开文档练习</a></p>}
        {status === 'done' && (
          <>
            <p><strong>查询成功</strong> · DeepWiki / {tool} · {repository}</p>
            <pre>{result}</pre>
          </>
        )}
      </div>
    </section>
  );
}
