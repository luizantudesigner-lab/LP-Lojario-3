import React from 'react';

interface WindowFrameProps {
  title?: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  title,
  badge,
  children,
  className = '',
}) => {
  return (
    <div
      className={`rounded-2xl liquid-glass overflow-hidden border border-white/10 shadow-[0_24px_50px_-15px_rgba(0,0,0,0.85)] ${className}`}
    >
      {/* Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-white/[0.02] select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        </div>
        {title && (
          <div className="text-xs font-medium text-white/50 tracking-wide flex items-center gap-2">
            <span>{title}</span>
            {badge && (
              <span className="text-[10px] text-white/40 border border-white/10 px-1.5 py-0.5 rounded">
                {badge}
              </span>
            )}
          </div>
        )}
        <div className="w-10" />
      </div>

      {/* Window Body */}
      <div className="p-5 sm:p-7">{children}</div>
    </div>
  );
};
