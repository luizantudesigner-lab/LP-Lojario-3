import { essential } from '../lib/plans';
import React, { useEffect, useRef, useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Check, CreditCard, FileSpreadsheet, FileText, BrainCircuit, Sparkles, Package, Receipt, Users, Percent } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { GlassPanel } from '../components/GlassPanel';
import { EASE_OUT, SPRING, swap } from '../lib/motion';

const steps = [
  {
    icon: CreditCard,
    title: 'Assine a Lojario',
    desc: 'Escolha o plano e use o e-mail do dono da loja. Após a confirmação do pagamento, você recebe o link para ativar o acesso.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Traga seus dados',
    desc: 'Importe produtos e clientes da planilha do seu sistema atual, ou dê entrada nos produtos pelo XML da nota de compra.',
  },
  {
    icon: BrainCircuit,
    title: 'Registre as vendas',
    desc: 'O caixa atualiza o estoque e o histórico de compras. O Lio usa esses registros para mostrar o que precisa de atenção.',
  },
  {
    icon: Sparkles,
    title: 'Confira os avisos do Lio',
    desc: 'Veja o que está acabando, quem sumiu e o que falta receber. A partir do Pro, o dono também pode pedir uma análise com IA.',
  },
];

const learning = [
  { icon: Package, label: 'Produtos e estoque', count: '1.429 itens' },
  { icon: Receipt, label: 'Histórico de vendas', count: '3.812 vendas' },
  { icon: Users, label: 'Clientes', count: '482 clientes' },
  { icon: Percent, label: 'Custos e margens', count: 'por produto' },
];

const STEP_MS = 4200;

export const HowItStartsSection: React.FC = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });

  useEffect(() => {
    if (!inView || paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, inView, paused]);

  return (
    <section id="como-comeca" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">Como começa</div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Ative sua conta{' '}
              <span className="text-white/60 font-normal">e organize a loja com o Lio.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Você pode trazer uma planilha ou começar pelo primeiro produto. O Lio mostra onde clicar para configurar a loja e cadastrar produtos e clientes.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <div
            ref={ref}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-4"
          >
            {/* Etapas */}
            <div className="lg:col-span-5 relative">
              {/* trilho vertical que enche conforme avança */}
              <div className="absolute left-[30px] -translate-x-1/2 top-9 bottom-9 w-px bg-white/[0.08] hidden sm:block" aria-hidden="true">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-[#087CFF] to-[#5AAEFF] origin-top"
                  animate={{ scaleY: active / (steps.length - 1) }}
                  transition={SPRING.soft}
                />
              </div>
              <ol className="space-y-2">
                {steps.map((s, i) => {
                  const Icon = s.icon;
                  const isActive = i === active;
                  const done = i < active;
                  return (
                    <li key={s.title}>
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        className="relative w-full text-left p-3.5 sm:p-4 rounded-xl flex gap-4 items-start"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="start-active"
                            transition={SPRING.soft}
                            className="absolute inset-0 rounded-xl bg-white/[0.05] border border-[#087CFF]/40"
                          />
                        )}
                        <span
                          className={`relative z-10 shrink-0 w-6 h-6 sm:w-7 sm:h-7 mt-0.5 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#087CFF] border-[#087CFF] text-white'
                              : done
                              ? 'bg-[#0B1A2E] border-[#087CFF]/50 text-[#5AAEFF]'
                              : 'bg-[#0A0D13] border-white/15 text-white/40'
                          }`}
                        >
                          {done ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : <Icon className="w-3.5 h-3.5" />}
                        </span>
                        <span className="relative z-10 space-y-1">
                          <span className="block text-[11px] font-medium text-[#5AAEFF]">Passo {i + 1}</span>
                          <span className={`block text-sm sm:text-base font-semibold transition-colors ${isActive ? 'text-white' : 'text-white/70'}`}>
                            {s.title}
                          </span>
                          <span className={`block text-xs sm:text-sm leading-relaxed transition-colors ${isActive ? 'text-white/65' : 'text-white/40'}`}>
                            {s.desc}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Painel visual de cada etapa */}
            <GlassPanel className="lg:col-span-7 p-5 sm:p-7 border border-white/[0.12] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] min-h-[380px] flex flex-col">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.07] mb-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#087CFF]" />
                  <span className="text-xs font-semibold text-white/90">Exemplo de configuração</span>
                </div>
                <span className="text-[11px] text-white/40 tabular-nums">{active + 1} de {steps.length}</span>
              </div>

              <AnimatePresence mode="wait">
                {active === 0 && (
                  <motion.div key="s0" {...swap} className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <div className="text-sm font-semibold text-white">Plano {essential.name}</div>
                          <div className="text-xs text-white/50">Gestão e Lojario Equipe</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-white tabular-nums">{essential.first}<span className="text-xs text-white/50 font-normal"> no 1º mês</span></div>
                          <div className="text-[11px] text-emerald-400">Depois {essential.monthly}/mês</div>
                        </div>
                      </div>
                      {['Caixa e estoque prontos', 'Avisos e tutoriais do Lio', 'Acesso pelo celular e computador'].map((t, i) => (
                        <motion.div
                          key={t}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + i * 0.15, duration: 0.5, ease: EASE_OUT }}
                          className="flex items-center gap-2 text-sm text-white/80"
                        >
                          <Check className="w-4 h-4 text-emerald-400" /> {t}
                        </motion.div>
                      ))}
                    </div>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8, ...SPRING.snappy }}
                      className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" /> Após o pagamento, confira seu e-mail.
                    </motion.div>
                  </motion.div>
                )}

                {active === 1 && <ImportStep key="s1" />}
                {active === 2 && <LearnStep key="s2" />}

                {active === 3 && (
                  <motion.div key="s3" {...swap} className="space-y-3">
                    <div className="text-sm text-white/80">
                      <span className="text-white font-semibold">Bom dia, Rafael.</span> Veja os destaques de hoje.
                    </div>
                    {[
                      { t: '3 produtos podem acabar esta semana', c: 'text-amber-400', tag: 'Estoque' },
                      { t: '12 clientes frequentes sumiram há 60 dias', c: 'text-[#5AAEFF]', tag: 'Clientes' },
                      { t: 'R$ 4.820 parados em peças sem giro', c: 'text-emerald-400', tag: 'Financeiro' },
                    ].map((n, i) => (
                      <motion.div
                        key={n.t}
                        initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay: 0.15 + i * 0.18, duration: 0.6, ease: EASE_OUT }}
                        className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between gap-3"
                      >
                        <span className="text-sm text-white/85">{n.t}</span>
                        <span className={`text-[11px] font-medium shrink-0 ${n.c}`}>{n.tag}</span>
                      </motion.div>
                    ))}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="text-xs text-white/45 pt-1"
                    >
                      Abra cada aviso para ver os detalhes.
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              <p className="mt-auto pt-6 text-[11px] text-white/35">Números ilustrativos de uma loja de exemplo.</p>
            </GlassPanel>
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};

/** Passo 2: importação dos dados do sistema antigo, arquivo por arquivo. */
const imports = [
  { icon: FileSpreadsheet, file: 'produtos-sistema-antigo.xlsx', result: '1.429 produtos reconhecidos' },
  { icon: FileSpreadsheet, file: 'clientes.csv', result: '482 clientes importados' },
  { icon: FileText, file: 'nota-compra-4512.xml', result: '+38 peças no estoque' },
];

const ImportStep: React.FC = () => {
  const [done, setDone] = useState(0);

  useEffect(() => {
    const timers = imports.map((_, i) => setTimeout(() => setDone(i + 1), 700 + i * 900));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div {...swap} className="space-y-3">
      <div className="text-sm text-white/70">Traga o que você já tem, sem digitar tudo de novo:</div>
      {imports.map(({ icon: Icon, file, result }, i) => (
        <motion.div
          key={file}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15, duration: 0.5, ease: EASE_OUT }}
          className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between gap-3"
        >
          <span className="flex items-center gap-2.5 text-sm text-white/85 min-w-0">
            <Icon className="w-4 h-4 text-[#5AAEFF] shrink-0" />
            <span className="truncate">{file}</span>
          </span>
          <AnimatePresence mode="wait" initial={false}>
            {done > i ? (
              <motion.span key="ok" {...swap} className="flex items-center gap-1.5 text-xs text-emerald-400 shrink-0">
                <Check className="w-3.5 h-3.5" /> {result}
              </motion.span>
            ) : (
              <motion.span key="wait" {...swap} className="flex items-center gap-1.5 text-xs text-white/45 shrink-0">
                <motion.span
                  className="w-3.5 h-3.5 rounded-full border-2 border-[#087CFF] border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                />
                Lendo…
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
      <p className="text-xs text-white/45 pt-1">Planilha do seu sistema atual, uma planilha sua ou o XML das notas de compra.</p>
    </motion.div>
  );
};

/** Passo 3: a IA lendo os dados da loja, item por item. */
const LearnStep: React.FC = () => {
  return (
    <motion.div {...swap} className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <BrainCircuit className="w-4 h-4 text-[#5AAEFF]" />
        <span className="text-shimmer">Conferindo os registros da loja…</span>
      </div>
      {learning.map(({ icon: Icon, label, count }, i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.18, duration: 0.5, ease: EASE_OUT }}
          className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] space-y-2"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-white/85">
              <Icon className="w-4 h-4 text-white/50" /> {label}
            </span>
            <span className="text-xs text-white/50 tabular-nums">{count}</span>
          </div>
          <div className="h-1 rounded-full bg-white/[0.06] overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#087CFF] to-[#5AAEFF]"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.2 + i * 0.55, duration: 0.9, ease: EASE_OUT }}
            />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};
