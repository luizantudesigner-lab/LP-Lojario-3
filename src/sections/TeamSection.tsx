import React from 'react';
import { TryFreeCTA } from '../components/TryFreeCTA';
import { motion } from 'motion/react';
import { Boxes, ShoppingBag, Landmark, HeartHandshake, ShieldCheck, Sunrise, ArrowRight, UserRound, Check } from 'lucide-react';
import { ScrollReveal, RevealItem } from '../components/ScrollReveal';
import { GlassPanel } from '../components/GlassPanel';
import { EASE_OUT } from '../lib/motion';

const roles = [
  {
    icon: Boxes,
    role: 'Gerente de estoque',
    tasks: [
      'Calcula em quantos dias cada produto acaba, no ritmo de venda atual',
      'Avisa antes de zerar, com tempo de pedir ao fornecedor',
      'Lista o que está parado há mais de 60 dias e quanto dinheiro isso prende',
    ],
    stop: 'descobrir que acabou só quando o cliente pede.',
    href: '#estoque',
  },
  {
    icon: ShoppingBag,
    role: 'Comprador',
    tasks: [
      'Cruza o que vende, o que está acabando e o lucro de cada produto',
      'Monta a lista de reposição dentro do valor que você tem para gastar',
      'Explica por que cada item entrou na lista e em que quantidade',
    ],
    stop: 'comprar no achismo e encalhar mercadoria.',
    href: '#compras',
  },
  {
    icon: Landmark,
    role: 'Analista financeiro',
    tasks: [
      'Soma quanto dinheiro está parado em estoque sem giro',
      'Mostra as vendas a prazo que você tem para receber nos próximos dias',
      'Aponta os produtos que vendem muito mas quase não dão lucro',
    ],
    stop: 'fechar o mês sem saber para onde foi o dinheiro.',
    href: '#financeiro',
  },
  {
    icon: HeartHandshake,
    role: 'Relacionamento com clientes',
    tasks: [
      'Encontra os clientes fiéis que pararam de comprar',
      'Mostra quanto cada um costumava gastar e o que comprava',
      'Escreve a mensagem para trazer de volta; você revisa e envia',
    ],
    stop: 'perder cliente bom sem nem perceber.',
    href: '#clientes',
  },
  {
    icon: ShieldCheck,
    role: 'Supervisor',
    tasks: [
      'Confere cada desconto contra o limite que você definiu',
      'Avisa cancelamentos depois da venda e diferenças no fechamento do caixa',
      'Registra quem fez, quando e em qual venda',
    ],
    stop: 'descobrir problema só no fim do mês.',
    href: '#supervisao',
  },
  {
    icon: Sunrise,
    role: 'Braço direito do dono',
    tasks: [
      'Toda manhã, resume o que mais precisa da sua atenção no dia',
      'Responde em segundos perguntas como “quanto lucrei este mês?”',
      'Acompanha a meta e avisa cedo se a loja vai ficar abaixo',
    ],
    stop: 'abrir cinco relatórios para entender como a loja está.',
    href: '#resumo-do-dia',
  },
];

export const TeamSection: React.FC = () => {
  return (
    <section id="seu-time" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">Seu novo time</div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Seis funções que toda loja precisa.{' '}
              <span className="text-white/60 font-normal">Uma IA que faz todas elas.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Contratar comprador, analista e gerente custa caro, e fazer tudo isso sozinho toma horas da sua semana.
              A Lojario faz esse trabalho com os números da sua loja, todos os dias, e te entrega a conclusão pronta.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {roles.map(({ icon: Icon, role, tasks, stop, href }) => (
            <RevealItem key={role}>
              <a href={href} className="group block h-full">
                <GlassPanel className="h-full p-5 sm:p-6 border border-white/[0.08] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1">
                  <div className="flex flex-col h-full gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#087CFF]/12 border border-[#087CFF]/25 flex items-center justify-center">
                          <Icon className="w-[18px] h-[18px] text-[#5AAEFF]" />
                        </div>
                        <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight leading-tight">{role}</h3>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 text-white/30 transition-all duration-300 group-hover:text-[#5AAEFF] group-hover:translate-x-0.5" />
                    </div>
                    <div className="space-y-2">
                      <div className="text-[11px] font-medium text-emerald-400/90 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Todo dia, ele:
                      </div>
                      <ul className="space-y-2">
                        {tasks.map((t) => (
                          <li key={t} className="flex gap-2 text-sm text-white/75 leading-snug">
                            <Check className="w-4 h-4 shrink-0 mt-px text-[#5AAEFF]" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="mt-auto pt-3 border-t border-white/[0.06] text-xs text-white/50 leading-snug">
                      Você para de <span className="text-white/80">{stop}</span>
                    </p>
                  </div>
                </GlassPanel>
              </a>
            </RevealItem>
          ))}
        </ScrollReveal>

        {/* O dono no comando */}
        <ScrollReveal delay={100}>
          <div className="relative rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 overflow-hidden">
            <div className="flex items-center -space-x-2 shrink-0">
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center z-10">
                <UserRound className="w-5 h-5 text-white" />
              </div>
              {roles.slice(0, 4).map(({ icon: Icon }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: EASE_OUT }}
                  className="w-10 h-10 rounded-full bg-[#0B1A2E] border border-[#087CFF]/30 flex items-center justify-center"
                >
                  <Icon className="w-4 h-4 text-[#5AAEFF]" />
                </motion.div>
              ))}
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-semibold text-white">Você continua no comando.</div>
              <p className="text-sm text-white/60 leading-relaxed">
                A IA analisa, sugere e avisa. Nada que mexa em dinheiro, estoque ou clientes acontece sem a sua aprovação.
              </p>
            </div>
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
