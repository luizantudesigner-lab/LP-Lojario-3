import { useState } from 'react';
import { estimate, money, plans } from '../lib/store';

export function SavingsSection() {
  const [hours, setHours] = useState(10);
  const [rate, setRate] = useState(25);
  const [percent, setPercent] = useState(30);
  const [plan, setPlan] = useState(0);
  const cost = plans[plan].regular;
  const { savedHours, gross, net } = estimate(hours, rate, percent, cost);
  const fields = [
    {
      label: 'Horas por semana em tarefas de gestão',
      value: hours,
      max: 60,
      unit: hours + ' h',
      set: setHours,
    },
    { label: 'Valor da sua hora', value: rate, max: 200, unit: money(rate), set: setRate },
    {
      label: 'Tempo que você espera poupar',
      value: percent,
      max: 100,
      unit: percent + '%',
      set: setPercent,
    },
  ];
  return (
    <section id="economia" className="block wrap">
      <div className="eyebrow">Simulador de economia</div>
      <h2>Quanto vale o seu tempo?</h2>
      <p className="sub">Ajuste os valores para estimar se o tempo poupado compensa a mensalidade.</p>
      <div className="grid calculator">
        <div className="sliders">
          {fields.map((f) => (
            <label key={f.label}>
              <span className="row">
                {f.label}
                <strong>{f.unit}</strong>
              </span>
              <input
                type="range"
                aria-label={f.label}
                min={0}
                max={f.max}
                value={f.value}
                aria-valuetext={f.unit}
                onChange={(e) => f.set(e.target.valueAsNumber)}
              />
            </label>
          ))}
        </div>
        <div className="surface results">
          <div className="switch" role="group" aria-label="Plano para simulação">
            {plans.map((p, i) => (
              <button key={p.id} aria-pressed={plan === i} onClick={() => setPlan(i)}>
                {p.name}
              </button>
            ))}
          </div>
          <output aria-live="polite">
            <span className="row">
              Tempo poupado por mês{' '}
              <b>{savedHours.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} h</b>
            </span>
            <span className="row">
              Valor desse tempo <b>{money(gross)}</b>
            </span>
            <span className="row">
              Mensalidade após a promoção <b>{money(cost)}</b>
            </span>
            <span className="balance">
              {net < 0 ? 'Custo mensal acima do valor poupado' : 'Saldo mensal estimado'}
              <strong className={net < 0 ? 'negative' : ''}>{money(net)}</strong>
            </span>
          </output>
        </div>
      </div>
      <p className="fine">
        Estimativa com 52 semanas por ano. O valor do tempo poupado depende da sua rotina e não
        representa receita garantida.
      </p>
    </section>
  );
}
