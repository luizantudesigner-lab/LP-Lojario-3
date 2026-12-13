import React from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { VimeoPlayer } from '../components/VimeoPlayer';
import { Check } from 'lucide-react';

/**
 * Plano Intelligence: chat com o Lio que executa campanhas completas.
 * Vídeo vertical hospedado no Vimeo (1254938981), autoplay mudo ao entrar
 * na tela com botão "Ativar o som" que reinicia com áudio e controles.
 */
interface IntelligenceSectionProps {
  onJoinWaitlist: (plan: 'Intelligence') => void;
}

export const IntelligenceSection: React.FC<IntelligenceSectionProps> = ({ onJoinWaitlist }) => {
  const vantagens = [
    'Chat com o Lio com acesso autorizado aos dados da sua loja: estoque, custos, margem e histórico de clientes',
    'Você pede o objetivo — "preciso faturar mais R$ 8 mil até sábado" — e ele encontra o caminho nos seus números',
    'Campanha completa pronta: arte para feed e stories, legenda comercial e roteiro de Reels',
    'Texto para WhatsApp e lista dos clientes com maior potencial de compra',
    'Sugestão de público para anúncios, estratégia de investimento e projeção de resultados',
    'Tudo preservando sua margem: a oferta nasce do estoque parado, não de desconto no escuro',
  ];

  return (
    <section id="intelligence" className="relative px-4 sm:px-6 py-20 sm:py-28 border-t border-white/[0.05] overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-center">
        {/* Vídeo vertical */}
        <ScrollReveal>
          <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none rounded-[2rem] border border-white/10 bg-[#0F1115] shadow-[0_24px_80px_-24px_rgba(8,124,255,0.4)] overflow-hidden">
            <VimeoPlayer
              videoId="1254938981"
              title="Lojario Intelligence: o Lio montando uma campanha"
              className="aspect-[9/16] w-full"
            />
          </div>
        </ScrollReveal>

        {/* Vantagens */}
        <div className="space-y-6">
          <ScrollReveal cascade>
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap text-[#5AAEFF] uppercase px-3 py-1.5 rounded-full border border-[#087CFF]/25 bg-[#087CFF]/[0.07]">
                Plano Intelligence
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#F7F8FA] text-balance">
                Seu próprio departamento de estratégia e marketing.
              </h2>
              <p className="text-base sm:text-lg text-white/60 font-normal leading-relaxed max-w-xl">
                Converse com o Lio como falaria com um sócio. Ele conhece seu
                estoque, seus custos e seus clientes — e entrega a campanha
                pronta para vender.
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
            <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onJoinWaitlist('Intelligence')}
                className="btn-primary w-full sm:w-auto px-7 py-3.5 text-center rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-medium text-sm sm:text-base shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_18px_40px_-6px_rgba(8,124,255,0.65)] whitespace-nowrap"
              >
                Começar por R$ 189,90
              </button>
              <div className="text-xs text-white/45 tracking-wide">
                Primeiro mês com desconto · Depois R$ 299,90/mês · Sem fidelidade
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
