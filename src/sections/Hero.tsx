import React from 'react';
import { HeroProduct } from './HeroProduct';
import { HeroBackgroundGlow } from '../components/HeroBackgroundGlow';
import { ArrowDown } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

interface HeroProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuth }) => {
  return (
    <section className="relative pt-32 sm:pt-40 pb-20 px-4 sm:px-6 overflow-hidden">
      {/* High-Impact Animated Blue Ribbon & Light Wave Background */}
      <HeroBackgroundGlow />

      <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7 relative z-10">
        <ScrollReveal delay={0}>
          {/* Eyebrow */}
          <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase mb-4">
            INTELIGÊNCIA PARA O VAREJO
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#F7F8FA] text-balance max-w-3xl mx-auto">
            Entenda sua loja.{' '}
            <span className="text-white/60 font-normal">
              Antes que os problemas custem dinheiro.
            </span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          {/* Subheadline */}
          <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto font-normal leading-relaxed text-balance">
            Vendas, estoque, clientes e inteligência de negócio em um único lugar — para você saber exatamente o que merece sua atenção.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#1A8CFF] hover:bg-[#3B9DFF] text-white font-medium text-sm sm:text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(26,140,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(26,140,255,0.6)] active:scale-[0.99] whitespace-nowrap"
            >
              Começar grátis
            </button>
            <a
              href="#diferencial"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl liquid-glass-interactive text-white/80 hover:text-white font-medium text-sm sm:text-base text-center transition-all duration-200 whitespace-nowrap flex items-center justify-center gap-2"
            >
              <span>Conhecer a Lojario</span>
              <ArrowDown className="w-4 h-4 stroke-[1.5]" />
            </a>
          </div>

          {/* Microcopy */}
          <div className="text-xs text-white/45 tracking-wide pt-3">
            7 dias grátis <span className="text-white/20">·</span> Depois, R$ 79,90/mês
          </div>
        </ScrollReveal>
      </div>

      {/* Hero Product Showcase with Virtual Cursor Simulation */}
      <ScrollReveal delay={300}>
        <HeroProduct />
      </ScrollReveal>
    </section>
  );
};
