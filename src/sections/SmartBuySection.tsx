import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

const brl = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const SmartBuySection: React.FC = () => {
  const [isReviewing, setIsReviewing] = useState<boolean>(false);
  const [isApproved, setIsApproved] = useState<boolean>(false);

  const suggestionItems = [
    { name: 'Camiseta Essential', qty: 20, unitCost: 38.0, total: 760.0, reason: 'Giro alto · Cobertura 4 dias' },
    { name: 'Calça Slim Alfaiataria', qty: 10, unitCost: 85.0, total: 850.0, reason: 'Grade 38/40 esgotando' },
    { name: 'Boné Classic Bordado', qty: 15, unitCost: 42.0, total: 630.0, reason: 'Acessório líder de ticket' },
    { name: 'Bermuda Sarja Casual', qty: 10, unitCost: 70.0, total: 700.0, reason: 'Reposição sazonal' },
  ];

  const estimatedTotal = 2940.0;

  return (
    <section id="compras" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Seu comprador
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Diga quanto pode gastar.{' '}
              <span className="text-white/60 font-normal">Ele monta a lista de compras.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              A Lojario cruza o que mais vende, o que está acabando e o lucro de cada produto para montar a reposição que rende mais com o seu dinheiro, item por item e com a quantidade. Você revisa e aprova.
            </p>
          </div>
        </ScrollReveal>

        {/* Smart Buy Simulation Canvas */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-7 sm:p-10 border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-6">
            {/* Conversation exchange */}
            <div className="space-y-4">
              {/* User Prompt */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-xs font-semibold text-white shrink-0">
                  Você
                </div>
                <div>
                  <div className="text-xs text-white/40 mb-0.5">Pergunta feita:</div>
                  <div className="text-sm font-medium text-white">
                    “Tenho R$ 3.000 para comprar mercadorias. O que você recomenda?”
                  </div>
                </div>
              </div>

              {/* AI Response Header */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-[#087CFF]/10 border border-[#087CFF]/20">
                <div className="w-7 h-7 rounded-lg bg-[#087CFF] flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#087CFF] uppercase tracking-wider">
                    Ask Lojario · Sugestão de Compra
                  </div>
                  <p className="text-sm text-white/90 leading-relaxed">
                    “Preparei uma sugestão de compra considerando seus produtos de maior giro e o estoque atual.”
                  </p>
                </div>
              </div>
            </div>

            {/* Simplified Table */}
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-5 space-y-4">
              <div className="overflow-x-auto -mx-1 px-1 scroll-fade-x">
                <table className="w-full min-w-[600px] text-left text-xs [&_th]:whitespace-nowrap [&_th]:pr-4">
                  <thead>
                    <tr className="border-b border-white/[0.06] text-white/40 uppercase tracking-wider text-[10px]">
                      <th className="pb-3 font-medium">Produto</th>
                      <th className="pb-3 font-medium">Quantidade sugerida</th>
                      <th className="pb-3 font-medium">Motivo da sugestão</th>
                      <th className="pb-3 font-medium text-right">Subtotal estimado</th>
                    </tr>
                  </thead>
                  <tbody className="stagger-in divide-y divide-white/[0.04]">
                    {suggestionItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3 font-medium text-white">{item.name}</td>
                        <td className="py-3 text-white/80">
                          <span className="font-semibold text-white">{item.qty}</span> unidades
                        </td>
                        <td className="py-3 text-white/50 text-[11px]">{item.reason}</td>
                        <td className="py-3 text-right font-mono text-white">
                          R$ {brl(item.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary and Action Bar */}
              <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-white/50">Investimento estimado:</div>
                  <div className="text-xl sm:text-2xl font-bold text-emerald-400">
                    R$ {brl(estimatedTotal)}
                  </div>
                  <div className="text-[11px] text-white/40 mt-0.5">
                    Sobram R$ 60,00 de reserva do seu orçamento de R$ 3.000.
                  </div>
                </div>

                {isApproved ? (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center gap-2">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>Lista aprovada! Salva para envio ao fornecedor.</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsApproved(true)}
                    className="btn-primary px-6 py-3 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_6px_20px_rgba(8,124,255,0.35)] flex items-center justify-center gap-2"
                  >
                    <span>Revisar sugestão</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="text-xs text-white/45 flex items-center justify-between">
              <span>A sugestão é sempre revisada e confirmada pelo proprietário antes de qualquer pedido.</span>
              <span className="text-[#087CFF]">Controle financeiro total</span>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
