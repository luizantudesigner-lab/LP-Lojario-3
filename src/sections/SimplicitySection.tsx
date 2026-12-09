import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

export const SimplicitySection: React.FC = () => {
  const pillars = [
    {
      title: 'Simples para vender.',
      desc: 'Um caixa rápido e direto, sem telas confusas ou dezenas de cliques desnecessários. Quem atende foca no cliente.',
    },
    {
      title: 'Clara para administrar.',
      desc: 'Estoque, clientes, faturamento e despesas organizados em um único ambiente, sem depender de fórmulas de planilhas.',
    },
    {
      title: 'Inteligente para decidir.',
      desc: 'Um assistente pronto para responder às suas dúvidas em português claro e apontar onde sua atenção é mais urgente.',
    },
  ];

  return (
    <section className="py-28 sm:py-36 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-5">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              FEITA PARA O VAREJO REAL
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.15]">
              Você não precisa entender de tecnologia para entender sua loja.
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              A Lojario foi feita para ajudar quem vive a rotina do comércio. Informações claras, ferramentas simples e uma IA pronta para responder às suas dúvidas.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Pillars: Pure Typography, Lines, and Negative Space */}
        <ScrollReveal delay={150}>
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {pillars.map((p, idx) => (
              <div
                key={idx}
                className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <div className="md:col-span-2 text-xs font-mono text-[#087CFF] uppercase tracking-wider">
                  0{idx + 1}
                </div>
                <div className="md:col-span-5 text-xl sm:text-2xl font-semibold text-white tracking-tight">
                  {p.title}
                </div>
                <div className="md:col-span-5 text-sm sm:text-base text-white/60 leading-relaxed font-normal">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
