import { intelligence, dailyLimits } from '../lib/plans';
import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { VimeoPlayer } from '../components/VimeoPlayer';
import { Check } from 'lucide-react';

export const IntelligenceSection: React.FC = () => {
  const vantagens = [
    'Converse em português sobre suas vendas, seus produtos e seus clientes.',
    'Peça uma ideia de oferta e veja por que ela faz sentido para sua loja.',
    'Compare o desconto que tem em mente com o custo das peças.',
    'Prepare uma mensagem para convidar um cliente a voltar.',
    'Crie uma legenda para o Instagram ou um roteiro de Reels.',
    'Guarde a conversa e volte a ela quando precisar.',
  ];

  return (
    <section id="intelligence" className="relative px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.05] overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-center">
        {/* Vídeo vertical */}
        <ScrollReveal>
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none rounded-[2rem] border border-white/10 bg-[#0F1115] shadow-[0_24px_80px_-24px_rgba(8,124,255,0.4)] overflow-hidden">
            <VimeoPlayer
              videoId="1254938981"
              title="Lojario Intelligence · vídeo de conceito"
              className="aspect-[9/16] w-full"
            />
          </div>
          <p className="mt-4 mx-auto max-w-[340px] text-center text-xs text-white/65 leading-relaxed">
            O vídeo mostra o conceito original. Hoje o Lio prepara o plano e os textos. A criação das artes e a publicação ficam com você.
          </p>
        </ScrollReveal>

        {/* Vantagens */}
        <div className="space-y-6">
          <ScrollReveal cascade>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap text-[#5AAEFF] uppercase px-3 py-1.5 rounded-full border border-[#087CFF]/25 bg-[#087CFF]/[0.07]">
                Plano Intelligence
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#F7F8FA] text-balance">
                Converse com o Lio sobre a sua próxima venda.
              </h2>
              <p className="text-base sm:text-lg text-white/60 font-normal leading-relaxed max-w-xl">
                Chegou mercadoria nova e você quer chamar de volta quem já comprou na loja?
                O Lio ajuda a planejar a oferta e a escrever o convite. Você revisa e envia.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="space-y-3">
              {vantagens.map((v) => (
                <div key={v} className="flex items-start gap-2.5 text-sm sm:text-base text-white/85">
                  <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#087CFF] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={250}>
            <p className="text-sm text-white/65">
              Exclusivo do dono. Até {dailyLimits.store} pedidos por loja por dia, incluindo as análises do Pro.
              {' '}<a href="#preco" className="underline underline-offset-4">Ver limites e planos</a>
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <a
                href={intelligence.url}
                className="btn-primary w-full sm:w-auto px-7 py-3.5 text-center rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-medium text-sm sm:text-base shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_18px_40px_-6px_rgba(8,124,255,0.65)] whitespace-nowrap"
              >
                Conferir Intelligence
              </a>
              <div className="text-xs text-white/45 tracking-wide">
                {intelligence.first} no primeiro mês · Depois {intelligence.monthly}/mês
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
