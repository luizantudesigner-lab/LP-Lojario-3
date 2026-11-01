import React, { useRef, useState } from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  enableMouseGlow?: boolean;
  onClick?: () => void;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  className = '',
  enableMouseGlow = true,
  onClick,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableMouseGlow || !panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition(null);
  };

  return (
    <div
      ref={panelRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative rounded-2xl liquid-glass overflow-hidden ${className}`}
    >
      {/* Specular Radial Glow following cursor */}
      {enableMouseGlow && mousePosition && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-0 opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(26, 140, 255, 0.08), transparent 60%)`,
          }}
          aria-hidden="true"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
