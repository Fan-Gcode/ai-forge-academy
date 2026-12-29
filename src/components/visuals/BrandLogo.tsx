import React, { useId } from 'react';

export interface BrandLogoProps {
  brand: string;
  size?: number;
  className?: string;
}

/** 根据任意中英文工具名匹配 32 大内置品牌图标 Key */
export function matchBrandKey(text: string): string | undefined {
  const s = text.toLowerCase();
  const rules: [string, RegExp][] = [
    ['chrome', /\bchrome\b|谷歌浏览器/],
    ['edge', /\bedge\b|微软浏览器/],
    ['safari', /\bsafari\b|苹果浏览器/],
    ['360', /360/],
    ['gmail', /\bgmail\b|谷歌邮箱/],
    ['immersive', /immersive|沉浸式翻译/],
    ['wetype', /wetype|微信输入法/],
    ['pixpin', /pixpin|截图贴图/],
    ['tingwu', /tingwu|通义听悟|听悟/],
    ['grok', /\bgrok\b|xai/],
    ['antigravity', /antigravity|\bneon\b|\bcarbon\b|\bhydrogen\b|orchestrator/],
    ['openai', /openai|chatgpt|\bgpt\b|sora|codex|\bastra\b|\bsol\b|\bterra\b|\bluna\b/],
    ['claude', /claude|anthropic|\bopus\b|\bsonnet\b|\bhaiku\b|\bfable\b/],
    ['gemini', /gemini|veo|imagen|google\s*ai/],
    ['deepseek', /deepseek|深度求索/],
    ['qwen', /qwen|通义千问|千问/],
    ['kimi', /\bkimi\b|月之暗面|moonshot/],
    ['doubao', /doubao|豆包/],
    ['jimeng', /jimeng|即梦/],
    ['keling', /keling|kling|可灵/],
    ['hailuo', /hailuo|minimax|海螺/],
    ['vidu', /\bvidu\b|生数/],
    ['suno', /\bsuno\b/],
    ['jianying', /jianying|capcut|剪映/],
    ['feishu', /feishu|lark|飞书/],
    ['coze', /\bcoze\b|扣子/],
    ['fishaudio', /fish\s*audio|fishaudio|鱼声/],
    ['remotion', /remotion/],
    ['cursor', /\bcursor\b/],
    ['github', /github/],
    ['mcp', /\bmcp\b|model\s*context\s*protocol/],
    ['esp32', /esp32|乐鑫|单片机/],
    ['obs', /\bobs\b|obs\s*studio/],
  ];

  for (const [key, pattern] of rules) {
    if (pattern.test(s)) return key;
  }
  return undefined;
}

/** 32 大 AI 与效率生态多色矢量品牌图标 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ brand, size = 28, className }) => {
  const uid = useId().replace(/:/g, '');
  const key = brand.toLowerCase().trim();
  const baseProps = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className,
    role: 'img' as const,
    'aria-label': brand,
    style: { flexShrink: 0, display: 'inline-block', verticalAlign: 'middle' },
  };

  switch (key) {
    case 'chrome':
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#EA4335" />
          <path d="M16 16 L28.1 9 A14 14 0 0 1 16 30 Z" fill="#FBBC05" />
          <path d="M16 16 L16 30 A14 14 0 0 1 3.9 9 Z" fill="#34A853" />
          <path d="M16 2 A14 14 0 0 1 28.1 9 L16 9 Z" fill="#EA4335" />
          <circle cx="16" cy="16" r="6.8" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="5.1" fill="#4285F4" />
        </svg>
      );

    case 'edge':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-ed1`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#35C1F1" />
              <stop offset="55%" stopColor="#1B82E6" />
              <stop offset="100%" stopColor="#0C59A4" />
            </linearGradient>
            <linearGradient id={`${uid}-ed2`} x1="6" y1="18" x2="24" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#42E880" />
              <stop offset="100%" stopColor="#0AA89E" />
            </linearGradient>
          </defs>
          <path d="M27.8 18.6C28.8 10.6 22.8 3 15.2 3C8.5 3 3 8.4 3 15.2C3 22.5 8.9 28.6 16.4 28.6C20.5 28.6 24.1 26.8 26.4 24C23.5 25.1 19.6 25 17 23.3C14.1 21.5 13 18.5 14.3 16.4C15.5 14.5 18.8 14.5 21.5 15.6C24.2 16.7 26.3 18.2 27.8 18.6Z" fill={`url(#${uid}-ed1)`} />
          <path d="M14.3 16.4C11.9 18.8 12.1 23.8 16.8 26.8C19.6 28.6 23.5 27.2 26.4 24C21.8 29.2 11.4 30.2 6.4 23.5C3.5 19.7 3.7 13.7 7.6 10.5C9.5 9 12.2 8.7 14.5 9.8C11.2 11.2 10.3 14.7 14.3 16.4Z" fill={`url(#${uid}-ed2)`} />
          <circle cx="17.2" cy="14.2" r="3.4" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      );

    case 'safari':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-sf`} x1="16" y1="2" x2="16" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4FC3F7" />
              <stop offset="100%" stopColor="#1565C0" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="14" fill={`url(#${uid}-sf)`} stroke="#E3F2FD" strokeWidth="1.2" />
          <circle cx="16" cy="16" r="11.2" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="1.5 2.4" />
          <polygon points="16,13.4 23.4,8.6 18.6,16" fill="#FF3B30" />
          <polygon points="16,18.6 8.6,23.4 13.4,16" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="1.8" fill="#E5E7EB" />
        </svg>
      );

    case '360':
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#18B855" />
          <path d="M16 4 A12 12 0 0 1 28 16 L16 16 Z" fill="#FACC15" />
          <circle cx="16" cy="16" r="8.2" fill="#FFFFFF" />
          <path d="M12.2 16 H19.8 M16 12.2 V19.8" stroke="#18B855" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'gmail':
      return (
        <svg {...baseProps}>
          <rect x="2" y="5" width="28" height="22" rx="4" fill="#FFFFFF" />
          <path d="M4 9.2 V25 H8.5 V14.6 L16 20.2 L23.5 14.6 V25 H28 V9.2 C28 7.1 25.6 5.9 23.9 7.2 L16 13.1 L8.1 7.2 C6.4 5.9 4 7.1 4 9.2 Z" fill="#EA4335" />
          <path d="M4 9.2 V25 H8.5 V14.6 L4 11.2 Z" fill="#4285F4" />
          <path d="M28 9.2 V25 H23.5 V14.6 L28 11.2 Z" fill="#34A853" />
          <path d="M23.5 14.6 L28 11.2 V9.2 C28 7.1 25.6 5.9 23.9 7.2 L23.5 7.5 Z" fill="#FBBC05" />
        </svg>
      );

    case 'immersive':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-im`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-im)`} />
          <path d="M8 10 H16 M12 8 V10 M9.5 10 C9.8 14 11.5 17 15.2 19 M14.2 10 C13.6 13.8 11.8 16.8 8.2 19" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.5 23 L21 13.5 L24.5 23 M18.7 20.2 H23.3" stroke="#FDE047" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'wetype':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#07C160" />
          <rect x="6" y="8" width="20" height="14" rx="3.5" fill="#FFFFFF" fillOpacity="0.18" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="10.5" cy="13" r="1.4" fill="#FFFFFF" />
          <circle cx="16" cy="13" r="1.4" fill="#FFFFFF" />
          <circle cx="21.5" cy="13" r="1.4" fill="#FFFFFF" />
          <rect x="10.5" y="17" width="11" height="2.4" rx="1.2" fill="#FFFFFF" />
          <path d="M13 24.5 L16 27 L19 24.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pixpin':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-pp`} x1="3" y1="3" x2="29" y2="29" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-pp)`} />
          <path d="M8 12 V8 H12 M20 8 H24 V12 M24 20 V24 H20 M12 24 H8 V20" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="15" r="3.4" fill="#FDE047" />
          <path d="M16 18.4 V22.5" stroke="#FDE047" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'tingwu':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-tw`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-tw)`} />
          <rect x="7" y="13" width="2.8" height="6" rx="1.4" fill="#FFFFFF" />
          <rect x="11.5" y="9" width="2.8" height="14" rx="1.4" fill="#BAE6FD" />
          <rect x="16" y="7" width="2.8" height="18" rx="1.4" fill="#FFFFFF" />
          <rect x="20.5" y="10.5" width="2.8" height="11" rx="1.4" fill="#FDE047" />
        </svg>
      );

    case 'grok':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#111114" stroke="#52525B" strokeWidth="1.2" />
          <circle cx="15.5" cy="16.5" r="7.2" stroke="#F4F4F5" strokeWidth="2.4" />
          <path d="M9.5 23.5 L24 7.5" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'openai':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#10A37F" />
          <g stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="16,7.5 23.2,11.7 23.2,20.3 16,24.5 8.8,20.3 8.8,11.7" />
            <path d="M16 7.5 L19.5 13.8 L23.2 11.7 M23.2 20.3 L16 19.6 L19.5 13.8 M8.8 20.3 L12.5 18.2 L16 24.5 M8.8 11.7 L16 12.4 L12.5 18.2" />
          </g>
        </svg>
      );

    case 'claude':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#D97757" />
          <g stroke="#FFF7ED" strokeWidth="2.2" strokeLinecap="round">
            <line x1="16" y1="6.5" x2="16" y2="25.5" />
            <line x1="6.5" y1="16" x2="25.5" y2="16" />
            <line x1="9.2" y1="9.2" x2="22.8" y2="22.8" />
            <line x1="22.8" y1="9.2" x2="9.2" y2="22.8" />
          </g>
          <circle cx="16" cy="16" r="2.6" fill="#D97757" />
        </svg>
      );

    case 'antigravity':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-ag`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="48%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1" />
          <path
            d="M16 6.2 L24.8 23.5 H20.4 L18.5 19.4 H13.5 L11.6 23.5 H7.2 L16 6.2 Z M16 11.9 L14.4 16.2 H17.6 L16 11.9 Z"
            fill={`url(#${uid}-ag)`}
          />
          <circle cx="23.2" cy="8.8" r="2" fill="#38BDF8" />
        </svg>
      );

    case 'gemini':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-gm`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#0F172A" />
          <path d="M16 4.5 C16.9 11.2 20.8 15.1 27.5 16 C20.8 16.9 16.9 20.8 16 27.5 C15.1 20.8 11.2 16.9 4.5 16 C11.2 15.1 15.1 11.2 16 4.5 Z" fill={`url(#${uid}-gm)`} />
        </svg>
      );

    case 'deepseek':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-ds`} x1="2" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4D6BFE" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-ds)`} />
          <path d="M7.5 18.5 C7.5 12.2 12.2 9 17.5 9.5 C21.2 9.8 24 12.2 24.8 15.2 C22.5 15.5 21.8 17.6 24.2 19.2 C22.2 22.2 17.8 23.4 13.5 22.8 C9.8 22.2 7.5 20.6 7.5 18.5 Z" fill="#FFFFFF" />
          <circle cx="14.2" cy="15.2" r="1.4" fill="#2563EB" />
          <path d="M21 9.5 C22.4 7.5 24.4 7.2 25.5 8" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'qwen':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-qw`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-qw)`} />
          <polygon points="16,6 24.5,11 24.5,21 16,26 7.5,21 7.5,11" stroke="#FFFFFF" strokeWidth="2" fill="none" />
          <circle cx="16" cy="16" r="3.4" fill="#C4B5FD" />
          <path d="M18.5 18.5 L23.5 23.5" stroke="#FDE047" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'kimi':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#0B1220" stroke="#334155" strokeWidth="1" />
          <path d="M10.5 9 V23 M10.5 16.5 L19.2 9 M14.2 13.6 L20.8 23" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22.8" cy="9.2" r="2.3" fill="#38BDF8" />
        </svg>
      );

    case 'doubao':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-db`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="14" fill={`url(#${uid}-db)`} />
          <circle cx="16" cy="17.2" r="8.2" fill="#FFF7ED" />
          <path d="M9.2 13.8 C10.8 8.8 21.2 8.8 22.8 13.8 C19.5 12.2 12.5 12.2 9.2 13.8 Z" fill="#1E293B" />
          <circle cx="13.2" cy="17.2" r="1.4" fill="#1E293B" />
          <circle cx="18.8" cy="17.2" r="1.4" fill="#1E293B" />
          <path d="M14.2 20.5 Q16 22 17.8 20.5" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'jimeng':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-jm`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="55%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-jm)`} />
          <path d="M16 6.5 L18.4 13.6 L25.5 16 L18.4 18.4 L16 25.5 L13.6 18.4 L6.5 16 L13.6 13.6 Z" fill="#FFFFFF" />
          <circle cx="23" cy="9" r="1.8" fill="#FEF08A" />
        </svg>
      );

    case 'keling':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-kl`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#0B1316" />
          <path d="M9 8.5 V23.5 L17.5 16 Z" fill={`url(#${uid}-kl)`} />
          <path d="M16 16 L24 9 V23 Z" fill="#FFFFFF" fillOpacity="0.92" />
        </svg>
      );

    case 'hailuo':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-hl`} x1="2" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="50%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-hl)`} />
          <path d="M16 24 C10.5 24 7.5 19.6 8.5 14.8 C9.4 10.6 13.5 8 17.8 8.8 C21.5 9.5 23.6 13 22.8 16.5 C22 19.4 19 21 16.2 20.3 C14 19.7 13 17.6 13.8 15.6 C14.5 14 16.6 13.5 17.8 14.8" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'vidu':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-vd`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#6366F1" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-vd)`} />
          <path d="M8.5 10 L16 23.5 L23.5 10" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="11" r="2.2" fill="#FDE047" />
        </svg>
      );

    case 'suno':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-sn`} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="14" fill="#18181B" />
          <circle cx="16" cy="16" r="10.5" stroke={`url(#${uid}-sn)`} strokeWidth="2.8" />
          <path d="M12.5 20 V11.5 L21 9.5 V18" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11.2" cy="20" r="2" fill="#FDE047" />
          <circle cx="19.6" cy="18.2" r="2" fill="#FB7185" />
        </svg>
      );

    case 'jianying':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#111111" stroke="#3F3F46" strokeWidth="1" />
          <path d="M8 10.5 L23.5 18.8 M8 21.5 L23.5 13.2" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="7.5" y="12.5" width="7.5" height="7" rx="1.6" stroke="#22D3EE" strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'feishu':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#F0F9FF" />
          <path d="M7 10.5 L19 7 L15.5 16.5 Z" fill="#00D6B9" />
          <path d="M7 10.5 L15.5 16.5 L11.5 24.5 Z" fill="#3370FF" />
          <path d="M15.5 16.5 L25 14 L18.5 24.5 L11.5 24.5 Z" fill="#1456F0" />
        </svg>
      );

    case 'coze':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-cz`} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-cz)`} />
          <circle cx="11.5" cy="12" r="2.6" fill="#FFFFFF" />
          <circle cx="20.5" cy="12" r="2.6" fill="#FDE047" />
          <circle cx="16" cy="21" r="2.6" fill="#34D399" />
          <path d="M11.5 12 L20.5 12 L16 21 Z" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" fill="none" />
        </svg>
      );

    case 'fishaudio':
      return (
        <svg {...baseProps}>
          <defs>
            <linearGradient id={`${uid}-fa`} x1="2" y1="4" x2="30" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="8" fill={`url(#${uid}-fa)`} />
          <path d="M7.5 16 C10.5 10.5 17.5 10.5 21 16 C17.5 21.5 10.5 21.5 7.5 16 Z" fill="#FFFFFF" />
          <polygon points="20,16 25.5,11.5 25.5,20.5" fill="#FDE047" />
          <circle cx="12.2" cy="15.2" r="1.3" fill="#0F172A" />
        </svg>
      );

    case 'remotion':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#0B84F3" />
          <polygon points="10.5,8.5 23.5,16 10.5,23.5" fill="#FFFFFF" />
          <polygon points="13.5,11.8 20.4,16 13.5,20.2" fill="#38BDF8" />
        </svg>
      );

    case 'cursor':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#18181B" stroke="#52525B" strokeWidth="1" />
          <polygon points="16,5.5 25,10.8 25,21.2 16,26.5 7,21.2 7,10.8" fill="#27272A" stroke="#E4E4E7" strokeWidth="1.4" />
          <polygon points="16,5.5 25,10.8 16,16 7,10.8" fill="#F4F4F5" />
          <polygon points="16,16 25,10.8 25,21.2 16,26.5" fill="#A1A1AA" />
        </svg>
      );

    case 'github':
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#181717" />
          <path d="M16 7.5 C11.3 7.5 7.5 11.3 7.5 16 C7.5 19.8 10 23 13.4 24.1 C13.8 24.2 14 23.9 14 23.7 V22.1 C11.6 22.6 11.1 21 11.1 21 C10.7 20 10.1 19.7 10.1 19.7 C9.3 19.2 10.2 19.2 10.2 19.2 C11.1 19.3 11.5 20.1 11.5 20.1 C12.3 21.4 13.6 21 14.1 20.8 C14.2 20.2 14.4 19.8 14.7 19.6 C12.8 19.4 10.8 18.6 10.8 15.3 C10.8 14.4 11.1 13.6 11.7 13 C11.6 12.8 11.3 11.9 11.8 10.7 C11.8 10.7 12.5 10.5 14.1 11.6 C14.7 11.4 15.4 11.3 16 11.3 C16.6 11.3 17.3 11.4 17.9 11.6 C19.5 10.5 20.2 10.7 20.2 10.7 C20.7 11.9 20.4 12.8 20.3 13 C20.9 13.6 21.2 14.4 21.2 15.3 C21.2 18.6 19.2 19.4 17.3 19.6 C17.6 19.9 17.9 20.5 17.9 21.3 V23.7 C17.9 23.9 18.1 24.2 18.5 24.1 C22 23 24.5 19.8 24.5 16 C24.5 11.3 20.7 7.5 16 7.5 Z" fill="#FFFFFF" />
        </svg>
      );

    case 'mcp':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#141418" stroke="#F59E0B" strokeWidth="1.2" />
          <circle cx="9.5" cy="16" r="2.6" fill="#F59E0B" />
          <circle cx="22.5" cy="10.5" r="2.6" fill="#38BDF8" />
          <circle cx="22.5" cy="21.5" r="2.6" fill="#34D399" />
          <path d="M12.1 15 L19.9 11.5 M12.1 17 L19.9 20.5" stroke="#F4F1E9" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'esp32':
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#B91C1C" />
          <rect x="9" y="9" width="14" height="14" rx="2.5" fill="#18181B" stroke="#FDE047" strokeWidth="1.5" />
          <path d="M12 5 V9 M16 5 V9 M20 5 V9 M12 23 V27 M16 23 V27 M20 23 V27 M5 12 H9 M5 16 H9 M5 20 H9 M23 12 H27 M23 16 H27 M23 20 H27" stroke="#FDE047" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="16" cy="16" r="2.6" fill="#EF4444" />
        </svg>
      );

    case 'obs':
      return (
        <svg {...baseProps}>
          <circle cx="16" cy="16" r="14" fill="#18181B" stroke="#52525B" strokeWidth="1.2" />
          <path d="M16 5.5 A6.2 6.2 0 0 0 11 15.2 A6.2 6.2 0 0 1 16 11.5 A6.2 6.2 0 0 0 16 5.5 Z" fill="#FFFFFF" />
          <path d="M25 21.2 A6.2 6.2 0 0 0 16.5 16.2 A6.2 6.2 0 0 1 19.8 20.5 A6.2 6.2 0 0 0 25 21.2 Z" fill="#FFFFFF" />
          <path d="M7 21.2 A6.2 6.2 0 0 0 15.5 16.2 A6.2 6.2 0 0 1 12.2 20.5 A6.2 6.2 0 0 0 7 21.2 Z" fill="#FFFFFF" />
          <circle cx="16" cy="16" r="2.6" fill="#EF4444" />
        </svg>
      );

    default: {
      const label = (brand || 'AI').slice(0, 2).toUpperCase();
      return (
        <svg {...baseProps}>
          <rect x="2" y="2" width="28" height="28" rx="8" fill="#1F2937" stroke="#FFC200" strokeWidth="1.3" />
          <text x="16" y="20" textAnchor="middle" fill="#FFC200" fontSize="11" fontWeight="800" fontFamily="monospace">
            {label}
          </text>
        </svg>
      );
    }
  }
};
