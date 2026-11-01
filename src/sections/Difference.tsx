import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { VirtualCursor } from '../components/VirtualCursor';

export const Difference: React.FC = () => {
  const [activeSide, setActiveSide] = useState<'traditional' | 'lojario'>('lojario');
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 75, y: 35 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  // Autonomous cursor gliding between traditional and Lojario
  useEffect(() => {
    if (isPaused) return;

    let step = 0;
    const positions = [
      { x: 25, y: 40, side: 'traditional' as const, label: 'Dado bruto' },
      { x: 75, y: 40, side: 'lojario' as const, label: 'Ação ativa' },
    ];

    const timer = setInterval(() => {
      step = (step + 1) % positions.length;
      const target = positions[step];

      setCursorPos({ x: target.x, y: target.y });

      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setActiveSide(target.side);
        }, 200);
      }, 600);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="diferencial" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              O DIFERENCIAL
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Dados não administram uma loja.{' '}
              <span className="text-white/60 font-normal">
                Decisões administram.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              A maioria dos sistemas mostra números passivos na tela. A Lojario ajuda você a entender o que eles significam e exatamente o que fazer em seguida.
            </p>
          </div>
        </ScrollReveal>

        {/* Visual Process Flow Indicator */}
        <ScrollReveal delay={100}>
          <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-white/40 tracking-wider uppercase overflow-x-auto pb-2">
            <span className="text-white/60">01. Dado</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5] text-white/30 shrink-0" />
            <span className="text-white/60">02. Significado</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5] text-white/30 shrink-0" />
            <span className="text-[#1A8CFF]">03. Ação recomendada</span>
          </div>
        </ScrollReveal>

        {/* Comparison Grid with Virtual Cursor and locked uniform heights */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8"
        >
          {/* Virtual Cursor */}
          <VirtualCursor
            x={cursorPos.x}
            y={cursorPos.y}
            isClicking={isClicking}
            isVisible={!isPaused}
            label={activeSide === 'traditional' ? 'Passivo' : 'Diagnóstico'}
          />

          {/* Left: Traditional System - Locked min-height */}
          <ScrollReveal delay={150}>
            <div
              onClick={() => {
                setIsPaused(true);
                setActiveSide('traditional');
              }}
              className={`h-full min-h-[380px] rounded-2xl p-6 sm:p-8 border transition-all duration-300 flex flex-col justify-between ${
                activeSide === 'traditional'
                  ? 'bg-white/[0.04] border-white/20'
                  : 'bg-white/[0.015] border-white/[0.06] opacity-75'
              }`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                  <span className="text-xs uppercase tracking-wider text-white/40 font-medium">
                    Sistemas tradicionais
                  </span>
                  <span className="text-xs text-white/30">Relatório passivo</span>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="text-xs text-white/40 mb-1">Faturamento bruto</div>
                    <div className="text-2xl sm:text-3xl font-medium tracking-tight text-white/80">
                      <AnimatedNumber value={24380} prefix="R$ " />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/[0.04]">
                    <div>
                      <div className="text-xs text-white/40 mb-1">Margem média</div>
                      <div className="text-lg sm:text-xl font-medium text-white/70">
                        <AnimatedNumber value={21.4} decimals={1} suffix="%" />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-white/40 mb-1">Estoque cadastrado</div>
                      <div className="text-lg sm:text-xl font-medium text-white/70">
                        <AnimatedNumber value={1429} suffix=" itens" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.06] text-xs text-white/40 leading-relaxed">
                O sistema mostra o total do mês. Descobrir se isso é bom, se a margem caiu ou o que fazer agora continua sendo uma tarefa sua no final da noite.
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Lojario - Locked min-height */}
          <ScrollReveal delay={250}>
            <div
              onClick={() => {
                setIsPaused(true);
                setActiveSide('lojario');
              }}
              className="h-full"
            >
              <GlassPanel
                className={`h-full min-h-[380px] p-6 sm:p-8 space-y-6 flex flex-col justify-between transition-all duration-300 ${
                  activeSide === 'lojario'
                    ? 'border-[#1A8CFF]/50 shadow-[0_20px_50px_-15px_rgba(26,140,255,0.2)] ring-1 ring-[#1A8CFF]/30'
                    : 'border-white/10'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <span className="text-xs uppercase tracking-wider text-[#1A8CFF] font-semibold">
                      Lojario
                    </span>
                    <span className="text-xs text-emerald-400/90 font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span>Diagnóstico ativo</span>
                    </span>
                  </div>

                  <div>
                    <div className="text-xs text-white/50 mb-1">Diagnóstico imediato</div>
                    <div className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                      Sua margem líquida caiu <span className="text-[#EF4444] font-bold">4,2%</span>.
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-1">
                    <div className="text-xs text-white/50 uppercase tracking-wide">
                      Principal motivo identificado
                    </div>
                    <div className="text-sm sm:text-base text-white/90">
                      Os descontos concedidos no balcão aumentaram <span className="text-amber-400 font-medium">31%</span> nesta semana.
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1A8CFF]/10 border border-[#1A8CFF]/20 space-y-1">
                  <div className="text-xs text-[#1A8CFF] uppercase tracking-wide font-medium">
                    Ação recomendada
                  </div>
                  <div className="text-sm font-medium text-white">
                    Revise 8 produtos responsáveis pela maior parte da perda de margem no caixa.
                  </div>
                  <div className="text-xs text-white/60">
                    Impacto projetado: recuperação de até R$ 1.024 na rentabilidade mensal.
                  </div>
                </div>
              </GlassPanel>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
