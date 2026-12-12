import { useState } from 'react';
import { ArrowRight, Mail, Check } from 'lucide-react';
import { checkout, contact, inquiry, money, plans, type Plan } from '../lib/store';
import { track } from '../lib/analytics';
import { Modal } from '../components/Modal';

function Prices({ plan }: { plan: Plan }) {
  return (
    <div className="price">
      <strong>{money(plan.first)}</strong> no primeiro mês
      <div>Depois, {money(plan.regular)}/mês</div>
    </div>
  );
}

export function Pricing() {
  const [selected, setSelected] = useState<Plan>();
  return (
    <section className="block wrap" id="preco">
      <div className="eyebrow">Planos</div>
      <h2>Qual plano combina com sua loja?</h2>
      <p className="sub">
        Os dois planos incluem o sistema completo, suporte em português e cancelamento sem fidelidade.
      </p>
      <div className="grid plans">
        {plans.map((plan) => {
          const url = checkout(plan.url);
          return (
            <article className="surface plan" key={plan.id}>
              <h3>{plan.name}</h3>
              <Prices plan={plan} />
              <p>
                <Check />
                {plan.ai}
              </p>
              <p>
                <Check />
                Caixa, estoque, clientes, equipe, metas e relatórios.
              </p>
              {url ? (
                <a className="btn primary" href={url} onClick={() => track('checkout_click', plan.id)}>
                  Contratar {plan.name}
                  <ArrowRight />
                </a>
              ) : (
                <button
                  className="btn primary"
                  onClick={() => {
                    setSelected(plan);
                    track('select_plan', plan.id);
                  }}
                >
                  Solicitar {plan.name}
                  <ArrowRight />
                </button>
              )}
            </article>
          );
        })}
      </div>
      {selected && (
        <Modal title={'Plano ' + selected.name} close={() => setSelected(undefined)}>
          <Prices plan={selected} />
          <p>{selected.ai}</p>
          <p>
            Abra seu e-mail e envie a solicitação à equipe da Lojario. O plano e os valores já vão
            preenchidos. Este passo não gera cobrança.
          </p>
          <a
            className="btn primary"
            href={inquiry(selected)}
            onClick={() => track('contact_click', selected.id)}
          >
            <Mail /> Abrir e-mail
          </a>
          <p>
            Se preferir, escreva para <strong>{contact}</strong>.
          </p>
        </Modal>
      )}
    </section>
  );
}
