import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Shop } from '../components/Shop';
import { reais } from '../lib/campaigns';

/** Três perdas comuns. A figura é um recorte parado da mesma loja da abertura. */
const losses = [
  { view: '390 398 308 231', tag: 'Bermuda acaba em 4 dias', title: 'O produto que faltou', text: 'O cliente entrou para comprar e saiu de mãos vazias. A Lojario avisa antes, com os dias que restam.' },
  { view: '632 272 330 248', tag: 'Ana não compra há 65 dias', title: 'O cliente que sumiu', text: 'Ele gostava da loja e ninguém chamou de volta. A Lojario mostra o nome e abre o WhatsApp.' },
  { view: '1374 262 226 170', tag: 'R$ 2.340 parados há 60 dias', title: 'O dinheiro na prateleira', text: 'Mercadoria parada é dinheiro que você já gastou. A Lojario soma o valor e mostra quais são.' },
];
const DAYS = 26;

function Stepper({ label, value, show, step, min, max, set }: { label: string; value: number; show: string; step: number; min: number; max: number; set: (n: number) => void }) {
  return (
    <div className="stepper">
      <p>{label}</p>
      <div role="group" aria-label={label}>
        <button type="button" aria-label="Diminuir" disabled={value <= min} onClick={() => set(value - step)}><Minus size={28} /></button>
        <output>{show}</output>
        <button type="button" aria-label="Aumentar" disabled={value >= max} onClick={() => set(value + step)}><Plus size={28} /></button>
      </div>
    </div>
  );
}

export function Losses() {
  const [people, setPeople] = useState(2);
  const [spend, setSpend] = useState(100);
  const month = people * spend * DAYS;
  const round = (n: number) => reais(n).replace(',00', '');
  const sales = Math.ceil(89.9 / spend);
  return (
    <section className="wrap losses" id="ia">
      <h2>Toda loja perde dinheiro sem perceber.</h2>
      <p className="lead">Não aparece no caixa e ninguém reclama. A venda só deixa de acontecer.</p>
      <div className="alert-list">
        {losses.map((a) => (
          <article key={a.title}>
            <div className="alert-pic"><Shop on view={a.view} /><p className="tag">{a.tag}</p></div>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </article>
        ))}
      </div>
      <div className="calc">
        <div>
          <h3>Faça a conta da sua loja.</h3>
          <Stepper label="Quantas pessoas por dia saem sem comprar porque faltou o produto, a cor ou o tamanho?" value={people} show={String(people)} step={1} min={1} max={20} set={setPeople} />
          <Stepper label="Quanto cada uma costuma gastar?" value={spend} show={round(spend)} step={10} min={20} max={600} set={setSpend} />
        </div>
        <div className="calc-out" aria-live="polite">
          <p>Em um mês, saem pela porta</p>
          <strong>{round(month)}</strong>
          <p>Em um ano, são {round(month * 12)} em vendas.</p>
          <p className="calc-end">A Lojario começa em R$ 89,90 por mês. É o valor de {sales === 1 ? 'uma venda dessas' : `${sales} vendas dessas`}.</p>
        </div>
      </div>
      <p className="fine">Conta com os números que você informou e {DAYS} dias de loja aberta por mês.</p>
    </section>
  );
}
