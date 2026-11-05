import React, { useState, useEffect } from 'react';
import { Check, Search, CreditCard, QrCode, Banknote, UserCheck, Receipt, Sparkles, ArrowRight } from 'lucide-react';
import { VirtualCursor } from '../components/VirtualCursor';

export const HeroProduct: React.FC = () => {
  // Cart items
  const [cartItems, setCartItems] = useState([
    { id: 1, name: 'Camisa Linho Off-White (M)', code: 'CMS-102', price: 189.0, qty: 1 },
  ]);
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao' | 'dinheiro'>('pix');
  const [isFinalized, setIsFinalized] = useState<boolean>(false);

  // Virtual cursor emulation state
  const [isClicking, setIsClicking] = useState<boolean>(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 26, y: 36 });
  const [cursorLabel, setCursorLabel] = useState<string | undefined>('+ Adicionar');
  const [isUserInteracting, setIsUserInteracting] = useState<boolean>(false);

  // Ask Lojario companion state
  const [aiTyping, setAiTyping] = useState<boolean>(false);

  useEffect(() => {
    if (isUserInteracting) return;

    let currentStep = 0;
    const sequence = [
      { x: 26, y: 36, label: '+ Adicionar peça' },
      { x: 62, y: 22, label: 'Identificar cliente' },
      { x: 55, y: 72, label: 'Pagar com Pix' },
      { x: 66, y: 88, label: 'Finalizar venda' },
      { x: 88, y: 76, label: 'Perguntar à IA' },
    ];

    const interval = setInterval(() => {
      currentStep = (currentStep + 1) % 5;

      if (currentStep === 0) {
        // Reset state for loop
        setIsFinalized(false);
        setCartItems([
          { id: 1, name: 'Camisa Linho Off-White (M)', code: 'CMS-102', price: 189.0, qty: 1 },
        ]);
        setPaymentMethod('pix');
        setAiTyping(false);
      }

      const target = sequence[currentStep];
      setCursorPos({ x: target.x, y: target.y });
      setCursorLabel(target.label);

      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);

          if (currentStep === 0) {
            setCartItems([
              { id: 1, name: 'Camisa Linho Off-White (M)', code: 'CMS-102', price: 189.0, qty: 1 },
              { id: 2, name: 'Calça Alfaiataria Florença 38', code: 'CLC-042', price: 240.0, qty: 1 },
            ]);
          } else if (currentStep === 2) {
            setPaymentMethod('pix');
          } else if (currentStep === 3) {
            setIsFinalized(true);
          } else if (currentStep === 4) {
            setAiTyping(true);
          }
        }, 200);
      }, 550);
    }, 4200);

    return () => clearInterval(interval);
  }, [isUserInteracting]);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = cartItems.length > 1 ? 29.0 : 0;
  const finalTotal = total - discount;

  return (
    <div
      onMouseEnter={() => setIsUserInteracting(true)}
      onMouseLeave={() => setIsUserInteracting(false)}
      className="relative w-full max-w-5xl mx-auto mt-12 sm:mt-16 transition-all duration-700"
    >
      {/* Background Soft Blue Bloom */}
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-gradient-to-b from-[#087CFF]/25 via-[#087CFF]/10 to-transparent blur-[130px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Main Glass Workspace Window */}
      <div className="relative rounded-2xl sm:rounded-3xl liquid-glass border border-white/[0.12] shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)] overflow-hidden">
        {/* Virtual Cursor */}
        <VirtualCursor
          x={cursorPos.x}
          y={cursorPos.y}
          isClicking={isClicking}
          isVisible={!isUserInteracting}
          label={cursorLabel}
        />

        {/* Top Window Bar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.07] bg-white/[0.015]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <div className="text-xs font-medium text-white/60 tracking-wider flex items-center gap-2">
            <span>LOJARIO</span>
            <span className="text-white/25">·</span>
            <span className="text-white/80">FRENTE DE CAIXA + INTELIGÊNCIA</span>
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Operação sincronizada</span>
          </div>
        </div>

        {/* Window Body: Grid combining Frente de Caixa (left & center) + Ask Lojario companion (right) */}
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[500px]">
          {/* Column 1: Quick Catalog (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-white/50">
                <span className="uppercase tracking-wider font-medium text-white/40">Catálogo da Loja</span>
                <span>1.429 itens</span>
              </div>

              {/* Search */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  readOnly
                  value="Buscar produto ou leitor..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/60 focus:outline-none cursor-default"
                />
              </div>

              {/* Products */}
              <div className="space-y-2">
                <div
                  onClick={() => {
                    setIsUserInteracting(true);
                    setCartItems([
                      { id: 1, name: 'Camisa Linho Off-White (M)', code: 'CMS-102', price: 189.0, qty: 1 },
                      { id: 2, name: 'Calça Alfaiataria Florença 38', code: 'CLC-042', price: 240.0, qty: 1 },
                    ]);
                  }}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    cartItems.length > 1
                      ? 'bg-white/[0.07] border-[#087CFF]/50 ring-1 ring-[#087CFF]/30'
                      : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">Calça Alfaiataria Florença 38</div>
                      <div className="text-[11px] text-white/40">Estoque: {cartItems.length > 1 ? '17 un' : '18 un'}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-white">R$ 240,00</div>
                      <span className="text-[10px] text-[#087CFF] font-medium">+ Adicionar</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">Vestido Midi Seda Floral (M)</div>
                      <div className="text-[11px] text-white/40">Estoque: 8 un</div>
                    </div>
                    <div className="text-xs font-semibold text-white">R$ 389,00</div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">Cinto Couro Fivela Dourada</div>
                      <div className="text-[11px] text-white/40">Estoque: 14 un</div>
                    </div>
                    <div className="text-xs font-semibold text-white">R$ 149,00</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-white/40 flex items-center gap-1.5 pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>O sistema organiza. A IA ajuda a administrar.</span>
            </div>
          </div>

          {/* Column 2: Active Cart & Checkout (4.5 cols on lg) */}
          <div className="lg:col-span-4 bg-white/[0.025] rounded-2xl border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div>
              {/* Customer */}
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 mb-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <UserCheck className="w-3.5 h-3.5 text-[#087CFF]" />
                  <span className="text-white/80">Cliente:</span>
                  <span className="text-white font-semibold">Marina Ribeiro</span>
                </div>
                <span className="text-[11px] text-white/40">140 pts</span>
              </div>

              {/* Items in Cart */}
              <div className="space-y-1.5 mb-3 max-h-[135px] overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-medium text-white">{item.name}</div>
                      <div className="text-[10px] text-white/40">
                        {item.qty} un × R$ {item.price.toFixed(2)}
                      </div>
                    </div>
                    <div className="font-semibold text-white">
                      R$ {(item.price * item.qty).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="space-y-1 text-xs border-t border-white/[0.06] pt-2.5">
                <div className="flex justify-between text-white/60 text-[11px]">
                  <span>Subtotal ({cartItems.length} itens)</span>
                  <span className="text-white">R$ {total.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[11px] text-white/60">
                    <span>Desconto</span>
                    <span className="text-amber-400">-R$ {discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-semibold text-white pt-1">
                  <span>Total</span>
                  <span className="text-emerald-400 text-base">R$ {finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Payment & Finalize */}
            <div className="space-y-2 pt-2">
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsUserInteracting(true);
                    setPaymentMethod('pix');
                  }}
                  className={`py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all ${
                    paymentMethod === 'pix'
                      ? 'bg-[#087CFF] text-white shadow-sm'
                      : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.05]'
                  }`}
                >
                  <QrCode className="w-3 h-3" />
                  <span>Pix</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsUserInteracting(true);
                    setPaymentMethod('cartao');
                  }}
                  className={`py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all ${
                    paymentMethod === 'cartao'
                      ? 'bg-[#087CFF] text-white shadow-sm'
                      : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.05]'
                  }`}
                >
                  <CreditCard className="w-3 h-3" />
                  <span>Cartão</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsUserInteracting(true);
                    setPaymentMethod('dinheiro');
                  }}
                  className={`py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-all ${
                    paymentMethod === 'dinheiro'
                      ? 'bg-[#087CFF] text-white shadow-sm'
                      : 'bg-white/[0.03] text-white/70 hover:bg-white/[0.05]'
                  }`}
                >
                  <Banknote className="w-3 h-3" />
                  <span>Dinheiro</span>
                </button>
              </div>

              {isFinalized ? (
                <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>Venda finalizada!</span>
                  </div>
                  <span className="text-[10px] text-white/60">Recibo gerado</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsUserInteracting(true);
                    setIsFinalized(true);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-xs font-semibold transition-all shadow-[0_6px_16px_-4px_rgba(8,124,255,0.4)] flex items-center justify-center gap-1.5"
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Finalizar venda</span>
                </button>
              )}
            </div>
          </div>

          {/* Column 3: Sleek Integrated Liquid Glass Ask Lojario Window (3.5 cols on lg) */}
          <div className="lg:col-span-4 liquid-glass rounded-2xl border border-white/12 p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-xl">
            <div className="space-y-3">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#087CFF]" />
                  <span className="text-xs font-semibold text-white tracking-wide">
                    Ask Lojario
                  </span>
                </div>
                <span className="text-[10px] text-white/40">
                  Assistente integrado
                </span>
              </div>

              {/* User Question */}
              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white/90">
                <span className="text-white/40 text-[10px] block mb-0.5">Você perguntou:</span>
                “Como está minha loja hoje?”
              </div>

              {/* AI Real Answer */}
              <div className="p-3.5 rounded-xl bg-[#087CFF]/[0.08] border border-[#087CFF]/20 space-y-2">
                <div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold tracking-wider text-[#087CFF]">
                  <Sparkles className="w-3 h-3" />
                  <span>Análise em tempo real</span>
                </div>
                <p className="text-xs text-white/85 leading-relaxed">
                  “Suas vendas estão crescendo. Mas encontrei <span className="text-amber-400 font-medium">3 produtos</span> com estoque baixo e <span className="text-white font-medium">8 clientes</span> importantes que não compram há algum tempo.”
                </p>
              </div>
            </div>

            {/* Quick Action Suggestion */}
            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-white/50">
              <span className="hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[#087CFF]">
                <span>Ver produtos com estoque baixo</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
