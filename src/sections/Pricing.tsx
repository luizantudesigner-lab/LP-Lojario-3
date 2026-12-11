import React from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { Check } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

interface PricingProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

const plans = [
  {
    name: 'Essencial',
    tagline: 'O sistema completo + equipe de IA para a rotina da sua loja',
    firstMonth: 'R$ 49,90',
    regular: 'R$ 129,90',
    ai: 'Uso de IA com limite mensal, pensado para o dia a dia de uma loja',
    cta: 'Começar por R$ 49,90',
    featured: false,
  },
  {
    name: 'Ilimitado',
    tagline: 'Tudo do Essencial, com a IA trabalhando sem limite',
    firstMonth: 'R$ 79,90',
    regular: 'R$ 199,90',
    ai: 'Uso de IA sem limite: pergunte e peça análises o dia todo',
    cta: 'Começar por R$ 79,90',
    featured: true,
  },
];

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
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Planos
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Uma equipe inteira de IA{' '}
              <span className="text-white/60 font-normal">a partir de R$ 49,90 no primeiro mês.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal">
              Caixa, estoque, clientes, gestão e todos os funcionários de IA. O primeiro mês sai com desconto; depois, o valor normal do plano. Sem fidelidade.
            </p>
          </div>
        </ScrollReveal>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
          {plans.map((plan, idx) => (
            <ScrollReveal key={plan.name} delay={120 + idx * 120}>
              <div className={plan.featured ? 'ring-glow h-full rounded-2xl' : 'h-full rounded-2xl'}>
                <GlassPanel
                  className={`h-full p-7 sm:p-9 space-y-6 flex flex-col ${
                    plan.featured
                      ? 'border border-[#087CFF]/40 shadow-[0_30px_80px_-20px_rgba(8,124,255,0.35)]'
                      : 'border border-white/12 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl font-semibold text-white">{plan.name}</span>
                      {plan.featured && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5AAEFF] border border-[#087CFF]/35 bg-[#087CFF]/[0.08] rounded-full px-2.5 py-1">
                          IA sem limite
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-white/50 leading-relaxed">{plan.tagline}</div>
                  </div>

                  <div className="pb-6 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                        {plan.firstMonth}
                      </span>
                      <span className="text-sm text-white/50">no primeiro mês</span>
                    </div>
                    <div className="text-sm text-white/60 mt-1.5 tabular-nums">
                      Depois, {plan.regular}/mês
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check className="w-4 h-4 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{plan.ai}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-sm text-white/85">
                    <Check className="w-4 h-4 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>Sistema completo da loja, sem limite de produtos, clientes ou vendas</span>
                  </div>

                  <div className="mt-auto pt-4 space-y-3">
                    <button
                      type="button"
                      onClick={() => onOpenAuth('signup')}
                      className="btn-primary w-full py-4 px-6 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(8,124,255,0.6)] active:scale-[0.99] whitespace-nowrap"
                    >
                      {plan.cta}
                    </button>
                    <div className="text-xs text-white/45 text-center">
                      Cancele quando quiser · Suporte em português
                    </div>
                  </div>
                </GlassPanel>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Included in both plans */}
        <ScrollReveal delay={200}>
          <GlassPanel className="p-7 sm:p-10 border border-white/12 space-y-8">
            <div className="text-center space-y-2">
              <div className="text-lg font-semibold text-white">Incluso nos dois planos</div>
              <div className="text-xs text-white/50">
                A diferença entre eles é só o limite de uso da IA.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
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

              <div className="space-y-3">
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

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs text-white/55 space-y-1">
              <strong className="text-white/80 block">A IA já vem inclusa:</strong>
              <p>
                Ela começa a trabalhar assim que você cria a conta. Não precisa de chave, de conta extra nem de plano de outra empresa de IA. O desconto do primeiro mês é justamente para você colocar a equipe para trabalhar sem pagar o valor cheio logo de cara.
              </p>
            </div>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
};
