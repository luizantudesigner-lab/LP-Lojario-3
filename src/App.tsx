/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { useStaggerIn } from './lib/useStaggerIn';
import { Hero } from './sections/Hero';
import { VSLSection } from './sections/VSLSection';
import { TeamSection } from './sections/TeamSection';
import { HowItStartsSection } from './sections/HowItStartsSection';
import { SystemFeaturesSection } from './sections/SystemFeaturesSection';
import { InventoryAISection } from './sections/InventoryAISection';
import { CustomersAISection } from './sections/CustomersAISection';
import { MoneyRadarSection } from './sections/MoneyRadarSection';
import { OwnerGuardSection } from './sections/OwnerGuardSection';
import { CompleteManagementSection } from './sections/CompleteManagementSection';
import { SimplicitySection } from './sections/SimplicitySection';
import { IntelligenceSection } from './sections/IntelligenceSection';
import { Pricing } from './sections/Pricing';
import { FAQSection } from './sections/FAQSection';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  useStaggerIn();

  return (
    <div className="grain min-h-screen bg-[#05070B] text-[#F7F8FA] relative selection:bg-[#087CFF]/20 selection:text-white">
      {/* Ambient background illumination */}
      <div className="fixed inset-0 bg-atmosphere pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar />

      {/* Main Unified Experience Narrative */}
      <main>
        {/* 1. Hero: O que é a Lojario e como a IA ajuda (Frente de caixa + Lio) */}
        <Hero />

        {/* VSL: vídeo de 1 minuto com o sistema funcionando */}
        <VSLSection />

        {/* Benefícios por área */}
        <TeamSection />

        {/* Como começa: assinatura, ativação e primeiros passos */}
        <HowItStartsSection />

        {/* O sistema: recursos que funcionam sem IA (caixa, estoque, clientes, metas...) */}
        <SystemFeaturesSection />

        {/* Por dentro do sistema: abas interativas */}
        <CompleteManagementSection />

        {/* Estoque + IA: Seu estoque organizado e ajuda para saber o que fazer */}
        <InventoryAISection />

        {/* Clientes + IA: Histórico, pontos e oportunidades sem spam */}
        <CustomersAISection />

        {/* Money Radar: Descubra onde o dinheiro da sua loja está parado */}
        <MoneyRadarSection />

        {/* Owner Guard: Equipe, recados e missões */}
        <OwnerGuardSection />

        {/* Simplicidade: Você não precisa entender de tecnologia para entender sua loja */}
        <SimplicitySection />

        {/* Intelligence: conversa com o Lio */}
        <IntelligenceSection />

        {/* Planos mensais */}
        <Pricing />

        {/* Perguntas Frequentes: FAQ com respostas claras */}
        <FAQSection />

        {/* Escolher um plano */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
