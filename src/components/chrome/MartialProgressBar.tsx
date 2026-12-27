import React from 'react';

export interface MartialProgressBarProps {
  current: number;
  total: number;
  railCollapsed: boolean;
}

/**
 * 底部朱红鎏金进度条，附带随进度疾行的极简剪影小人
 */
export const MartialProgressBar: React.FC<MartialProgressBarProps> = ({
  current,
  total,
  railCollapsed,
}) => {
  const pct =
    total <= 1 ? 100 : Math.min(100, Math.max(0, (current / (total - 1)) * 100));

  return (
    <div
      className={`martial-progress ${railCollapsed ? 'is-full' : ''}`}
      aria-hidden="true"
    >
      <div className="martial-progress-track">
        <div
          className="martial-progress-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div
        className="martial-runner"
        style={{ left: `clamp(10px, ${pct}%, calc(100% - 10px))` }}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <circle cx="15.5" cy="4.2" r="2.1" />
          <path d="M12.6 8.1l-3.4 2.1a1 1 0 0 0 .95 1.76l2.45-1.1-.8 3.25-3.2 2.95a1.1 1.1 0 1 0 1.48 1.62l3.48-3.22 2.25 1.72.88 3.65a1.1 1.1 0 1 0 2.14-.52l-1.08-4.46a1.1 1.1 0 0 0-.42-.62l-2.06-1.56.92-3.32 1.72 1.24a1 1 0 0 0 1.38-.23l1.36-1.92a1 1 0 1 0-1.63-1.15l-.84 1.18-2.66-1.9a1.8 1.8 0 0 0-2.52.23z" />
        </svg>
      </div>
    </div>
  );
};
