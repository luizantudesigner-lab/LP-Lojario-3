import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: (mode: 'signup' | 'login') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Como funciona', href: '#como-funciona' },
    { label: 'Frente de caixa', href: '#frente-de-caixa' },
    { label: 'Inteligência artificial', href: '#inteligencia' },
    { label: 'Recursos', href: '#recursos' },
    { label: 'Preço', href: '#preco' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-5xl h-[68px] sm:h-[72px] px-5 sm:px-6 rounded-2xl flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'bg-[#05070B]/85 backdrop-blur-xl border border-white/[0.12] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.8)]'
            : 'bg-white/[0.03] backdrop-blur-md border border-white/[0.07] shadow-none'
        }`}
      >
        {/* Brand */}
        <a
          href="#"
          className="text-lg sm:text-xl font-semibold tracking-tight text-[#F7F8FA] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          Lojario
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/60">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4 shrink-0">
          <button
            onClick={() => onOpenAuth('login')}
            className="text-sm font-medium text-white/70 hover:text-white transition-colors px-2 py-1 whitespace-nowrap"
          >
            Entrar
          </button>
          <button
            onClick={() => onOpenAuth('signup')}
            className="btn-primary text-xs sm:text-sm font-medium text-white bg-[#1A8CFF] hover:bg-[#3B9DFF] px-4 py-2 rounded-xl transition-all duration-150 shadow-[0_8px_20px_-6px_rgba(26,140,255,0.4)] whitespace-nowrap"
          >
            Começar grátis
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => onOpenAuth('signup')}
            className="btn-primary text-xs font-medium text-white bg-[#1A8CFF] px-3 py-1.5 rounded-lg whitespace-nowrap"
          >
            Começar
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="p-2 text-white/70 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-24 z-50 md:hidden liquid-glass rounded-2xl p-5 border border-white/12 shadow-2xl animate-fade-in">
          <nav className="flex flex-col gap-4 text-base font-medium text-white/80 mb-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('login');
              }}
              className="w-full py-2.5 rounded-lg text-sm font-medium text-white/80 hover:text-white bg-white/[0.04] transition-colors"
            >
              Entrar
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuth('signup');
              }}
              className="btn-primary w-full py-2.5 rounded-lg text-sm font-medium text-white bg-[#1A8CFF] hover:bg-[#3B9DFF] transition-colors"
            >
              Começar grátis
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
