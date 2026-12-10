import React from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { ScrollReveal } from '../components/ScrollReveal';

export const SimplicitySection: React.FC = () => {
  const pillars = [
    {
      title: 'Simples para vender.',
      desc: 'Um caixa rápido e direto, sem telas confusas. Quem atende presta atenção no cliente, não no sistema.',
    },
    {
      title: 'Clara para administrar.',
      desc: 'Estoque, clientes, faturamento e despesas no mesmo lugar. Nada de fórmula de planilha.',
    },
    {
      title: 'Você no comando.',
      desc: 'A IA faz o trabalho pesado de olhar números e te traz a conclusão em português claro. Nada que mexa em dinheiro, estoque ou clientes acontece sem a sua aprovação.',
    },
  ];

  return (
    <section className="py-28 sm:py-36 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Feita para quem vive o comércio
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Você não precisa entender de tecnologia.{' '}
              <span className="text-white/60 font-normal">Só da sua loja.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Se você usa o WhatsApp, consegue usar a Lojario. Você conversa em português; a IA faz as contas, cruza os dados e te conta o que encontrou.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Pillars: Pure Typography, Lines, and Negative Space */}
        <ScrollReveal delay={150}>
          <div className="stagger-in divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="group py-8 sm:py-10 grid grid-cols-1 md:grid-cols-[4rem_minmax(0,0.9fr)_minmax(0,1.3fr)] gap-x-8 gap-y-2 items-baseline"
              >
                <div className="text-xs font-mono text-[#087CFF] uppercase tracking-wider">
                  0{idx + 1}
                </div>
                <div className="text-xl sm:text-2xl font-semibold text-white tracking-tight transition-transform duration-500 [transition-timing-function:var(--ease-out)] md:group-hover:translate-x-1">
                  {p.title}
                </div>
                <div className="text-sm sm:text-base text-white/60 leading-relaxed font-normal">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
