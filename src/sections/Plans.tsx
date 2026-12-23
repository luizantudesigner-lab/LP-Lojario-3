import { Check } from 'lucide-react';
import { plans, type PlanName } from '../lib/content';

export function Plans({ join }: { join: (plan: PlanName) => void }) {
  return (
    <section className="wrap plans" id="preco">
      <h2>Quanto custa ter a loja em ordem?</h2>
      <p className="lead">Todos os planos têm o sistema completo e a Equipe. O que muda é o quanto a IA ajuda. Quem entra na lista paga menos no primeiro mês.</p>
      <div className="plan-cards">
        {plans.map((plan) => (
          <article key={plan.name} data-featured={plan.featured}>
            <h3>{plan.name}</h3>
            <p>{plan.line}</p>
            <p className="price"><span>R$</span>{plan.first}<small>no primeiro mês</small></p>
            <p className="after">Depois, R$ {plan.regular} por mês</p>
            <ul>{plan.has.map((item) => <li key={item}><Check size={22} strokeWidth={3} aria-hidden="true" />{item}</li>)}</ul>
            <button type="button" className={plan.featured ? 'btn white' : 'btn'} onClick={() => join(plan.name)}>Quero o {plan.name}</button>
          </article>
        ))}
      </div>
      <p className="fine">Sem fidelidade. A análise com IA e a conversa com o Lio têm um número de pedidos por dia.</p>
    </section>
  );
}
