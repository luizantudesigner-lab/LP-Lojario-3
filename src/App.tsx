/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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
import { WaitlistModal, type WaitlistPlan } from './components/WaitlistModal';

export default function App() {
  useStaggerIn();
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistPlan, setWaitlistPlan] = useState<WaitlistPlan>('Ainda não sei');

  // Lançamento em janeiro de 2027: os CTAs de assinatura abrem a lista de
  // espera (com o plano pré-selecionado), sem cadastro nem cobrança agora.
  const handleJoinWaitlist = (plan: WaitlistPlan = 'Ainda não sei') => {
    setWaitlistPlan(plan);
    setWaitlistOpen(true);
  };

  return (
    <div className="grain min-h-screen bg-[#05070B] text-[#F7F8FA] relative selection:bg-[#087CFF]/20 selection:text-white">
      {/* Ambient background illumination */}
      <div className="fixed inset-0 bg-atmosphere pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar />

      {/* Main Unified Experience Narrative */}
      <main>
        {/* 1. Hero: O que é a Lojario e como a IA ajuda (Frente de caixa + Ask Lojario) */}
        <Hero />

        {/* VSL: vídeo de 1 minuto com o sistema funcionando */}
        <VSLSection />

        {/* Seu novo time: as funções que a IA assume */}
        <TeamSection />

        {/* Como começa: assinar → trazer os dados → a IA estuda a loja → trabalha */}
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

        {/* Owner Guard: Tranquilidade e governança para o proprietário */}
        <OwnerGuardSection />

        {/* Simplicidade: Você não precisa entender de tecnologia para entender sua loja */}
        <SimplicitySection />

        {/* Intelligence: departamento de estratégia e marketing com o Lio */}
        <IntelligenceSection onJoinWaitlist={handleJoinWaitlist} />

        {/* Preço: Essencial R$ 49,90→R$ 89,90, Pro R$ 79,90→R$ 149,90 (destaque), Intelligence R$ 189,90→R$ 299,90 */}
        <Pricing onJoinWaitlist={handleJoinWaitlist} />

        {/* Perguntas Frequentes: FAQ com respostas claras */}
        <FAQSection />

        {/* CTA Final: Começar por R$ 49,90 */}
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Lista de espera do lançamento (janeiro de 2027) */}
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        initialPlan={waitlistPlan}
      />
    </div>
  );
}
