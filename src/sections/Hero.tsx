import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'motion/react';
import { HeroProduct } from './HeroProduct';
import { HeroBackgroundGlow } from '../components/HeroBackgroundGlow';
import { ArrowDown } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';
import { RevealText } from '../components/RevealText';
import { EASE_OUT } from '../lib/motion';

interface HeroProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuth }) => {
  const reduce = useReducedMotion();
  const productRef = useRef<HTMLDivElement>(null);

  // Produto começa inclinado "deitado" e endireita conforme o scroll (estilo Raycast/Linear).
  const { scrollYProgress } = useScroll({
    target: productRef,
    offset: ['start end', 'start 0.25'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const rotateX = useTransform(smooth, [0, 1], reduce ? [0, 0] : [24, 0]);
  const scale = useTransform(smooth, [0, 1], reduce ? [1, 1] : [0.9, 1]);
  const y = useTransform(smooth, [0, 1], reduce ? [0, 0] : [40, 0]);
  const glowOpacity = useTransform(smooth, [0, 1], [0.35, 1]);

  return (
    <section className="relative pt-32 sm:pt-40 pb-20 px-4 sm:px-6 overflow-hidden">
      <HeroBackgroundGlow />

      <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7 relative z-10">
        <ScrollReveal onMount delay={100}>
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.12em] sm:tracking-[0.2em] whitespace-nowrap text-[#5AAEFF] uppercase mb-2 px-3 py-1.5 rounded-full border border-[#087CFF]/25 bg-[#087CFF]/[0.07]">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#1A8CFF] opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-[#1A8CFF]" />
            </span>
            Inteligência artificial para lojas
          </div>
        </ScrollReveal>

        <RevealText
          as="h1"
          onMount
          delay={0.25}
          stagger={0.055}
          text="Uma equipe de IA trabalhando na sua loja. Junto com você."
          className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.035em] leading-[1.06] text-[#F7F8FA] text-balance max-w-3xl mx-auto"
        />

        <ScrollReveal onMount delay={750}>
          <p className="text-base sm:text-lg text-white/60 max-w-2xl mx-auto font-normal leading-relaxed text-balance">
            O sistema completo da sua loja, com uma IA que faz o trabalho de vários funcionários: avisa o que vai acabar, monta a lista de compras, mostra onde o dinheiro está parado e confere cada desconto no caixa. Comece por R$ 49,90 no primeiro mês.
          </p>
        </ScrollReveal>

        <ScrollReveal onMount delay={900}>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => onOpenAuth('signup')}
              className="btn-primary w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-medium text-sm sm:text-base shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_18px_40px_-6px_rgba(8,124,255,0.65)] whitespace-nowrap"
            >
              Começar por R$ 49,90
            </button>
            <a
              href="#seu-time"
              className="group w-full sm:w-auto px-6 py-3.5 rounded-xl liquid-glass-interactive text-white/80 hover:text-white font-medium text-sm sm:text-base text-center whitespace-nowrap flex items-center justify-center gap-2"
            >
              <span>Conhecer o time</span>
              <ArrowDown className="w-4 h-4 stroke-[1.5] transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:translate-y-0.5" />
            </a>
          </div>

          <div className="text-xs text-white/45 tracking-wide pt-4 flex items-center justify-center gap-2">
            <span>Primeiro mês com desconto</span>
            <span className="text-white/20">·</span>
            <span>Depois a partir de R$ 129,90/mês</span>
            <span className="text-white/20 hidden sm:inline">·</span>
            <span className="hidden sm:inline">IA inclusa, sem configurar nada</span>
          </div>
        </ScrollReveal>
      </div>

      {/* Produto: sobe ao carregar, depois endireita com o scroll */}
      <motion.div
        ref={productRef}
        initial={{ opacity: 0, y: reduce ? 0 : 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: EASE_OUT, delay: 1.05 }}
        className="relative [perspective:1600px]"
      >
        <motion.div
          style={{ rotateX, scale, y, transformOrigin: '50% 0%' }}
          className="will-change-transform"
        >
          <HeroProduct glowOpacity={glowOpacity} />
        </motion.div>
      </motion.div>
    </section>
  );
};
