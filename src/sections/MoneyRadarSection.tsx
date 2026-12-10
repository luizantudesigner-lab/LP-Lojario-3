import React from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { CircleDollarSign, Clock, AlertOctagon, TrendingDown } from 'lucide-react';
import { AnimatedNumber } from '../components/AnimatedNumber';

/** "R$ 4.820" ou "8 produtos" → número que conta até o valor quando aparece na tela. */
const CountUp: React.FC<{ text: string }> = ({ text }) => {
  const m = text.match(/^(\D*?)([\d.]+)(.*)$/);
  if (!m) return <>{text}</>;
  const value = Number(m[2].replace(/\./g, ''));
  return <AnimatedNumber value={value} prefix={m[1]} suffix={m[3]} duration={1400} className="tabular-nums" />;
};

export const MoneyRadarSection: React.FC = () => {
  const radarItems = [
    {
      title: 'Capital parado em estoque',
      value: 'R$ 4.820',
      type: 'Valor registrado em estoque sem giro > 60 dias',
      desc: 'Peças com baixa saída ocupando espaço e caixa.',
      icon: CircleDollarSign,
      color: 'text-amber-400',
    },
    {
      title: 'Vendas a prazo pendentes',
      value: 'R$ 1.340',
      type: 'Registrado a receber de crediário / notas',
      desc: 'Valores em aberto a serem liquidados nos próximos 15 dias.',
      icon: Clock,
      color: 'text-sky-400',
    },
    {
      title: 'Produtos com margem baixa',
      value: '8 produtos',
      type: 'Cadastrados com margem líquida inferior a 25%',
      desc: 'Itens que vendem bem, mas deixam pouco resultado líquido.',
      icon: TrendingDown,
      color: 'text-rose-400',
    },
    {
      title: 'Vendas em risco por falta de estoque',
      value: 'R$ 1.180',
      type: 'Projeção estimada de demanda não atendida',
      desc: 'Potencial de faturamento que pode ser perdido se o estoque zerar.',
      icon: AlertOctagon,
      color: 'text-amber-300',
    },
  ];

  return (
    <section id="financeiro" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Seu analista financeiro
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Ele mostra quanto dinheiro está preso{' '}
              <span className="text-white/60 font-normal">e onde dá para recuperar.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              A Lojario soma o valor parado em estoque sem giro, as vendas a prazo para receber e os produtos que vendem bem mas quase não dão lucro. Cada item vem com o valor em reais e o que fazer.
            </p>
          </div>
        </ScrollReveal>

        {/* Spacious Radar Composition */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-7 sm:p-10 border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-8">
            <div className="stagger-in grid grid-cols-1 md:grid-cols-2 gap-6">
              {radarItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white/[0.025] border border-white/[0.07] space-y-4 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white/80 uppercase tracking-wider">
                        {item.title}
                      </span>
                      <Icon className={`w-4 h-4 ${item.color}`} />
                    </div>

                    <div className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                      <CountUp text={item.value} />
                    </div>

                    <div className="space-y-1 pt-2 border-t border-white/[0.05]">
                      <div className="text-[11px] font-mono text-[#087CFF]">
                        {item.type}
                      </div>
                      <p className="text-xs text-white/60 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clear distinction notice */}
            <div className="p-4 rounded-xl bg-white/[0.015] border border-white/[0.05] text-xs text-white/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-semibold text-white/70">
                Mais clareza sobre o dinheiro que entra, sai e fica parado.
              </span>
              <span className="text-[11px] text-white/40">
                Apresentação transparente entre saldos registrados e estimativas projetadas.
              </span>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
