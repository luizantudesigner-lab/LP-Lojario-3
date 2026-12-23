import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Copy } from 'lucide-react';
import { Lio } from '../components/Lio';
import { useInView, useReducedMotion } from '../lib/hooks';

const question = 'Preciso faturar mais R$ 8 mil até sábado. O que você sugere?';
const answer = 'Eu montaria um look com duas peças que você já tem. Para chegar aos R$ 8 mil só com ele, seriam 41 conjuntos, todo o estoque da camisa. Eu testaria no balcão antes de investir em anúncios.';
const tabs = ['Oferta', 'Reels', 'Textos', 'Clientes', 'Anúncios'] as const;
const message = 'Oi! Separei uma combinação de bermuda e camisa para o fim de semana. A bermuda sai por R$ 89,90 e a camisa por R$ 109,90. Quer que eu te mande uma foto das duas juntas no seu tamanho?';

function Panel({ tab }: { tab: (typeof tabs)[number] }) {
  const [copied, setCopied] = useState(false);
  if (tab === 'Oferta')
    return (
      <>
        <dl className="offer">
          <div><dt>1 Bermuda Elastano</dt><dd>R$ 89,90</dd></div>
          <div><dt>1 Camisa Premium</dt><dd>R$ 109,90</dd></div>
          <div className="total"><dt>Total por venda</dt><dd>R$ 199,80</dd></div>
        </dl>
        <p>Com o estoque de hoje, dá para vender até 41 vezes e faturar R$ 8.191,80.</p>
      </>
    );
  if (tab === 'Reels')
    return (
      <ol className="scenes">
        {[['0 a 4 s', 'Qual camisa combina com essa bermuda?', 4], ['4 a 10 s', 'Eu usaria essa aqui, com a manga dobrada.', 6], ['10 a 15 s', 'O look completo sai por R$ 199,80.', 5], ['15 a 20 s', 'Me manda seu tamanho que eu confiro aqui pra você.', 5]].map(([time, line, grow]) => (
          <li key={time} style={{ flexGrow: Number(grow) }}><span>{time}</span>{line}</li>
        ))}
      </ol>
    );
  if (tab === 'Textos')
    return (
      <>
        <blockquote>{message}</blockquote>
        <button type="button" className="mini-btn" onClick={() => { navigator.clipboard?.writeText(message).then(() => setCopied(true), () => {}); }}>{copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copiado' : 'Copiar para o WhatsApp'}</button>
      </>
    );
  if (tab === 'Clientes')
    return (
      <>
        <dl className="offer">
          <div><dt>Ana Lima, 6 compras</dt><dd>65 dias sem comprar</dd></div>
          <div><dt>Ivo Reis, 3 compras</dt><dd>72 dias sem comprar</dd></div>
        </dl>
        <p>Os nomes ficam no seu aparelho. A IA não recebe a lista de clientes.</p>
      </>
    );
  return <><p className="big">Primeiro, poste de graça.</p><p>Se o Reel receber pedidos de tamanho, teste o mesmo vídeo como anúncio: R$ 20 por dia, por dois dias, para pessoas perto da loja. Compare o gasto com o que sobrou de cada venda.</p></>;
}

export function Intelligence({ join }: { join: () => void }) {
  const [ref, seen] = useInView<HTMLDivElement>(true, 0.35);
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState(0); // 0 escrevendo, 1 pensando, 2 respondendo, 3 pronto
  const [tab, setTab] = useState<(typeof tabs)[number]>('Oferta');
  const touched = useRef(false);

  useEffect(() => {
    if (!seen) return;
    if (reduce) { setTyped(question.length); setPhase(3); return; }
    const timers: number[] = [];
    let n = 0;
    const type = window.setInterval(() => {
      n += 1;
      setTyped(n);
      if (n < question.length) return;
      clearInterval(type);
      timers.push(window.setTimeout(() => setPhase(1), 450), window.setTimeout(() => setPhase(2), 1900), window.setTimeout(() => setPhase(3), 3000));
      // Mostra as outras abas até alguém tocar em uma delas.
      tabs.slice(1, 3).forEach((name, i) => timers.push(window.setTimeout(() => { if (!touched.current) setTab(name); }, 6600 + i * 4200)));
    }, 34);
    return () => { clearInterval(type); timers.forEach(clearTimeout); };
  }, [seen, reduce]);

  return (
    <section className="wrap intel" id="intelligence">
      <div className="intel-copy">
        <h2>Peça uma meta. Receba o plano.</h2>
        <p className="lead">No plano Intelligence você conversa com o Lio. Ele faz a conta com os preços e o estoque da loja e monta uma campanha que dá para executar no mesmo dia.</p>
        <button type="button" className="btn" onClick={join}>Quero o Intelligence</button>
        <div className="limits">
          <Lio scene="shield" size={96} />
          <p><strong>Quem decide é você.</strong> O Lio não muda preço, não mexe no estoque, não manda mensagem e não publica nada.</p>
        </div>
      </div>
      <div className="chat" ref={ref} data-phase={phase}>
        <div className="chat-log">
          <p className="ask">{question}</p>
          <div className="reply">
            <Lio scene={phase < 2 ? 'search' : 'point'} size={76} />
            <div>
              <div className="dots" role="status" aria-label="O Lio está preparando a resposta"><i /><i /><i /></div>
              <p className="say">{answer}</p>
            </div>
          </div>
          <div className="plan">
            <div className="tabs" role="tablist" aria-label="Partes da campanha">
              {tabs.map((name) => <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => { touched.current = true; setTab(name); }}>{name}</button>)}
            </div>
            <div className="tab-body" role="tabpanel" key={tab}><Panel tab={tab} /></div>
          </div>
        </div>
        <div className="composer"><span>{phase === 0 ? question.slice(0, typed) : ''}{phase === 0 && <i className="caret" />}{phase > 0 && <em>Pergunte ao Lio</em>}</span><b><ArrowUp size={20} /></b></div>
        <p className="fine">Demonstração com dados fictícios.</p>
      </div>
    </section>
  );
}
