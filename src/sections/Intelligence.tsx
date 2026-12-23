import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Lio } from '../components/Lio';

const message = 'Oi! Separei uma combinação de bermuda e camisa para o fim de semana. A bermuda sai por R$ 89,90 e a camisa por R$ 109,90. Quer que eu te mande uma foto das duas juntas no seu tamanho?';
const tabs = ['O que oferecer', 'O que gravar', 'O que mandar', 'Quem chamar'] as const;

function Panel({ tab }: { tab: (typeof tabs)[number] }) {
  const [copied, setCopied] = useState(false);
  if (tab === 'O que oferecer')
    return (
      <>
        <dl className="offer">
          <div><dt>Bermuda Elastano</dt><dd>R$ 89,90</dd></div>
          <div><dt>Camisa Premium</dt><dd>R$ 109,90</dd></div>
          <div className="total"><dt>As duas juntas</dt><dd>R$ 199,80</dd></div>
        </dl>
        <p>Pelo estoque de hoje, dá para vender até 41 vezes.</p>
      </>
    );
  if (tab === 'O que gravar')
    return (
      <>
        <p>Um vídeo de 20 segundos, com as falas prontas:</p>
        <ol className="scenes">{['Qual camisa combina com essa bermuda?', 'Eu usaria essa aqui, com a manga dobrada.', 'O look completo sai por R$ 199,80.', 'Me manda seu tamanho que eu confiro aqui pra você.'].map((line) => <li key={line}>{line}</li>)}</ol>
      </>
    );
  if (tab === 'O que mandar')
    return (
      <>
        <blockquote>{message}</blockquote>
        <button type="button" className="mini-btn" onClick={() => { navigator.clipboard?.writeText(message).then(() => setCopied(true), () => {}); }}>{copied ? <Check size={18} /> : <Copy size={18} />} {copied ? 'Copiado' : 'Copiar mensagem'}</button>
      </>
    );
  return (
    <>
      <dl className="offer">
        <div><dt>Ana Lima</dt><dd>Não vem há 65 dias</dd></div>
        <div><dt>Ivo Reis</dt><dd>Não vem há 72 dias</dd></div>
      </dl>
      <p>Clientes que já compraram mais de uma vez e pararam de voltar.</p>
    </>
  );
}

export function Intelligence({ join }: { join: () => void }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>(tabs[0]);
  return (
    <section className="wrap intel" id="intelligence">
      <div className="intel-copy">
        <h2>Precisa vender mais? Peça um plano.</h2>
        <p className="lead">Escreva para o Lio, a IA da Lojario, como você falaria com um sócio. Ele olha o que tem na sua loja e responde com o que oferecer, o que gravar e o que mandar no WhatsApp.</p>
        <button type="button" className="btn" onClick={join}>Quero o plano Intelligence</button>
        <div className="limits">
          <Lio scene="shield" size={96} />
          <p><strong>Quem decide é você.</strong> O Lio não muda preço, não mexe no estoque e não manda mensagem sozinho.</p>
        </div>
      </div>
      <div className="chat">
        <p className="ask">Preciso faturar mais R$ 8 mil até sábado. O que você sugere?</p>
        <div className="reply"><Lio scene="point" size={84} /><p>Junte duas peças que você já tem. Quem veio buscar a bermuda pode levar a camisa também, sem você dar desconto.</p></div>
        <div className="intel-tabs" role="tablist" aria-label="Partes do plano">{tabs.map((name) => <button key={name} type="button" role="tab" aria-selected={tab === name} onClick={() => setTab(name)}>{name}</button>)}</div>
        <div className="tab-body" role="tabpanel" key={tab}><Panel tab={tab} /></div>
        <p className="fine">Exemplo com dados fictícios.</p>
      </div>
    </section>
  );
}
