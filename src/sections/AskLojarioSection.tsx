import React, { useState, useRef } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { GlassPanel } from '../components/GlassPanel';
import { ScrollReveal } from '../components/ScrollReveal';
import { Sparkles, CornerDownLeft, ArrowRight, CheckCircle2 } from 'lucide-react';

export const AskLojarioSection: React.FC = () => {
  const [activeQuestion, setActiveQuestion] = useState<string>(
    'Por que estou vendendo mais, mas lucrando menos?'
  );
  const [selectedAction, setSelectedAction] = useState<'products' | 'discounts' | null>(null);
  const [thinking, setThinking] = useState(false);
  const thinkTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Ao escolher uma pergunta, a IA "pensa" por um instante antes de responder
  const ask = (q: string) => {
    setActiveQuestion(q);
    setSelectedAction(null);
    setThinking(true);
    clearTimeout(thinkTimer.current);
    thinkTimer.current = setTimeout(() => setThinking(false), 850);
  };

  const suggestedQuestions = [
    'Por que estou vendendo mais, mas lucrando menos?',
    'Quanto eu lucrei este mês?',
    'Quais produtos preciso comprar?',
    'Quais clientes estão sumindo?',
    'Vou conseguir bater minha meta?',
    'Tenho R$ 3.000 para comprar mercadoria. O que você recomenda?',
  ];

  return (
    <section id="inteligencia" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Seu analista, a qualquer hora
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Pergunte qualquer coisa sobre a loja.{' '}
              <span className="text-white/60 font-normal">Resposta em segundos, com os seus números.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              “Quanto lucrei este mês?” “Por que vendi mais e lucrei menos?” “O que eu compro com R$ 3.000?” Você pergunta como perguntaria a um gerente; a IA vai nos dados da sua loja e responde com a conta feita.
            </p>
          </div>
        </ScrollReveal>

        {/* Raycast-like Clean Chat Interface */}
        <ScrollReveal delay={150}>
          <GlassPanel className="p-6 sm:p-9 border border-white/[0.12] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] space-y-6">
            {/* Input Bar */}
            <div className="relative">
              <div className="flex items-center rounded-2xl bg-white/[0.04] border border-white/12 px-4 py-4 focus-within:border-[#087CFF]/60 transition-colors">
                <Sparkles className="w-5 h-5 text-[#087CFF] shrink-0 mr-3" />
                <input
                  type="text"
                  value={activeQuestion}
                  onChange={(e) => setActiveQuestion(e.target.value)}
                  placeholder="Pergunte qualquer coisa sobre sua loja..."
                  className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-white/30 focus:outline-none"
                />
                <button
                  type="button"
                  className="shrink-0 p-2 rounded-xl bg-white/[0.06] hover:bg-[#087CFF] text-white/70 hover:text-white transition-all flex items-center gap-1.5 text-xs font-medium"
                >
                  <span>Enter</span>
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Clickable Quick Questions */}
            <div className="space-y-2">
              <div className="text-xs text-white/40 uppercase tracking-wider font-semibold">
                Sugestões de perguntas para testar
              </div>
              <div className="stagger-in flex flex-wrap gap-2">
                {suggestedQuestions.map((q, i) => (
                  <button
                    key={i}
onClick={() => ask(q)}
                    className={`text-xs px-3 py-2 rounded-xl border transition-all text-left ${
                      activeQuestion === q
                        ? 'bg-white/[0.08] border-[#087CFF]/50 text-white'
                        : 'bg-white/[0.02] border-white/[0.06] text-white/60 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Clean AI Response Panel (Structured & Minimalist, not bubbly) */}
            <div className="p-6 sm:p-7 rounded-2xl bg-white/[0.02] border border-white/[0.07] space-y-5 min-h-[260px] flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#087CFF]" />
                    <span className="text-xs font-semibold text-white tracking-wide uppercase">
                      Ask Lojario · Análise baseada nos dados registrados
                    </span>
                  </div>
                  <span className="text-[11px] text-white/40">
                    Dados reais da sua loja
                  </span>
                </div>

                {thinking ? (
                  <div className="space-y-3 animate-fade-in">
                    <div className="flex items-center gap-2 text-xs font-medium">
                      <Sparkles className="w-3.5 h-3.5 text-[#087CFF] animate-pulse" />
                      <span className="text-shimmer">Cruzando vendas, margens e descontos…</span>
                    </div>
                    {[92, 78, 64, 40].map((w, i) => (
                      <div
                        key={i}
                        className="h-2.5 rounded-full bg-white/[0.06] animate-pulse"
                        style={{ width: `${w}%`, animationDelay: `${i * 120}ms` }}
                      />
                    ))}
                  </div>
                ) : activeQuestion.includes('lucrando menos') ? (
                  <div key={activeQuestion} className="space-y-4 text-sm sm:text-base text-white/90 leading-relaxed font-normal stagger-kids">
                    <p>
                      “Seu faturamento cresceu <strong className="text-emerald-400 font-semibold">+12%</strong> este mês, mas sua margem diminuiu.”
                    </p>
                    <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-2 text-xs sm:text-sm">
                      <div className="text-white/60 font-medium">Encontrei dois fatores importantes:</div>
                      <ul className="space-y-1.5 text-white/80">
                        <li className="flex items-start gap-2">
                          <span className="text-[#087CFF] font-bold">•</span>
                          <span>Os descontos concedidos no balcão aumentaram de 4% para 11% do total vendido.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-[#087CFF] font-bold">•</span>
                          <span>Produtos com margem menor passaram a representar 54% de todas as vendas da equipe.</span>
                        </li>
                      </ul>
                      <div className="text-white/70 pt-2 border-t border-white/[0.05]">
                        Minha sugestão é revisar os preços de 6 produtos que estão afetando seu resultado.
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        onClick={() => setSelectedAction('products')}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                          selectedAction === 'products'
                            ? 'bg-[#087CFF] text-white'
                            : 'bg-white/[0.05] hover:bg-white/[0.09] text-white border border-white/10'
                        }`}
                      >
                        <span>Ver produtos</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setSelectedAction('discounts')}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                          selectedAction === 'discounts'
                            ? 'bg-[#087CFF] text-white'
                            : 'bg-white/[0.05] hover:bg-white/[0.09] text-white border border-white/10'
                        }`}
                      >
                        <span>Entender os descontos</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {selectedAction === 'products' && (
                      <div className="p-3.5 rounded-xl bg-[#087CFF]/10 border border-[#087CFF]/25 text-xs text-white/85 animate-fade-in">
                        <strong className="text-white block mb-1">6 produtos com margem comprimida:</strong>
                        Calça Jeans Skinny (-6%), Blazer Alfaiataria (-4%), Vestido Linho (-3%), Bermuda Cargo (-3%), Camisa Polo Slim (-2%), Saia Midi (-2%).
                      </div>
                    )}

                    {selectedAction === 'discounts' && (
                      <div className="p-3.5 rounded-xl bg-amber-400/10 border border-amber-400/25 text-xs text-amber-200 animate-fade-in">
                        <strong className="text-amber-300 block mb-1">Diagnóstico de descontos:</strong>
                        R$ 1.840 foram concedidos em descontos manuais neste mês. 70% foram autorizados no turno da tarde.
                      </div>
                    )}
                  </div>
                ) : (
                  <div key={activeQuestion} className="space-y-3 text-sm sm:text-base text-white/90 leading-relaxed font-normal stagger-kids">
                    <p>
                      “Analisando as vendas dos últimos 30 dias: seu lucro estimado foi de <strong className="text-emerald-400 font-semibold">R$ 14.820,00</strong>, com margem média líquida de 42,4%.”
                    </p>
                    <p className="text-xs text-white/60">
                      Você pode detalhar essa pergunta por vendedor, período ou categoria de produto.
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.05] flex flex-wrap items-center justify-between text-[11px] text-white/40 gap-2">
                <span>Os números acima são dados demonstrativos para simulação de experiência.</span>
                <span>A IA responde a partir dos registros da loja, sem inventar dados.</span>
              </div>
            </div>
          </GlassPanel>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
