/**
 * Sistema de motion da LP.
 * Uma única curva e poucos springs usados em todo lugar: é a consistência
 * de ritmo que faz a animação parecer "produto" e não "efeito".
 */
import type { Transition } from 'motion/react';

/** Curva principal (expo-out): entra rápido, assenta devagar. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
/** Para elementos que saem de cena. */
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const DURATION = {
  fast: 0.2,
  base: 0.5,
  slow: 0.9,
} as const;

/** Springs: snappy para UI pequena, soft para objetos grandes. */
export const SPRING = {
  snappy: { type: 'spring', stiffness: 520, damping: 38, mass: 0.6 } as Transition,
  soft: { type: 'spring', stiffness: 170, damping: 26, mass: 1 } as Transition,
  cursor: { type: 'spring', stiffness: 110, damping: 20, mass: 0.9 } as Transition,
};

export const reveal = (delay = 0): Transition => ({
  duration: DURATION.slow,
  ease: EASE_OUT,
  delay,
});

/** Variants padrão para entrada de conteúdo. */
export const fadeUp = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

/** Para trocas de estado dentro de mockups (AnimatePresence). */
export const swap = {
  initial: { opacity: 0, y: 8, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.45, ease: EASE_OUT } },
  exit: { opacity: 0, y: -6, filter: 'blur(4px)', transition: { duration: 0.2, ease: EASE_IN_OUT } },
};
