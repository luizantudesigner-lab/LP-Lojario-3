import React from 'react';
import { motion } from 'motion/react';
import { Boxes, ShoppingBag, Landmark, HeartHandshake, ShieldCheck, Sunrise, ArrowRight, UserRound } from 'lucide-react';
import { ScrollReveal, RevealItem } from '../components/ScrollReveal';
import { GlassPanel } from '../components/GlassPanel';
import { EASE_OUT } from '../lib/motion';

const roles = [
  {
    icon: Boxes,
    role: 'Gerente de estoque',
    does: 'Avisa o que vai faltar antes de faltar e mostra o que está parado na prateleira.',
    says: '“A Camiseta Essential acaba em 4 dias.”',
    href: '#estoque',
  },
  {
    icon: ShoppingBag,
    role: 'Comprador',
    does: 'Você diz quanto pode gastar; ele monta a lista de reposição que dá mais resultado.',
    says: '“Com R$ 3.000, esta é a melhor reposição.”',
    href: '#compras',
  },
  {
    icon: Landmark,
    role: 'Analista financeiro',
    does: 'Encontra dinheiro preso em estoque, vendas a receber e produtos que lucram pouco.',
    says: '“Tem R$ 4.820 parados em peças sem giro.”',
    href: '#financeiro',
  },
  {
    icon: HeartHandshake,
    role: 'Relacionamento com clientes',
    does: 'Percebe quem sumiu e quem vale um contato, e deixa a mensagem pronta para você aprovar.',
    says: '“12 clientes fiéis não compram há 60 dias.”',
    href: '#clientes',
  },
  {
    icon: ShieldCheck,
    role: 'Supervisor',
    does: 'Fica de olho em descontos, cancelamentos e mexidas no caixa, mesmo quando você não está.',
    says: '“Desconto de 25% no caixa, acima do limite.”',
    href: '#supervisao',
  },
  {
    icon: Sunrise,
    role: 'Braço direito do dono',
    does: 'Te dá um resumo toda manhã e responde qualquer pergunta sobre a loja, a qualquer hora.',
    says: '“Bom dia! Hoje, três pontos merecem atenção.”',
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
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#F7F8FA] leading-[1.15]">
              Seis funções que toda loja precisa.{' '}
              <span className="text-white/60 font-normal">Uma IA que faz todas elas.</span>
            </h2>
            <p className="text-base sm:text-lg text-white/65 leading-relaxed font-normal max-w-2xl">
              Contratar comprador, analista e gerente custa caro. A Lojario faz esse trabalho com os números da sua loja,
              todos os dias, e te entrega o que importa para decidir.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {roles.map(({ icon: Icon, role, does, says, href }) => (
            <RevealItem key={role}>
              <a href={href} className="group block h-full">
                <GlassPanel className="h-full p-5 sm:p-6 border border-white/[0.08] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:-translate-y-1">
                  <div className="flex flex-col h-full gap-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-[#087CFF]/12 border border-[#087CFF]/25 flex items-center justify-center">
                        <Icon className="w-[18px] h-[18px] text-[#5AAEFF]" />
                      </div>
                      <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald-400/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Trabalhando
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">{role}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{does}</p>
                    </div>
                    <div className="mt-auto pt-3 border-t border-white/[0.06] flex items-end justify-between gap-3">
                      <p className="text-xs text-white/80 italic leading-snug">{says}</p>
                      <ArrowRight className="w-4 h-4 shrink-0 text-white/30 transition-all duration-300 group-hover:text-[#5AAEFF] group-hover:translate-x-0.5" />
                    </div>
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
      </div>
    </section>
  );
};
