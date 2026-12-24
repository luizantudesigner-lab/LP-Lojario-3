import { essential } from '../lib/plans';
import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { RevealText } from '../components/RevealText';
import { VimeoPlayer } from '../components/VimeoPlayer';

/**
 * VSL de 1 minuto: frente de caixa, estoque, clientes, IA e oferta.
 * Vídeo hospedado no Vimeo (1254938818), autoplay mudo ao entrar na tela
 * com botão "Ativar o som" que reinicia com áudio.
 */
export const VSLSection: React.FC = () => {
  return (
    <section id="vsl" className="relative px-4 sm:px-6 py-20 sm:py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center space-y-4 mb-10 sm:mb-12">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap text-[#5AAEFF] uppercase px-3 py-1.5 rounded-full border border-[#087CFF]/25 bg-[#087CFF]/[0.07]">
              Vídeo de 1 minuto
            </div>
          </ScrollReveal>
          <RevealText
            as="h2"
            text="Veja a Lojario funcionando"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#F7F8FA] text-balance"
          />
          <ScrollReveal delay={150}>
            <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto font-normal leading-relaxed text-balance">
              Caixa que vende e baixa o estoque na hora, tudo organizado num
              lugar só e avisos do Lio para cuidar da loja.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={200}>
          <div className="relative rounded-2xl border border-white/10 bg-[#0F1115] shadow-[0_24px_80px_-24px_rgba(8,124,255,0.35)] overflow-hidden">
            <VimeoPlayer
              videoId="1254938818"
              title="Lojario funcionando em 1 minuto"
              className="aspect-video w-full"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#preco"
              className="btn-primary w-full sm:w-auto px-7 py-3.5 text-center rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-medium text-sm sm:text-base shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_18px_40px_-6px_rgba(8,124,255,0.65)] whitespace-nowrap"
            >
              Ver planos a partir de {essential.first}
            </a>
            <div className="text-xs text-white/45 tracking-wide">
              Desconto no primeiro mês · Depois, a partir de {essential.monthly}/mês
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
