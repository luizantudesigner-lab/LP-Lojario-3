import React from 'react';

interface VirtualCursorProps {
  x: number; // percentage or px
  y: number; // percentage or px
  isClicking: boolean;
  isVisible?: boolean;
  label?: string;
}

export const VirtualCursor: React.FC<VirtualCursorProps> = ({
  x,
  y,
  isClicking,
  isVisible = true,
  label,
}) => {
  if (!isVisible) return null;

  return (
    <div
      className="absolute pointer-events-none z-30 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-3px, -3px)',
      }}
    >
      {/* Click ripple wave */}
      {isClicking && (
        <span
          className="absolute -top-3 -left-3 w-8 h-8 rounded-full border border-[#1A8CFF] bg-[#1A8CFF]/20 animate-ping pointer-events-none"
          style={{ animationDuration: '600ms' }}
        />
      )}

      {/* SVG Native Mouse Cursor */}
      <div
        className={`transition-transform duration-150 origin-top-left ${
          isClicking ? 'scale-[0.82]' : 'scale-100 hover:scale-105'
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]"
        >
          <path
            d="M4.5 2.5V19.8L9.2 15.1H15.9L4.5 2.5Z"
            fill="#FFFFFF"
            stroke="#05070B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        {label && (
          <div className="absolute left-4 top-4 px-2 py-0.5 rounded-full bg-[#1A8CFF] text-[10px] font-medium text-white shadow-lg whitespace-nowrap animate-fade-in">
            {label}
          </div>
        )}
      </div>
    </div>
  );
};
