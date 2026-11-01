import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { VirtualCursor } from '../components/VirtualCursor';

interface GuardAlert {
  id: string;
  title: string;
  desc: string;
  severity: 'risco' | 'alerta' | 'atencao';
  timestamp: string;
  operator: string;
  detail: string;
  cursorY: number;
}

export const OwnerGuard: React.FC = () => {
  const [selectedAlert, setSelectedAlert] = useState<string>('desconto');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 25, y: 28 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  const alerts: GuardAlert[] = [
    {
      id: 'desconto',
      title: 'Desconto acima da política',
      desc: 'Funcionário solicitou desconto de 32% no PDV 01.',
      severity: 'alerta',
      timestamp: 'Hoje às 14:22',
      operator: 'Operador: Lucas M. (Caixa 01)',
      cursorY: 28,
      detail: 'Política máxima da loja é de 15%. Desconto de 32% em compra de R$ 480 foi barrado e aguarda aprovação do proprietário no aplicativo móvel.',
    },
    {
      id: 'caixa',
      title: 'Diferença de caixa',
      desc: 'Diferença de R$ 84 detectada no fechamento do turno.',
      severity: 'risco',
      timestamp: 'Ontem às 21:05',
      operator: 'Turno da Noite · Caixa Central',
      cursorY: 48,
      detail: 'Total registrado em dinheiro físico divergente do relatório de sangria. O sistema registrou auditoria com cédulas declaradas e histórico de troco.',
    },
    {
      id: 'cancelamentos',
      title: 'Cancelamentos fora do padrão',
      desc: '6 cancelamentos pelo mesmo operador nesta semana.',
      severity: 'alerta',
      timestamp: 'Últimos 4 dias',
      operator: 'Operador: Julia T. (Balcão)',
      cursorY: 68,
      detail: 'Volume 400% acima da média da equipe (média: 1,2 cancelamentos/semana). Cada cupom cancelado foi auditado com horário e itens.',
    },
    {
      id: 'ajuste-estoque',
      title: 'Ajuste de estoque manual',
      desc: '42 unidades removidas manualmente sem venda vinculada.',
      severity: 'atencao',
      timestamp: 'Terça-feira às 18:30',
      operator: 'Motivo declarado: "Avaria / Mostruário"',
      cursorY: 88,
      detail: 'Itens de alto valor da marca própria retirados do sistema sem documento de descarte assinado ou conferência do gerente.',
    },
  ];

  // Autonomous alert cycling with virtual mouse
  useEffect(() => {
    if (isPaused) return;

    let idx = 0;

    const runStep = () => {
      idx = (idx + 1) % alerts.length;
      const target = alerts[idx];

      // 1. Move cursor to alert card
      setCursorPos({ x: 25, y: target.cursorY });

      // 2. Click with ripple
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setSelectedAlert(target.id);
        }, 200);
      }, 600);
    };

    const timer = setInterval(runStep, 4000);

    return () => clearInterval(timer);
  }, [isPaused, alerts]);

  const current = alerts.find((a) => a.id === selectedAlert) || alerts[0];

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              OWNER GUARD
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Saiba o que acontece mesmo quando você não está na loja.
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Tenha tranquilidade sabendo que o sistema audita transações atípicas, quebras de padrão e desvios de conduta em tempo real no seu celular.
            </p>
          </div>
        </ScrollReveal>

        {/* Owner Guard Surface */}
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
                label="Auditoria"
              />

              <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs uppercase tracking-wider text-white/40 font-medium">
                    Auditoria de perdas e conformidade
                  </span>
                </div>
                <div className="text-xs text-[#1A8CFF] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-pulse" />
                  <span>Auditoria em tempo real</span>
                </div>
              </div>

              {/* Master / Detail Split */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* List of 4 security alerts (6 cols) */}
                <div className="lg:col-span-6 space-y-2.5">
                  {alerts.map((alert) => {
                    const isSelected = selectedAlert === alert.id;
                    return (
                      <div
                        key={alert.id}
                        onClick={() => {
                          setIsPaused(true);
                          setSelectedAlert(alert.id);
                        }}
                        className={`p-4 rounded-xl cursor-pointer border transition-all duration-300 space-y-1 relative overflow-hidden ${
                          isSelected
                            ? 'bg-white/[0.08] border-[#1A8CFF]/50 shadow-md ring-1 ring-[#1A8CFF]/30'
                            : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.035]'
                        }`}
                      >
                        {isSelected && !isPaused && (
                          <div
                            className="absolute bottom-0 left-0 h-[2px] bg-[#1A8CFF]"
                            style={{ width: '100%' }}
                          />
                        )}

                        <div className="flex items-center justify-between">
                          <span className={`text-sm font-medium ${isSelected ? 'text-white' : 'text-white/80'}`}>
                            {alert.title}
                          </span>
                          <span className="text-[11px] text-white/40 tabular-nums">
                            {alert.timestamp}
                          </span>
                        </div>
                        <div className="text-xs text-white/55 leading-normal">
                          {alert.desc}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Event Audit Dossier (6 cols) - LOCKED MIN-HEIGHT to prevent site jumping */}
                <div className="lg:col-span-6 bg-white/[0.025] rounded-xl border border-white/[0.07] p-6 space-y-5 transition-all duration-300 min-h-[330px] flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <span className="text-xs uppercase tracking-wider text-[#1A8CFF] font-medium">
                        Registro de Auditoria
                      </span>
                      <span className="text-xs text-white/40">{current.operator}</span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-base font-semibold text-white tracking-tight">
                        {current.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                        {current.detail}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <span className="text-white/40">Notificação enviada ao celular do proprietário</span>
                    <span className="text-emerald-400 font-medium">Protegido</span>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
