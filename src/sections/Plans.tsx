import { Check } from 'lucide-react';
import { countTools, plans, tools, type PlanName } from '../lib/content';

export function Plans({ join }: { join: (plan: PlanName) => void }) {
  return (
    <section className="wrap plans" id="preco">
      <h2>Escolha quanto a IA vai trabalhar pela sua loja.</h2>
      <p className="lead">Todos os planos têm o sistema completo e a Equipe, a partir de R$ 3 por dia. Quem entra na lista paga menos no primeiro mês.</p>
      <div className="plan-cards">
        {plans.map((plan) => (
          <article key={plan.name} data-featured={plan.featured}>
            <h3>{plan.name}</h3>
            <p>{plan.line}</p>
            <p className="price"><span>R$</span>{plan.first}<small>no primeiro mês</small></p>
            <p className="after">Depois, R$ {plan.regular} por mês. Cerca de {plan.day} por dia.</p>
            <button type="button" className={plan.featured ? 'btn white' : 'btn'} onClick={() => join(plan.name)}>Quero o {plan.name}</button>
            <h4>{plan.plus}</h4>
            <ul>{plan.has.map((item) => <li key={item}><Check size={22} strokeWidth={3} aria-hidden="true" />{item}</li>)}</ul>
          </article>
        ))}
      </div>
      <div className="all-tools">
        <h3>As {countTools(tools)} ferramentas que vêm em todos os planos</h3>
        <div>
          {tools.map((group) => (
            <section key={group.name} data-big={group.items.length > 10}>
              <h4>{group.name}</h4>
              <ul>{group.items.map((item) => <li key={item}><Check size={20} strokeWidth={3} aria-hidden="true" />{item}</li>)}</ul>
            </section>
          ))}
        </div>
      </div>
      <p className="fine">Sem fidelidade. A análise e a conversa com o Lio têm um número de pedidos por dia, que aparece no painel.</p>
    </section>
  );
}
