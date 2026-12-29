/**
 * 全局轻量人性化反馈提示（Toast）事件总线
 * 任何组件调用 showToast 即可在屏幕底部中央弹出温和、不打断阅读的即时回馈胶囊
 */

export interface ToastPayload {
  message: string;
  tone?: 'success' | 'info';
}

const TOAST_EVENT = 'ai-forge-toast';

export function showToast(message: string, tone: 'success' | 'info' = 'success'): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<ToastPayload>(TOAST_EVENT, {
      detail: { message, tone },
    }),
  );
}

export function subscribeToast(handler: (payload: ToastPayload) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: Event) => {
    const custom = e as CustomEvent<ToastPayload>;
    if (custom.detail?.message) {
      handler(custom.detail);
    }
  };
  window.addEventListener(TOAST_EVENT, listener);
  return () => window.removeEventListener(TOAST_EVENT, listener);
}
