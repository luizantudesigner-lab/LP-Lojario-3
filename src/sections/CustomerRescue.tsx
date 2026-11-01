import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { Check, Send, RefreshCw } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { VirtualCursor } from '../components/VirtualCursor';

export const CustomerRescue: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 12, y: 55 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  const steps = [
    {
      title: '17 clientes selecionados',
      desc: 'Clientes recorrentes ausentes há mais de 60 dias.',
      metric: 'R$ 4.320 em histórico',
      cursorX: 12,
    },
    {
      title: 'Campanha enviada',
      desc: 'Mensagem com tom amigável personalizada via WhatsApp.',
      metric: '17 mensagens entregues',
      cursorX: 37,
    },
    {
      title: '5 clientes retornaram',
      desc: 'Visitaram a loja ou responderam nas primeiras 48 horas.',
      metric: '29,4% taxa de resposta',
      cursorX: 62,
    },
    {
      title: 'R$ 718 recuperados',
      desc: 'Novas compras faturadas no caixa da loja.',
      metric: '+R$ 718 em caixa líquido',
      cursorX: 87,
    },
  ];

  // Autonomous workflow progression with virtual mouse clicking
  useEffect(() => {
    if (isPaused) return;

    let idx = 0;

    const runStep = () => {
      idx = (idx + 1) % steps.length;
      const target = steps[idx];

      // 1. Move cursor to step
      setCursorPos({ x: target.cursorX, y: 55 });

      // 2. Click with ripple
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setActiveStep(idx);
        }, 200);
      }, 550);
    };

    const timer = setInterval(runStep, 3200);

    return () => clearInterval(timer);
  }, [isPaused, steps]);

  return (
    <section id="customer-rescue" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              CUSTOMER RESCUE
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Saiba quem está deixando de comprar antes de perder o cliente.
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              A Lojario não apenas armazena cadastros de clientes em um banco de dados estático. Ela monitora o ritmo de recompra de cada pessoa e ajuda você a trazê-los de volta.
            </p>
          </div>
        </ScrollReveal>

        {/* Customer Rescue Surface */}
        <ScrollReveal delay={150}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            <GlassPanel className="p-6 sm:p-10 border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] space-y-8 relative overflow-hidden">
              {/* Virtual Cursor */}
              <VirtualCursor
                x={cursorPos.x}
                y={cursorPos.y}
                isClicking={isClicking}
                isVisible={!isPaused}
                label="Reativar"
              />

              {/* Top Cohort Overview */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-[#EF4444] font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                    <span>Alerta de Retenção Ativo</span>
                  </span>
                  <div className="text-2xl sm:text-3xl font-semibold text-white">
                    <AnimatedNumber value={17} suffix=" clientes" /> em risco de abandono
                  </div>
                </div>

                <div className="flex items-center gap-6 sm:gap-8">
                  <div>
                    <div className="text-xs text-white/40">Histórico de compras</div>
                    <div className="text-lg sm:text-xl font-semibold text-white">
                      <AnimatedNumber value={4320} prefix="R$ " />
                    </div>
                  </div>
                  <div className="border-l border-white/[0.08] pl-6 sm:pl-8">
                    <div className="text-xs text-white/40">Tempo médio sem comprar</div>
                    <div className="text-lg sm:text-xl font-semibold text-white/80">
                      <AnimatedNumber value={67} suffix=" dias" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Recovery Workflow Indicator - LOCKED UNIFORM CARD HEIGHTS */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider text-white/40 font-medium">
                    Fluxo Autônomo de Reativação
                  </span>
                  <span className="text-xs text-[#1A8CFF] flex items-center gap-1.5 font-medium">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Demonstração contínua</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {steps.map((step, index) => {
                    const isCurrent = activeStep === index;
                    const isCompleted = activeStep > index;

                    return (
                      <div
                        key={index}
                        onClick={() => {
                          setIsPaused(true);
                          setActiveStep(index);
                        }}
                        className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 space-y-2 relative overflow-hidden h-[155px] flex flex-col justify-between ${
                          isCurrent
                            ? 'bg-[#1A8CFF]/15 border-[#1A8CFF]/50 shadow-[0_0_25px_rgba(26,140,255,0.2)] ring-1 ring-[#1A8CFF]/30'
                            : isCompleted
                            ? 'bg-white/[0.05] border-white/20'
                            : 'bg-white/[0.015] border-white/[0.05] opacity-50'
                        }`}
                      >
                        {isCurrent && (
                          <div
                            className="absolute bottom-0 left-0 h-[2px] bg-[#1A8CFF]"
                            style={{ width: '100%' }}
                          />
                        )}

                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-xs font-mono ${isCurrent ? 'text-[#1A8CFF] font-bold' : 'text-white/40'}`}>
                              0{index + 1}
                            </span>
                            {isCompleted ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400 stroke-[2.5]" />
                            ) : isCurrent ? (
                              <span className="w-2 h-2 rounded-full bg-[#1A8CFF] animate-ping" />
                            ) : null}
                          </div>

                          <div className="text-sm font-semibold text-white tracking-tight">
                            {step.title}
                          </div>

                          <div className="text-xs text-white/50 leading-normal line-clamp-2 mt-1">
                            {step.desc}
                          </div>
                        </div>

                        <div className="pt-2 border-t border-white/[0.04] text-xs font-medium text-white/80">
                          {step.metric}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Trigger Banner */}
              <div className="p-5 sm:p-6 rounded-xl bg-white/[0.025] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="text-sm font-medium text-white">
                    Reativação pronta para disparo
                  </div>
                  <div className="text-xs text-white/50">
                    A Lojario prepara o texto sob medida respeitando o estilo e histórico de compras de cada cliente.
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsPaused(true);
                    setActiveStep(1);
                    setTimeout(() => setActiveStep(2), 600);
                    setTimeout(() => setActiveStep(3), 1200);
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#1A8CFF] hover:bg-[#3B9DFF] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(26,140,255,0.4)] flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Disparar campanha agora</span>
                </button>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
