import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { Lio } from './Lio';
import { CONTACT, plans, type PlanName } from '../lib/content';

/**
 * Lista de espera do lançamento (janeiro de 2027), a mesma do PR #9.
 * O envio usa o Netlify Forms: a cópia estática do formulário fica no index.html
 * e os nomes dos campos precisam ser iguais nos dois lugares.
 */
const mask = (value: string) => {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length < 3) return d.length ? `(${d}` : '';
  const cut = d.length <= 10 ? 6 : 7;
  return `(${d.slice(0, 2)}) ${d.slice(2, cut)}${d.length > 6 ? `-${d.slice(cut)}` : ''}`;
};
const validPhone = (value: string) => /^[1-9]\d{9,10}$/.test(value.replace(/\D/g, ''));

export function Waitlist({ plan, onClose }: { plan: PlanName | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [phone, setPhone] = useState('');
  const [badPhone, setBadPhone] = useState(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (plan && !dialog.open) {
      setStatus('idle');
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    }
    if (!plan && dialog.open) dialog.close();
    return () => { document.documentElement.style.overflow = ''; };
  }, [plan]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validPhone(phone)) {
      setBadPhone(true);
      document.getElementById('le-whatsapp')?.focus();
      return;
    }
    setStatus('sending');
    const body = new URLSearchParams();
    new FormData(e.currentTarget).forEach((value, key) => body.append(key, String(value)));
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body.toString() });
      if (!response.ok) throw new Error(String(response.status));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  return (
    <dialog ref={ref} className="list" aria-labelledby="le-titulo" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="list-in">
        <button type="button" className="list-x" aria-label="Fechar" onClick={onClose}><X size={20} /></button>
        {status === 'done' ? (
          <div className="list-done">
            <Lio scene="star" size={190} />
            <h2 id="le-titulo">Pronto, você está na lista.</h2>
            <p>Em janeiro de 2027 a gente chama você no WhatsApp e no e-mail com o desconto do primeiro mês e o passo a passo para ativar a loja.</p>
            <button type="button" className="btn" onClick={onClose}>Fechar</button>
          </div>
        ) : (
          <>
            <h2 id="le-titulo">Garanta o desconto do primeiro mês</h2>
            <p>A Lojario lança em janeiro de 2027. Entre na lista agora e pague menos no primeiro mês. Nada é cobrado hoje.</p>
            <form name="lista-espera" method="POST" onSubmit={submit}>
              <input type="hidden" name="form-name" value="lista-espera" />
              <p hidden><label>Não preencha este campo <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
              <label>Seu nome<input name="nome" required autoComplete="name" /></label>
              <label>Nome da loja<input name="loja" required autoComplete="organization" /></label>
              <label>E-mail<input name="email" type="email" required autoComplete="email" /></label>
              <label>WhatsApp com DDD
                <input id="le-whatsapp" name="whatsapp" type="tel" required autoComplete="tel-national" placeholder="(11) 99999-9999" value={phone} aria-invalid={badPhone} aria-describedby={badPhone ? 'le-erro' : undefined} onChange={(e) => { setPhone(mask(e.target.value)); setBadPhone(false); }} />
                {badPhone && <small id="le-erro">Confira o número com DDD.</small>}
              </label>
              <label>Cidade e UF, se quiser<input name="cidade-uf" autoComplete="address-level2" /></label>
              <label>Plano<span className="select"><select name="plano" key={plan} defaultValue={plan ?? undefined}>{plans.map((p) => <option key={p.name} value={p.name}>{p.name}, R$ {p.first} no primeiro mês</option>)}<option value="Ainda não sei">Ainda não sei</option></select><ChevronDown size={18} /></span></label>
              <label className="consent"><input type="checkbox" name="consentimento" value="sim" required /><span>Autorizo a Lojario a falar comigo por e-mail e WhatsApp sobre o lançamento e a enviar e-mails de marketing. Posso sair quando quiser, escrevendo para {CONTACT}.</span></label>
              {status === 'error' && <p role="alert" className="list-error">O envio não foi concluído. Confira a conexão e envie de novo.</p>}
              <button type="submit" className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando' : 'Entrar na lista de espera'}</button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
