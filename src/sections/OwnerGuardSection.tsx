import React from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { ShieldCheck, Tag, Banknote, XCircle, ArrowUpRight } from 'lucide-react';

export const OwnerGuardSection: React.FC = () => {
  const events = [
    {
      title: 'Desconto acima do padrão configurado',
      detail: 'Venda #1038 registrou desconto de 25% concedido no caixa. O limite autorizado para operadores é de 10%.',
      time: 'Hoje às 14:22',
      operator: 'Operador: Lucas M.',
      icon: Tag,
      tag: 'Notificação imediata',
    },
    {
      title: 'Ajuste no fechamento do caixa',
      detail: 'Diferença de R$ 12,50 entre o saldo físico apurado em cédulas e o registro do sistema no Caixa 02.',
      time: 'Ontem às 20:05',
      operator: 'Turno: Noite (Camila R.)',
      icon: Banknote,
      tag: 'Conferência de turno',
    },
    {
      title: 'Cancelamento de item após emissão',
      detail: 'Cancelamento manual de 1 unidade de Blazer Alfaiataria (R$ 349,00) com comanda já aberta.',
      time: 'Ontem às 17:15',
      operator: 'Operador: Lucas M.',
      icon: XCircle,
      tag: 'Registro de auditoria',
    },
  ];

  return (
    <section id="supervisao" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Seu supervisor
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Cada desconto e cancelamento, conferido.{' '}
              <span className="text-white/60 font-normal">Se algo sair do padrão, você fica sabendo.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Você define as regras, como o desconto máximo de cada vendedor. A Lojario acompanha cada venda e registra quem fez o quê, quando e em qual venda. O aviso chega na hora, não no fim do mês.
            </p>
          </div>
        </ScrollReveal>

        {/* Minimalist Activity Log */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-7 sm:p-10 border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#087CFF]" />
                <span className="text-xs font-semibold text-white uppercase tracking-wider">
                  Painel de Ocorrências e Alertas
                </span>
              </div>
              <span className="text-xs text-white/40">
                Acompanhamento em tempo real
              </span>
            </div>

            <div className="stagger-in space-y-3">
              {events.map((ev, i) => {
                const Icon = ev.icon;
                return (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.035] transition-colors space-y-2.5"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/70">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-semibold text-white">
                          {ev.title}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-white/40">
                        {ev.time}
                      </span>
                    </div>

                    <p className="text-xs text-white/65 leading-relaxed sm:pl-9">
                      {ev.detail}
                    </p>

                    <div className="flex items-center justify-between sm:pl-9 pt-1 text-[11px]">
                      <span className="text-white/40">{ev.operator}</span>
                      <span className="text-[#087CFF] font-medium">{ev.tag}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 text-xs text-white/40 flex items-center justify-between">
              <span>Controle e visibilidade sem microgerenciamento.</span>
              <span className="text-emerald-400">Notificações no celular</span>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
