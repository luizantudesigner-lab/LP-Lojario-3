import React, { useState, useEffect } from 'react';
import { GlassPanel } from '../components/GlassPanel';
import { Sparkles, CornerDownLeft } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { VirtualCursor } from '../components/VirtualCursor';

interface PromptOption {
  question: string;
  response: {
    diagnosis: string;
    actionTitle: string;
    actions: string[];
    impact: string;
    metricLabel: string;
    metricValue: string;
  };
}

const PROMPT_DATABASE: Record<string, PromptOption['response']> = {
  'Minhas vendas cresceram, mas minha margem caiu. O que aconteceu?': {
    diagnosis:
      'Suas vendas aumentaram 10,8%, mas sua margem líquida caiu de 24,9% para 21,3%. O principal motivo foi o crescimento dos produtos promocionais no checkout, que passaram a representar 27% das vendas totais do mês contra 14% no mês anterior.',
    actionTitle: 'O que eu faria agora',
    actions: [
      'Revisar o preço e markup de 8 produtos responsáveis pelo maior volume de perda de margem.',
      'Reduzir a participação dos itens promocionais limitando o desconto máximo do balcão a 10%.',
      'Priorizar o comissionamento da equipe para a linha própria e produtos com margem superior a 40%.',
    ],
    impact: '+2,1 pontos percentuais na margem líquida nos próximos 30 dias.',
    metricLabel: 'Impacto estimado',
    metricValue: '+2,1 p.p. margem',
  },
  'O que preciso repor hoje?': {
    diagnosis:
      'Seu estoque possui 4 produtos em risco iminente de ruptura nesta semana e 3 produtos âncora com giro acelerado que zeram antes da próxima terça-feira.',
    actionTitle: 'O que eu faria agora',
    actions: [
      'Emitir ordem emergencial de 30 unidades da Camiseta Pima Básica (tamanhos M e G).',
      'Contatar o distribuidor têxtil local para antecipar a entrega de 15 Calças Alfaiataria.',
      'Avisar o time de vendas para redirecionar clientes para as variações em cor Bege enquanto o estoque Preto não chega.',
    ],
    impact: 'Proteção imediata de R$ 3.420 em faturamento de fim de semana.',
    metricLabel: 'Receita preservada',
    metricValue: 'R$ 3.420',
  },
  'Quais clientes devo recuperar?': {
    diagnosis:
      'Foram identificados 17 clientes VIP com intervalo de recompra estourado em mais de 25 dias. Historicamente, essa coorte responde por R$ 4.320 em compras recorrentes a cada dois meses.',
    actionTitle: 'O que eu faria agora',
    actions: [
      'Disparar mensagem no WhatsApp com tom de consultoria pessoal e aviso de nova coleção.',
      'Oferecer condição de café ou visita exclusiva na loja com agendamento.',
      'Priorizar os 5 clientes de maior ticket médio antes das 16h.',
    ],
    impact: 'Expectativa de retorno de 30% a 45% dos clientes nos próximos 7 dias.',
    metricLabel: 'Potencial de recuperação',
    metricValue: 'R$ 1.840',
  },
  'Vou bater a meta do mês?': {
    diagnosis:
      'No ritmo atual de faturamento diário (R$ 1.840/dia), sua loja alcançará R$ 55.200 no encerramento, terminando aproximadamente 8% abaixo da meta estipulada de R$ 60.000.',
    actionTitle: 'O que eu faria agora',
    actions: [
      'Aumentar o ticket médio em R$ 28 por atendimento através de técnicas de cross-sell no caixa.',
      'Ativar 40 contatos da lista quente de clientes aniversariantes da semana.',
      'Destacar 2 produtos de alto valor agregado na vitrine de entrada da loja.',
    ],
    impact: 'Fechamento projetado elevado para R$ 60.400 com 100,7% da meta atingida.',
    metricLabel: 'Gap para a meta',
    metricValue: '-R$ 4.800',
  },
};

const QUESTIONS_LIST = Object.keys(PROMPT_DATABASE);

// Virtual mouse coordinates corresponding to the suggestion tags and the input box
const SUGGESTION_COORDS = [
  { x: 22, y: 19 },
  { x: 55, y: 19 },
  { x: 22, y: 25 },
  { x: 55, y: 25 },
];

export const AskLojario: React.FC = () => {
  const [activeQuestion, setActiveQuestion] = useState<string>(QUESTIONS_LIST[0]);
  const [displayedInput, setDisplayedInput] = useState<string>(QUESTIONS_LIST[0]);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Virtual cursor coordinates
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: 22, y: 19 });
  const [isClicking, setIsClicking] = useState<boolean>(false);

  // Autonomous typing & mouse gliding loop
  useEffect(() => {
    if (isPaused) return;

    let questionIdx = 0;
    let timer: NodeJS.Timeout | null = null;

    const runAutoCycle = () => {
      questionIdx = (questionIdx + 1) % QUESTIONS_LIST.length;
      const targetQuestion = QUESTIONS_LIST[questionIdx];
      const targetCoords = SUGGESTION_COORDS[questionIdx] || { x: 50, y: 19 };

      // 1. Move virtual cursor over the suggestion button
      setCursorPos({ x: targetCoords.x, y: targetCoords.y });

      // 2. Perform click
      setTimeout(() => {
        setIsClicking(true);

        setTimeout(() => {
          setIsClicking(false);

          // 3. Move cursor up to input bar to simulate typing
          setCursorPos({ x: 45, y: 9 });

          setIsTyping(true);
          let charIdx = 0;
          setDisplayedInput('');

          const typingInterval = setInterval(() => {
            if (charIdx <= targetQuestion.length) {
              setDisplayedInput(targetQuestion.slice(0, charIdx));
              charIdx++;
            } else {
              clearInterval(typingInterval);
              timer = setTimeout(() => {
                setIsTyping(false);
                setActiveQuestion(targetQuestion);
              }, 400);
            }
          }, 35);
        }, 220);
      }, 700);
    };

    const cycleInterval = setInterval(runAutoCycle, 9000);

    return () => {
      clearInterval(cycleInterval);
      if (timer) clearTimeout(timer);
    };
  }, [isPaused]);

  const handleSelectQuestion = (q: string) => {
    setIsPaused(true);
    setIsTyping(true);
    setDisplayedInput(q);
    setActiveQuestion(q);
    setTimeout(() => {
      setIsTyping(false);
    }, 280);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayedInput.trim()) return;
    setIsPaused(true);
    setIsTyping(true);
    setActiveQuestion(displayedInput);
    setTimeout(() => {
      setIsTyping(false);
    }, 350);
  };

  const activeResponse =
    PROMPT_DATABASE[activeQuestion] || PROMPT_DATABASE[QUESTIONS_LIST[0]];

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#1A8CFF] uppercase">
              ASK LOJARIO
            </div>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
              Pergunte qualquer coisa sobre sua loja.
            </h2>
            <p className="text-sm sm:text-base text-white/60 leading-relaxed">
              A Lojario entende vendas, estoque, clientes, equipe, metas e resultados para responder usando os dados reais da sua operação física.
            </p>
          </div>
        </ScrollReveal>

        {/* Command Interface Window (Raycast AI inspired, customized for retail) */}
        <ScrollReveal delay={150}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative"
          >
            <GlassPanel className="p-6 sm:p-9 border border-white/12 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)] space-y-7 relative overflow-hidden">
              {/* Virtual Cursor */}
              <VirtualCursor
                x={cursorPos.x}
                y={cursorPos.y}
                isClicking={isClicking}
                isVisible={!isPaused}
                label="Consulta"
              />

              {/* Top Command Input Bar */}
              <form onSubmit={handleCustomSubmit} className="relative">
                <div className="relative flex items-center rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3.5 focus-within:border-[#1A8CFF] focus-within:ring-1 focus-within:ring-[#1A8CFF] transition-all">
                  <Sparkles className="w-4 h-4 text-[#1A8CFF] shrink-0 mr-3" />
                  <input
                    type="text"
                    placeholder="Pergunte algo sobre sua loja..."
                    value={displayedInput}
                    onChange={(e) => {
                      setIsPaused(true);
                      setDisplayedInput(e.target.value);
                    }}
                    className="w-full bg-transparent text-white placeholder-white/40 text-sm sm:text-base focus:outline-none"
                  />
                  {isTyping && (
                    <span className="w-1.5 h-4 ml-0.5 bg-[#1A8CFF] animate-caret" />
                  )}
                  <button
                    type="submit"
                    aria-label="Consultar"
                    className="ml-2 flex items-center gap-1 text-[11px] text-white/40 bg-white/[0.06] hover:bg-white/10 px-2.5 py-1 rounded transition-colors"
                  >
                    <span>Enter</span>
                    <CornerDownLeft className="w-3 h-3" />
                  </button>
                </div>
              </form>

              {/* Quick Suggestions Strip */}
              <div className="space-y-2">
                <div className="text-[11px] uppercase tracking-wider text-white/40 font-medium flex items-center justify-between">
                  <span>Sugestões rápidas de análise</span>
                  <span className="text-[10px] text-[#1A8CFF] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-ping" />
                    <span>Emulando operador</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUESTIONS_LIST.map((q) => {
                    const isSelected = activeQuestion === q;
                    return (
                      <button
                        key={q}
                        onClick={() => handleSelectQuestion(q)}
                        className={`text-xs px-3 py-1.5 rounded-lg border transition-all duration-200 text-left ${
                          isSelected
                            ? 'bg-[#1A8CFF]/20 border-[#1A8CFF]/50 text-white font-medium shadow-[0_0_15px_rgba(26,140,255,0.2)] ring-1 ring-[#1A8CFF]/30'
                            : 'bg-white/[0.02] border-white/[0.06] text-white/60 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        {q}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Conversation Core Surface */}
              <div className="pt-4 border-t border-white/[0.06] space-y-6">
                {/* User Query Block */}
                <div className="space-y-1">
                  <div className="text-[11px] uppercase tracking-wider text-white/40 font-medium">
                    Pergunta do lojista
                  </div>
                  <div className="text-base sm:text-lg font-medium text-white">
                    {displayedInput || activeQuestion}
                  </div>
                </div>

                {/* Lojario Answer Block - STABLE MIN-HEIGHT to prevent layout shifting */}
                <div className="space-y-5 rounded-xl bg-white/[0.02] border border-white/[0.06] p-5 sm:p-7 transition-all duration-300 min-h-[360px] flex flex-col justify-between">
                  <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[#1A8CFF] uppercase tracking-wide">
                        Lojario Intelligence
                      </span>
                      <span className="text-white/30">·</span>
                      <span className="text-xs text-white/50">Base de dados sincronizada</span>
                    </div>
                    <div className="text-xs text-white/40 tabular-nums">Diagnóstico verificado</div>
                  </div>

                  {isTyping ? (
                    <div className="flex-1 flex items-center justify-center text-xs text-white/60 space-x-2 animate-fade-in py-16">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-pulse" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-pulse delay-75" />
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1A8CFF] animate-pulse delay-150" />
                      <span className="pl-2">Cruzando vendas, giro de estoque e margem...</span>
                    </div>
                  ) : (
                    <div className="space-y-6 animate-fade-in">
                      {/* Diagnosis */}
                      <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                        {activeResponse.diagnosis}
                      </p>

                      {/* Recommended Action Checklist */}
                      <div className="space-y-3 pt-1">
                        <div className="text-xs uppercase tracking-wider text-[#1A8CFF] font-semibold">
                          {activeResponse.actionTitle}
                        </div>
                        <div className="space-y-2.5">
                          {activeResponse.actions.map((act, index) => (
                            <div
                              key={index}
                              className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.05]"
                            >
                              <span className="text-xs font-mono text-white/40 pt-0.5">
                                0{index + 1}
                              </span>
                              <span className="text-xs sm:text-sm text-white/85 leading-normal">
                                {act}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Impact Estimate */}
                      <div className="p-4 rounded-xl bg-[#1A8CFF]/10 border border-[#1A8CFF]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="text-[11px] uppercase tracking-wide text-[#1A8CFF] font-semibold">
                            {activeResponse.metricLabel}
                          </div>
                          <div className="text-xs text-white/70 mt-0.5">
                            {activeResponse.impact}
                          </div>
                        </div>
                        <div className="text-base sm:text-lg font-semibold text-white tabular-nums sm:text-right shrink-0">
                          {activeResponse.metricValue}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </GlassPanel>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
