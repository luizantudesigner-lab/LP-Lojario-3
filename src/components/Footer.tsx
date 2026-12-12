import { useState } from 'react';
import { contact, panel } from '../lib/store';
import { choose, configured, preference } from '../lib/analytics';
import { Modal } from './Modal';

export function Footer() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(preference);
  const [failed, setFailed] = useState(false);
  function save(allow: boolean) {
    if (!choose(allow)) {
      setFailed(true);
      return;
    }
    setChoice(preference());
    setOpen(false);
  }
  const buttons = (
    <>
      <button className="btn secondary" onClick={() => save(false)}>
        Recusar
      </button>
      <button className="btn primary" onClick={() => save(true)}>
        Aceitar
      </button>
    </>
  );
  return (
    <footer>
      <div className="wrap row">
        <span>© {new Date().getFullYear()} Lojario</span>
        <a href="#como-comeca">Como começar</a>
        <a href={panel}>Entrar</a>
        <a href={'mailto:' + contact}>{contact}</a>
        <button onClick={() => setOpen(true)}>Privacidade</button>
      </div>
      {configured && !choice && !open && !failed && (
        <aside className="consent surface" aria-label="Medição opcional">
          <p>
            Podemos usar cookies de análise e publicidade do Google e da Meta para medir visitas e
            cliques? <button onClick={() => setOpen(true)}>Privacidade</button>
          </p>
          <div className="actions">{buttons}</div>
        </aside>
      )}
      {open && (
        <Modal title="Privacidade nesta página" close={() => setOpen(false)}>
          <p>
            As demonstrações usam dados fictícios. A busca e os cálculos acontecem no navegador. Esta
            página não pede sua senha nem solicita dados de pagamento.
          </p>
          <p>
            Ao abrir uma mensagem de e-mail, você escolhe se quer enviá-la. A equipe recebe seu endereço
            e o conteúdo que você enviar para responder à solicitação. O painel e o ambiente de
            contratação têm fluxos próprios.
          </p>
          {configured && (
            <>
              <p>
                Com sua permissão, Google Analytics e/ou Meta Pixel podem usar cookies e identificadores
                para medir visitas, campanhas e cliques. A escolha fica salva neste navegador e pode ser
                alterada aqui.
              </p>
              <p>Medição opcional {choice === 'yes' ? 'ativada' : 'desativada'}.</p>
              <div className="actions">{buttons}</div>
            </>
          )}
          {failed && <p role="status">Seu navegador bloqueou o armazenamento da preferência.</p>}
          <p>
            Dúvidas sobre seus dados? <a href={'mailto:' + contact}>{contact}</a>
          </p>
        </Modal>
      )}
    </footer>
  );
}
