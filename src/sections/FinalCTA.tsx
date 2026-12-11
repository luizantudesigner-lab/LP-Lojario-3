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
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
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
              Começar por R$ 49,90
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="w-full sm:w-auto px-6 py-4 rounded-xl liquid-glass-interactive text-white/80 hover:text-white font-medium text-base text-center transition-all duration-200 whitespace-nowrap"
            >
              Entrar
            </button>
          </div>

          <div className="text-xs text-white/45 pt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span className="whitespace-nowrap">Primeiro mês com desconto</span>
            <span className="text-white/20" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Depois a partir de R$ 129,90/mês</span>
            <span className="text-white/20" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">Cancele quando quiser</span>
          </div>
        </ScrollReveal>
      </div>

      {/* O time de IA "em serviço": fecha a página reforçando a promessa */}
      <ScrollReveal delay={200}>
        <div className="max-w-4xl mx-auto mt-16 sm:mt-20">
          <div className="relative rounded-2xl sm:rounded-3xl liquid-glass border border-white/[0.1] p-4 sm:p-6 overflow-hidden">
            <div className="beam-top" aria-hidden="true" />
            <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.07]">
              <span className="text-xs font-semibold text-white/80">Sua equipe de IA</span>
              <span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </span>
                Todos trabalhando
              </span>
            </div>
            <div className="stagger-in grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                ['Gerente de estoque', '3 itens para repor'],
                ['Comprador', 'Lista pronta: R$ 2.940'],
                ['Analista financeiro', 'R$ 4.820 parados'],
                ['Relacionamento', '12 clientes para chamar'],
                ['Supervisor', '1 desconto fora do padrão'],
                ['Braço direito', 'Resumo do dia pronto'],
              ].map(([role, status]) => (
                <div key={role} className="p-3 sm:p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-left">
                  <div className="text-xs sm:text-sm font-semibold text-white leading-tight">{role}</div>
                  <div className="text-[11px] sm:text-xs text-white/55 mt-1">{status}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};
