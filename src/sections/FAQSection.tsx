import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { ScrollReveal } from '../components/ScrollReveal';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'O que é a Lojario, afinal?',
      a: 'É o sistema da sua loja (caixa, estoque, clientes e gestão) com uma equipe de inteligência artificial trabalhando dentro dele. A IA acompanha a operação, faz as análises que tomariam horas e te diz o que precisa de atenção.',
    },
    {
      q: 'Quais são os planos?',
      a: 'São dois, com o mesmo sistema completo e a mesma equipe de IA. O Essencial custa R$ 49,90 no primeiro mês e depois R$ 129,90 por mês, com um limite mensal de uso da IA pensado para a rotina de uma loja. O Ilimitado custa R$ 79,90 no primeiro mês e depois R$ 199,90 por mês, com uso de IA sem limite, para quem quer conversar com ela o dia todo.',
    },
    {
      q: 'Por que não tem teste grátis?',
      a: 'Porque a IA já trabalha de verdade desde o primeiro dia, estudando sua loja e analisando seus números, e isso tem custo. Em vez de um teste, o primeiro mês sai com desconto: R$ 49,90 no Essencial e R$ 79,90 no Ilimitado. Se não fizer sentido para a sua loja, você cancela quando quiser.',
    },
    {
      q: 'O que conta como uso de IA no plano Essencial?',
      a: 'As perguntas que você faz para a IA e as análises que ela prepara para você ao longo do mês. O sistema da loja — caixa, estoque, clientes, metas e relatórios — não tem limite em nenhum plano. Se a sua loja usa a IA o tempo todo, o plano Ilimitado sai mais em conta.',
    },
    {
      q: 'Posso cancelar quando quiser?',
      a: 'Pode. Não há fidelidade nem multa: você cancela a assinatura e mantém o acesso até o fim do período já pago.',
    },
    {
      q: 'Preciso entender de inteligência artificial para usar?',
      a: 'Não. Você usa o sistema normalmente e conversa com a IA do seu jeito, em português, como falaria com um funcionário de confiança.',
    },
    {
      q: 'Preciso configurar ou pagar alguma IA?',
      a: 'Não. A IA já vem inclusa na assinatura e começa a funcionar assim que você cria a conta. Não precisa de chave, de conta extra nem de plano de outra empresa.',
    },
    {
      q: 'Já uso outro sistema. Vou ter que cadastrar tudo de novo?',
      a: 'Não. Você importa produtos e clientes por planilha, que pode ser a exportação do seu sistema atual ou uma planilha sua. As colunas são reconhecidas automaticamente e você confere tudo antes de importar. Os produtos também podem entrar pelo XML da nota fiscal de compra.',
    },
    {
      q: 'Como a IA aprende sobre a minha loja?',
      a: 'Ela lê o que está registrado na Lojario: produtos e estoque, vendas, clientes e custos. Quanto mais você usa o caixa no dia a dia, melhor ela entende o ritmo da sua loja.',
    },
    {
      q: 'A IA faz coisas sozinha na minha loja?',
      a: 'Não sem você. Ela analisa, sugere e avisa. Qualquer ação que altere dados, movimente dinheiro ou envie mensagens a clientes depende sempre da sua aprovação.',
    },
    {
      q: 'A Lojario substitui meus funcionários?',
      a: 'Ela faz o trabalho de análise que normalmente exigiria um comprador, um analista ou um gerente dedicado. Sua equipe continua atendendo e vendendo, agora com informação melhor.',
    },
    {
      q: 'Consigo cadastrar meus vendedores?',
      a: 'Sim. Você cadastra vendedores, define o que cada um pode fazer no sistema e acompanha as metas.',
    },
    {
      q: 'Consigo usar pelo celular?',
      a: 'Sim. A Lojario funciona no navegador do celular, do tablet e do computador.',
    },
  ];

  return (
    <section id="faq" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Section Header */}
        <ScrollReveal cascade>
          <div className="text-center space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">
              Dúvidas frequentes
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Perguntas de quem está chegando.
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-xl mx-auto">
              O que os donos de loja mais perguntam antes de colocar a IA para trabalhar.
            </p>
          </div>
        </ScrollReveal>

        {/* Accordion List */}
        <ScrollReveal delay={150}>
          <div className="stagger-in space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-[background-color,border-color] duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white/[0.04] border-white/15'
                      : 'bg-white/[0.015] border-white/[0.05] hover:bg-white/[0.025]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4"
                  >
                    <span className="text-sm sm:text-base font-medium text-white">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-white/50 transition-transform duration-500 [transition-timing-function:var(--ease-out)] shrink-0 ${
                        isOpen ? 'rotate-180 text-[#087CFF]' : ''
                      }`}
                    />
                  </button>

                  {/* Altura anima de 0 até o conteúdo (grid 0fr → 1fr), sem salto na página */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 [transition-timing-function:var(--ease-out)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="px-5 sm:px-6 pb-6 pt-4 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/[0.06]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
        <TryFreeCTA align="center" />
      </div>
    </section>
  );
};
