import React, { useRef } from 'react';
import { motion, useReducedMotion, useInView } from 'motion/react';
import { EASE_OUT } from '../lib/motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** atraso em ms (mantido por compatibilidade com as seções) */
  delay?: number;
  direction?: 'up' | 'down' | 'none';
  /** anima ao montar, sem esperar o scroll (usado no hero) */
  onMount?: boolean;
  /** quando true, os filhos diretos com <RevealItem> entram em cascata */
  stagger?: number;
  /** cabeçalho de seção: rótulo → título → texto entram em cascata (CSS) */
  cascade?: boolean;
}

/**
 * Reveal de scroll baseado em motion.
 * - Dispara um pouco antes do elemento chegar (amount 0.25) para não "atrasar" a leitura.
 * - Desfoque + deslocamento curtos e uma única curva expo-out.
 * - Respeita prefers-reduced-motion (só faz fade).
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  onMount = false,
  stagger,
  cascade = false,
}) => {
  if (cascade) return <Cascade className={className}>{children}</Cascade>;
  const reduce = useReducedMotion();
  const offset = reduce || direction === 'none' ? 0 : direction === 'up' ? 22 : -22;

  const variants = {
    hidden: { opacity: 0, y: offset, filter: reduce ? 'blur(0px)' : 'blur(8px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: reduce ? 0.3 : 0.9,
        ease: EASE_OUT,
        delay: delay / 1000,
        ...(stagger ? { staggerChildren: stagger, delayChildren: delay / 1000 } : {}),
      },
    },
  };

  const trigger = onMount
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, amount: 0.2, margin: '0px 0px -8% 0px' } };

  return (
    <motion.div className={className} initial="hidden" variants={variants} {...trigger}>
      {children}
    </motion.div>
  );
};

/** Filho para usar dentro de <ScrollReveal stagger={0.08}>. */
export const RevealItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : 16, filter: reduce ? 'blur(0px)' : 'blur(6px)' },
        show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE_OUT } },
      }}
    >
      {children}
    </motion.div>
  );
};

/** Cascata via CSS: só alterna data-in; os delays ficam no index.css (.cascade). */
const Cascade: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4, margin: '0px 0px -8% 0px' });
  return (
    <div ref={ref} data-in={inView} className={`cascade ${className}`}>
      {children}
    </div>
  );
};
