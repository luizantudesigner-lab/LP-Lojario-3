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
    role: 'Estoque',
    plan: 'Todos os planos',
    tasks: [
      'O estoque é atualizado quando você registra uma venda',
      'O Lio avisa quando sobram poucas unidades',
      'Você vê quais produtos estão parados',
    ],
    stop: 'descobrir que acabou só quando o cliente pede.',
    href: '#estoque',
  },
  {
    icon: ShoppingBag,
    role: 'Ofertas e reposição',
    plan: 'Intelligence',
    tasks: [
      'Conte ao Lio o que está difícil de vender',
      'Peça uma ideia de oferta com os produtos que você tem',
      'Converse sobre o que vale a pena repor antes de fazer o pedido',
    ],
    stop: 'comprar no escuro e encalhar mercadoria.',
    href: '#intelligence',
  },
  {
    icon: Landmark,
    role: 'Financeiro',
    plan: 'Todos os planos',
    tasks: [
      'Confira as vendas de cada dia',
      'Veja quais parcelas do crediário já venceram',
      'Registre os gastos e acompanhe o lucro do mês',
    ],
    stop: 'fechar o mês sem saber para onde foi o dinheiro.',
    href: '#financeiro',
  },
  {
    icon: HeartHandshake,
    role: 'Clientes',
    plan: 'Todos os planos',
    tasks: [
      'Consulte as compras e os pontos de cada cliente',
      'Veja quem comprava com frequência e deixou de vir',
      'Lembre dos aniversários com a ajuda do Lio',
    ],
    stop: 'perder contato com quem já conhece sua loja.',
    href: '#clientes',
  },
  {
    icon: ShieldCheck,
    role: 'Lojario Equipe',
    plan: 'Todos os planos',
    tasks: [
      'Convide cada funcionário com o próprio e-mail',
      'Escolha o que cada pessoa pode acessar',
      'Distribua tarefas e acompanhe as entregas do turno',
    ],
    stop: 'depender de recados soltos para organizar o dia.',
    href: '#supervisao',
  },
  {
    icon: Sunrise,
    role: 'Análise da loja',
    plan: 'Pro e Intelligence',
    tasks: [
      'Abra a Central do Lio e peça uma análise com IA',
      'Receba até três prioridades para o dia',
      'Entenda o motivo de cada sugestão e escolha como agir',
    ],
    stop: 'abrir vários relatórios para decidir por onde começar.',
    href: '#preco',
  },
];

export const TeamSection: React.FC = () => {
  return (
    <section id="seu-time" className="py-24 sm:py-32 px-4 sm:px-6 relative border-t border-white/[0.05]">
      <div className="max-w-5xl mx-auto space-y-12">
        <ScrollReveal cascade>
          <div className="max-w-3xl space-y-4">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#087CFF] uppercase">A rotina da loja</div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.12] text-balance">
              Da primeira venda ao fechamento.{' '}
              <span className="text-white/60 font-normal">Veja onde o Lio ajuda.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              O Lio reúne os avisos importantes em todos os planos. No Pro, o dono também pode pedir uma análise com IA. No Intelligence, dá para conversar com o Lio sobre os desafios da loja.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {roles.map(({ icon: Icon, role, plan, tasks, stop, href }) => (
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
                        {plan}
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
                O Lio apresenta sugestões. Você confere as condições da oferta, define os preços e fala com os clientes.
              </p>
            </div>
          </div>
        </ScrollReveal>
        <TryFreeCTA />
      </div>
    </section>
  );
};
