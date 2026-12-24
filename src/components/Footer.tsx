import { panelUrl } from '../lib/plans';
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
              Vendas, estoque, clientes e equipe no mesmo lugar, com a ajuda do Lio.
            </p>
          </div>

          {/* Links: Produto */}
          <div className="space-y-3">
            <div className="text-white/80 font-medium uppercase tracking-wider text-[11px]">
              Navegação
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#vsl" className="hover:text-white transition-colors">
                  Como funciona
                </a>
              </li>
              <li>
                <a href="#sistema" className="hover:text-white transition-colors">
                  O sistema
                </a>
              </li>
              <li>
                <a href="#intelligence" className="hover:text-white transition-colors">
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
                <a href="#como-comeca" className="hover:text-white transition-colors">
                  Como começar
                </a>
              </li>
              <li>
                <a href="mailto:contato@lojario.com.br" className="hover:text-white transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Links: Acesso e ativação */}
          <div className="space-y-3">
            <div className="text-white/80 font-medium uppercase tracking-wider text-[11px]">
              Acesso
            </div>
            <ul className="space-y-2">
              <li>
                <a href={panelUrl} className="hover:text-white transition-colors">
                  Entrar no painel
                </a>
              </li>
              <li>
                <a href={panelUrl + 'ativar'} className="hover:text-white transition-colors">
                  Reenviar ativação
                </a>
              </li>
            </ul>
            <div className="pt-2 text-[11px] text-emerald-400/90 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Acesso pelo navegador</span>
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
