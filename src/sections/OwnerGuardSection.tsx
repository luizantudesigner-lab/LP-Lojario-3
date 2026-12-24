import React from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { UsersRound, CalendarDays, ListChecks, MessagesSquare } from 'lucide-react';

export const OwnerGuardSection: React.FC = () => {
  const events = [
    {
      title: 'Deixar um recado para quem abre a loja',
      detail: 'A vendedora avisa que uma cliente vai passar de manhã para provar uma blusa. Quem abre a loja vê o recado ao chegar.',
      time: 'Ontem',
      operator: 'Turno da tarde',
      icon: MessagesSquare,
      tag: 'Passagem de turno',
    },
    {
      title: 'Combinar quem vai atender',
      detail: 'Você confere a escala e pede ao vendedor da manhã que separe a blusa.',
      time: 'Hoje',
      operator: 'Dono da loja',
      icon: CalendarDays,
      tag: 'Escala e missões',
    },
    {
      title: 'Conferir se a peça ficou pronta',
      detail: 'O vendedor separa a blusa e marca a tarefa como concluída. Você acompanha pelo celular, mesmo fora da loja.',
      time: 'Antes de a cliente chegar',
      operator: 'Turno da manhã',
      icon: ListChecks,
      tag: 'Missão concluída',
    },
  ];

  return (
    <section id="supervisao" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Lojario Equipe
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Você saiu da loja.{' '}
              <span className="text-white/60 font-normal">Quem ficou com o pedido da cliente?</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              No Lojario Equipe, cada pessoa entra com a própria senha, troca mensagens e sabe o que precisa fazer. Você escolhe os acessos e vê o que já foi resolvido.
            </p>
          </div>
        </ScrollReveal>

        {/* Minimalist Activity Log */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-7 sm:p-10 border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
              <div className="flex items-center gap-2">
                <UsersRound className="w-4 h-4 text-[#087CFF]" />
                <span className="text-xs font-semibold text-white uppercase tracking-wider">
                  Exemplo de troca de turno
                </span>
              </div>
              <span className="text-xs text-white/40">
                Em todos os planos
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

            <div className="pt-2 text-xs text-white/60 flex flex-wrap gap-2 items-center justify-between">
              <span>Novas mensagens e tarefas geram avisos.</span>
              <span className="text-emerald-400">Com a Lojario aberta</span>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
