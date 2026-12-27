#!/bin/bash
cd "$(dirname "$0")"
echo "正在启动 AI 实战工坊（9 门原创交互课件）..."
(sleep 2 && open "http://127.0.0.1:5173/") &
npm run dev -- --port 5173 --host 127.0.0.1
