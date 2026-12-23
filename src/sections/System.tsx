import { useState } from 'react';

const files = import.meta.glob('../telas/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const img = (name: string) => files[`../telas/${name}.webp`];

const screens = [
  { id: 'visao', name: 'Visão geral', text: 'Faturamento, lucro estimado, ticket médio e o que precisa de atenção, na primeira tela do dia.' },
  { id: 'pdv', name: 'Caixa', text: 'Toque nos produtos, escolha o pagamento e confirme. O recibo sai e o estoque baixa.' },
  { id: 'estoque', name: 'Estoque', text: 'Quanto você tem, quanto investiu e o que precisa repor. Entra por planilha ou pelo XML da nota.' },
  { id: 'clientes', name: 'Clientes', text: 'Última compra, ticket médio, total gasto e pontos de cada cliente.' },
  { id: 'vendas', name: 'Vendas', text: 'O mês em um calendário. Quanto mais azul o dia, mais a loja vendeu.' },
  { id: 'metas', name: 'Metas', text: 'O lucro da loja e a meta de cada vendedor, acompanhados separadamente.' },
  { id: 'fechamento', name: 'Fechamento', text: 'Receita, custo, taxas e despesas do mês, com o resultado pronto para salvar em PDF.' },
];

export function System() {
  const [now, setNow] = useState(screens[0]);
  return (
    <section className="wrap system" id="sistema">
      <div className="system-head">
        <h2>O sistema inteiro da loja vem junto.</h2>
        <p className="lead">A IA só ajuda porque está onde a loja acontece. Estas são telas reais da Lojario, com dados fictícios.</p>
      </div>
      <div className="tabs" role="tablist" aria-label="Telas da Lojario">
        {screens.map((s) => <button key={s.id} type="button" role="tab" aria-selected={s.id === now.id} onClick={() => setNow(s)}>{s.name}</button>)}
      </div>
      <figure className="screen" key={now.id}>
        <picture>
          <source media="(max-width: 700px)" srcSet={img(`${now.id}-m`)} />
          <img src={img(now.id)} width="1600" height="1000" loading="lazy" alt={`Tela ${now.name} da Lojario`} />
        </picture>
        <figcaption>{now.text}</figcaption>
      </figure>
    </section>
  );
}
