import React from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { Check } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

interface PricingProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenAuth }) => {
  const features = [
    { name: 'Frente de caixa (PDV ágil com emissão e atalhos)', included: true },
    { name: 'Controle de estoque completo com alertas de ruptura', included: true },
    { name: 'Gestão de clientes com histórico de compras e LTV', included: true },
    { name: 'Controle de caixa, sangrias e conciliação', included: true },
    { name: 'Relatórios de faturamento, margem e DRE simplificada', included: true },
    { name: 'Acompanhamento de metas e comissões da equipe', included: true },
    { name: 'Níveis de permissão e bloqueio de descontos no balcão', included: true },
    { name: 'Lojario Pulse (diagnóstico diário prioritário)', included: true },
    { name: 'Money Radar (rastreio de capital parado e dinheiro em risco)', included: true },
    { name: 'Ask Lojario (respostas e recomendações táticas)', included: true },
    { name: 'Smart Buy (recomendação orçamentária de reposição)', isSoon: true },
    { name: 'Owner Guard (auditoria anti-fraude e desvios de caixa)', isSoon: true },
  ];

  return (
    <section id="preco" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              PLANO ÚNICO
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Toda a sua loja por menos de R$ 3 por dia.
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Sem pegadinhas, sem limites abusivos de produtos e sem cobrança por faturamento da sua loja.
            </p>
          </div>
        </ScrollReveal>

        {/* Large Single Pricing Glass Panel */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-7 sm:p-12 border border-white/12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-8 border-b border-white/[0.08]">
              <div>
                <div className="text-sm font-semibold text-white uppercase tracking-wider">
                  Lojario Completo
                </div>
                <div className="text-xs text-white/50 mt-1">
                  Toda a inteligência e operação em uma assinatura só
                </div>
              </div>

              <div className="sm:text-right">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white tabular-nums">
                    R$ 79,90
                  </span>
                  <span className="text-sm text-white/50">/ mês</span>
                </div>
                <div className="text-xs text-emerald-400 font-medium mt-1">
                  7 dias grátis para testar
                </div>
              </div>
            </div>

            {/* Included Features List */}
            <div className="py-8 space-y-3.5">
              <div className="text-xs uppercase tracking-wider text-white/40 font-medium pb-1">
                O que está incluído no seu plano:
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-start justify-between text-xs sm:text-sm text-white/80 py-1"
                  >
                    <div className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-[#1A8CFF] shrink-0 mt-0.5 stroke-[2]" />
                      <span>{feat.name}</span>
                    </div>
                    {feat.isSoon && (
                      <span className="text-[10px] text-white/40 border border-white/10 px-2 py-0.5 rounded whitespace-nowrap ml-2">
                        Em breve
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA & Microcopy */}
            <div className="pt-6 border-t border-white/[0.08] text-center space-y-3">
              <button
                onClick={() => onOpenAuth('signup')}
                className="w-full py-4 px-6 rounded-xl bg-[#1A8CFF] hover:bg-[#3B9DFF] text-white font-medium text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(26,140,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(26,140,255,0.6)] active:scale-[0.99] whitespace-nowrap"
              >
                Começar grátis
              </button>
              <div className="text-xs text-white/40">
                Cancele quando quiser <span className="text-white/20">·</span> Sem fidelidade <span className="text-white/20">·</span> Suporte em português
              </div>
            </div>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
};
