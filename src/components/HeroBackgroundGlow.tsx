import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Fundo do hero.
 * Antes: 3 paths SVG com feGaussianBlur(60) animados + 3 orbs com blur — caro de pintar
 * a cada frame e com cara de "blob genérico".
 * Agora: uma aurora cônica que só gira (transform → GPU), um feixe de luz central
 * e o grid, com leve parallax no scroll.
 */
export const HeroBackgroundGlow: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  const opacity = useTransform(scrollY, [0, 700], [1, 0.25]);

  return (
    <motion.div
      style={{ y, opacity }}
      className="absolute inset-0 pointer-events-none -z-10 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Aurora girando atrás do título */}
      <div className="absolute left-1/2 top-[320px] -translate-x-1/2 w-[1400px] h-[900px] [mask-image:radial-gradient(ellipse_50%_45%_at_50%_45%,black,transparent)]">
        <div className="aurora" />
      </div>

      {/* Feixe vertical de luz vindo do topo */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[900px] h-[620px] bg-[radial-gradient(ellipse_40%_60%_at_50%_0%,rgba(26,140,255,0.32),transparent_70%)]" />
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-[420px] bg-gradient-to-b from-[#7CC0FF]/70 via-[#1A8CFF]/20 to-transparent" />

      {/* Horizonte: linha de luz onde o produto "pousa" */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[640px] w-[1100px] h-px bg-gradient-to-r from-transparent via-[#4DA6FF]/50 to-transparent" />
      <div className="absolute left-1/2 -translate-x-1/2 top-[560px] w-[900px] h-[200px] bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(26,140,255,0.22),transparent_70%)]" />

      {/* Grid com máscara */}
      <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_45%_at_50%_20%,black_40%,transparent_100%)]" />
    </motion.div>
  );
};
