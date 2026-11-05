import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/[0.06] bg-[#05070B] py-16 px-4 sm:px-6 text-xs text-white/50">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Info (2 cols on md) */}
          <div className="col-span-2 space-y-3">
            <span className="text-base font-semibold text-white tracking-tight">
              Lojario
            </span>
            <p className="text-xs text-white/50 max-w-xs leading-relaxed">
              Sistema de gestão para lojas com inteligência artificial integrada à administração do negócio.
            </p>
          </div>

          {/* Links: Produto */}
          <div className="space-y-3">
            <div className="text-white/80 font-medium uppercase tracking-wider text-[11px]">
              Navegação
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#como-funciona" className="hover:text-white transition-colors">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#frente-de-caixa" className="hover:text-white transition-colors">
                  Frente de caixa
                </a>
              </li>
              <li>
                <a href="#inteligencia" className="hover:text-white transition-colors">
                  Inteligência artificial
                </a>
              </li>
              <li>
                <a href="#recursos" className="hover:text-white transition-colors">
                  Recursos
                </a>
              </li>
              <li>
                <a href="#preco" className="hover:text-white transition-colors">
                  Preço
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Dúvidas (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Links: Empresa */}
          <div className="space-y-3">
            <div className="text-white/80 font-medium uppercase tracking-wider text-[11px]">
              Empresa
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#diferencial" className="hover:text-white transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="mailto:contato@lojario.com.br" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Links: Legal & Status */}
          <div className="space-y-3">
            <div className="text-white/80 font-medium uppercase tracking-wider text-[11px]">
              Legal
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Termos
                </a>
              </li>
            </ul>
            <div className="pt-2 text-[11px] text-emerald-400/90 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Sistemas operacionais</span>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40">
          <div>© 2026 Lojario. Todos os direitos reservados.</div>
          <div className="text-white/30 text-[11px]">
            Desenvolvido para pequenos e médios varejistas independentes.
          </div>
        </div>
      </div>
    </footer>
  );
};
