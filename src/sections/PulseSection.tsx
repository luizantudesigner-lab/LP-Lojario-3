import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const PulseSection: React.FC = () => {
  const [expanded, setExpanded] = useState<boolean>(false);

  const priorities = [
    {
      num: '01',
      category: 'ESTOQUE',
      title: '3 produtos importantes podem acabar esta semana.',
      detail: 'Camiseta Essential, Calça Jeans 38 e Vestido Floral atingiram cobertura crítica de menos de 4 dias.',
    },
    {
      num: '02',
      category: 'CLIENTES',
      title: '12 clientes frequentes estão há mais tempo que o normal sem comprar.',
      detail: 'Clientes com média histórica de recompra a cada 20 dias completaram 60 dias sem visitar a loja.',
    },
    {
      num: '03',
      category: 'META',
      title: 'Mantendo o ritmo atual, sua loja pode terminar o mês abaixo do objetivo.',
      detail: 'Faltam R$ 14.200 para atingir a meta mensal em 9 dias restantes. Média necessária: R$ 1.577/dia.',
    },
  ];

  return (
    <section id="resumo-do-dia" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Seu braço direito
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Antes de abrir a loja,{' '}
              <span className="text-white/60 font-normal">você já sabe onde agir.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Todo dia de manhã, a Lojario junta o que importa: produtos que podem faltar, clientes que sumiram e se a loja vai bater a meta do mês. É o trabalho de um gerente que chegou mais cedo e já olhou tudo.
            </p>
          </div>
        </ScrollReveal>

        {/* Pulse Morning Briefing Card */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-7 sm:p-10 border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-8">
            {/* Header Greeting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
              <div>
                <div className="text-xl sm:text-2xl font-semibold text-white">
                  Bom dia, Rafael.
                </div>
                <div className="text-sm text-white/60 mt-1">
                  Sua loja precisa de atenção em três pontos.
                </div>
              </div>

              <button
                onClick={() => setExpanded(!expanded)}
                className="btn-primary px-5 py-2.5 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-xs font-semibold transition-all self-start sm:self-auto flex items-center gap-2 shadow-[0_6px_16px_rgba(8,124,255,0.35)]"
              >
                <span>{expanded ? 'Ocultar detalhes' : 'Ver prioridades'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 3 Clear Priority Points */}
            <div className="stagger-in grid grid-cols-1 md:grid-cols-3 gap-5">
              {priorities.map((item) => (
                <div
                  key={item.num}
                  className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/[0.07] space-y-3 flex flex-col justify-between hover:bg-white/[0.04] transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold text-[#087CFF]">
                        {item.num}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-white/40">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {item.title}
                    </div>
                  </div>

                  {expanded && (
                    <div className="pt-3 border-t border-white/[0.06] text-xs text-white/70 leading-relaxed animate-fade-in">
                      {item.detail}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Quiet Footer */}
            <div className="text-xs text-white/45 flex items-center justify-between pt-2">
              <span>Transformando dados dispersos em prioridades acionáveis diárias.</span>
              <span className="text-emerald-400">Atualizado às 08:00</span>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
