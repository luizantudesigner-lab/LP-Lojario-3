import { Shop } from '../components/Shop';

/** Três avisos que a IA dá em todos os planos. A figura é um recorte parado da mesma loja da abertura. */
const alerts = [
  { view: '390 398 308 231', tag: 'Bermuda acaba em 4 dias', title: 'O que vai faltar', text: 'Ela olha o ritmo das vendas e calcula em quantos dias o produto acaba. Você repõe antes de perder a venda.' },
  { view: '632 272 330 248', tag: 'Ana não compra há 65 dias', title: 'Quem parou de comprar', text: 'Aquele cliente bom que sumiu aparece na tela. Com um toque você abre o WhatsApp e chama de volta.' },
  { view: '1374 262 226 170', tag: 'Camisa parada há 60 dias', title: 'O que está parado', text: 'Produto sem vender é dinheiro preso na prateleira. Ela mostra quais são, para você agir enquanto há tempo.' },
];

export function Alerts() {
  return (
    <section className="wrap alerts" id="ia">
      <h2>Você atende. A IA fica de olho no resto.</h2>
      <p className="lead">Ninguém consegue vender, contar estoque e lembrar de cada cliente ao mesmo tempo. A Lojario faz essa parte e avisa você.</p>
      <div className="alert-list">
        {alerts.map((a) => (
          <article key={a.title}>
            <div className="alert-pic"><Shop on view={a.view} /><p className="tag">{a.tag}</p></div>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
