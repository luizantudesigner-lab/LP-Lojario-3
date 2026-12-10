import { useEffect } from 'react';

/**
 * Observa todos os elementos .stagger-in da página e marca data-in="true"
 * quando entram na tela, disparando a entrada em sequência dos filhos (CSS).
 * Também pega elementos que aparecem depois (abas, estados), via MutationObserver.
 */
export function useStaggerIn() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.in = 'true';
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>('.stagger-in:not([data-in])').forEach((el) => {
        el.dataset.in = 'false';
        io.observe(el);
      });
    };

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
