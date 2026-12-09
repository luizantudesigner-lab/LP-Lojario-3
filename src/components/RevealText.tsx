import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../lib/motion';

interface RevealTextProps {
  text: string;
  className?: string;
  /** segundos */
  delay?: number;
  /** intervalo entre palavras, em segundos */
  stagger?: number;
  as?: 'h1' | 'h2' | 'p' | 'span';
  onMount?: boolean;
}

/**
 * Título que entra palavra por palavra (desfoque → nítido, subindo de leve).
 * O texto completo fica num span acessível; as palavras animadas são aria-hidden.
 */
export const RevealText: React.FC<RevealTextProps> = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.06,
  as = 'h2',
  onMount = false,
}) => {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = text.split(' ');

  const trigger = onMount
    ? { animate: 'show' as const }
    : { whileInView: 'show' as const, viewport: { once: true, amount: 0.6 } };

  return (
    <Tag
      className={className}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <React.Fragment key={i}>
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { opacity: 0, y: reduce ? 0 : '0.35em', filter: reduce ? 'blur(0px)' : 'blur(10px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE_OUT } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
};
