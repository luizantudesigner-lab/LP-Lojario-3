import { useEffect, useState } from 'react';
import { Shop } from '../components/Shop';

export function Hero({ join }: { join: () => void }) {
  const [on, setOn] = useState(false);
  // A loja começa apagada e acende sozinha, uma vez.
  useEffect(() => {
    const timer = setTimeout(() => setOn(true), 700);
    return () => clearTimeout(timer);
  }, []);
  return (
    <section className="hero" id="topo">
      <div className="hero-copy">
        <h1>Instale IA na sua loja física.</h1>
        <div>
          <p className="lead">Caixa, estoque, clientes e equipe em um lugar só. E uma inteligência artificial que avisa o que está acabando, quem parou de comprar e o que fazer para vender mais.</p>
          <div className="actions">
            <button type="button" className="btn" onClick={join}>Entrar na lista de espera</button>
            <a className="btn ghost" href="#sistema">Ver como funciona</a>
          </div>
          <p className="fine">Lançamento em janeiro de 2027. Você não paga nada agora.</p>
        </div>
      </div>
      <div className="hero-shop">
        <Shop on={on} lio="wave" lioClass={on ? 'is-in' : ''}>
          <p className="tag t1">Bermuda acaba em 4 dias</p>
          <p className="tag t2">Venda feita, estoque em dia</p>
          <p className="tag t3">Ana não compra há 65 dias</p>
          <p className="tag t4">Vitrine pronta</p>
        </Shop>
      </div>
    </section>
  );
}
