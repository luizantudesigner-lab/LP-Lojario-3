import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { VirtualCursor } from '../components/VirtualCursor';

export const HeroProduct: React.FC = () => {
  const [activeItem, setActiveItem] = useState<number>(1);
  const [typedText, setTypedText] = useState<string>('Por que minha margem caiu este mês?');
  const [isUserInteracting, setIsUserInteracting] = useState<boolean>(false);

  // Virtual cursor state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 48, y: 28 });
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorLabel, setCursorLabel] = useState<string | undefined>('Ruptura');

  const fullPrompt = 'Por que minha margem caiu este mês?';

  // Realistic human mouse simulation loop - perfectly stabilized
  useEffect(() => {
    if (isUserInteracting) return;

    let step = 0;
    const sequence = [
      { x: 50, y: 28, item: 1, label: 'Checar ruptura' },
      { x: 50, y: 46, item: 2, label: 'Capital parado' },
      { x: 50, y: 64, item: 3, label: 'Clientes inativos' },
      { x: 42, y: 84, item: 4, label: 'Perguntar à IA' },
    ];

    const runStep = () => {
      const target = sequence[step];

      // Move cursor
      setCursorPos({ x: target.x, y: target.y });
      setCursorLabel(target.label);

      // Click down
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setActiveItem(target.item);

          if (target.item === 4) {
            // Typewriter without changing container height
            let charIndex = 0;
            setTypedText('');
            const typeTimer = setInterval(() => {
              if (charIndex <= fullPrompt.length) {
                setTypedText(fullPrompt.slice(0, charIndex));
                charIndex++;
              } else {
                clearInterval(typeTimer);
              }
            }, 40);
          }
        }, 220);
      }, 650);

      step = (step + 1) % sequence.length;
    };

    runStep();
    const mainInterval = setInterval(runStep, 4500);

    return () => clearInterval(mainInterval);
  }, [isUserInteracting]);

  return (
    <div
      onMouseEnter={() => setIsUserInteracting(true)}
      onMouseLeave={() => setIsUserInteracting(false)}
      className="relative w-full max-w-4xl mx-auto mt-12 sm:mt-16 transition-all duration-700"
    >
      {/* Background Multi-Layered Soft Bloom & Light Beam */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[360px] bg-gradient-to-b from-[#1A8CFF]/30 via-[#087CFF]/20 to-transparent blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse-subtle"
        aria-hidden="true"
      />

      {/* Main Glass Window Container with FIXED STABLE HEIGHT to prevent any layout shift */}
      <div className="relative rounded-2xl sm:rounded-3xl liquid-glass border border-white/[0.14] shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Virtual Cursor Overlay */}
        <VirtualCursor
          x={cursorPos.x}
          y={cursorPos.y}
          isClicking={isClicking}
          isVisible={!isUserInteracting}
          label={cursorLabel}
        />

        {/* Subtle Window Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.015]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <div className="text-xs font-medium text-white/50 tracking-wider flex items-center gap-2">
            <span>LOJARIO PULSE</span>
            <span className="text-[10px] text-[#1A8CFF] bg-[#1A8CFF]/15 border border-[#1A8CFF]/30 px-2 py-0.5 rounded flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-ping" />
              <span>Simulação ativa</span>
            </span>
          </div>
          <div className="text-[11px] text-white/40 tabular-nums">
            09:42 · Ao vivo
          </div>
        </div>

        {/* Window Interior - Stable height container */}
        <div className="p-6 sm:p-9 space-y-5">
          {/* Greeting & Summary */}
          <div className="space-y-0.5">
            <div className="text-xs sm:text-sm text-white/50 font-normal">
              Bom dia, Ramon.
            </div>
            <h2 className="text-lg sm:text-2xl font-semibold tracking-tight text-white">
              3 pontos precisam da sua atenção hoje.
            </h2>
          </div>

          {/* 3 Actionable Priority Insights - Fixed uniform card heights */}
          <div className="space-y-3">
            {/* Item 01 - Ruptura Crítica */}
            <div
              onClick={() => {
                setIsUserInteracting(true);
                setActiveItem(1);
              }}
              className={`group cursor-pointer rounded-xl p-4 border transition-all duration-300 ${
                activeItem === 1
                  ? 'bg-white/[0.08] border-[#1A8CFF]/60 shadow-[0_4px_24px_rgba(26,140,255,0.18)] ring-1 ring-[#1A8CFF]/30'
                  : 'bg-white/[0.025] hover:bg-white/[0.045] border-white/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className={`text-xs font-mono transition-colors ${activeItem === 1 ? 'text-[#1A8CFF] font-bold' : 'text-white/40'}`}>
                    01
                  </span>
                  <div>
                    <div className="text-sm sm:text-base font-medium text-[#F7F8FA]">
                      3 produtos importantes podem acabar esta semana
                    </div>
                    <div className="text-xs text-white/50">
                      {activeItem === 1
                        ? 'Camiseta Pima (2 un restantes) · Calça Slim 40 (1 un) · Vestido Linho (0 un)'
                        : 'Risco de ruptura antes da reposição programada de sexta-feira'}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] text-white/40 uppercase tracking-wide">Em risco</div>
                  <div className="text-sm sm:text-base font-semibold text-[#EF4444] tabular-nums">
                    R$ 840
                  </div>
                </div>
              </div>
            </div>

            {/* Item 02 - Capital Parado */}
            <div
              onClick={() => {
                setIsUserInteracting(true);
                setActiveItem(2);
              }}
              className={`group cursor-pointer rounded-xl p-4 border transition-all duration-300 ${
                activeItem === 2
                  ? 'bg-white/[0.08] border-[#1A8CFF]/60 shadow-[0_4px_24px_rgba(26,140,255,0.18)] ring-1 ring-[#1A8CFF]/30'
                  : 'bg-white/[0.025] hover:bg-white/[0.045] border-white/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className={`text-xs font-mono transition-colors ${activeItem === 2 ? 'text-[#1A8CFF] font-bold' : 'text-white/40'}`}>
                    02
                  </span>
                  <div>
                    <div className="text-sm sm:text-base font-medium text-[#F7F8FA]">
                      R$ 2.840 estão parados em produtos com baixo giro
                    </div>
                    <div className="text-xs text-white/50">
                      {activeItem === 2
                        ? '6 itens sem saída há 45 dias · Sugestão: combo com produtos âncora'
                        : 'Capital parado gerando custo de oportunidade no estoque'}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[11px] text-amber-400/90 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded text-xs">
                    Liquidez
                  </span>
                </div>
              </div>
            </div>

            {/* Item 03 - Clientes em Risco */}
            <div
              onClick={() => {
                setIsUserInteracting(true);
                setActiveItem(3);
              }}
              className={`group cursor-pointer rounded-xl p-4 border transition-all duration-300 ${
                activeItem === 3
                  ? 'bg-white/[0.08] border-[#1A8CFF]/60 shadow-[0_4px_24px_rgba(26,140,255,0.18)] ring-1 ring-[#1A8CFF]/30'
                  : 'bg-white/[0.025] hover:bg-white/[0.045] border-white/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span className={`text-xs font-mono transition-colors ${activeItem === 3 ? 'text-[#1A8CFF] font-bold' : 'text-white/40'}`}>
                    03
                  </span>
                  <div>
                    <div className="text-sm sm:text-base font-medium text-[#F7F8FA]">
                      17 clientes importantes estão há mais tempo que o normal sem comprar
                    </div>
                    <div className="text-xs text-white/50">
                      {activeItem === 3
                        ? 'Intervalo de 67 dias sem compra · Pronto para campanha no WhatsApp'
                        : 'Intervalo médio de recompra ultrapassado em 22 dias'}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[10px] text-white/40 uppercase tracking-wide">Histórico</div>
                  <div className="text-sm sm:text-base font-semibold text-white/90 tabular-nums">
                    R$ 4.320
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Ask Lojario Embedded Preview Bar - Stable height */}
          <div
            onClick={() => {
              setIsUserInteracting(true);
              setActiveItem(4);
            }}
            className={`cursor-pointer rounded-xl p-4 border transition-all duration-300 ${
              activeItem === 4
                ? 'bg-white/[0.08] border-[#1A8CFF]/60 shadow-[0_4px_24px_rgba(26,140,255,0.18)] ring-1 ring-[#1A8CFF]/30'
                : 'bg-white/[0.035] hover:bg-white/[0.05] border-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5 text-xs text-white/50 mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#1A8CFF]" />
              <span className="tracking-wide uppercase font-medium text-white/70">
                Ask Lojario
              </span>
              <span className="text-white/30">·</span>
              <span className="text-white/40">Pergunta em análise</span>
            </div>

            <div className="text-sm sm:text-base font-medium text-white flex items-center">
              <span>“{typedText}</span>
              {typedText.length < fullPrompt.length && (
                <span className="inline-block w-1.5 h-4 ml-0.5 bg-[#1A8CFF] animate-caret" />
              )}
              <span>”</span>
            </div>

            <div className="mt-2 text-xs text-white/60 leading-relaxed truncate">
              Vendas subiram <span className="text-white font-medium">+10,8%</span>, mas margem recuou <span className="text-[#EF4444] font-medium">-3,6%</span> por salto em descontos no checkout de 8% para 17%.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
