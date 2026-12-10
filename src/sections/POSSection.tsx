import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { Search, UserCheck, CreditCard, QrCode, Banknote, Check, Receipt, Tag, User } from 'lucide-react';

const brl = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const quickItems = [
  { name: 'Blazer Alfaiataria Navy', sku: 'BLZ-501', price: 349, stock: 9 },
  { name: 'Calça Jeans Skinny Dark', sku: 'JNS-204', price: 219, stock: 16 },
  { name: 'Camisa Linho Off-White', sku: 'CMS-102', price: 189, stock: 12 },
  { name: 'Vestido Chemise Listrado', sku: 'VST-311', price: 259, stock: 7 },
  { name: 'Bolsa Palha Natural', sku: 'BLS-020', price: 219.9, stock: 5 },
  { name: 'Tênis Couro Branco', sku: 'TNS-410', price: 329, stock: 11 },
];

export const POSSection: React.FC = () => {
  const [selectedSeller, setSelectedSeller] = useState<'Lucas M.' | 'Camila R.'>('Lucas M.');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(15);
  const [activePayment, setActivePayment] = useState<'pix' | 'cartao' | 'dinheiro'>('pix');
  const [receiptDone, setReceiptDone] = useState<boolean>(false);

  // Cart products
  const [items, setItems] = useState([
    { id: 1, name: 'Vestido Midi Seda Floral (M)', sku: 'VST-882', price: 299.0, qty: 1 },
    { id: 2, name: 'Cinto Couro Fivela Dourada', sku: 'ACC-114', price: 119.0, qty: 1 },
  ]);

  const subtotal = items.reduce((acc, i) => acc + i.price * i.qty, 0);
  const total = Math.max(0, subtotal - appliedDiscount);

  const addItem = (product: { name: string; sku: string; price: number }) => {
    setReceiptDone(false);
    setItems((prev) => [
      ...prev,
      { id: Date.now(), name: product.name, sku: product.sku, price: product.price, qty: 1 },
    ]);
  };

  const removeItem = (id: number) => {
    setReceiptDone(false);
    if (items.length > 1) {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }
  };

  return (
    <section id="frente-de-caixa" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              O caixa
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Vender continua simples.{' '}
              <span className="text-white/60 font-normal">E cada venda ensina a IA sobre sua loja.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Busque o produto, escolha o pagamento e finalize. Enquanto isso, a Lojario anota tudo o que a sua equipe de IA precisa para trabalhar: o que saiu, para quem e por quanto.
            </p>
          </div>
        </ScrollReveal>

        {/* Realistic POS Interface */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-5 sm:p-8 border border-white/[0.12] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] space-y-6">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.07]">
              {/* Vendedor */}
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-[#087CFF]" />
                <span className="text-xs text-white/50">Vendedor:</span>
                <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/[0.08]">
                  {(['Lucas M.', 'Camila R.'] as const).map((seller) => (
                    <button
                      key={seller}
                      onClick={() => setSelectedSeller(seller)}
                      className={`px-2.5 py-1 text-xs rounded font-medium transition-colors ${
                        selectedSeller === seller
                          ? 'bg-[#087CFF] text-white shadow-sm'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      {seller}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cliente Identificado */}
              <div className="flex items-center gap-2 text-xs text-white/80">
                <UserCheck className="w-3.5 h-3.5 text-[#087CFF]" />
                <span>Cliente: <strong className="text-white font-medium">Juliana Paes</strong></span>
                <span className="text-white/30">·</span>
                <span className="text-amber-400">Pontos: 210</span>
              </div>

              <div className="text-xs text-emerald-400 flex items-center gap-1.5 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Caixa pronto para bipar</span>
              </div>
            </div>

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[420px]">
              {/* Left Column: Product Search & Quick Buttons (6 cols) */}
              <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                    <input
                      type="text"
                      readOnly
                      value="Buscar por nome, referência ou bipar código..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/70 focus:outline-none"
                    />
                  </div>

                  <div className="text-[11px] uppercase tracking-wider text-white/40 font-semibold pt-1">
                    Atalhos de Venda Rápida
                  </div>

                  <div className="stagger-in grid grid-cols-2 gap-2">
                    {quickItems.map((q) => (
                      <button
                        key={q.sku}
                        type="button"
                        onClick={() => addItem(q)}
                        className="group p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-[#087CFF]/40 text-left transition-[background-color,border-color,transform] duration-300 active:scale-[0.98]"
                      >
                        <div className="text-xs font-medium text-white truncate">{q.name}</div>
                        <div className="text-[11px] text-white/40">{q.sku} · {q.stock} un</div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs font-semibold text-white">R$ {brl(q.price)}</span>
                          <span className="text-[10px] font-medium text-[#5AAEFF] opacity-0 group-hover:opacity-100 transition-opacity">+ Adicionar</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sub-banner */}
                <div className="p-3 rounded-xl bg-white/[0.015] border border-white/[0.05] text-xs text-white/50">
                  <span className="font-semibold text-white/80">Menos tempo no caixa. Mais tempo com seus clientes.</span>
                  <div className="text-[11px] text-white/40 mt-0.5">
                    O sistema registra os pagamentos realizados de forma ágil e segura.
                  </div>
                </div>
              </div>

              {/* Right Column: Cart, Discount & Finalization (6 cols) */}
              <div className="lg:col-span-6 bg-white/[0.02] rounded-2xl border border-white/[0.07] p-5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                    Carrinho Atual ({items.length} itens)
                  </div>

                  {/* List */}
                  <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="text-white font-medium">{item.name}</div>
                          <div className="text-[10px] text-white/40">
                            {item.sku} · {item.qty} un × R$ {brl(item.price)}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-semibold text-white">
                            R$ {brl(item.price * item.qty)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-white/30 hover:text-red-400 text-xs px-1"
                            title="Remover"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Discount Button */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] mt-3">
                    <button
                      onClick={() => setAppliedDiscount(appliedDiscount === 15 ? 0 : 15)}
                      className={`text-xs px-2.5 py-1 rounded flex items-center gap-1.5 transition-colors ${
                        appliedDiscount > 0
                          ? 'bg-amber-400/10 text-amber-300 border border-amber-400/20'
                          : 'bg-white/[0.04] text-white/50 hover:text-white'
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      <span>{appliedDiscount > 0 ? 'Desconto R$ 15 aplicado' : '+ Aplicar desconto'}</span>
                    </button>

                    <div className="text-right">
                      <div className="text-[11px] text-white/50">Subtotal: R$ {brl(subtotal)}</div>
                      <div className="text-base font-bold text-emerald-400">
                        Total: R$ {brl(total)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Selection & Confirm */}
                <div className="space-y-2.5">
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setActivePayment('pix')}
                      className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                        activePayment === 'pix'
                          ? 'bg-[#087CFF] text-white shadow-sm'
                          : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.05]'
                      }`}
                    >
                      <QrCode className="w-3.5 h-3.5" />
                      <span>Pix</span>
                    </button>
                    <button
                      onClick={() => setActivePayment('cartao')}
                      className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                        activePayment === 'cartao'
                          ? 'bg-[#087CFF] text-white shadow-sm'
                          : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.05]'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Cartão</span>
                    </button>
                    <button
                      onClick={() => setActivePayment('dinheiro')}
                      className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                        activePayment === 'dinheiro'
                          ? 'bg-[#087CFF] text-white shadow-sm'
                          : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.05]'
                      }`}
                    >
                      <Banknote className="w-3.5 h-3.5" />
                      <span>Dinheiro</span>
                    </button>
                  </div>

                  {receiptDone ? (
                    <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 stroke-[2.5]" />
                        <span>Venda finalizada com sucesso! Recibo impresso e enviado.</span>
                      </div>
                      <button
                        onClick={() => setReceiptDone(false)}
                        className="text-[11px] underline text-white/70 hover:text-white"
                      >
                        Nova venda
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReceiptDone(true)}
                      className="btn-primary w-full py-3 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-xs sm:text-sm font-semibold transition-all shadow-[0_8px_20px_-4px_rgba(8,124,255,0.4)] flex items-center justify-center gap-2"
                    >
                      <Receipt className="w-4 h-4" />
                      <span>Finalizar atendimento · R$ {brl(total)}</span>
                    </button>
                  )}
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
