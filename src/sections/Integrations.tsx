import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

export const Integrations: React.FC = () => {
  const integrations = [
    { name: 'Nuvemshop', status: 'Em breve', category: 'E-commerce' },
    { name: 'Shopify', status: 'Em breve', category: 'E-commerce' },
    { name: 'Gemini', status: 'Nativo', category: 'Modelos de Inteligência' },
    { name: 'Stripe', status: 'Em breve', category: 'Pagamentos' },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
              ECOSSISTEMA
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white leading-tight">
              Uma plataforma preparada para conversar com as ferramentas da sua loja.
            </h2>
            <p className="text-xs sm:text-sm text-white/50">
              Conectividade aberta para unificar loja física e digital sem retrabalho manual.
            </p>
          </div>
        </ScrollReveal>

        {/* Monochromatic Clean Integration Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {integrations.map((item, idx) => (
            <ScrollReveal key={item.name} delay={idx * 80}>
              <div className="p-5 rounded-xl bg-white/[0.015] border border-white/[0.05] text-center space-y-1.5 transition-all hover:bg-white/[0.035] hover:border-white/12">
                <div className="text-base font-semibold text-white tracking-tight">
                  {item.name}
                </div>
                <div className="text-[11px] text-white/40">
                  {item.category}
                </div>
                <div className="pt-2">
                  <span
                    className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${
                      item.status === 'Nativo'
                        ? 'text-[#1A8CFF] bg-[#1A8CFF]/10 border border-[#1A8CFF]/20 font-medium'
                        : 'text-white/40 border border-white/10'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
