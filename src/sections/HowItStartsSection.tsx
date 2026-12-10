import React, { useEffect, useRef, useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Check, CreditCard, PlugZap, BrainCircuit, Sparkles, Package, Receipt, Users, Percent } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { GlassPanel } from '../components/GlassPanel';
import { EASE_OUT, SPRING, swap } from '../lib/motion';

const steps = [
  {
    icon: CreditCard,
    title: 'Assine a Lojario',
    desc: 'Crie sua conta e teste por 7 dias grátis. Seu caixa, estoque e clientes ficam prontos para usar.',
  },
  {
    icon: PlugZap,
    title: 'Conecte a sua IA',
    desc: 'Escolha quem vai trabalhar na sua loja: o Gemini, sem custo, ou o ChatGPT e o Claude, se você já tem um plano.',
  },
  {
    icon: BrainCircuit,
    title: 'Ela estuda sua loja',
    desc: 'A IA lê seus produtos, vendas, clientes e custos para entender como a sua loja funciona de verdade.',
  },
  {
    icon: Sparkles,
    title: 'E começa a trabalhar',
    desc: 'A partir daí, ela acompanha tudo, te avisa do que importa e responde quando você perguntar.',
  },
];

const providers = [
  { name: 'Gemini', note: 'Uso gratuito', tone: 'emerald' },
  { name: 'ChatGPT', note: 'Com o seu plano', tone: 'white' },
  { name: 'Claude', note: 'Com o seu plano', tone: 'white' },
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
              Assine, conecte sua IA{' '}
              <span className="text-white/60 font-normal">e ela começa a conhecer sua loja.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Você não precisa configurar nada complicado nem ensinar a IA. Ela aprende com o que já está registrado
              na sua loja e fica mais precisa a cada venda.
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
                  <span className="text-xs font-semibold text-white/90">Configuração da Lojario</span>
                </div>
                <span className="text-[11px] text-white/40 tabular-nums">{active + 1} de {steps.length}</span>
              </div>

              <AnimatePresence mode="wait">
                {active === 0 && (
                  <motion.div key="s0" {...swap} className="space-y-4">
                    <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-4">
                      <div className="flex items-baseline justify-between">
                        <div>
                          <div className="text-sm font-semibold text-white">Plano Lojario</div>
                          <div className="text-xs text-white/50">Sistema completo + equipe de IA</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-white tabular-nums">R$ 79,90<span className="text-xs text-white/50 font-normal">/mês</span></div>
                          <div className="text-[11px] text-emerald-400">7 dias grátis</div>
                        </div>
                      </div>
                      {['Caixa e estoque prontos', 'Cadastro de clientes', 'Acesso pelo celular e computador'].map((t, i) => (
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
                      <Check className="w-4 h-4" /> Conta criada. Próximo passo: escolher sua IA.
                    </motion.div>
                  </motion.div>
                )}

                {active === 1 && <ConnectStep key="s1" />}
                {active === 2 && <LearnStep key="s2" />}

                {active === 3 && (
                  <motion.div key="s3" {...swap} className="space-y-3">
                    <div className="text-sm text-white/80">
                      <span className="text-white font-semibold">Bom dia, Rafael.</span> Já conheço sua loja. Hoje eu olharia para:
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
                      Você decide o que fazer. Ela prepara o resto.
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

/** Passo 2: escolha da IA — o destaque passa pelas opções e "conecta" o Gemini. */
const ConnectStep: React.FC = () => {
  const [picked, setPicked] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const a = setTimeout(() => setPicked(0), 500);
    const b = setTimeout(() => setConnected(true), 1700);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  return (
    <motion.div {...swap} className="space-y-4">
      <div className="text-sm text-white/70">Qual IA vai trabalhar na sua loja?</div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {providers.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setPicked(i);
              setConnected(false);
              setTimeout(() => setConnected(true), 900);
            }}
            className="relative p-4 rounded-xl text-left border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
          >
            {picked === i && (
              <motion.span
                layoutId="provider-pick"
                transition={SPRING.snappy}
                className="absolute inset-0 rounded-xl border border-[#087CFF]/60 bg-[#087CFF]/[0.08] shadow-[0_0_24px_-6px_rgba(8,124,255,0.5)]"
              />
            )}
            <span className="relative block text-sm font-semibold text-white">{p.name}</span>
            <span className={`relative block text-[11px] mt-0.5 ${p.tone === 'emerald' ? 'text-emerald-400' : 'text-white/45'}`}>
              {p.note}
            </span>
          </button>
        ))}
      </div>
      <div className="h-12">
        <AnimatePresence mode="wait">
          {picked !== null && !connected && (
            <motion.div key="c" {...swap} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07] text-sm flex items-center gap-2">
              <motion.span
                className="w-4 h-4 rounded-full border-2 border-[#087CFF] border-t-transparent"
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
              />
              <span className="text-shimmer">Conectando {providers[picked].name}…</span>
            </motion.div>
          )}
          {picked !== null && connected && (
            <motion.div key="ok" {...swap} className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-sm flex items-center gap-2">
              <Check className="w-4 h-4" /> {providers[picked].name} conectado à sua loja.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

/** Passo 3: a IA lendo os dados da loja, item por item. */
const LearnStep: React.FC = () => {
  return (
    <motion.div {...swap} className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <BrainCircuit className="w-4 h-4 text-[#5AAEFF]" />
        <span className="text-shimmer">Estudando como sua loja funciona…</span>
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
