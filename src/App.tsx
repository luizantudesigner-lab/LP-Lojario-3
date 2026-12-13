/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { useStaggerIn } from './lib/useStaggerIn';
import { Hero } from './sections/Hero';
import { VSLSection } from './sections/VSLSection';
import { RoutineOfASale } from './sections/RoutineOfASale';
import { TeamSection } from './sections/TeamSection';
import { HowItStartsSection } from './sections/HowItStartsSection';
import { SavingsSection } from './sections/SavingsSection';
import { SystemFeaturesSection } from './sections/SystemFeaturesSection';
import { POSSection } from './sections/POSSection';
import { InventoryAISection } from './sections/InventoryAISection';
import { CustomersAISection } from './sections/CustomersAISection';
import { AskLojarioSection } from './sections/AskLojarioSection';
import { PulseSection } from './sections/PulseSection';
import { MoneyRadarSection } from './sections/MoneyRadarSection';
import { SmartBuySection } from './sections/SmartBuySection';
import { OwnerGuardSection } from './sections/OwnerGuardSection';
import { CompleteManagementSection } from './sections/CompleteManagementSection';
import { SimplicitySection } from './sections/SimplicitySection';
import { IntelligenceSection } from './sections/IntelligenceSection';
import { Pricing } from './sections/Pricing';
import { FAQSection } from './sections/FAQSection';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

export default function App() {
  useStaggerIn();
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');

  const handleOpenAuth = (mode: 'signup' | 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="grain min-h-screen bg-[#05070B] text-[#F7F8FA] relative selection:bg-[#087CFF]/20 selection:text-white">
      {/* Ambient background illumination */}
      <div className="fixed inset-0 bg-atmosphere pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar onOpenAuth={handleOpenAuth} />

      {/* Main Unified Experience Narrative */}
      <main>
        {/* 1. Hero: O que é a Lojario e como a IA ajuda (Frente de caixa + Ask Lojario) */}
        <Hero onOpenAuth={handleOpenAuth} />

        {/* VSL: vídeo de 1 minuto com o sistema funcionando */}
        <VSLSection />

        {/* Seu novo time: as funções que a IA assume */}
        <TeamSection />

        {/* Simulador: quanto custa hoje o trabalho que a IA assume */}
        <SavingsSection />

        {/* Como começa: assinar → trazer os dados → a IA estuda a loja → trabalha */}
        <HowItStartsSection />

        {/* O sistema: recursos que funcionam sem IA (caixa, estoque, clientes, metas...) */}
        <SystemFeaturesSection />

        {/* Por dentro do sistema: abas interativas */}
        <CompleteManagementSection />

        {/* 2. Como vender pelo sistema: A Rotina de uma Venda (4 etapas contínuas) */}
        <RoutineOfASale />

        {/* 3. Frente de Caixa dedicada: Um caixa simples para quem precisa vender rápido */}
        <POSSection />

        {/* 4. Estoque + IA: Seu estoque organizado e ajuda para saber o que fazer */}
        <InventoryAISection />

        {/* 5. Clientes + IA: Histórico, pontos e oportunidades sem spam */}
        <CustomersAISection />

        {/* 6. Ask Lojario: Converse com a inteligência artificial da sua loja */}
        <AskLojarioSection />

        {/* 7. Lojario Pulse: Resumo matinal das prioridades da sua loja */}
        <PulseSection />

        {/* 8. Money Radar: Descubra onde o dinheiro da sua loja está parado */}
        <MoneyRadarSection />

        {/* 9. Smart Buy: Sugestão de reposição inteligente baseada em orçamento */}
        <SmartBuySection />

        {/* 10. Owner Guard: Tranquilidade e governança para o proprietário */}
        <OwnerGuardSection />

        {/* 12. Simplicidade: Você não precisa entender de tecnologia para entender sua loja */}
        <SimplicitySection />

        {/* 13. Intelligence: departamento de estratégia e marketing com o Lio */}
        <IntelligenceSection />

        {/* 14. Preço: Essencial R$ 49,90→R$ 89,90, Pro R$ 79,90→R$ 149,90 (destaque), Intelligence R$ 189,90→R$ 299,90 */}
        <Pricing onOpenAuth={handleOpenAuth} />

        {/* 14. Perguntas Frequentes: FAQ com 8 respostas claras */}
        <FAQSection />

        {/* 15. CTA Final: Começar por R$ 49,90 */}
        <FinalCTA onOpenAuth={handleOpenAuth} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Signup / Login Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
      />
    </div>
  );
}
