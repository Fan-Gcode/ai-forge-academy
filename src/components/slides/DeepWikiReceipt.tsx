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
    <section className="effort-demo mcp-receipt" aria-label="免安装网页体验真实 MCP 调用">
      <h3>零门槛体验：点一下看真实 MCP 服务如何返回数据</h3>
      <p>手机和电脑免安装直接可试！点击下方按钮，网页会按标准 MCP 协议向免登录的公开知识库（DeepWiki）发起一次真实只读查询并展示返回结果。</p>
      <button type="button" className="model-trial-copy" onClick={run} disabled={status === 'loading'}>
        {status === 'loading' ? '正在通过 MCP 协议连接…' : '点我发起一次真实 MCP 查询'}
      </button>
      <div role="status" aria-live="polite">
        {status === 'error' && <p>{result} <a href="#c2/c2-20">去看看免插件的轻巧方法</a></p>}
        {status === 'done' && (
          <>
            <p><strong>连接成功 ✓</strong> · 已从远程 MCP 服务取回结构化目录</p>
            <pre>{result}</pre>
          </>
        )}
      </div>
    </section>
  );
}
