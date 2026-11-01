import React, { useState, useEffect } from 'react';
import { WindowFrame } from '../components/WindowFrame';
import { ArrowUpRight, TrendingDown, Users, AlertCircle, Target } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { VirtualCursor } from '../components/VirtualCursor';

interface PulseProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const Pulse: React.FC<PulseProps> = ({ onOpenAuth }) => {
  const [selectedInsight, setSelectedInsight] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 18, y: 24 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  const insights = [
    {
      id: 0,
      badge: 'CRÍTICO',
      badgeColor: 'text-[#EF4444] border-[#EF4444]/30 bg-[#EF4444]/10',
      icon: AlertCircle,
      title: 'Seu produto mais vendido pode acabar em 4 dias.',
      shortDesc: 'Ruptura iminente de estoque de alto giro antes do fim de semana.',
      cursorY: 24,
      detail: {
        item: 'Calça Alfaiataria Florença (Tamanhos 38 e 40)',
        metric: '7 unidades em estoque · Ritmo de 1.8 un/dia',
        financial: 'Perda potencial estimada em R$ 1.680 de faturamento até domingo.',
        action: 'Emitir pedido express para fornecedor ou realocar unidades da vitrine.',
      },
    },
    {
      id: 1,
      badge: 'OPORTUNIDADE',
      badgeColor: 'text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10',
      icon: Users,
      title: '12 clientes importantes estão ficando inativos.',
      shortDesc: 'Clientes de alto ticket que não compram há mais de 60 dias.',
      cursorY: 44,
      detail: {
        item: 'Coorte VIP (Ticket médio: R$ 410)',
        metric: 'Total acumulado histórico: R$ 14.800',
        financial: 'Última compra média há 64 dias (padrão usual da loja: 28 dias).',
        action: 'Disparar mensagem no WhatsApp com curadoria antecipada da nova coleção.',
      },
    },
    {
      id: 2,
      badge: 'MARGEM',
      badgeColor: 'text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10',
      icon: TrendingDown,
      title: 'Os descontos reduziram sua margem em 3,8%.',
      shortDesc: 'Acréscimo de concessões manuais de desconto na equipe de vendas.',
      cursorY: 64,
      detail: {
        item: 'Análise de Balcão e PDV',
        metric: 'Desconto médio saltou de 5,4% para 11,2% nos últimos 10 dias',
        financial: 'Impacto direto de R$ 920 a menos no lucro líquido do período.',
        action: 'Ajustar trava máxima de desconto para 7% sem autorização do gerente.',
      },
    },
    {
      id: 3,
      badge: 'META',
      badgeColor: 'text-[#3B9DFF] border-[#3B9DFF]/30 bg-[#3B9DFF]/10',
      icon: Target,
      title: 'Mantendo o ritmo atual, sua loja pode terminar o mês 8% abaixo da meta.',
      shortDesc: 'Projeção de fechamento calculada com base na sazonalidade dos últimos 90 dias.',
      cursorY: 84,
      detail: {
        item: 'Meta mensal: R$ 60.000',
        metric: 'Realizado até o momento: R$ 32.400 · Projeção final: R$ 55.200',
        financial: 'Faltam R$ 4.800 adicionais para alcançar o objetivo estabelecido.',
        action: 'Ativar campanha de pós-venda para clientes da base e focar em produtos com ticket alto.',
      },
    },
  ];

  // Autonomous auto-cycle through insights with emulated mouse navigation
  useEffect(() => {
    if (isPaused) return;

    let idx = 0;

    const runStep = () => {
      idx = (idx + 1) % insights.length;
      const target = insights[idx];

      // 1. Glide cursor to option
      setCursorPos({ x: 20, y: target.cursorY });

      // 2. Click with ripple
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setSelectedInsight(target.id);
        }, 220);
      }, 650);
    };

    const timer = setInterval(runStep, 4500);

    return () => clearInterval(timer);
  }, [isPaused, insights]);

  return (
    <section id="inteligencia" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Section Heading */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              LOJARIO PULSE
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Sua loja mostra o que precisa da sua atenção.
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed max-w-2xl">
              A Lojario acompanha vendas, estoque, clientes, margem e metas para destacar somente aquilo que realmente precisa de uma decisão imediata.
            </p>
          </div>
        </ScrollReveal>

        {/* Large Pulse Interactive Surface */}
        <ScrollReveal delay={150}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            <WindowFrame title="Lojario Pulse · Centro de Diagnóstico" badge="Ao Vivo · Auto-Play">
              {/* Virtual Cursor */}
              <VirtualCursor
                x={cursorPos.x}
                y={cursorPos.y}
                isClicking={isClicking}
                isVisible={!isPaused}
                label="Selecionar"
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Insight Selector List (5 cols) */}
                <div className="lg:col-span-5 space-y-2.5">
                  <div className="text-xs uppercase tracking-wider text-white/40 pb-1 font-medium flex items-center justify-between">
                    <span>Sinais prioritários de hoje</span>
                    <span className="text-[10px] text-[#1A8CFF]">Emulando clique</span>
                  </div>

                  {insights.map((insight) => {
                    const isSelected = selectedInsight === insight.id;
                    return (
                      <button
                        key={insight.id}
                        onClick={() => {
                          setIsPaused(true);
                          setSelectedInsight(insight.id);
                        }}
                        className={`w-full text-left p-4 rounded-xl transition-all duration-300 border relative overflow-hidden ${
                          isSelected
                            ? 'bg-white/[0.08] border-[#1A8CFF]/50 shadow-[0_4px_20px_rgba(26,140,255,0.15)] ring-1 ring-[#1A8CFF]/30'
                            : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04]'
                        }`}
                      >
                        {isSelected && !isPaused && (
                          <div
                            className="absolute bottom-0 left-0 h-[2px] bg-[#1A8CFF]"
                            style={{ width: '100%' }}
                          />
                        )}

                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className={`text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded border ${insight.badgeColor}`}
                          >
                            {insight.badge}
                          </span>
                        </div>
                        <div className="text-sm font-medium text-white/90 line-clamp-2">
                          {insight.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Detailed Inspector (7 cols) - STABLE MIN-HEIGHT to prevent layout jumping */}
                <div className="lg:col-span-7">
                  <div className="rounded-xl p-6 sm:p-7 bg-white/[0.02] border border-white/[0.07] space-y-6 transition-all duration-300 min-h-[460px] flex flex-col justify-between">
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded border ${insights[selectedInsight].badgeColor}`}
                          >
                            {insights[selectedInsight].badge}
                          </span>
                          <span className="text-xs text-white/40">Detalhamento operacional</span>
                        </div>
                        <span className="text-xs text-white/30 tabular-nums">ID #PULSE-{selectedInsight + 104}</span>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg sm:text-xl font-semibold text-white tracking-tight">
                          {insights[selectedInsight].title}
                        </h3>
                        <p className="text-sm text-white/70 leading-relaxed">
                          {insights[selectedInsight].shortDesc}
                        </p>

                        <div className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.06] space-y-2">
                          <div className="text-xs text-white/40 uppercase tracking-wide">
                            Contexto e Volume
                          </div>
                          <div className="text-sm font-medium text-white/90">
                            {insights[selectedInsight].detail.item}
                          </div>
                          <div className="text-xs text-white/60">
                            {insights[selectedInsight].detail.metric}
                          </div>
                        </div>

                        <div className="p-4 rounded-lg bg-[#EF4444]/5 border border-[#EF4444]/20 space-y-1">
                          <div className="text-xs text-[#EF4444] uppercase tracking-wide font-medium">
                            Impacto Financeiro
                          </div>
                          <div className="text-sm text-white/90 font-normal">
                            {insights[selectedInsight].detail.financial}
                          </div>
                        </div>

                        <div className="p-4 rounded-lg bg-[#1A8CFF]/10 border border-[#1A8CFF]/20 space-y-1">
                          <div className="text-xs text-[#1A8CFF] uppercase tracking-wide font-medium">
                            Ação Recomendada pela Lojario
                          </div>
                          <div className="text-sm font-medium text-white">
                            {insights[selectedInsight].detail.action}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                      <button
                        onClick={() => onOpenAuth('signup')}
                        className="text-xs sm:text-sm font-medium text-white bg-[#1A8CFF] hover:bg-[#3B9DFF] px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
                      >
                        <span>Conhecer o Pulse</span>
                        <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
                      </button>
                      <span className="text-xs text-white/40">Atualizado a cada fechamento de caixa</span>
                    </div>
                  </div>
                </div>
              </div>
            </WindowFrame>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
