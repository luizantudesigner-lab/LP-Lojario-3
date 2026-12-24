import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { Sparkles, MessageCircle } from 'lucide-react';

export const CustomersAISection: React.FC = () => {
  const [showExample, setShowExample] = useState<boolean>(false);

  const customers = [
    {
      name: 'Cliente 01',
      lastPurchase: 'Há 4 dias',
      ordersCount: 8,
      totalSpent: 'R$ 2.450,00',
      points: 245,
      status: 'Compra frequente',
    },
    {
      name: 'Cliente 02',
      lastPurchase: 'Há 64 dias',
      ordersCount: 11,
      totalSpent: 'R$ 3.890,00',
      points: 389,
      status: 'Sem voltar',
    },
    {
      name: 'Cliente 03',
      lastPurchase: 'Há 72 dias',
      ordersCount: 6,
      totalSpent: 'R$ 1.940,00',
      points: 194,
      status: 'Sem voltar',
    },
    {
      name: 'Cliente 04',
      lastPurchase: 'Há 12 dias',
      ordersCount: 3,
      totalSpent: 'R$ 870,00',
      points: 87,
      status: 'Cliente nova',
    },
  ];

  return (
    <section id="clientes" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Clientes
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Veja quem parou de comprar{' '}
              <span className="text-white/60 font-normal">e encontre um bom motivo para chamar de volta.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              O Lio destaca quem comprava com frequência e sumiu. Consulte o histórico do cliente e, no plano Intelligence, peça ajuda para escrever um convite.
            </p>
          </div>
        </ScrollReveal>

        {/* Customer Directory + AI Action */}
        <ScrollReveal delay={150}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Exemplo fictício de cadastro (7 cols) */}
            <div className="lg:col-span-7">
              <GlassPanel className="p-5 sm:p-7 border border-white/[0.12] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] space-y-5 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs font-semibold text-white uppercase tracking-wider">
                      Cadastro de Clientes
                    </span>
                    <span className="text-xs text-white/40">Dados de exemplo</span>
                  </div>

                  <div className="overflow-x-auto mt-3 -mx-1 px-1 scroll-fade-x">
                    <table className="w-full min-w-[520px] text-left text-xs [&_th]:whitespace-nowrap [&_th]:pr-4">
                      <thead>
                        <tr className="border-b border-white/[0.06] text-white/40 uppercase tracking-wider text-[10px]">
                          <th className="pb-2.5 font-medium">Cliente</th>
                          <th className="pb-2.5 font-medium">Última compra</th>
                          <th className="pb-2.5 font-medium">Compras</th>
                          <th className="pb-2.5 font-medium">Total gasto</th>
                          <th className="pb-2.5 font-medium text-right">Pontos</th>
                        </tr>
                      </thead>
                      <tbody className="stagger-in divide-y divide-white/[0.04]">
                        {customers.map((c, i) => (
                          <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                            <td className="py-3 pr-3">
                              <div className="font-medium text-white">{c.name}</div>
                              <div className="text-[10px] text-white/40">{c.status}</div>
                            </td>
                            <td className="py-3 text-white/70">{c.lastPurchase}</td>
                            <td className="py-3 text-white/60">{c.ordersCount} pedidos</td>
                            <td className="py-3 font-semibold text-white">{c.totalSpent}</td>
                            <td className="py-3 text-right text-amber-400 font-medium">{c.points} pts</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.05] text-[11px] text-white/45 flex items-center justify-between">
                  <span>Um bom atendimento não termina quando a venda acaba.</span>
                  <span className="text-emerald-400">Histórico unificado</span>
                </div>
              </GlassPanel>
            </div>

            {/* Right: AI Opportunity & Campaign Preparation (5 cols) */}
            <div className="lg:col-span-5">
              <GlassPanel className="p-5 sm:p-7 border border-[#087CFF]/30 bg-[#087CFF]/[0.03] shadow-[0_25px_60px_-15px_rgba(8,124,255,0.15)] space-y-5 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#087CFF]" />
                    <span className="text-xs font-semibold text-[#087CFF] uppercase tracking-wider">
                      Exemplo de aviso do Lio
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                    <p className="text-sm font-semibold text-white leading-snug">
                      “Dois clientes que compravam com frequência estão há mais de 60 dias sem voltar.”
                    </p>
                    <p className="text-xs text-white/60 leading-relaxed">
                      Antes de mandar uma promoção para todo mundo, veja se chegou algo parecido com o que essas pessoas gostam de comprar.
                    </p>
                  </div>

                  {/* Exemplo de texto do Intelligence */}
                  {showExample ? (
                    <div className="p-4 rounded-xl bg-white/[0.04] border border-white/10 space-y-3 animate-fade-in">
                      <div className="text-xs font-medium text-white flex items-center justify-between">
                        <span>Sugestão do Lio</span>
                        <span className="text-[10px] text-amber-400">Exemplo</span>
                      </div>
                      <p className="text-xs text-white/75 bg-black/40 p-3 rounded-lg border border-white/[0.06] italic">
                        “Oi, tudo bem? Chegou uma cor nova daquela blusa de linho que você levou. Quer que eu te mande uma foto?”
                      </p>

                      <button
                        type="button"
                        onClick={() => setShowExample(false)}
                        className="text-xs font-medium text-[#5AAEFF] hover:text-white"
                      >
                        Fechar exemplo
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        onClick={() => setShowExample(true)}
                        className="btn-primary flex-1 py-2.5 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(8,124,255,0.3)]"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Ver exemplo de mensagem</span>
                      </button>
                    </div>
                  )}
                </div>

                <div className="text-[11px] text-white/45">
                  O Lio prepara o texto. Quem revisa e envia é você.
                </div>
              </GlassPanel>
            </div>
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
