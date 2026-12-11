import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, type MotionValue } from 'motion/react';
import { Check, Search, CreditCard, QrCode, Banknote, UserCheck, UserPlus, Receipt, Sparkles, ArrowRight } from 'lucide-react';
import { VirtualCursor } from '../components/VirtualCursor';
import { EASE_OUT, SPRING, swap } from '../lib/motion';

type Payment = 'pix' | 'cartao' | 'dinheiro';
type AiState = 'idle' | 'thinking' | 'answer';

const ITEM_CAMISA = { id: 1, name: 'Camisa Linho Off-White (M)', code: 'CMS-102', price: 189.0, qty: 1 };
const ITEM_CALCA = { id: 2, name: 'Calça Alfaiataria Florença 38', code: 'CLC-042', price: 240.0, qty: 1 };

const brl = (n: number) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Valor em reais que "rola" até o novo número em vez de trocar de uma vez. */
const RollingMoney: React.FC<{ value: number; className?: string }> = ({ value, className }) => {
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 320, damping: 36, restDelta: 0.01 });
  const text = useTransform(spring, (v) => `R$ ${brl(v)}`);
  useEffect(() => mv.set(value), [value, mv]);
  return <motion.span className={`tabular-nums ${className ?? ''}`}>{text}</motion.span>;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Posição de um elemento dentro do container, ignorando transforms (o produto fica inclinado em 3D). */
const offsetWithin = (el: HTMLElement, container: HTMLElement) => {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== container) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
};

const ANSWER: { t: string; cls?: string }[] = [
  { t: '“Suas vendas estão crescendo. Mas encontrei' },
  { t: '3 produtos', cls: 'text-amber-400 font-medium' },
  { t: 'com estoque baixo e' },
  { t: '8 clientes', cls: 'text-white font-medium' },
  { t: 'importantes que não compram há algum tempo.”' },
];

export const HeroProduct: React.FC<{ glowOpacity?: MotionValue<number> }> = ({ glowOpacity }) => {
  const [cartItems, setCartItems] = useState([ITEM_CAMISA]);
  const [customer, setCustomer] = useState<boolean>(false);
  const [paymentMethod, setPaymentMethod] = useState<Payment>('cartao');
  const [isFinalized, setIsFinalized] = useState(false);
  const [ai, setAi] = useState<AiState>('idle');

  const [isClicking, setIsClicking] = useState(false);
  const [cursor, setCursor] = useState({ x: 20, y: 30 });
  const [cursorLabel, setCursorLabel] = useState<string | undefined>();
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const productRef = useRef<HTMLDivElement>(null);
  const customerRef = useRef<HTMLDivElement>(null);
  const pixRef = useRef<HTMLButtonElement>(null);
  const finalizeRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<HTMLDivElement>(null);

  // Roteiro da demo: cada passo mira um elemento real (refs), então não quebra se o layout mudar.
  useEffect(() => {
    if (isUserInteracting) return;
    let cancelled = false;

    const moveTo = (ref: React.RefObject<HTMLElement | null>, label: string, fx = 0.7, fy = 0.6) => {
      const c = containerRef.current;
      const el = ref.current;
      if (!c || !el) return;
      const p = offsetWithin(el, c);
      setCursor({ x: ((p.x + p.w * fx) / c.offsetWidth) * 100, y: ((p.y + p.h * fy) / c.offsetHeight) * 100 });
      setCursorLabel(label);
    };

    const click = async () => {
      setIsClicking(true);
      await sleep(180);
      setIsClicking(false);
    };

    const run = async () => {
      await sleep(2200); // espera a entrada do hero terminar
      while (!cancelled) {
        // reset
        setCartItems([ITEM_CAMISA]);
        setCustomer(false);
        setPaymentMethod('cartao');
        setIsFinalized(false);
        setAi('idle');

        const steps: [React.RefObject<HTMLElement | null>, string, () => void, number?, number?][] = [
          [productRef, '+ Adicionar peça', () => setCartItems([ITEM_CAMISA, ITEM_CALCA]), 0.82, 0.7],
          [customerRef, 'Identificar cliente', () => setCustomer(true), 0.45, 0.55],
          [pixRef, 'Pagar com Pix', () => setPaymentMethod('pix'), 0.6, 0.6],
          [finalizeRef, 'Finalizar venda', () => setIsFinalized(true), 0.6, 0.55],
          [aiRef, 'Perguntar à IA', () => setAi('thinking'), 0.7, 0.5],
        ];

        for (const [ref, label, action, fx, fy] of steps) {
          if (cancelled) return;
          moveTo(ref, label, fx, fy);
          await sleep(1100); // chega e assenta
          if (cancelled) return;
          await click();
          action();
          await sleep(1300);
        }
        if (cancelled) return;
        await sleep(400);
        setAi('answer');
        setCursorLabel(undefined);
        await sleep(5200); // deixa ler a resposta
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [isUserInteracting]);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discount = cartItems.length > 1 ? 29.0 : 0;
  const finalTotal = total - discount;

  const payments: { id: Payment; label: string; Icon: typeof QrCode }[] = [
    { id: 'pix', label: 'Pix', Icon: QrCode },
    { id: 'cartao', label: 'Cartão', Icon: CreditCard },
    { id: 'dinheiro', label: 'Dinheiro', Icon: Banknote },
  ];

  return (
    <div
      onMouseEnter={() => setIsUserInteracting(true)}
      onMouseLeave={() => setIsUserInteracting(false)}
      className="relative w-full max-w-5xl mx-auto mt-14 sm:mt-20"
    >
      {/* Bloom atrás da janela (intensifica conforme o produto endireita) */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="absolute -top-28 left-1/2 -translate-x-1/2 w-[820px] h-[420px] bg-gradient-to-b from-[#087CFF]/30 via-[#087CFF]/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div
        ref={containerRef}
        className="relative rounded-2xl sm:rounded-3xl liquid-glass border border-white/[0.12] shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95),0_0_0_1px_rgba(255,255,255,0.03)] overflow-hidden"
      >
        <div className="beam-top" aria-hidden="true" />

        <VirtualCursor x={cursor.x} y={cursor.y} isClicking={isClicking} isVisible={!isUserInteracting} label={cursorLabel} />

        {/* Barra da janela */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.07] bg-white/[0.015]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          </div>
          <div className="text-xs font-medium text-white/60 tracking-wider hidden sm:flex items-center gap-2">
            <span>LOJARIO</span>
            <span className="text-white/25">·</span>
            <span className="text-white/80">FRENTE DE CAIXA + INTELIGÊNCIA</span>
          </div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1.5 font-medium">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </span>
            <span>Operação sincronizada</span>
          </div>
        </div>

        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[500px]">
          {/* Coluna 1: catálogo */}
          <div className="lg:col-span-4 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-white/50">
                <span className="uppercase tracking-wider font-medium text-white/40">Catálogo da Loja</span>
                <span>1.429 itens</span>
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="text"
                  readOnly
                  value="Buscar produto ou leitor..."
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/60 focus:outline-none cursor-default"
                />
              </div>

              <div className="space-y-2">
                <motion.div
                  ref={productRef}
                  onClick={() => {
                    setIsUserInteracting(true);
                    setCartItems([ITEM_CAMISA, ITEM_CALCA]);
                  }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-3 rounded-xl border cursor-pointer transition-[background-color,border-color,box-shadow] duration-300 ${
                    cartItems.length > 1
                      ? 'bg-white/[0.07] border-[#087CFF]/50 ring-1 ring-[#087CFF]/30'
                      : 'bg-white/[0.02] border-white/[0.06] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-white">Calça Alfaiataria Florença 38</div>
                      <div className="text-[11px] text-white/40">
                        Estoque:{' '}
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={cartItems.length}
                            className="inline-block"
                            initial={{ y: -8, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 8, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE_OUT }}
                          >
                            {cartItems.length > 1 ? '17 un' : '18 un'}
                          </motion.span>
                        </AnimatePresence>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold text-white">R$ 240,00</div>
                      <span className="text-[10px] text-[#087CFF] font-medium">+ Adicionar</span>
                    </div>
                  </div>
                </motion.div>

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

          {/* Coluna 2: carrinho */}
          <div className="lg:col-span-4 bg-white/[0.025] rounded-2xl border border-white/[0.08] p-4 sm:p-5 flex flex-col justify-between space-y-3">
            <div>
              <div
                ref={customerRef}
                className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 mb-2.5 text-xs min-h-[30px]"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {customer ? (
                    <motion.div key="c" {...swap} className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-2">
                        <UserCheck className="w-3.5 h-3.5 text-[#087CFF]" />
                        <span className="text-white/80">Cliente:</span>
                        <span className="text-white font-semibold">Marina Ribeiro</span>
                      </div>
                      <span className="text-[11px] text-white/40">140 pts</span>
                    </motion.div>
                  ) : (
                    <motion.div key="n" {...swap} className="flex items-center gap-2 text-white/45">
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Identificar cliente (opcional)</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Itens: entram empurrando a lista com layout animation */}
              <motion.div layout className="space-y-1.5 mb-3 pr-1">
                <AnimatePresence initial={false}>
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, height: 0, scale: 0.96, filter: 'blur(4px)' }}
                      animate={{ opacity: 1, height: 'auto', scale: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, height: 0, scale: 0.96 }}
                      transition={{ duration: 0.5, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-between text-xs">
                        <div>
                          <div className="font-medium text-white">{item.name}</div>
                          <div className="text-[10px] text-white/40">
                            {item.qty} un × R$ {brl(item.price)}
                          </div>
                        </div>
                        <div className="font-semibold text-white">R$ {brl(item.price * item.qty)}</div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              <motion.div layout className="space-y-1 text-xs border-t border-white/[0.06] pt-2.5">
                <div className="flex justify-between text-white/60 text-[11px]">
                  <span>Subtotal ({cartItems.length} itens)</span>
                  <RollingMoney value={total} className="text-white" />
                </div>
                <AnimatePresence initial={false}>
                  {discount > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                      className="flex justify-between text-[11px] text-white/60 overflow-hidden"
                    >
                      <span>Desconto</span>
                      <span className="text-amber-400">-R$ {brl(discount)}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="flex justify-between text-sm font-semibold text-white pt-1">
                  <span>Total</span>
                  <RollingMoney value={finalTotal} className="text-emerald-400 text-base" />
                </div>
              </motion.div>
            </div>

            <div className="space-y-2 pt-2">
              {/* Pagamento: o destaque desliza entre as opções (layoutId) */}
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                {payments.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    ref={id === 'pix' ? pixRef : undefined}
                    type="button"
                    onClick={() => {
                      setIsUserInteracting(true);
                      setPaymentMethod(id);
                    }}
                    className={`relative py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1 transition-colors duration-200 ${
                      paymentMethod === id ? 'text-white' : 'text-white/60 hover:text-white/90'
                    }`}
                  >
                    {paymentMethod === id && (
                      <motion.span
                        layoutId="hero-payment-pill"
                        className="absolute inset-0 rounded-lg bg-[#087CFF] shadow-[0_4px_14px_-4px_rgba(8,124,255,0.6)]"
                        transition={SPRING.snappy}
                      />
                    )}
                    <Icon className="w-3 h-3 relative" />
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>

              {/* Finalizar → sucesso (morph) */}
              <div ref={finalizeRef} className="relative h-[38px]">
                <AnimatePresence mode="popLayout" initial={false}>
                  {isFinalized ? (
                    <motion.div
                      key="done"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={SPRING.snappy}
                      className="absolute inset-0 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-medium flex items-center justify-between"
                    >
                      <div className="flex items-center gap-1.5">
                        <motion.span
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ ...SPRING.snappy, delay: 0.08 }}
                          className="flex"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </motion.span>
                        <span>Venda finalizada!</span>
                      </div>
                      <motion.span
                        initial={{ opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.25, duration: 0.4, ease: EASE_OUT }}
                        className="text-[10px] text-white/60"
                      >
                        Recibo gerado
                      </motion.span>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="btn"
                      type="button"
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      onClick={() => {
                        setIsUserInteracting(true);
                        setIsFinalized(true);
                      }}
                      className="btn-primary absolute inset-0 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-xs font-semibold shadow-[0_6px_16px_-4px_rgba(8,124,255,0.4)] flex items-center justify-center gap-1.5"
                    >
                      <Receipt className="w-3.5 h-3.5" />
                      <span>Finalizar venda</span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Coluna 3: Ask Lojario */}
          <div
            ref={aiRef}
            className="lg:col-span-4 liquid-glass rounded-2xl border border-white/12 p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-xl"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#087CFF]" />
                  <span className="text-xs font-semibold text-white tracking-wide">Ask Lojario</span>
                </div>
                <span className="text-[10px] text-white/40">Assistente integrado</span>
              </div>

              <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs text-white/90">
                <span className="text-white/40 text-[10px] block mb-0.5">Você perguntou:</span>
                “Como está minha loja hoje?”
              </div>

              <div className="min-h-[132px]">
                <AnimatePresence mode="wait" initial={false}>
                  {ai === 'thinking' && (
                    <motion.div key="t" {...swap} className="p-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] space-y-2.5">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold tracking-wider">
                        <Sparkles className="w-3 h-3 text-[#087CFF] animate-pulse" />
                        <span className="text-shimmer">Analisando vendas, estoque e clientes…</span>
                      </div>
                      {[0.9, 0.75, 0.55].map((w, i) => (
                        <motion.div
                          key={i}
                          className="h-2 rounded-full bg-white/[0.06]"
                          style={{ width: `${w * 100}%` }}
                          animate={{ opacity: [0.4, 0.9, 0.4] }}
                          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.15 }}
                        />
                      ))}
                    </motion.div>
                  )}
                  {(ai === 'answer' || ai === 'idle') && (
                    <motion.div
                      key={ai}
                      {...swap}
                      className={`p-3.5 rounded-xl border space-y-2 ${
                        ai === 'answer' ? 'bg-[#087CFF]/[0.08] border-[#087CFF]/20' : 'bg-white/[0.02] border-white/[0.06]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-[10px] uppercase font-semibold tracking-wider text-[#087CFF]">
                        <Sparkles className="w-3 h-3" />
                        <span>{ai === 'answer' ? 'Análise em tempo real' : 'Pronto para ajudar'}</span>
                      </div>
                      {ai === 'answer' ? (
                        // Resposta aparece palavra a palavra, como streaming de IA
                        <motion.p
                          className="text-xs text-white/85 leading-relaxed"
                          initial="h"
                          animate="s"
                          variants={{ h: {}, s: { transition: { staggerChildren: 0.035 } } }}
                        >
                          {ANSWER.flatMap((seg, si) =>
                            seg.t.split(' ').map((w, wi) => (
                              <React.Fragment key={`${si}-${wi}`}>
                                <motion.span
                                  className={`inline-block ${seg.cls ?? ''}`}
                                  variants={{
                                    h: { opacity: 0, filter: 'blur(4px)' },
                                    s: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.3 } },
                                  }}
                                >
                                  {w}
                                </motion.span>{' '}
                              </React.Fragment>
                            ))
                          )}
                        </motion.p>
                      ) : (
                        <p className="text-xs text-white/50 leading-relaxed">
                          Pergunte sobre vendas, estoque, clientes ou metas. A resposta vem dos dados da sua loja.
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px]">
              <span className="group/link cursor-pointer flex items-center gap-1 text-[#087CFF] hover:text-[#5AAEFF] transition-colors">
                <span>Ver produtos com estoque baixo</span>
                <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/link:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
