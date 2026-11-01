/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { Difference } from './sections/Difference';
import { Pulse } from './sections/Pulse';
import { MoneyRadar } from './sections/MoneyRadar';
import { AskLojario } from './sections/AskLojario';
import { SmartBuy } from './sections/SmartBuy';
import { CustomerRescue } from './sections/CustomerRescue';
import { OwnerGuard } from './sections/OwnerGuard';
import { CoreFeatures } from './sections/CoreFeatures';
import { Experience } from './sections/Experience';
import { Integrations } from './sections/Integrations';
import { Pricing } from './sections/Pricing';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');

  const handleOpenAuth = (mode: 'signup' | 'login') => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#05070B] text-[#F7F8FA] relative selection:bg-[#1A8CFF]/20 selection:text-white">
      {/* Ambient background illumination */}
      <div className="fixed inset-0 bg-atmosphere pointer-events-none -z-10" />

      {/* Navigation */}
      <Navbar onOpenAuth={handleOpenAuth} />

      {/* Main Content Sections */}
      <main>
        <Hero onOpenAuth={handleOpenAuth} />
        <Difference />
        <Pulse onOpenAuth={handleOpenAuth} />
        <MoneyRadar />
        <AskLojario />
        <SmartBuy />
        <CustomerRescue />
        <OwnerGuard />
        <CoreFeatures />
        <Experience />
        <Integrations />
        <Pricing onOpenAuth={handleOpenAuth} />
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
