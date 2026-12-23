import { useState } from 'react';
import { CalendarHeart, Check, Copy, PackageOpen, Phone, TrendingDown, UserRoundX } from 'lucide-react';
import { Lio } from '../components/Lio';
import { Frame, Garment } from '../components/Scene';
import { asks, campaigns, quote, reais } from '../lib/campaigns';

const icons = [TrendingDown, PackageOpen, UserRoundX, CalendarHeart];

function CopyText({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" className="mini-btn" onClick={() => { navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {}); }}>
      {copied ? <Check size={18} /> : <Copy size={18} />} {copied ? 'Copiado' : 'Copiar'}
    </button>
  );
}

export function Intelligence({ join }: { join: () => void }) {
  const [at, setAt] = useState(0);
  const c = campaigns[at];
  const sum = quote(c);
  const [a, b] = c.items;
  return (
    <section className="intel" id="intelligence">
      <div className="wrap">
        <div className="intel-head">
          <div>
            <h2>O mês apertou? O Intelligence monta a campanha para você virar o jogo.</h2>
            <p className="lead">Ele conhece o seu estoque, os seus preços, as suas vendas e os clientes que sumiram. Você conta o problema, como contaria a um sócio, e recebe a campanha inteira para colocar na rua no mesmo dia.</p>
          </div>
          <Lio scene="win" size={300} />
        </div>

        <h3 className="pick-title">Qual é o aperto da sua loja hoje? Escolha um e veja a resposta.</h3>
        <div className="pick" role="tablist" aria-label="Situações da loja">
          {campaigns.map(({ id, button }, i) => {
            const Icon = icons[i];
            return <button key={id} type="button" role="tab" aria-selected={i === at} aria-controls="campanha" onClick={() => setAt(i)}><Icon size={30} strokeWidth={1.9} />{button}</button>;
          })}
        </div>

        <div id="campanha" role="tabpanel" className="campaign" key={c.id}>
          <p className="ask">{c.ask}</p>
          <div className="reply"><Lio scene="point" size={104} /><p>{c.answer}</p></div>

          <div className="board">
            <article className="b-offer">
              <h3>A oferta, com a conta feita</h3>
              <dl>
                {c.items.map((i) => (
                  <div key={i.name}>
                    <svg viewBox="0 0 100 100" aria-hidden="true"><Garment piece={i.piece} color={i.color} /></svg>
                    <dt>{i.name}<small>{i.stock} no estoque</small></dt><dd>{reais(i.price)}</dd>
                  </div>
                ))}
                <div className="total"><dt>{c.discount ? `Total, com ${c.discount}% de desconto` : 'Total da venda'}</dt><dd>{reais(sum.total)}</dd></div>
              </dl>
              <p className="money">Vendendo os {sum.times} conjuntos, entram <b>{reais(sum.revenue)}</b></p>
              <p>{c.why}</p>
            </article>

            <article className="b-video">
              <h3>O vídeo, cena por cena</h3>
              <p>O que filmar, o que dizer e o que escrever na tela. Dá para gravar sozinho, com o celular.</p>
              <ol>
                {c.scenes.map((s, i) => (
                  <li key={s.sec}>
                    <div className="frame"><Frame index={i} a={a} b={b} who={at} /><span>{s.screen}</span></div>
                    <small>{s.sec}</small>
                    <p>“{s.say}”</p>
                    <p className="film">{s.film}</p>
                  </li>
                ))}
              </ol>
            </article>

            <article className="b-whats">
              <h3>A mensagem do WhatsApp</h3>
              <blockquote>{c.whats}</blockquote>
              <CopyText key={c.id} text={c.whats} />
            </article>

            <article>
              <h3>A legenda do Instagram</h3>
              <p>{c.post}</p>
              <CopyText key={c.id} text={c.post} />
            </article>

            <article>
              <h3>Quem chamar primeiro</h3>
              <ul className="b-people">{c.clients.map(([name, info]) => <li key={name}><i><Phone size={19} /></i><div>{name}<small>{info}</small></div></li>)}</ul>
            </article>

            <article>
              <h3>O que fazer na loja hoje</h3>
              <ol className="b-steps">{c.steps.map((s) => <li key={s}>{s}</li>)}</ol>
            </article>

            <article className="b-say">
              <h3>O que dizer no balcão</h3>
              <p>“{c.counter}”</p>
            </article>

            <article>
              <h3>Quanto gastar em anúncio</h3>
              <p>{c.ad}</p>
            </article>
          </div>
          <p className="fine">Exemplo com dados fictícios. O resultado depende das vendas da sua loja.</p>
        </div>

        <div className="intel-more">
          <div>
            <h3>Não é igual a perguntar para uma IA qualquer.</h3>
            <p>Uma IA comum não sabe o que você vende. O Intelligence olha a sua loja antes de responder. Ele confere o que tem na prateleira, faz a conta com os seus preços e explica como se fosse o primeiro dia de quem vai executar.</p>
            <p><b>Quem decide é você.</b> Ele não muda preço, não mexe no estoque e não manda mensagem sozinho.</p>
          </div>
          <div>
            <h3>E dá para pedir muito mais.</h3>
            <ul>{asks.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
        </div>
        <div className="intel-end">
          <p>Um plano de vendas sempre que você precisar, por cerca de R$ 10 por dia.</p>
          <button type="button" className="btn" onClick={join}>Quero o plano Intelligence</button>
        </div>
      </div>
    </section>
  );
}
