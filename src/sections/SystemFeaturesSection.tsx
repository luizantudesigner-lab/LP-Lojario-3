import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { motion, AnimatePresence } from 'motion/react';
import {
  Receipt, Package, Users, Target, CalendarDays, FileCheck2, BarChart3, Wallet, UserCog, Sparkles, Check,
} from 'lucide-react';
import { ScrollReveal, RevealItem } from '../components/ScrollReveal';
import { GlassPanel } from '../components/GlassPanel';
import { EASE_OUT, SPRING } from '../lib/motion';

type Feature = {
  icon: typeof Receipt;
  title: string;
  desc: string;
  items: string[];
  span?: string;
  visual?: React.ReactNode;
};

/* ---------- mini visuais ---------- */

const ReceiptVisual = () => (
  <div className="relative mx-auto w-full max-w-[230px]">
    <motion.div
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: EASE_OUT }}
      className="rounded-xl bg-white/[0.06] border border-white/10 p-4 space-y-2 text-[11px] font-mono text-white/70 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
    >
      <div className="flex justify-between text-white/90 font-semibold">
        <span>RECIBO #1049</span>
        <span>15:42</span>
      </div>
      <div className="border-t border-dashed border-white/15" />
      <div className="flex justify-between"><span>Camisa Linho M</span><span>189,00</span></div>
      <div className="flex justify-between"><span>Calça Florença 38</span><span>240,00</span></div>
      <div className="flex justify-between text-amber-300/90"><span>Desconto</span><span>-29,00</span></div>
      <div className="border-t border-dashed border-white/15" />
      <div className="flex justify-between text-white font-semibold"><span>TOTAL · Pix</span><span>400,00</span></div>
      <div className="text-white/45">Cliente: Marina R. · +400 pts</div>
    </motion.div>
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ ...SPRING.snappy, delay: 0.7 }}
      className="absolute -top-2 -right-2 px-2 py-1 rounded-full bg-emerald-500 text-[10px] font-semibold text-white flex items-center gap-1 shadow-lg shadow-emerald-500/30"
    >
      <Check className="w-3 h-3 stroke-[3]" /> Gerado sozinho
    </motion.div>
  </div>
);

const calendar = [3, 5, 4, 6, 9, 8, 2, 4, 5, 3, 7, 9, 7, 1, 3, 6, 5, 6, 8, 9, 2, 4, 4, 7, 5, 8, 9, 3, 2, 5];
const CalendarVisual = () => (
  <div className="grid grid-cols-7 gap-1">
    {calendar.map((v, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ delay: i * 0.015, duration: 0.4, ease: EASE_OUT }}
        className="aspect-square rounded-[4px] flex items-center justify-center text-[8px] text-white/70"
        style={{ backgroundColor: `rgba(26,140,255,${0.08 + v * 0.085})` }}
        title={`Dia ${i + 1}`}
      >
        {i + 1}
      </motion.div>
    ))}
  </div>
);

const goals = [
  { n: 'Lucas M.', p: 92 },
  { n: 'Camila R.', p: 74 },
  { n: 'Gabriel S.', p: 58 },
];
const GoalsVisual = () => (
  <div className="space-y-2.5">
    {goals.map((g, i) => (
      <div key={g.n} className="space-y-1">
        <div className="flex justify-between text-[11px]">
          <span className="text-white/70">{g.n}</span>
          <span className="text-white/90 tabular-nums">{g.p}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#087CFF] to-[#5AAEFF]"
            initial={{ width: 0 }}
            whileInView={{ width: `${g.p}%` }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ delay: 0.2 + i * 0.12, duration: 1, ease: EASE_OUT }}
          />
        </div>
      </div>
    ))}
  </div>
);

const reportData = {
  Dia: { label: 'Hoje, por hora', bars: [2, 3, 5, 4, 7, 9, 6, 8, 5, 3] },
  Semana: { label: 'Últimos 7 dias', bars: [6, 5, 7, 8, 9, 10, 4] },
  Mês: { label: 'Últimos 30 dias, por semana', bars: [7, 8, 6, 9] },
} as const;
type Period = keyof typeof reportData;

const ReportsVisual = () => {
  const [period, setPeriod] = useState<Period>('Semana');
  const d = reportData[period];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex p-1 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          {(Object.keys(reportData) as Period[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPeriod(p)}
              className={`relative px-3 py-1 text-xs font-medium rounded-md transition-colors ${period === p ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
            >
              {period === p && (
                <motion.span layoutId="report-period" transition={SPRING.snappy} className="absolute inset-0 rounded-md bg-[#087CFF]" />
              )}
              <span className="relative">{p}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.span
            key={period}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-[11px] text-white/45"
          >
            {d.label}
          </motion.span>
        </AnimatePresence>
      </div>
      <div className="h-24 flex items-end gap-1.5">
        {d.bars.map((v, i) => (
          <motion.div
            key={`${period}-${i}`}
            className="flex-1 rounded-t-md bg-gradient-to-t from-[#087CFF]/50 to-[#5AAEFF]"
            initial={{ height: 0 }}
            animate={{ height: `${v * 10}%` }}
            transition={{ delay: i * 0.03, duration: 0.6, ease: EASE_OUT }}
          />
        ))}
      </div>
    </div>
  );
};

/* ---------- conteúdo ---------- */

const features: Feature[] = [
  {
    icon: Receipt,
    title: 'Frente de caixa',
    desc: 'Venda registrada em poucos cliques, com recibo pronto na hora.',
    items: [
      'Busca rápida de produtos',
      'Pix, cartão ou dinheiro',
      'Recibo gerado automaticamente',
      'Desconto e cliente vinculados à venda',
    ],
    span: 'lg:col-span-2',
    visual: <ReceiptVisual />,
  },
  {
    icon: Package,
    title: 'Estoque',
    desc: 'Controle total de cada produto da loja.',
    items: [
      'Cadastro com código, custo e preço',
      'Baixa automática a cada venda',
      'Entradas e ajustes registrados',
      'Alerta de estoque mínimo',
    ],
  },
  {
    icon: Users,
    title: 'Clientes',
    desc: 'A ficha completa de cada cliente, num lugar só.',
    items: ['Contato e dados pessoais', 'Histórico de tudo o que comprou', 'Total gasto e pontos acumulados'],
  },
  {
    icon: CalendarDays,
    title: 'Calendário de faturamento',
    desc: 'Quanto a loja faturou em cada dia do mês, de relance.',
    items: [],
    visual: <CalendarVisual />,
  },
  {
    icon: Target,
    title: 'Metas de vendedores',
    desc: 'Meta da loja e de cada vendedor, com quanto falta.',
    items: [],
    visual: <GoalsVisual />,
  },
  {
    icon: BarChart3,
    title: 'Relatórios diários, semanais e mensais',
    desc: 'Vendas, faturamento e lucro estimado no período que você escolher.',
    items: [],
    span: 'lg:col-span-2',
    visual: <ReportsVisual />,
  },
  {
    icon: FileCheck2,
    title: 'Fechamento do mês',
    desc: 'O resumo do mês pronto: faturamento, despesas e lucro estimado.',
    items: ['Sem juntar papel e planilha no fim do mês'],
  },
  {
    icon: Wallet,
    title: 'Controle de caixa',
    desc: 'Cada dinheiro que entra e sai do caixa, registrado.',
    items: ['Abertura com fundo de troco', 'Sangrias registradas', 'Fechamento conferido'],
  },
  {
    icon: UserCog,
    title: 'Equipe e permissões',
    desc: 'Cada vendedor com o próprio acesso.',
    items: ['Cadastro de vendedores', 'O que cada um pode fazer no sistema', 'Vendas por vendedor'],
  },
];

export const SystemFeaturesSection: React.FC = () => {
  return (
    <section id="sistema" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">O sistema da sua loja</div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Tudo o que a loja precisa para funcionar.{' '}
              <span className="text-white/60 font-normal">Num sistema só.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Caixa, estoque, clientes, metas, fechamento e relatórios, prontos para usar desde o primeiro dia. E é em cima
              desses mesmos dados que a sua equipe de IA trabalha.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal stagger={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {features.map((f) => {
            const Icon = f.icon;
            const wide = f.span === 'lg:col-span-2';
            return (
              <RevealItem key={f.title} className={`${f.span ?? ''} ${wide ? 'sm:col-span-2' : ''}`}>
                <GlassPanel className="h-full p-5 sm:p-6 border border-white/[0.08]">
                  <div className={`h-full flex flex-col gap-5 ${wide && f.visual ? 'md:flex-row md:items-center' : ''}`}>
                    <div className={`space-y-3 ${wide && f.visual ? 'md:flex-1' : ''}`}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center">
                          <Icon className="w-[18px] h-[18px] text-white/85" />
                        </div>
                        <h3 className="text-base font-semibold text-white tracking-tight leading-tight">{f.title}</h3>
                      </div>
                      <p className="text-sm text-white/60 leading-relaxed">{f.desc}</p>
                      {f.items.length > 0 && (
                        <ul className="space-y-1.5 pt-1">
                          {f.items.map((it) => (
                            <li key={it} className="flex gap-2 text-sm text-white/75">
                              <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#5AAEFF]" />
                              <span>{it}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {f.visual && <div className={`${wide ? 'md:flex-1' : 'mt-auto'}`}>{f.visual}</div>}
                  </div>
                </GlassPanel>
              </RevealItem>
            );
          })}
          <RevealItem>
            <div className="h-full rounded-2xl border border-[#087CFF]/30 bg-gradient-to-br from-[#087CFF]/[0.12] to-[#087CFF]/[0.02] p-5 sm:p-6 flex flex-col gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#087CFF]/15 border border-[#087CFF]/30 flex items-center justify-center">
                <Sparkles className="w-[18px] h-[18px] text-[#5AAEFF]" />
              </div>
              <h3 className="text-base font-semibold text-white tracking-tight">Cada venda alimenta a IA</h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Quanto mais você usa o caixa, o estoque e a ficha de clientes, mais precisas ficam as análises e os avisos da
                sua equipe de IA.
              </p>
              <a href="#seu-time" className="mt-auto text-sm font-medium text-[#5AAEFF] hover:text-white transition-colors">
                Ver o que a IA faz →
              </a>
            </div>
          </RevealItem>
        </ScrollReveal>

        <TryFreeCTA />
      </div>
    </section>
  );
};
