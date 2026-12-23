import { Check, Minus } from 'lucide-react';
import { compare, plans, type PlanName } from '../lib/content';

export function Plans({ join }: { join: (plan: PlanName) => void }) {
  return (
    <section className="wrap plans" id="preco">
      <div className="plans-head">
        <h2>Escolha quanto a IA trabalha com você.</h2>
        <p className="lead">O sistema e a Equipe são os mesmos nos três planos. Quem entra na lista de espera paga menos no primeiro mês.</p>
      </div>
      <div className="plan-cards">
        {plans.map((plan) => (
          <article key={plan.name} data-featured={plan.featured}>
            <h3>{plan.name}</h3>
            <p>{plan.line}</p>
            <p className="price"><span>R$</span>{plan.first}<small>no primeiro mês</small></p>
            <p className="after">Depois, R$ {plan.regular} por mês</p>
            <button type="button" className={plan.featured ? 'btn white' : 'btn'} onClick={() => join(plan.name)}>Garantir o {plan.name}</button>
          </article>
        ))}
      </div>
      <table className="compare">
        <caption className="sr">O que cada plano inclui</caption>
        <thead><tr><td />{plans.map((p) => <th key={p.name} scope="col">{p.name}</th>)}</tr></thead>
        <tbody>
          {compare.map(([name, text, has]) => (
            <tr key={name}>
              <th scope="row">{name}<small>{text}</small></th>
              {has.map((yes, i) => <td key={plans[i].name}>{yes ? <Check size={22} strokeWidth={2.8} aria-label="Incluído" /> : <Minus size={20} aria-label="Não incluído" />}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="fine">A análise com IA e o chat têm um limite diário de pedidos por loja. Sem fidelidade.</p>
    </section>
  );
}
