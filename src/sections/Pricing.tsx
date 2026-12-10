import React from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { Check } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

interface PricingProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const Pricing: React.FC<PricingProps> = ({ onOpenAuth }) => {
  const gestaoFeatures = [
    'Frente de caixa / PDV rápido para registrar vendas',
    'Controle de estoque com alertas de reposição e cobertura',
    'Cadastro de clientes com histórico de compras e pontos',
    'Controle de abertura, sangrias e fechamento de caixa',
    'Relatórios diários, semanais e mensais',
    'Calendário de faturamento e fechamento do mês',
    'Controle de equipe com permissões por perfil',
    'Acompanhamento de metas da loja e dos vendedores',
  ];

  const inteligenciaFeatures = [
    'Gerente de estoque: avisa o que vai faltar e o que está parado',
    'Comprador: monta a lista de reposição dentro do seu orçamento',
    'Analista financeiro: mostra onde o dinheiro está preso',
    'Relacionamento: aponta quais clientes chamar de volta',
    'Supervisor: avisa descontos, cancelamentos e mexidas fora do padrão',
    'Braço direito: resumo do dia e respostas para qualquer pergunta',
  ];

  return (
    <section id="preco" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Plano único
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Uma equipe inteira de IA{' '}
              <span className="text-white/60 font-normal">por R$ 79,90 por mês.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal">
              Caixa, estoque, clientes, gestão e todos os funcionários de IA em um plano só. Menos de R$ 3 por dia.
            </p>
          </div>
        </ScrollReveal>

        {/* Pricing Glass Card */}
        <ScrollReveal delay={150}>
          <div className="ring-glow max-w-2xl mx-auto rounded-2xl">
          <GlassPanel className="p-7 sm:p-12 border border-white/12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <div className="text-xl font-semibold text-white">
                  Lojario
                </div>
                <div className="text-xs text-white/50 mt-1">
                  Sistema completo + equipe de IA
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

            {/* Included Features Grouped into GESTÃO and INTELIGÊNCIA */}
            <div className="space-y-6">
              {/* Group 1: Gestão */}
              <div className="space-y-3">
                <div className="text-xs uppercase font-semibold text-[#087CFF] tracking-wider">
                  O sistema da loja
                </div>
                <div className="stagger-in grid grid-cols-1 gap-2.5">
                  {gestaoFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                      <Check className="w-4 h-4 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group 2: Inteligência */}
              <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                <div className="text-xs uppercase font-semibold text-[#087CFF] tracking-wider">
                  Sua equipe de IA
                </div>
                <div className="stagger-in grid grid-cols-1 gap-2.5">
                  {inteligenciaFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                      <Check className="w-4 h-4 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Fair Use Policy Transparency */}
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-white/55 space-y-1">
              <strong className="text-white/80 block">Você escolhe a IA que trabalha na sua loja:</strong>
              <p>
                Conecte o Gemini, do Google, e use sem pagar nada a mais. Se você tem um plano do ChatGPT ou do Claude, pode usar o seu.
              </p>
            </div>

            {/* CTA & Microcopy */}
            <div className="pt-4 border-t border-white/[0.08] text-center space-y-3">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="btn-primary w-full py-4 px-6 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(8,124,255,0.6)] active:scale-[0.99] whitespace-nowrap"
              >
                Começar meus 7 dias grátis
              </button>
              <div className="text-xs text-white/45 flex flex-wrap justify-center gap-x-2 gap-y-1">
                <span className="whitespace-nowrap">Sem cartão no cadastro</span>
                <span className="text-white/20" aria-hidden="true">·</span>
                <span className="whitespace-nowrap">Cancele a qualquer momento</span>
                <span className="text-white/20" aria-hidden="true">·</span>
                <span className="whitespace-nowrap">Suporte em português</span>
              </div>
            </div>
          </GlassPanel>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
