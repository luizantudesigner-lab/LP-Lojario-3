import { essential } from '../lib/plans';
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

/**
 * Botão de assinatura repetido ao fim das seções.
 * Leva até a seção de assinatura (#preco) com rolagem suave.
 */
export const TryFreeCTA: React.FC<{ align?: 'left' | 'center' }> = ({ align = 'left' }) => (
  <ScrollReveal delay={80}>
    <div
      className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 ${
        align === 'center' ? 'sm:justify-center text-center' : ''
      }`}
    >
      <a
        href="#preco"
        className="btn-primary group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white text-sm sm:text-base font-semibold shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_18px_40px_-6px_rgba(8,124,255,0.65)] whitespace-nowrap"
      >
        Ver planos a partir de {essential.first}
        <ArrowRight className="w-4 h-4 transition-transform duration-300 [transition-timing-function:var(--ease-out)] group-hover:translate-x-0.5" />
      </a>
      <span className="text-xs text-white/45 text-center sm:text-left">Primeiro mês com desconto · Depois a partir de {essential.monthly}/mês</span>
    </div>
  </ScrollReveal>
);
