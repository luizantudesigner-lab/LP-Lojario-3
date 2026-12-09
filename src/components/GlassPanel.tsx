import React, { useRef } from 'react';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  enableMouseGlow?: boolean;
  onClick?: () => void;
}

/**
 * Painel de vidro com "spotlight" estilo Raycast:
 * - brilho suave no interior seguindo o cursor
 * - a borda acende só perto do cursor (máscara radial na borda)
 * A posição é escrita direto em CSS vars no elemento — sem setState,
 * então mover o mouse não re-renderiza o conteúdo.
 */
export const GlassPanel: React.FC<GlassPanelProps> = ({
  children,
  className = '',
  enableMouseGlow = true,
  onClick,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!enableMouseGlow || !el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onClick={onClick}
      className={`group/spot relative rounded-2xl liquid-glass overflow-hidden ${enableMouseGlow ? 'spotlight' : ''} ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
};
