import React, { useState, useEffect } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { motion } from 'motion/react';
import { SPRING } from '../lib/motion';
import { ShoppingCart, PackageCheck, UserCheck, BarChart3, Check, ArrowRight } from 'lucide-react';

export const RoutineOfASale: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Auto progression through the 4 steps of a sale
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev % 4) + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const steps = [
    {
      num: 1,
      title: 'Venda registrada',
      desc: 'O funcionário seleciona os produtos e finaliza a compra pela frente de caixa.',
      icon: ShoppingCart,
    },
    {
      num: 2,
      title: 'Estoque atualizado',
      desc: 'As quantidades vendidas são descontadas automaticamente.',
      icon: PackageCheck,
    },
    {
      num: 3,
      title: 'Cliente identificado',
      desc: 'Quando o cliente é vinculado à venda, o histórico e os pontos são atualizados.',
      icon: UserCheck,
    },
    {
      num: 4,
      title: 'Informações prontas para análise',
      desc: 'A venda passa a fazer parte dos relatórios e das análises que ajudam o dono a administrar melhor.',
      icon: BarChart3,
    },
  ];

  return (
    <section id="como-funciona" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Como a IA aprende
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Você vende.{' '}
              <span className="text-white/60 font-normal">A IA cuida do resto.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              A cada venda, o estoque baixa sozinho, o cliente ganha pontos e os números do dia se atualizam. É assim que a IA conhece sua loja de verdade, sem você digitar nada a mais.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Continuous Flow Mockup */}
        <ScrollReveal delay={150}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="space-y-6"
          >
            {/* Step Selector Ribbon */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
              {steps.map((s) => {
                const Icon = s.icon;
                const isActive = activeStep === s.num;
                const isPassed = activeStep > s.num;
                return (
                  <button
                    key={s.num}
                    onClick={() => {
                      setActiveStep(s.num);
                      setIsPaused(true);
                    }}
                    className={`text-left p-3.5 sm:p-4 rounded-xl border transition-colors duration-300 relative overflow-hidden ${
                      isActive
                        ? 'border-transparent'
                        : isPassed
                        ? 'bg-white/[0.02] border-white/[0.08] text-white/70'
                        : 'bg-white/[0.015] border-white/[0.04] text-white/40 hover:bg-white/[0.03]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="routine-active"
                        transition={SPRING.soft}
                        className="absolute inset-0 rounded-xl bg-white/[0.06] border border-[#087CFF]/50 ring-1 ring-[#087CFF]/30 shadow-[0_0_30px_-8px_rgba(8,124,255,0.5)]"
                      />
                    )}
                    {isActive && !isPaused && (
                      <motion.span
                        key={`bar-${activeStep}`}
                        className="absolute left-0 bottom-0 h-[2px] bg-gradient-to-r from-[#087CFF] to-[#5AAEFF]"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 4, ease: 'linear' }}
                      />
                    )}
                    <span className="relative block">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-mono tracking-wider uppercase text-[#087CFF]">
                        Etapa 0{s.num}
                      </span>
                      {isPassed ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#087CFF]' : 'text-white/30'}`} />
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white mb-1">
                      {s.title}
                    </div>
                    <div className="text-[11px] text-white/50 line-clamp-2 leading-tight">
                      {s.desc}
                    </div>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Continuous Unified Canvas Display (No layout shifts: uniform height) */}
            <GlassPanel className="p-6 sm:p-8 border border-white/[0.12] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] min-h-[290px] flex flex-col justify-between">
              {/* Dynamic Step Content */}
              <div>
                {/* Step indicator header inside mockup */}
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.07] mb-6">
                  <div className="flex items-center gap-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#087CFF] animate-pulse" />
                    <span className="text-xs uppercase tracking-wider font-semibold text-white/90">
                      Fluxo Integrado · Etapa {activeStep} de 4
                    </span>
                  </div>
                  <span className="text-xs text-white/40">
                    Sincronização imediata
                  </span>
                </div>

                {/* State 1: Sale in POS */}
                {activeStep === 1 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-kids">
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                        <div className="text-xs text-white/40 uppercase tracking-wider">Produtos selecionados</div>
                        <div className="text-sm font-medium text-white flex justify-between">
                          <span>2x Camiseta Essential Premium</span>
                          <span>R$ 178,00</span>
                        </div>
                        <div className="text-sm font-medium text-white flex justify-between">
                          <span>1x Bermuda Sarja Classic 40</span>
                          <span>R$ 189,00</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2 flex flex-col justify-between">
                        <div>
                          <div className="text-xs text-white/40 uppercase tracking-wider">Forma de pagamento</div>
                          <div className="text-sm font-semibold text-emerald-400 mt-1">Pix confirmado · R$ 367,00</div>
                        </div>
                        <div className="text-xs text-white/50">
                          Finalizada pelo atendente Gabriel às 15:42
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* State 2: Automatic Stock Deduction */}
                {activeStep === 2 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-kids">
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-3">
                        <div className="text-xs text-white/40 uppercase tracking-wider">Baixa no Estoque Físico</div>
                        <div className="flex items-center justify-between text-xs text-white/80 pb-2 border-b border-white/[0.05]">
                          <span>Camiseta Essential Premium</span>
                          <span className="font-mono text-emerald-400">14 un → 12 un</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-white/80">
                          <span>Bermuda Sarja Classic 40</span>
                          <span className="font-mono text-emerald-400">8 un → 7 un</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                        <div className="text-xs text-white/40 uppercase tracking-wider">Conferência</div>
                        <div className="text-xs text-white/70 leading-relaxed">
                          Nenhuma divergência. O saldo foi atualizado imediatamente para evitar vendas de produtos indisponíveis no balcão.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* State 3: Customer History & Points */}
                {activeStep === 3 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-kids">
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                        <div className="text-xs text-white/40 uppercase tracking-wider">Perfil do Cliente</div>
                        <div className="text-sm font-semibold text-white">Rodrigo Almeida</div>
                        <div className="text-xs text-white/50">(11) 98412-3309 · 4ª compra na loja</div>
                      </div>

                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                        <div className="text-xs text-white/40 uppercase tracking-wider">Programa de Fidelidade</div>
                        <div className="text-sm font-medium text-white flex justify-between">
                          <span>Pontos acumulados</span>
                          <span className="font-semibold text-amber-400">+367 pts (Total: 890 pts)</span>
                        </div>
                        <div className="text-xs text-white/50">
                          Apto para resgate de benefício na próxima visita.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* State 4: Data Ready for AI & Reports */}
                {activeStep === 4 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 stagger-kids">
                      <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2">
                        <div className="text-xs text-white/40 uppercase tracking-wider">Entrada no Fechamento</div>
                        <div className="text-sm font-medium text-white">
                          Faturamento do dia atualizado: <span className="text-emerald-400 font-semibold">R$ 2.480,00</span>
                        </div>
                        <div className="text-xs text-white/50">
                          Lucro líquido projetado recalculado automaticamente.
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#087CFF]/10 border border-[#087CFF]/20 space-y-2">
                        <div className="text-xs text-[#087CFF] uppercase tracking-wider font-semibold">
                          Leitura da Inteligência Artificial
                        </div>
                        <p className="text-xs text-white/80 leading-relaxed">
                          “A categoria Masculino Casual atingiu 82% da meta semanal. Camiseta Essential atingiu ponto de recompra sugerido.”
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Progress Bar & Navigation */}
              <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4].map((stepIdx) => (
                    <span
                      key={stepIdx}
                      className={`h-1.5 rounded-full transition-all duration-500 [transition-timing-function:var(--ease-out)] ${
                        activeStep === stepIdx
                          ? 'w-8 bg-[#087CFF]'
                          : activeStep > stepIdx
                          ? 'w-3 bg-white/40'
                          : 'w-2 bg-white/10'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3 text-xs text-white/50">
                  <span>Passe o mouse para pausar</span>
                  <button
                    onClick={() => setActiveStep((prev) => (prev % 4) + 1)}
                    className="text-[#087CFF] hover:text-white flex items-center gap-1 font-medium transition-colors"
                  >
                    <span>Próxima etapa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
