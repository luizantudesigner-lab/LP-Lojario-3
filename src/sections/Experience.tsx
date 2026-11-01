import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

export const Experience: React.FC = () => {
  const principles = [
    {
      num: '01',
      title: 'Rápido',
      desc: 'O que importa deve estar a poucos segundos de distância. Abrir o caixa, passar um item ou checar o lucro do dia leva toques mínimos na tela.',
    },
    {
      num: '02',
      title: 'Simples',
      desc: 'Você não precisa entender contabilidade complexa ou planilhas cheias de fórmulas para entender o que está acontecendo na sua loja.',
    },
    {
      num: '03',
      title: 'Claro',
      desc: 'Os números precisam explicar alguma coisa. O sistema não joga gráficos sem contexto — ele diz o que subiu, por que desceu e o que fazer agora.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              EXPERIÊNCIA
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Feito para facilitar.{' '}
              <span className="text-white/60 font-normal">
                Não para ensinar você a usar software.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Eliminamos os menus aninhados em 6 níveis e o visual burocrático dos ERPs dos anos 2000.
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Principles Horizontal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 pt-4">
          {principles.map((item, idx) => (
            <ScrollReveal key={item.num} delay={idx * 120}>
              <div className="space-y-4 p-5 rounded-2xl bg-white/[0.015] border border-white/[0.05] hover:border-white/10 transition-colors">
                <span className="text-xs font-mono text-[#1A8CFF] tracking-wider font-semibold">
                  {item.num}
                </span>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
