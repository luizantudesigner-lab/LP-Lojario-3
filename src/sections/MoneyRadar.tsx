import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { VirtualCursor } from '../components/VirtualCursor';

export const MoneyRadar: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('capital-parado');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 30, y: 32 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  const categories = [
    {
      id: 'capital-parado',
      label: 'Capital parado',
      numericValue: 8420,
      cursorY: 34,
      description: 'Estoque sem movimentação há mais de 45 dias gerando custo de oportunidade.',
      items: [
        { name: 'Conjunto Moletom Grafite (Tam G)', qty: '14 un', amount: 'R$ 3.080', action: 'Aplicar desconto progressivo' },
        { name: 'Sandália Salto Bloco Caramelo', qty: '8 pares', amount: 'R$ 2.640', action: 'Criar combo com bolsa combinando' },
        { name: 'Blazer Linho Off-White', qty: '5 un', amount: 'R$ 2.700', action: 'Realocar para frente de vitrine' },
      ],
    },
    {
      id: 'vendas-em-risco',
      label: 'Vendas em risco',
      numericValue: 2180,
      cursorY: 48,
      description: 'Produtos de alta procura com estoque projetado para zerar antes da próxima compra.',
      items: [
        { name: 'Tênis Couro Minimalista Branco', qty: '2 un em estoque', amount: 'R$ 1.180', action: 'Pedido emergencial de reposição' },
        { name: 'Bolsa Tiracolo Preta', qty: '1 un em estoque', amount: 'R$ 1.000', action: 'Entrar em contato com distribuidor' },
      ],
    },
    {
      id: 'valores-receber',
      label: 'Valores a receber',
      numericValue: 940,
      cursorY: 62,
      description: 'Pendências de fiado, crediário próprio ou recebíveis com atraso superior a 15 dias.',
      items: [
        { name: 'Crediário próprio - Ana Beatriz P.', qty: 'Vencido há 18 dias', amount: 'R$ 480', action: 'Disparar lembrete amigável via WhatsApp' },
        { name: 'Crediário próprio - Marcos V.', qty: 'Vencido há 24 dias', amount: 'R$ 460', action: 'Enviar link Pix com desconto de pontualidade' },
      ],
    },
    {
      id: 'margem-em-risco',
      label: 'Margem em risco',
      numericValue: 1260,
      cursorY: 76,
      description: 'Custos extras de frete não repassados e promoções com margem de contribuição negativa.',
      items: [
        { name: 'Fretes subsidiados acima do teto', qty: '12 vendas', amount: 'R$ 540', action: 'Ajustar regra de frete grátis para compras acima de R$ 350' },
        { name: 'Desconto acumulado com brinde', qty: '9 vendas', amount: 'R$ 720', action: 'Travar cumulatividade de cupom com brinde no balcão' },
      ],
    },
    {
      id: 'recuperado-mes',
      label: 'Recuperado este mês',
      numericValue: 1840,
      isPositive: true,
      cursorY: 90,
      description: 'Capital que já voltou para o caixa após decisões recomendadas pelo Money Radar.',
      items: [
        { name: 'Campanha de recuperação de clientes inativos', qty: '6 pedidos reativados', amount: '+R$ 1.120', action: 'Concluído com sucesso' },
        { name: 'Liquidação relâmpago de biquínis fora de época', qty: '11 un vendidas', amount: '+R$ 720', action: 'Capital já em conta' },
      ],
    },
  ];

  // Autonomous cycling with mouse gliding and clicking
  useEffect(() => {
    if (isPaused) return;

    let idx = 0;

    const runStep = () => {
      idx = (idx + 1) % categories.length;
      const target = categories[idx];

      // 1. Move cursor to row
      setCursorPos({ x: 30, y: target.cursorY });

      // 2. Click with ripple
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setActiveCategory(target.id);
        }, 220);
      }, 650);
    };

    const timer = setInterval(runStep, 4200);

    return () => clearInterval(timer);
  }, [isPaused, categories]);

  const current = categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-14">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-2xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              MONEY RADAR
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Veja onde o dinheiro da sua loja está escondido.
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              A Lojario traduz problemas da rotina física em impacto financeiro real na ponta do lápis.
            </p>
          </div>
        </ScrollReveal>

        {/* Large Single Surface for Money Radar */}
        <ScrollReveal delay={150}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            <GlassPanel className="p-7 sm:p-10 border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] relative overflow-hidden">
              {/* Virtual Cursor */}
              <VirtualCursor
                x={cursorPos.x}
                y={cursorPos.y}
                isClicking={isClicking}
                isVisible={!isPaused}
                label="Auditar"
              />

              {/* Highlight Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/40 mb-1 font-medium flex items-center gap-2">
                    <span>Diagnóstico de Capital em Tempo Real</span>
                    <span className="text-[10px] text-[#1A8CFF] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-ping" />
                      <span>Emulação ativa</span>
                    </span>
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white">
                    <AnimatedNumber value={12800} prefix="R$ " className="text-white" />{' '}
                    <span className="text-lg sm:text-2xl font-normal text-white/60">
                      merecem sua atenção.
                    </span>
                  </div>
                </div>
                <div className="text-xs sm:text-sm text-white/50 max-w-xs">
                  Valores calculados com base no inventário, pedidos abertos e fluxo de caixa de hoje.
                </div>
              </div>

              {/* Interactive Metric Rows with Clean Dividers */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 items-start">
                {/* List of 5 Metrics (7 cols) */}
                <div className="lg:col-span-7 divide-y divide-white/[0.06]">
                  {categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <div
                        key={cat.id}
                        onClick={() => {
                          setIsPaused(true);
                          setActiveCategory(cat.id);
                        }}
                        className={`py-4 sm:py-5 flex items-center justify-between cursor-pointer transition-all duration-300 px-3 rounded-lg ${
                          isActive
                            ? 'bg-white/[0.07] border-l-2 border-[#1A8CFF] text-white shadow-sm ring-1 ring-[#1A8CFF]/20'
                            : 'hover:bg-white/[0.02] text-white/80'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="space-y-0.5">
                            <div className="text-sm sm:text-base font-medium flex items-center gap-2">
                              <span>{cat.label}</span>
                              {cat.isPositive && (
                                <span className="text-[10px] text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                                  Salvo
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-white/40 hidden sm:block max-w-sm truncate">
                              {cat.description}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <span
                            className={`text-base sm:text-lg font-semibold ${
                              cat.isPositive ? 'text-emerald-400' : 'text-white'
                            }`}
                          >
                            <AnimatedNumber
                              value={cat.numericValue}
                              prefix={cat.isPositive ? '+R$ ' : 'R$ '}
                            />
                          </span>
                          <ChevronRight
                            className={`w-4 h-4 text-white/30 transition-transform ${
                              isActive ? 'text-[#1A8CFF] translate-x-0.5' : ''
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Drilldown Preview Box (5 cols) - LOCKED MIN-HEIGHT to prevent site height shifting */}
                <div className="lg:col-span-5 bg-white/[0.02] rounded-xl border border-white/[0.07] p-5 sm:p-6 space-y-4 transition-all duration-300 min-h-[430px] flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <span className="text-xs uppercase tracking-wider text-white/50 font-medium">
                        Detalhamento: {current.label}
                      </span>
                      <span
                        className={`text-sm font-semibold ${
                          current.isPositive ? 'text-emerald-400' : 'text-white'
                        }`}
                      >
                        <AnimatedNumber
                          value={current.numericValue}
                          prefix={current.isPositive ? '+R$ ' : 'R$ '}
                        />
                      </span>
                    </div>

                    <p className="text-xs text-white/60 leading-relaxed">
                      {current.description}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <div className="text-[11px] uppercase tracking-wider text-white/40">
                        Itens identificados no sistema
                      </div>
                      {current.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-white/[0.025] border border-white/[0.05] space-y-1"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-white/90">{item.name}</span>
                            <span className="font-semibold text-white tabular-nums">{item.amount}</span>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-white/50">
                            <span>{item.qty}</span>
                            <span className="text-[#1A8CFF] flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3 text-[#1A8CFF]" />
                              {item.action}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/[0.04] text-[11px] text-white/40 flex justify-between items-center">
                    <span>Sincronizado com fechamento diário</span>
                    <span className="text-emerald-400">Verificado</span>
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
