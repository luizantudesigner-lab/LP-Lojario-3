import React, { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'A Lojario é um sistema de caixa ou uma inteligência artificial?',
      a: 'Os dois. A Lojario reúne as ferramentas para registrar vendas e administrar sua loja com um assistente de inteligência artificial que ajuda a analisar informações e tomar decisões.',
    },
    {
      q: 'Preciso entender de inteligência artificial para usar?',
      a: 'Não. Você pode utilizar normalmente o sistema e conversar com a IA fazendo perguntas do seu jeito.',
    },
    {
      q: 'A IA consegue saber quanto eu vendi?',
      a: 'Sim. Ela consulta as informações registradas na sua loja e pode ajudar a entender vendas, estoque, clientes e resultados.',
    },
    {
      q: 'A Lojario controla o estoque automaticamente?',
      a: 'As quantidades dos produtos vendidos são atualizadas quando uma venda é registrada. A Lojario também ajuda a identificar produtos com baixo estoque e necessidades de reposição.',
    },
    {
      q: 'A IA pode tomar decisões pela minha loja?',
      a: 'A Lojario fornece análises e sugestões. Ações que alterem dados, movimentem dinheiro ou enviem comunicações dependem sempre da sua autorização expressa.',
    },
    {
      q: 'Consigo cadastrar funcionários?',
      a: 'Sim. É possível cadastrar vendedores, configurar permissões e acompanhar metas.',
    },
    {
      q: 'Consigo administrar a loja pelo celular?',
      a: 'Sim. A interface é totalmente responsiva e permite acesso completo pelo navegador em smartphones e tablets.',
    },
    {
      q: 'Preciso configurar alguma API de inteligência artificial?',
      a: 'Não. A inteligência artificial da Lojario já vem totalmente integrada ao sistema. Você não precisa contratar planos externos nem configurar chaves técnicas.',
    },
  ];

  return (
    <section id="faq" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="text-center space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              DÚVIDAS FREQUENTES
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.15]">
              Tudo o que você precisa saber.
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-xl mx-auto">
              Respostas diretas e transparentes sobre o funcionamento da Lojario no dia a dia da sua loja.
            </p>
          </div>
        </ScrollReveal>

        {/* Accordion List */}
        <ScrollReveal delay={150}>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-white/[0.04] border-white/15'
                      : 'bg-white/[0.015] border-white/[0.05] hover:bg-white/[0.025]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm sm:text-base font-medium text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/50 transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#087CFF]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/[0.04] animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
