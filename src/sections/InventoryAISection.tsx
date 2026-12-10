import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { Sparkles, AlertTriangle, ArrowRight } from 'lucide-react';

const brl = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const InventoryAISection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState({
    name: 'Camiseta Essential',
    sku: 'CMS-ESS-01',
    stock: 8,
    cost: 38.0,
    price: 89.9,
    salesRate: '2 por dia',
    coverage: '4 dias',
    status: 'Estoque baixo',
    aiAlert:
      'Esse produto pode acabar antes da próxima reposição. Vale revisar a compra com seu fornecedor.',
  });

  const products = [
    {
      name: 'Camiseta Essential',
      sku: 'CMS-ESS-01',
      stock: 8,
      cost: 38.0,
      price: 89.9,
      salesRate: '2 por dia',
      coverage: '4 dias',
      status: 'Estoque baixo',
      aiAlert:
        'Esse produto pode acabar antes da próxima reposição. Vale revisar a compra com seu fornecedor.',
    },
    {
      name: 'Calça Slim Alfaiataria',
      sku: 'CLC-SLM-02',
      stock: 24,
      cost: 85.0,
      price: 199.0,
      salesRate: '0.4 por dia',
      coverage: '60 dias',
      status: 'Giro lento',
      aiAlert:
        'Capital de R$ 2.040 parado há 45 dias. Sugestão: aplicar desconto de 15% na vitrine para acelerar giro.',
    },
    {
      name: 'Vestido Midi Seda',
      sku: 'VST-SED-04',
      stock: 12,
      cost: 110.0,
      price: 279.0,
      salesRate: '1.2 por dia',
      coverage: '10 dias',
      status: 'Estoque equilibrado',
      aiAlert:
        'Margem saudável de 60,5%. Mantenha o ritmo de compras atual sem alterações.',
    },
  ];

  return (
    <section id="estoque" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Seu gerente de estoque
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Ele calcula quando cada produto vai acabar{' '}
              <span className="text-white/60 font-normal">e te avisa a tempo de repor.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Olhando o ritmo de venda de cada item, a Lojario mostra quantos dias de estoque ainda restam, quais produtos estão parados há meses e quanto dinheiro está preso neles. Sem contar prateleira, sem planilha.
            </p>
          </div>
        </ScrollReveal>

        {/* Realistic Stock Screen + AI Integration */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-6 sm:p-8 border border-white/[0.12] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.07]">
              <div>
                <span className="text-xs uppercase tracking-wider text-white/40 font-semibold">
                  Tabela de Produtos
                </span>
                <span className="text-xs text-white/50 ml-3">Clique em um item para inspecionar</span>
              </div>
              <div className="text-xs text-white/60">
                Saiba o que tem. Entenda o que está faltando.
              </div>
            </div>

            {/* Product List Table */}
            <div className="overflow-x-auto -mx-1 px-1 scroll-fade-x">
              <table className="w-full min-w-[620px] text-left text-xs [&_th]:whitespace-nowrap [&_th]:pr-4">
                <thead>
                  <tr className="border-b border-white/[0.07] text-white/40 uppercase tracking-wider">
                    <th className="pb-3 font-medium">Produto</th>
                    <th className="pb-3 font-medium">Estoque Físico</th>
                    <th className="pb-3 font-medium">Custo Unit.</th>
                    <th className="pb-3 font-medium">Preço Venda</th>
                    <th className="pb-3 font-medium">Margem</th>
                    <th className="pb-3 font-medium text-right">Ritmo</th>
                  </tr>
                </thead>
                <tbody className="stagger-in divide-y divide-white/[0.04]">
                  {products.map((p) => {
                    const isSelected = selectedProduct.sku === p.sku;
                    const margin = (((p.price - p.cost) / p.price) * 100).toFixed(1);
                    return (
                      <tr
                        key={p.sku}
                        onClick={() => setSelectedProduct(p)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]'
                        }`}
                      >
                        <td className="py-3.5 pr-4">
                          <div className="font-medium text-white">{p.name}</div>
                          <div className="text-[10px] text-white/40">{p.sku}</div>
                        </td>
                        <td className="py-3.5">
                          <span className="font-semibold text-white">{p.stock} un</span>
                        </td>
                        <td className="py-3.5 text-white/60">R$ {brl(p.cost)}</td>
                        <td className="py-3.5 font-medium text-white">R$ {brl(p.price)}</td>
                        <td className="py-3.5 text-emerald-400 font-mono">{margin}%</td>
                        <td className="py-3.5 text-right text-white/50">{p.salesRate}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Selected Product Detail Panel + Integrated Ask Lojario */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-3">
              {/* Product metrics */}
              <div className="md:col-span-5 p-4 rounded-xl bg-white/[0.025] border border-white/[0.07] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{selectedProduct.name}</span>
                  <span className="text-[11px] text-amber-400 flex items-center gap-1 font-medium">
                    <AlertTriangle className="w-3 h-3" />
                    <span>{selectedProduct.status}</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="p-2 rounded bg-white/[0.02]">
                    <div className="text-[10px] text-white/40">Estoque atual</div>
                    <div className="text-sm font-bold text-white mt-0.5">{selectedProduct.stock} un</div>
                  </div>
                  <div className="p-2 rounded bg-white/[0.02]">
                    <div className="text-[10px] text-white/40">Média vendas</div>
                    <div className="text-sm font-bold text-white mt-0.5">{selectedProduct.salesRate}</div>
                  </div>
                  <div className="p-2 rounded bg-white/[0.02]">
                    <div className="text-[10px] text-white/40">Cobertura</div>
                    <div className="text-sm font-bold text-amber-400 mt-0.5">{selectedProduct.coverage}</div>
                  </div>
                </div>
              </div>

              {/* Ask Lojario recommendation grounded in store data */}
              <div className="md:col-span-7 p-4 rounded-xl bg-[#087CFF]/[0.08] border border-[#087CFF]/20 flex flex-col justify-between space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#087CFF]" />
                  <span className="text-xs font-semibold text-[#087CFF] uppercase tracking-wider">
                    Ask Lojario · Orientação Operacional
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal">
                  “{selectedProduct.aiAlert}”
                </p>
                <div className="pt-2 border-t border-[#087CFF]/15 flex items-center justify-between text-[11px] text-white/50">
                  <span>Recomendação calculada com base no histórico de vendas</span>
                  <span className="text-[#087CFF] font-medium flex items-center gap-1 hover:text-white cursor-pointer transition-colors">
                    <span>Revisar pedido</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
