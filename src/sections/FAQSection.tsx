import { dailyLimits, essential, intelligence, pro } from '../lib/plans';
import React, { useState } from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { ScrollReveal } from '../components/ScrollReveal';
import { ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'O que é a Lojario?',
      a: 'É um sistema para cuidar da loja física. Você registra as vendas, acompanha o estoque e o crediário, organiza a equipe e vê o que sobrou no fim do mês. O Lio avisa o que precisa de atenção e ensina a usar as telas.',
    },
    {
      q: 'Quanto vou pagar?',
      a: `No Essencial, ${essential.first} no primeiro mês e depois ${essential.monthly} por mês. No Pro, ${pro.first} no primeiro mês e depois ${pro.monthly} por mês. No Intelligence, ${intelligence.first} no primeiro mês e depois ${intelligence.monthly} por mês. O desconto vale uma vez, na primeira assinatura da loja, com o e-mail de acesso informado.`,
    },
    {
      q: 'Qual plano combina com a minha loja?',
      a: 'O Essencial inclui caixa, estoque, clientes, crediário, Equipe e os avisos do Lio. O Pro acrescenta a análise da loja com inteligência artificial. Para conversar com o Lio e pedir ajuda com ofertas, mensagens e roteiros, escolha o Intelligence.',
    },
    {
      q: 'Já posso assinar? Como recebo o acesso?',
      a: 'Por enquanto, você pode escolher um plano e conferir os valores. Quando as assinaturas abrirem, informe o e-mail do dono e pague no cartão pelo Asaas. Após a confirmação do pagamento, você receberá um link de ativação válido por 48 horas para criar a conta ou entrar com o acesso que já tem.',
    },
    {
      q: 'Como funciona a renovação? Posso cancelar?',
      a: 'A assinatura é mensal por loja e se renova automaticamente no cartão. A partir do segundo mês vale o preço normal. Para interromper a renovação, o dono abre Configurações, escolhe Plano e seleciona Cancelar renovação. O acesso continua até o fim do período pago.',
    },
    {
      q: 'Já tenho uma planilha. Preciso cadastrar tudo outra vez?',
      a: 'Você pode importar produtos e clientes de uma planilha e conferir os dados antes de salvar. Também pode cadastrar produtos pelo arquivo XML da nota de compra do fornecedor.',
    },
    {
      q: 'Como funciona o Lojario Equipe?',
      a: 'Você convida cada funcionário pelo e-mail dele e escolhe as permissões. A equipe pode trocar mensagens, consultar escalas, receber tarefas e deixar recados para o próximo turno. O dono acompanha o que foi concluído.',
    },
    {
      q: 'Os funcionários também podem usar a IA?',
      a: 'A análise com IA e o chat do Intelligence são exclusivos do dono da loja. Cada funcionário pode ver os avisos e pedir ajuda ao Lio nas áreas que você liberou para ele.',
    },
    {
      q: 'Preciso pagar outra assinatura para usar a IA?',
      a: 'A análise com IA já faz parte do Pro e do Intelligence. O chat faz parte do Intelligence. Você não precisa contratar outro serviço. O Essencial inclui os avisos do Lio e os tutoriais, sem análise por IA.',
    },
    {
      q: 'Existe limite de uso da IA?',
      a: `Sim. Cada loja pode fazer até ${dailyLimits.store} pedidos por dia, somando as análises e as mensagens ao Lio. Nesta fase, o serviço tem um limite de ${dailyLimits.service} pedidos diários para todas as lojas juntas. Se um dos limites for atingido, tente novamente no dia seguinte. Os avisos e tutoriais do Lio continuam funcionando.`,
    },
    {
      q: 'O Lio envia mensagens ou coloca anúncios no ar?',
      a: 'O Lio sugere a oferta e prepara os textos. Você confere o preço, cria as artes e decide quando enviar ou publicar. O Lio não altera preços nem movimenta o estoque por conta própria.',
    },
    {
      q: 'Consigo usar pelo celular?',
      a: 'Sim. A Lojario abre no navegador do celular, do tablet e do computador. Para usar a IA e os acessos individuais da equipe, você precisa de internet.',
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
              Tire suas dúvidas sobre o acesso, os planos e a rotina da loja.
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
                    aria-hidden={!isOpen}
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
