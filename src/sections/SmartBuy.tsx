import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { VirtualCursor } from '../components/VirtualCursor';

interface PurchasePlan {
  budget: number;
  totalCost: number;
  projectedRevenue: number;
  roi: string;
  items: {
    name: string;
    units: number;
    cost: number;
    salePrice: number;
    reason: string;
  }[];
}

const BUDGET_PRESETS: Record<number, PurchasePlan> = {
  3000: {
    budget: 3000,
    totalCost: 2940,
    projectedRevenue: 7280,
    roi: '+147% retorno',
    items: [
      { name: 'Camiseta Essential Pima', units: 16, cost: 720, salePrice: 1760, reason: 'Giro alto · Ruptura em 3 dias' },
      { name: 'Calça Slim Algodão', units: 8, cost: 980, salePrice: 2400, reason: 'Margem alta de 59%' },
      { name: 'Acessórios Básicos & Meias', units: 24, cost: 440, salePrice: 1120, reason: 'Venda casada no caixa' },
      { name: 'Boné Linha Minimal', units: 10, cost: 800, salePrice: 2000, reason: 'Demanda reprimida recente' },
    ],
  },
  5000: {
    budget: 5000,
    totalCost: 4860,
    projectedRevenue: 11840,
    roi: '+143% retorno',
    items: [
      { name: 'Camiseta Essential', units: 24, cost: 1120, salePrice: 2880, reason: 'Produto líder em reposição diária' },
      { name: 'Calça Slim', units: 12, cost: 1480, salePrice: 3600, reason: 'Margem média de 58,8%' },
      { name: 'Tênis Runner Urbano', units: 8, cost: 1640, salePrice: 3920, reason: 'Ticket elevado · Giro de 12 dias' },
      { name: 'Acessórios & Carteiras', units: 18, cost: 620, salePrice: 1440, reason: 'Cross-sell de checkout' },
    ],
  },
  10000: {
    budget: 10000,
    totalCost: 9780,
    projectedRevenue: 24350,
    roi: '+149% retorno',
    items: [
      { name: 'Camiseta Essential (Cores Variadas)', units: 48, cost: 2240, salePrice: 5760, reason: 'Reposição para 25 dias' },
      { name: 'Calça Slim & Alfaiataria', units: 24, cost: 2960, salePrice: 7200, reason: 'Curva A de lucratividade' },
      { name: 'Tênis Runner Urbano', units: 16, cost: 3280, salePrice: 7840, reason: 'Estoque de grade completa' },
      { name: 'Linha Acessórios e Bolsas', units: 32, cost: 1300, salePrice: 3550, reason: 'Excelente liquidez imediata' },
    ],
  },
};

const BUDGET_KEYS = [3000, 5000, 10000];
const BUTTON_COORDS: Record<number, number> = {
  3000: 72,
  5000: 82,
  10000: 92,
};

export const SmartBuy: React.FC = () => {
  const [selectedBudget, setSelectedBudget] = useState<number>(5000);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 82, y: 12 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  // Autonomous budget cycling with virtual mouse
  useEffect(() => {
    if (isPaused) return;

    let idx = 0;

    const runStep = () => {
      idx = (idx + 1) % BUDGET_KEYS.length;
      const targetBudget = BUDGET_KEYS[idx];
      const targetX = BUTTON_COORDS[targetBudget] || 82;

      // 1. Move cursor to button
      setCursorPos({ x: targetX, y: 12 });

      // 2. Click with ripple
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setSelectedBudget(targetBudget);
        }, 200);
      }, 650);
    };

    const timer = setInterval(runStep, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const plan = BUDGET_PRESETS[selectedBudget] || BUDGET_PRESETS[5000];

  const factors = [
    'Giro real',
    'Margem líquida',
    'Estoque atual',
    'Risco de ruptura',
    'Histórico de vendas',
    'Prazo de entrega',
  ];

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              SMART BUY
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Diga quanto pode investir.{' '}
              <span className="text-white/60 font-normal">
                A Lojario mostra o que comprar.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Elimine compras no escuro que enchem o estoque de produtos lentos. O Smart Buy calcula a melhor cesta de reposição para maximizar seu lucro e capital de giro.
            </p>
          </div>
        </ScrollReveal>

        {/* Main Interface Window */}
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
                label="Simular aporte"
              />

              {/* Budget Selector Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/40 mb-1 flex items-center gap-2">
                    <span>Orçamento de compra disponível</span>
                    <span className="text-[10px] text-[#1A8CFF] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-ping" />
                      <span>Simulação ativa</span>
                    </span>
                  </div>
                  <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                    <AnimatedNumber value={selectedBudget} prefix="R$ " />
                  </div>
                </div>

                {/* Segmented Preset Buttons */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                  {BUDGET_KEYS.map((val) => (
                    <button
                      key={val}
                      onClick={() => {
                        setIsPaused(true);
                        setSelectedBudget(val);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedBudget === val
                          ? 'bg-[#1A8CFF] text-white shadow-sm ring-1 ring-[#1A8CFF]/30'
                          : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                      }`}
                    >
                      R$ {val.toLocaleString('pt-BR')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommended Items Grid - STABLE UNIFORM HEIGHT to prevent layout shifts */}
              <div className="space-y-4">
                <div className="text-xs uppercase tracking-wider text-white/40 font-medium">
                  Recomendação inteligente de compras
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {plan.items.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-white/15 transition-all space-y-2 h-[115px] flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-white">{item.name}</span>
                          <span className="text-xs text-white/50 bg-white/[0.04] px-2 py-0.5 rounded tabular-nums">
                            {item.units} unidades
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-1">
                          <span className="text-white/50">Custo estimado:</span>
                          <span className="font-semibold text-white/90">
                            <AnimatedNumber value={item.cost} prefix="R$ " />
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-white/40 border-t border-white/[0.04] pt-1.5">
                        <span className="truncate max-w-[180px]">{item.reason}</span>
                        <span className="text-emerald-400 font-medium shrink-0">
                          Venda: <AnimatedNumber value={item.salePrice} prefix="R$ " />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Financial Projection Row - Fixed stable layout */}
              <div className="p-5 sm:p-6 rounded-xl bg-white/[0.03] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-6 sm:gap-10">
                  <div>
                    <div className="text-xs text-white/40 uppercase tracking-wide">
                      Investimento total
                    </div>
                    <div className="text-xl sm:text-2xl font-semibold text-white">
                      <AnimatedNumber value={plan.totalCost} prefix="R$ " />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-white/40 uppercase tracking-wide">
                      Potencial de venda
                    </div>
                    <div className="text-xl sm:text-2xl font-semibold text-emerald-400">
                      <AnimatedNumber value={plan.projectedRevenue} prefix="R$ " />
                    </div>
                  </div>

                  <div>
                    <div className="text-xs text-white/40 uppercase tracking-wide">
                      Lucro bruto projetado
                    </div>
                    <div className="text-xl sm:text-2xl font-semibold text-[#1A8CFF] tabular-nums">
                      {plan.roi}
                    </div>
                  </div>
                </div>

                <div className="text-xs text-white/45 max-w-xs md:text-right">
                  Sugestão otimizada para liquidar em até 35 dias úteis sem sobrecarregar o caixa.
                </div>
              </div>

              {/* Analytical Factors Criteria */}
              <div className="pt-2 border-t border-white/[0.06] space-y-2">
                <div className="text-xs text-white/40">
                  A recomendação considera automaticamente 6 variáveis da sua loja:
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-white/60">
                  {factors.map((factor, i) => (
                    <span key={i} className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#1A8CFF]" />
                      <span>{factor}</span>
                      {i < factors.length - 1 && <span className="text-white/20">·</span>}
                    </span>
                  ))}
                </div>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
