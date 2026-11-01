import React, { useState, useEffect } from 'react';
import { WindowFrame } from '../components/WindowFrame';
import { Search } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { VirtualCursor } from '../components/VirtualCursor';

export const CoreFeatures: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pdv' | 'estoque' | 'clientes' | 'relatorios' | 'equipe'>('pdv');
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor state for tab navigation
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 12, y: 3 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  const tabs: { id: 'pdv' | 'estoque' | 'clientes' | 'relatorios' | 'equipe'; label: string; cursorX: number }[] = [
    { id: 'pdv', label: 'Frente de caixa', cursorX: 10 },
    { id: 'estoque', label: 'Estoque', cursorX: 28 },
    { id: 'clientes', label: 'Clientes', cursorX: 46 },
    { id: 'relatorios', label: 'Relatórios', cursorX: 66 },
    { id: 'equipe', label: 'Equipe', cursorX: 86 },
  ];

  // Autonomous tab switching with emulated mouse navigation
  useEffect(() => {
    if (isPaused) return;

    let idx = 0;

    const runTabCycle = () => {
      idx = (idx + 1) % tabs.length;
      const nextTab = tabs[idx];

      // 1. Move cursor to tab button
      setCursorPos({ x: nextTab.cursorX, y: 3 });

      // 2. Click down with ripple
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);
          setActiveTab(nextTab.id);
        }, 200);
      }, 650);
    };

    const interval = setInterval(runTabCycle, 5200);

    return () => clearInterval(interval);
  }, [isPaused, tabs]);

  return (
    <section id="recursos" className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              OPERAÇÃO COMPLETA
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Tudo o que sua loja precisa.{' '}
              <span className="text-white/60 font-normal">
                Sem complicar sua rotina.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              Depois de dominar os insights, tenha a certeza de que a Lojario roda a operação física com velocidade instantânea, sem travar nem exigir semanas de treinamento.
            </p>
          </div>
        </ScrollReveal>

        {/* Tab Navigation Controls with Auto-Cycle Progress Indicator & Virtual Mouse */}
        <ScrollReveal delay={100}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            {/* Virtual cursor gliding across tabs */}
            <VirtualCursor
              x={cursorPos.x}
              y={cursorPos.y}
              isClicking={isClicking}
              isVisible={!isPaused}
              label="Navegando"
            />

            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] overflow-x-auto">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setIsPaused(true);
                      setActiveTab(tab.id);
                    }}
                    className={`relative px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap shrink-0 overflow-hidden ${
                      isActive
                        ? 'bg-[#1A8CFF] text-white shadow-[0_4px_16px_rgba(26,140,255,0.35)]'
                        : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && !isPaused && (
                      <div
                        className="absolute bottom-0 left-0 h-[2px] bg-white/70"
                        style={{ width: '100%' }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Dynamic High-Craft Mockup Container */}
        <ScrollReveal delay={200}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <WindowFrame
              title={`Lojario OS · ${tabs.find((t) => t.id === activeTab)?.label}`}
              badge="Demonstração Interativa"
              className="overflow-hidden"
            >
              <div className="min-h-[380px] sm:min-h-[350px] flex flex-col justify-between">
              {/* TAB 1: Frente de Caixa (PDV) */}
              {activeTab === 'pdv' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="text-sm font-medium text-white">Venda em andamento #1049</div>
                      <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        Caixa Aberto
                      </span>
                    </div>
                    <div className="text-xs text-white/50">Operador: Fernanda L.</div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Cart items list (7 cols) */}
                    <div className="lg:col-span-7 space-y-3">
                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.05] flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-white">
                            Vestido Midi Seda Floral (M)
                          </div>
                          <div className="text-[11px] text-white/40">SKU: VST-882 · 1 un</div>
                        </div>
                        <div className="text-sm font-semibold text-white">
                          <AnimatedNumber value={389} prefix="R$ " decimals={2} />
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.05] flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-white">
                            Cinto Couro Fivela Dourada
                          </div>
                          <div className="text-[11px] text-white/40">SKU: ACC-114 · 1 un</div>
                        </div>
                        <div className="text-sm font-semibold text-white">
                          <AnimatedNumber value={149} prefix="R$ " decimals={2} />
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.05] flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm font-medium text-white">
                            Brincos Gota Banhados a Ouro
                          </div>
                          <div className="text-[11px] text-white/40">SKU: JWY-009 · 1 un</div>
                        </div>
                        <div className="text-sm font-semibold text-white">
                          <AnimatedNumber value={89} prefix="R$ " decimals={2} />
                        </div>
                      </div>
                    </div>

                    {/* Checkout Summary & Payment Options (5 cols) */}
                    <div className="lg:col-span-5 bg-white/[0.02] p-5 rounded-xl border border-white/[0.06] space-y-4">
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between text-white/60">
                          <span>Subtotal (3 itens)</span>
                          <span className="text-white">
                            <AnimatedNumber value={627} prefix="R$ " decimals={2} />
                          </span>
                        </div>
                        <div className="flex justify-between text-white/60">
                          <span>Desconto permitido (5%)</span>
                          <span className="text-amber-400">
                            <AnimatedNumber value={-31.35} prefix="R$ " decimals={2} />
                          </span>
                        </div>
                        <div className="flex justify-between text-sm font-semibold text-white pt-2 border-t border-white/[0.06]">
                          <span>Total líquido</span>
                          <span className="text-base text-emerald-400">
                            <AnimatedNumber value={595.65} prefix="R$ " decimals={2} />
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-2">
                        <div className="p-2 rounded-lg bg-[#1A8CFF]/20 border border-[#1A8CFF]/40 text-center text-xs font-medium text-white shadow-sm">
                          Pix
                        </div>
                        <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-center text-xs text-white/70">
                          Cartão
                        </div>
                        <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-center text-xs text-white/70">
                          Dinheiro
                        </div>
                      </div>

                      <button className="w-full py-2.5 rounded-lg bg-[#1A8CFF] hover:bg-[#3B9DFF] text-white text-xs sm:text-sm font-medium transition-colors">
                        Finalizar Venda · Imprimir Recibo
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Estoque */}
              {activeTab === 'estoque' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
                    <div className="relative w-full sm:w-64">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                      <input
                        type="text"
                        disabled
                        placeholder="Filtrar por nome, SKU, cor..."
                        className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/10 text-xs text-white placeholder-white/30"
                      />
                    </div>
                    <div className="text-xs text-white/50">
                      Total: 1.429 peças cadastradas · R$ 74.200 em valor de custo
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/[0.08] text-white/40 uppercase tracking-wider text-[11px]">
                          <th className="py-2.5 px-3">Produto</th>
                          <th className="py-2.5 px-3">SKU</th>
                          <th className="py-2.5 px-3">Estoque</th>
                          <th className="py-2.5 px-3">Giro / Dia</th>
                          <th className="py-2.5 px-3">Custo</th>
                          <th className="py-2.5 px-3">Preço</th>
                          <th className="py-2.5 px-3 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.04] text-white/80">
                        <tr>
                          <td className="py-3 px-3 font-medium text-white">Camiseta Básica Pima</td>
                          <td className="py-3 px-3 text-white/50">CMS-001</td>
                          <td className="py-3 px-3 tabular-nums font-semibold text-rose-400">3 un</td>
                          <td className="py-3 px-3 tabular-nums">1.4</td>
                          <td className="py-3 px-3 tabular-nums">R$ 45,00</td>
                          <td className="py-3 px-3 tabular-nums">R$ 110,00</td>
                          <td className="py-3 px-3 text-right">
                            <span className="text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                              Repor urgente
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3 font-medium text-white">Calça Alfaiataria Florença</td>
                          <td className="py-3 px-3 text-white/50">CLC-042</td>
                          <td className="py-3 px-3 tabular-nums">18 un</td>
                          <td className="py-3 px-3 tabular-nums">0.6</td>
                          <td className="py-3 px-3 tabular-nums">R$ 88,00</td>
                          <td className="py-3 px-3 tabular-nums">R$ 240,00</td>
                          <td className="py-3 px-3 text-right">
                            <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                              Saudável
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-3 px-3 font-medium text-white">Vestido Estampado Tropical</td>
                          <td className="py-3 px-3 text-white/50">VST-108</td>
                          <td className="py-3 px-3 tabular-nums font-semibold text-amber-400">24 un</td>
                          <td className="py-3 px-3 tabular-nums">0.1</td>
                          <td className="py-3 px-3 tabular-nums">R$ 72,00</td>
                          <td className="py-3 px-3 tabular-nums">R$ 189,00</td>
                          <td className="py-3 px-3 text-right">
                            <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                              Giro lento
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 3: Clientes */}
              {activeTab === 'clientes' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <div className="text-sm font-medium text-white">Ficha de Cliente · VIP</div>
                    <div className="text-xs text-white/40">Cadastrado há 1 ano e 4 meses</div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-4 p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-3">
                      <div className="w-10 h-10 rounded-full bg-[#1A8CFF]/20 text-[#1A8CFF] flex items-center justify-center font-semibold text-sm">
                        MR
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Marina Ribeiro</div>
                        <div className="text-xs text-white/50">marina.r@email.com</div>
                        <div className="text-xs text-white/50">(11) 98421-4402</div>
                      </div>
                      <div className="pt-2 border-t border-white/[0.06] text-xs space-y-1">
                        <div className="flex justify-between">
                          <span className="text-white/40">Total gasto (LTV)</span>
                          <span className="font-semibold text-emerald-400">
                            <AnimatedNumber value={4280} prefix="R$ " />
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/40">Total de visitas</span>
                          <span className="text-white">14 compras</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-white/40">Última compra</span>
                          <span className="text-amber-400">Há 58 dias</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-8 space-y-3">
                      <div className="text-xs uppercase tracking-wider text-white/40 font-medium">
                        Histórico recente de pedidos
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-between text-xs">
                        <div>
                          <div className="font-medium text-white">Pedido #891 · 2 peças</div>
                          <div className="text-white/40">Camisa Linho Off-White + Calça Slim</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-white">
                            <AnimatedNumber value={460} prefix="R$ " decimals={2} />
                          </div>
                          <div className="text-white/40">04 de Setembro</div>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-between text-xs">
                        <div>
                          <div className="font-medium text-white">Pedido #812 · 1 peça</div>
                          <div className="text-white/40">Vestido Midi Festa Preto</div>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-white">
                            <AnimatedNumber value={380} prefix="R$ " decimals={2} />
                          </div>
                          <div className="text-white/40">18 de Julho</div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-lg bg-[#1A8CFF]/10 border border-[#1A8CFF]/20 text-xs text-white/80">
                        <span className="font-semibold text-[#1A8CFF]">Nota da loja:</span> Marina prefere tons neutros e tecidos naturais. Tamanho padrão: M / 38.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Relatórios */}
              {activeTab === 'relatorios' && (
                <div className="space-y-6 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <div className="text-sm font-medium text-white">
                      Fechamento Financeiro Simplificado · Mês Vigente
                    </div>
                    <div className="text-xs text-white/40">DRE Gerencial Automatizada</div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="text-[11px] text-white/40 uppercase">Faturamento Líquido</div>
                      <div className="text-lg font-semibold text-white mt-1">
                        <AnimatedNumber value={48920} prefix="R$ " />
                      </div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">+12% vs mês anterior</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="text-[11px] text-white/40 uppercase">CMV (Custo do Produto)</div>
                      <div className="text-lg font-semibold text-white/80 mt-1">
                        <AnimatedNumber value={21400} prefix="R$ " />
                      </div>
                      <div className="text-[10px] text-white/40 mt-0.5">43,7% da receita</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                      <div className="text-[11px] text-white/40 uppercase">Despesas Fixas</div>
                      <div className="text-lg font-semibold text-white/80 mt-1">
                        <AnimatedNumber value={14200} prefix="R$ " />
                      </div>
                      <div className="text-[10px] text-white/40 mt-0.5">Aluguel, luz e pessoal</div>
                    </div>
                    <div className="p-4 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20">
                      <div className="text-[11px] text-emerald-400 uppercase font-medium">Lucro Líquido Real</div>
                      <div className="text-lg font-semibold text-emerald-400 mt-1">
                        <AnimatedNumber value={13320} prefix="R$ " />
                      </div>
                      <div className="text-[10px] text-emerald-400/80 mt-0.5">27,2% de margem líquida</div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: Equipe */}
              {activeTab === 'equipe' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <div className="text-sm font-medium text-white">Desempenho da Equipe e Metas</div>
                    <div className="text-xs text-white/40">4 vendedores ativos</div>
                  </div>

                  <div className="space-y-3">
                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.05] flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-white">Lucas Martins</div>
                        <div className="text-xs text-white/50">Vendas: R$ 16.400 (109% da meta individual)</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-emerald-400">
                          <AnimatedNumber value={492} prefix="R$ " suffix=" comissão" />
                        </div>
                        <div className="text-[11px] text-white/40">Ticket médio: R$ 240</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.05] flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-white">Fernanda Lima</div>
                        <div className="text-xs text-white/50">Vendas: R$ 14.100 (94% da meta individual)</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-white/80">
                          <AnimatedNumber value={423} prefix="R$ " suffix=" comissão" />
                        </div>
                        <div className="text-[11px] text-white/40">Ticket médio: R$ 215</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.05] flex items-center justify-between">
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-white">Julia Torres</div>
                        <div className="text-xs text-white/50">Vendas: R$ 11.200 (78% da meta individual)</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-white/80">
                          <AnimatedNumber value={336} prefix="R$ " suffix=" comissão" />
                        </div>
                        <div className="text-[11px] text-white/40">Ticket médio: R$ 180</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </WindowFrame>
          </div>
        </ScrollReveal>

        {/* Existing vs Future Roadmap Notice */}
        <ScrollReveal delay={250}>
          <div className="p-6 rounded-2xl bg-white/[0.015] border border-white/[0.05] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs uppercase tracking-wider text-white/40 font-medium">
                Transparência Lojario
              </div>
              <div className="text-xs text-white/60">
                Recursos inclusos no lançamento: Frente de caixa, Estoque, Clientes, Caixa, Vendas, Relatórios, Metas, Permissões, Recibos e Fechamento.
              </div>
            </div>
            <div className="text-xs text-white/40 shrink-0 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
              <span>Em breve: Módulo automatizado de Compras & Fornecedores</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
