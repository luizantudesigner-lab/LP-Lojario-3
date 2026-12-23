import { ChevronDown } from 'lucide-react';
import { Brand } from '../components/Nav';
import { Shop } from '../components/Shop';
import { CONTACT, faqs, PANEL } from '../lib/content';

export function Faq() {
  return (
    <section className="wrap faq" id="faq">
      <h2>Perguntas de quem tem loja.</h2>
      <div>{faqs.map(([q, a], i) => <details key={q} name="faq" open={i === 0}><summary>{q}<ChevronDown size={20} /></summary><p>{a}</p></details>)}</div>
    </section>
  );
}

export function Final({ join }: { join: () => void }) {
  return (
    <section className="final">
      <div className="final-copy">
        <h2>Comece 2027 com a loja em ordem.</h2>
        <button type="button" className="btn" onClick={join}>Entrar na lista de espera</button>
        <p className="fine">Entre na lista, garanta o desconto do primeiro mês e só decida no lançamento.</p>
      </div>
      <div className="hero-shop"><Shop on lio="star" lioClass="is-in" /></div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap foot">
      <Brand />
      <nav aria-label="Rodapé"><a href="#sistema">Como funciona</a><a href="#ia">A IA</a><a href="#equipe">Equipe</a><a href="#preco">Preços</a><a href="#faq">Dúvidas</a><a href={PANEL}>Entrar no painel</a><a href={`mailto:${CONTACT}`}>{CONTACT}</a></nav>
      <p>© 2026 Lojario</p>
    </footer>
  );
}
