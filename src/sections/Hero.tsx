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
          <div className="text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#087CFF] uppercase mb-4">
            SUA LOJA. MAIS ORGANIZADA. MAIS INTELIGENTE.
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#F7F8FA] text-balance max-w-3xl mx-auto">
            Deixa a IA te ajudar no dia a dia da sua loja.
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          {/* Subheadline */}
          <p className="text-base sm:text-lg text-white/65 max-w-2xl mx-auto font-normal leading-relaxed text-balance">
            Um sistema para vender, controlar o estoque, organizar clientes e administrar sua loja — com uma inteligência artificial que ajuda você a entender os números e tomar decisões melhores.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          {/* CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-medium text-sm sm:text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(8,124,255,0.6)] active:scale-[0.99] whitespace-nowrap"
            >
              Começar grátis
            </button>
            <a
              href="#como-funciona"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl liquid-glass-interactive text-white/80 hover:text-white font-medium text-sm sm:text-base text-center transition-all duration-200 whitespace-nowrap flex items-center justify-center gap-2"
            >
              <span>Ver como funciona</span>
              <ArrowDown className="w-4 h-4 stroke-[1.5]" />
            </a>
          </div>

          {/* Microcopy */}
          <div className="text-xs text-white/45 tracking-wide pt-3 flex items-center justify-center gap-2">
            <span>7 dias grátis para testar</span>
            <span className="text-white/20">·</span>
            <span>R$ 79,90/mês</span>
          </div>
        </ScrollReveal>
      </div>

      {/* Hero Product Showcase showing Frente de Caixa */}
      <ScrollReveal delay={300}>
        <HeroProduct />
      </ScrollReveal>
    </section>
  );
};
