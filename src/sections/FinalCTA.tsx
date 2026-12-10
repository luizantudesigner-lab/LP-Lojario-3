import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { Sparkles, ArrowRight } from 'lucide-react';

interface FinalCTAProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenAuth }) => {
  return (
    <section className="relative pt-28 pb-36 px-4 sm:px-6 overflow-hidden text-center border-t border-white/[0.05]">
      {/* Background Soft Blue Atmosphere */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[380px] bg-gradient-to-t from-[#087CFF]/25 via-[#087CFF]/10 to-transparent blur-[130px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Aurora atrás do CTA final, ecoando o hero */}
      <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[800px] pointer-events-none -z-10 [mask-image:radial-gradient(ellipse_45%_40%_at_50%_50%,black,transparent)]" aria-hidden="true">
        <div className="aurora" />
      </div>

      <div className="max-w-3xl mx-auto space-y-7 relative z-10">
        <ScrollReveal>
          <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase mb-4">
            Comece hoje
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.15]">
            Coloque a IA para trabalhar na sua loja.
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <p className="text-base sm:text-lg text-white/65 max-w-xl mx-auto font-normal leading-relaxed text-balance">
            Crie sua conta, traga seus dados e deixe a IA estudar sua loja. A partir daí, você tem uma equipe olhando os números todos os dias, e continua no comando.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={180}>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="btn-primary w-full sm:w-auto px-8 py-4 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(8,124,255,0.6)] active:scale-[0.99] whitespace-nowrap"
            >
              Começar grátis
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="w-full sm:w-auto px-6 py-4 rounded-xl liquid-glass-interactive text-white/80 hover:text-white font-medium text-base text-center transition-all duration-200 whitespace-nowrap"
            >
              Entrar
            </button>
          </div>

          <div className="text-xs text-white/40 pt-4 flex items-center justify-center gap-2">
            <span>7 dias grátis para testar</span>
            <span className="text-white/20">·</span>
            <span>R$ 79,90/mês</span>
            <span className="text-white/20">·</span>
            <span>Sem cartão no cadastro</span>
          </div>
        </ScrollReveal>
      </div>

      {/* Clean integrated subtle mockup representation */}
      <ScrollReveal delay={250}>
        <div className="max-w-4xl mx-auto mt-16 opacity-30 pointer-events-none transform perspective-1000 rotate-x-12 scale-95 [mask-image:linear-gradient(to_bottom,black_30%,transparent_90%)]">
          <div className="liquid-glass rounded-3xl p-8 border border-white/12 space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <span className="text-xs text-white/60 font-mono ml-2">Lojario · sua equipe de IA</span>
              </div>
              <div className="text-xs text-emerald-400 font-medium">Operação Ativa</div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="h-20 bg-white/[0.03] rounded-xl border border-white/[0.06] p-3 flex flex-col justify-between">
                <span className="text-[10px] text-white/40 uppercase">Frente de caixa</span>
                <span className="text-sm font-bold text-white">42 vendas</span>
              </div>
              <div className="h-20 bg-white/[0.03] rounded-xl border border-white/[0.06] p-3 flex flex-col justify-between">
                <span className="text-[10px] text-white/40 uppercase">Estoque</span>
                <span className="text-sm font-bold text-emerald-400">1.429 un sincronizadas</span>
              </div>
              <div className="h-20 bg-[#087CFF]/10 rounded-xl border border-[#087CFF]/20 p-3 flex flex-col justify-between">
                <span className="text-[10px] text-[#087CFF] uppercase font-semibold">Ask Lojario</span>
                <span className="text-xs text-white/90">3 prioridades do dia</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
