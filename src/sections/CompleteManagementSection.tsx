import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { ShoppingBag, Package, Users, Wallet, BarChart2, Target, UserCheck } from 'lucide-react';

export const CompleteManagementSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'vendas' | 'estoque' | 'clientes' | 'caixa' | 'relatorios' | 'metas' | 'equipe'
  >('relatorios');

  const tabs = [
    { id: 'vendas' as const, label: 'Vendas', icon: ShoppingBag },
    { id: 'estoque' as const, label: 'Estoque', icon: Package },
    { id: 'clientes' as const, label: 'Clientes', icon: Users },
    { id: 'caixa' as const, label: 'Caixa', icon: Wallet },
    { id: 'relatorios' as const, label: 'Relatórios', icon: BarChart2 },
    { id: 'metas' as const, label: 'Metas', icon: Target },
    { id: 'equipe' as const, label: 'Equipe', icon: UserCheck },
  ];

  return (
    <section id="recursos" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Por dentro do sistema
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Cada área da loja, organizada.
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Clique nas abas para ver como a Lojario mostra vendas, estoque, clientes, caixa, relatórios, metas e equipe.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Tabs + Product Mockup */}
        <ScrollReveal delay={150}>
          <div className="space-y-6">
            {/* Tab Bar */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-white/[0.07]">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white/[0.08] text-white border border-[#087CFF]/50 shadow-sm'
                        : 'text-white/60 hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#087CFF]' : 'text-white/40'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Display Canvas with Locked Height to Prevent Layout Shift */}
            <GlassPanel className="p-6 sm:p-9 border border-white/[0.12] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] min-h-[360px] flex flex-col justify-between">
              {/* Tab: Vendas */}
              {activeTab === 'vendas' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Histórico Recente de Vendas
                    </span>
                    <span className="text-xs text-emerald-400">42 vendas realizadas hoje</span>
                  </div>

                  <div className="space-y-2.5">
                    <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-white">Venda #1049 · 2 itens</div>
                        <div className="text-[11px] text-white/40">Cliente: Marina Ribeiro · Vendedor: Lucas M.</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-white">R$ 400,00</div>
                        <div className="text-[10px] text-emerald-400">Pix · 15:42</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-white">Venda #1048 · 1 item</div>
                        <div className="text-[11px] text-white/40">Cliente: Não identificado · Vendedora: Camila R.</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-white">R$ 189,00</div>
                        <div className="text-[10px] text-sky-400">Cartão Débito · 15:18</div>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-white">Venda #1047 · 3 itens</div>
                        <div className="text-[11px] text-white/40">Cliente: Beatriz Fonseca · Vendedor: Lucas M.</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-white">R$ 678,00</div>
                        <div className="text-[10px] text-sky-400">Cartão Crédito 3x · 14:50</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Estoque */}
              {activeTab === 'estoque' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Inventário Físico & Custos
                    </span>
                    <span className="text-xs text-white/50">Valor total em estoque: R$ 68.400</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                      <div className="text-[11px] text-white/40">Itens em Alerta Mínimo</div>
                      <div className="text-2xl font-bold text-amber-400 mt-1">7 produtos</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                      <div className="text-[11px] text-white/40">Giro Médio da Loja</div>
                      <div className="text-2xl font-bold text-white mt-1">21 dias</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                      <div className="text-[11px] text-white/40">Margem Bruta Média</div>
                      <div className="text-2xl font-bold text-emerald-400 mt-1">54,8%</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Clientes */}
              {activeTab === 'clientes' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Gestão de Carteira e Fidelidade
                    </span>
                    <span className="text-xs text-white/50">482 clientes registrados</span>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-3">
                    <div className="text-xs text-white/70">
                      Seus clientes acumulam 1 ponto a cada R$ 1,00 gasto na loja.
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <div className="p-2.5 rounded bg-white/[0.02]">
                        <div className="text-[10px] text-white/40">Ticket Médio</div>
                        <div className="text-base font-bold text-white mt-0.5">R$ 214,00</div>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.02]">
                        <div className="text-[10px] text-white/40">Taxa de Retorno</div>
                        <div className="text-base font-bold text-emerald-400 mt-0.5">68%</div>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.02]">
                        <div className="text-[10px] text-white/40">Pontos Emitidos</div>
                        <div className="text-base font-bold text-amber-400 mt-0.5">38.400</div>
                      </div>
                      <div className="p-2.5 rounded bg-white/[0.02]">
                        <div className="text-[10px] text-white/40">Resgates no Mês</div>
                        <div className="text-base font-bold text-white mt-0.5">24</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Caixa */}
              {activeTab === 'caixa' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Controle de Caixa & Sangrias
                    </span>
                    <span className="text-xs text-emerald-400">Caixa #01 aberto às 08:30</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-2">
                      <div className="text-xs text-white/40">Fundo de Troco Inicial</div>
                      <div className="text-lg font-bold text-white">R$ 200,00</div>
                      <div className="text-[11px] text-white/50">Conferido por Lucas M.</div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-2">
                      <div className="text-xs text-white/40">Entradas Registradas no Dia</div>
                      <div className="text-lg font-bold text-emerald-400">R$ 2.480,00</div>
                      <div className="text-[11px] text-white/50">Pix (62%), Cartão (28%), Dinheiro (10%)</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Relatórios */}
              {activeTab === 'relatorios' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Fechamento Financeiro Mensal (DRE Simplificado)
                    </span>
                    <span className="text-xs text-white/50">Mês vigente</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                      <div className="text-xs text-white/40">Faturamento Bruto</div>
                      <div className="text-2xl font-bold text-white mt-1">R$ 38.450,00</div>
                      <div className="text-[10px] text-emerald-400 mt-1">+14,2% vs mês anterior</div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.06]">
                      <div className="text-xs text-white/40">Custo Mercadoria (CMV)</div>
                      <div className="text-2xl font-bold text-white mt-1">R$ 17.680,00</div>
                      <div className="text-[10px] text-white/40 mt-1">Base nos custos cadastrados</div>
                    </div>

                    <div className="p-4 rounded-xl bg-[#087CFF]/10 border border-[#087CFF]/20">
                      <div className="text-xs text-[#087CFF] font-semibold">Lucro Estimado</div>
                      <div className="text-2xl font-bold text-emerald-400 mt-1">R$ 14.820,00</div>
                      <div className="text-[10px] text-white/50 mt-1">Margem líquida 38,5%</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Metas */}
              {activeTab === 'metas' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Progresso da Loja & Vendedores
                    </span>
                    <span className="text-xs text-white/50">Meta da Loja: R$ 50.000 / mês</span>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs text-white/80 mb-1.5">
                        <span>Meta Global da Loja (76,9% atingido)</span>
                        <span className="font-semibold text-white">R$ 38.450 / R$ 50.000</span>
                      </div>
                      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-[#087CFF] rounded-full w-[76.9%]" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] text-xs">
                        <div className="font-semibold text-white">Lucas M.</div>
                        <div className="text-white/60">R$ 21.300 vendidos (85% da meta individual)</div>
                      </div>
                      <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] text-xs">
                        <div className="font-semibold text-white">Camila R.</div>
                        <div className="text-white/60">R$ 17.150 vendidos (68% da meta individual)</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Equipe */}
              {activeTab === 'equipe' && (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-xs uppercase font-semibold text-white/50">
                      Controle de Equipe & Permissões de Acesso
                    </span>
                    <span className="text-xs text-white/50">3 usuários ativos</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white">Rafael (Você)</div>
                        <div className="text-[11px] text-white/40">Proprietário · Acesso Total</div>
                      </div>
                      <span className="text-emerald-400 font-medium">Administrador</span>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white">Lucas M.</div>
                        <div className="text-[11px] text-white/40">Vendedor · Frente de caixa + clientes</div>
                      </div>
                      <span className="text-white/50">Operador</span>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white">Camila R.</div>
                        <div className="text-[11px] text-white/40">Vendedora · Frente de caixa + clientes</div>
                      </div>
                      <span className="text-white/50">Operador</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs text-white/40">
                <span>A Lojario é uma solução completa de ponta a ponta.</span>
                <span className="text-[#087CFF]">Sem necessidade de planilhas paralelas</span>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
