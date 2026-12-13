import React, { useEffect, useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Boxes, ShoppingBag, Landmark, HeartHandshake, ShieldCheck, BarChart3, Clock, Wallet } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { GlassPanel } from '../components/GlassPanel';

const PRICE = 149.9; // preço normal do plano Pro, com a equipe de IA (sem o desconto do 1º mês)
const WEEKS_PER_MONTH = 4.3;

const tasks = [
  { icon: Boxes, label: 'Conferir estoque e ver o que está acabando', def: 3 },
  { icon: ShoppingBag, label: 'Decidir o que comprar e montar pedidos', def: 2 },
  { icon: Landmark, label: 'Fazer contas de lucro, margem e valores a receber', def: 2 },
  { icon: HeartHandshake, label: 'Acompanhar clientes e chamar quem sumiu', def: 2 },
  { icon: ShieldCheck, label: 'Conferir descontos, cancelamentos e caixa', def: 2 },
  { icon: BarChart3, label: 'Montar relatórios e acompanhar metas', def: 3 },
];

const brl = (n: number, d = 0) =>
  n.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });

/** Número que desliza até o novo valor. */
const Rolling: React.FC<{ value: number; format: (n: number) => string; className?: string }> = ({ value, format, className }) => {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 120, damping: 22 });
  const text = useTransform(spring, (v) => format(v));
  useEffect(() => mv.set(value), [value, mv]);
  return <motion.span className={`tabular-nums ${className ?? ''}`}>{text}</motion.span>;
};

export const SavingsSection: React.FC = () => {
  const [hours, setHours] = useState(tasks.map((t) => t.def));
  const [rate, setRate] = useState(25);

  const weekly = hours.reduce((a, b) => a + b, 0);
  const monthlyHours = weekly * WEEKS_PER_MONTH;
  const monthlyCost = monthlyHours * rate;
  const saving = Math.max(monthlyCost - PRICE, 0);
  const multiple = monthlyCost / PRICE;

  return (
    <section id="economia" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">Faça a conta</div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Quanto custa esse trabalho hoje{' '}
              <span className="text-white/60 font-normal">na sua loja?</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Alguém faz essas tarefas: você, um gerente ou um funcionário. Ajuste as horas e o valor da hora e veja
              quanto isso custa por mês, comparado à Lojario.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Entradas */}
            <GlassPanel enableMouseGlow={false} className="lg:col-span-7 p-5 sm:p-7 border border-white/[0.1]">
              <div className="space-y-5">
                <div className="text-sm font-semibold text-white">Horas por semana gastas com:</div>
                {tasks.map(({ icon: Icon, label }, i) => (
                  <div key={label} className="space-y-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <label htmlFor={`h-${i}`} className="flex items-center gap-2 text-white/75">
                        <Icon className="w-4 h-4 text-[#5AAEFF] shrink-0" />
                        <span>{label}</span>
                      </label>
                      <span className="text-white font-semibold tabular-nums whitespace-nowrap">{hours[i]} h</span>
                    </div>
                    <input
                      id={`h-${i}`}
                      type="range"
                      min={0}
                      max={10}
                      step={1}
                      value={hours[i]}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setHours((h) => h.map((x, j) => (j === i ? v : x)));
                      }}
                      className="range w-full"
                    />
                  </div>
                ))}

                <div className="pt-4 border-t border-white/[0.07] space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <label htmlFor="rate" className="text-white/75">Quanto vale uma hora desse trabalho</label>
                    <span className="text-white font-semibold tabular-nums whitespace-nowrap">R$ {rate}/h</span>
                  </div>
                  <input
                    id="rate"
                    type="range"
                    min={15}
                    max={100}
                    step={5}
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="range w-full"
                  />
                  <p className="text-[11px] text-white/40">
                    Use o custo por hora de um funcionário, ou quanto vale a sua própria hora.
                  </p>
                </div>
              </div>
            </GlassPanel>

            {/* Resultado */}
            <GlassPanel className="lg:col-span-5 p-5 sm:p-7 border border-[#087CFF]/25 bg-[#087CFF]/[0.04]">
              <div className="flex flex-col h-full gap-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                      <Clock className="w-3.5 h-3.5" /> Horas por mês
                    </div>
                    <Rolling value={monthlyHours} format={(v) => `${brl(v)} h`} className="block text-2xl font-bold text-white mt-1" />
                  </div>
                  <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                    <div className="flex items-center gap-1.5 text-[11px] text-white/50">
                      <Wallet className="w-3.5 h-3.5" /> Custo por mês
                    </div>
                    <Rolling value={monthlyCost} format={(v) => `R$ ${brl(v)}`} className="block text-2xl font-bold text-white mt-1" />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <Bar label="Esse trabalho hoje" value={monthlyCost} max={Math.max(monthlyCost, PRICE)} tone="bg-white/30" />
                  <Bar label="Lojario" value={PRICE} max={Math.max(monthlyCost, PRICE)} tone="bg-gradient-to-r from-[#087CFF] to-[#5AAEFF]" />
                </div>

                <div className="mt-auto pt-5 border-t border-white/[0.08] space-y-1">
                  <div className="text-sm text-white/60">Diferença por mês</div>
                  <Rolling
                    value={saving}
                    format={(v) => `R$ ${brl(v)}`}
                    className="block text-4xl sm:text-5xl font-bold tracking-tight text-emerald-400"
                  />
                  <p className="text-sm text-white/60">
                    {multiple >= 2 ? (
                      <>
                        Esse trabalho custa <span className="text-white font-semibold tabular-nums">{brl(multiple)}x</span> o valor da
                        assinatura.
                      </>
                    ) : (
                      <>Ajuste as horas para ver a diferença.</>
                    )}
                  </p>
                </div>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>

        <p className="text-[11px] text-white/35 max-w-3xl">
          Valores iniciais são um exemplo; ajuste para a realidade da sua loja. A Lojario entrega a análise pronta e as
          decisões continuam com você, que leva minutos em vez de horas.
        </p>
        <TryFreeCTA />
      </div>
    </section>
  );
};

const Bar: React.FC<{ label: string; value: number; max: number; tone: string }> = ({ label, value, max, tone }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs">
      <span className="text-white/60">{label}</span>
      <span className="text-white/80 tabular-nums whitespace-nowrap">R$ {brl(value, value < 100 ? 2 : 0)}</span>
    </div>
    <div className="h-2.5 rounded-full bg-white/[0.05] overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${tone}`}
        initial={false}
        animate={{ width: `${Math.max((value / max) * 100, 1.5)}%` }}
        transition={{ type: 'spring', stiffness: 140, damping: 24 }}
      />
    </div>
  </div>
);
