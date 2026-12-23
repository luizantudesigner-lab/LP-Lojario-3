import { useEffect, useState } from 'react';
import { Shop } from '../components/Shop';

export function Hero({ join }: { join: () => void }) {
  const [on, setOn] = useState(false);
  // A loja começa apagada e acende sozinha; depois o visitante controla.
  useEffect(() => {
    const timer = setTimeout(() => setOn(true), 900);
    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="hero" id="topo">
      <div className="hero-copy">
        <h1>Instale IA na sua loja física.</h1>
        <div>
          <p className="lead">A Lojario é o sistema da loja com inteligência artificial dentro. Ela acompanha o caixa, o estoque e os clientes e mostra o que fazer hoje para vender mais.</p>
          <div className="actions">
            <button type="button" className="btn" onClick={join}>Entrar na lista de espera</button>
            <a className="btn ghost" href="#vsl">Ver em 1 minuto</a>
          </div>
          <p className="fine">Lançamento em janeiro de 2027. Primeiro mês a partir de R$&nbsp;49,90.</p>
        </div>
      </div>
      <div className="hero-shop">
        <Shop on={on} lio="wave" lioClass={on ? 'is-in' : ''}>
          <p className="tag t1">Bermuda acaba em 4 dias</p>
          <p className="tag t2">Estoque atualizado</p>
          <p className="tag t3">Ana não compra há 65 dias</p>
          <p className="tag t4">Camila concluiu uma missão</p>
        </Shop>
        <div className="switch" role="group" aria-label="Comparar a loja">
          <button type="button" aria-pressed={!on} onClick={() => setOn(false)}>Sem IA</button>
          <button type="button" aria-pressed={on} onClick={() => setOn(true)}>Com IA</button>
        </div>
      </div>
    </section>
  );
}
