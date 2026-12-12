import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { panel } from '../lib/store';
import { track } from '../lib/analytics';

const links = [
  ['Demonstração', 'inteligencia'],
  ['Sistema', 'sistema'],
  ['Simulador', 'economia'],
  ['Planos', 'preco'],
  ['Dúvidas', 'faq'],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false);
        menu.current?.focus();
      }
    }
    function outside(e: Event) {
      if (e.target instanceof Element && !e.target.closest('header')) setOpen(false);
    }
    document.addEventListener('keydown', escape);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('keydown', escape);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  return (
    <header>
      <div
        className="wrap row"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false);
        }}
      >
        <a className="brand" href="#inicio">
          <img src="/favicon.svg" alt="" width="37" height="37" />
          Lojario
        </a>
        <button
          ref={menu}
          className="menu icon"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" data-open={open}>
          {links.map(([name, id]) => (
            <a key={id} href={'#' + id}>
              {name}
            </a>
          ))}
          <a className="mobile-login" href={panel}>
            Entrar no painel
          </a>
        </nav>
        <div className="actions">
          <a className="login" href={panel}>
            Entrar
          </a>
          <a className="btn primary" href="#preco" onClick={() => track('view_plans', 'nav')}>
            Começar agora
          </a>
        </div>
      </div>
    </header>
  );
}
