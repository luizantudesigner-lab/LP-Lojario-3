import { dailyLimits, essential, pro, intelligence } from '../lib/plans';
import React from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { Check } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

const plans = [
  {
    ...essential,
    tagline: 'Para organizar a loja e a equipe.',
    features: [
      'Caixa, estoque, clientes e vendas a prazo',
      'Lojario Equipe, metas e fechamento do mês',
      'Avisos e tutoriais do Lio, sem análise por IA',
    ],
    featured: false,
  },
  {
    ...pro,
    tagline: 'Para decidir o que resolver primeiro.',
    features: [
      'Tudo do Essencial',
      'Análise com IA na Central do Lio para o dono da loja',
      'Até três prioridades por análise, com os motivos e os próximos passos',
    ],
    featured: true,
  },
  {
    ...intelligence,
    tagline: 'Para planejar vendas com o Lio.',
    features: [
      'Tudo do Pro',
      'Conversa com o Lio usando os dados da loja, exclusiva do dono',
      'Ideias de ofertas, mensagens para WhatsApp e roteiros de vídeo',
    ],
    featured: false,
  },
];

export const Pricing: React.FC = () => {
  const gestaoFeatures = [
    'Frente de caixa e recibos de venda',
    'Estoque atualizado a cada venda',
    'Clientes, histórico de compras e pontos',
    'Crediário com datas de vencimento',
    'Relatórios de vendas e despesas do mês',
    'Metas da loja e dos vendedores',
  ];

  const equipeFeatures = [
    'Acesso individual e permissões por funcionário',
    'Conversas da equipe e mural de recados',
    'Escalas, tarefas e passagem de turno',
    'Avisos de estoque baixo e contas vencidas',
    'Ajuda do Lio em cada tela',
    'Tutoriais para cadastrar produtos e clientes',
  ];

  return (
    <section id="preco" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Planos
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Escolha seu plano.{' '}
              <span className="text-white/60 font-normal">O primeiro mês tem desconto.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal">
              Uma assinatura por loja. O cartão é cobrado todo mês, com renovação automática pelo valor indicado a partir do segundo mês. Você pode cancelar quando quiser.
            </p>
            <p className="text-sm text-[#8AC3FF]">
              A contratação abre em breve. Você já pode conferir o resumo de cada plano.
            </p>
          </div>
        </ScrollReveal>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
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
                          Recomendado
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-white/50 leading-relaxed">{plan.tagline}</div>
                  </div>

                  <div className="pb-6 border-b border-white/[0.08]">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-4xl sm:text-5xl lg:text-4xl xl:text-5xl font-bold tracking-tight text-white tabular-nums">
                        {plan.first}
                      </span>
                      <span className="text-sm text-white/70 whitespace-nowrap">no 1º mês</span>
                    </div>
                    <div className="text-sm text-white/60 mt-1.5 tabular-nums">
                      Depois, {plan.monthly}/mês
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {plan.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2.5 text-sm text-white/85">
                        <Check className="w-4 h-4 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 space-y-3">
                    <a
                      href={plan.url}
                      aria-label={`Conferir ${plan.name} no checkout`}
                      className="btn-primary flex items-center justify-center text-center w-full py-4 px-6 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(8,124,255,0.6)] active:scale-[0.99] whitespace-nowrap"
                    >
                      Conferir {plan.name}
                    </a>
                    <div className="text-xs text-white/45 text-center">
                      Pagamento no cartão pelo Asaas
                    </div>
                  </div>
                </GlassPanel>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Included in all plans */}
        <ScrollReveal delay={200}>
          <GlassPanel className="p-7 sm:p-10 border border-white/12 space-y-8">
            <div className="text-center space-y-2">
              <div className="text-lg font-semibold text-white">Incluso em todos os planos</div>
              <div className="text-xs text-white/50">
                A gestão, o Lojario Equipe e os avisos do Lio estão incluídos desde o Essencial.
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
                  Lojario Equipe e Lio
                </div>
                <div className="stagger-in grid grid-cols-1 gap-2.5">
                  {equipeFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/85">
                      <Check className="w-4 h-4 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] text-sm text-white/65 leading-relaxed space-y-1">
              <strong className="text-white/90 block">Como funciona a IA no Pro e no Intelligence</strong>
              <p>
                Só o dono usa a IA. Cada loja pode fazer até {dailyLimits.store} pedidos por dia, somando análises e conversas.
                Nesta fase, o limite diário é de {dailyLimits.service} pedidos para todas as lojas juntas.
                Os avisos e a ajuda do Lio continuam disponíveis quando o limite é atingido.
              </p>
            </div>
          </GlassPanel>
        </ScrollReveal>
      </div>
    </section>
  );
};
