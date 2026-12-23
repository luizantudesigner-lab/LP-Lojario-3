import { useEffect, useState } from 'react';
import mark from '../assets/sacola.svg';
import { PANEL } from '../lib/content';

const links = [
  ['Como funciona', '#sistema'],
  ['Intelligence', '#intelligence'],
  ['Equipe', '#equipe'],
  ['Preços', '#preco'],
  ['Dúvidas', '#faq'],
];

export function Brand() {
  return (
    <span className="brand">
      <img src={mark} alt="" width="34" height="34" />
      Lojario
    </span>
  );
}

export function Nav({ join }: { join: () => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className="nav" data-open={open}>
      <div className="nav-bar">
        <a href="#topo" aria-label="Lojario, início"><Brand /></a>
        <nav aria-label="Principal" id="menu">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-only" href={PANEL}>Entrar no painel</a>
        </nav>
        <div className="nav-end">
          <a className="nav-in" href={PANEL}>Entrar</a>
          <button type="button" className="btn small" onClick={join}>Lista de espera</button>
          <button type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </div>
    </header>
  );
}
