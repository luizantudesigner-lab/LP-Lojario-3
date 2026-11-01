import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';

interface FinalCTAProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenAuth }) => {
  return (
    <section className="relative pt-24 pb-36 px-4 sm:px-6 overflow-hidden text-center">
      {/* Background Deep Glow with subtle pulse */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[650px] h-[380px] bg-gradient-to-t from-[#1A8CFF]/25 via-[#087CFF]/15 to-transparent blur-[130px] rounded-full pointer-events-none -z-10 animate-pulse-subtle"
        aria-hidden="true"
      />

      <div className="max-w-3xl mx-auto space-y-7 relative z-10">
        <ScrollReveal>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-tight">
            Pare de administrar no escuro.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p className="text-base sm:text-lg text-white/65 max-w-xl mx-auto font-normal leading-relaxed text-balance">
            Entenda sua loja, encontre oportunidades e tome decisões com muito mais clareza.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={180}>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#1A8CFF] hover:bg-[#3B9DFF] text-white font-medium text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(26,140,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(26,140,255,0.6)] active:scale-[0.99] whitespace-nowrap"
            >
              Começar meus 7 dias grátis
            </button>
            <button
              onClick={() => onOpenAuth('login')}
              className="w-full sm:w-auto px-6 py-4 rounded-xl liquid-glass-interactive text-white/80 hover:text-white font-medium text-base text-center transition-all duration-200 whitespace-nowrap"
            >
              Entrar
            </button>
          </div>

          <div className="text-xs text-white/40 pt-3">
            7 dias sem custo <span className="text-white/20">·</span> Não pedimos cartão para iniciar
          </div>
        </ScrollReveal>
      </div>

      {/* Subtle Receding UI Mockup Fading into the Background */}
      <ScrollReveal delay={250}>
        <div className="max-w-4xl mx-auto mt-16 opacity-25 pointer-events-none transform perspective-1000 rotate-x-12 scale-95 [mask-image:linear-gradient(to_bottom,black_20%,transparent_90%)]">
          <div className="liquid-glass rounded-3xl p-8 border border-white/10 space-y-4">
            <div className="h-4 w-48 bg-white/20 rounded" />
            <div className="grid grid-cols-3 gap-4">
              <div className="h-20 bg-white/5 rounded-xl border border-white/5" />
              <div className="h-20 bg-white/5 rounded-xl border border-white/5" />
              <div className="h-20 bg-white/5 rounded-xl border border-white/5" />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
