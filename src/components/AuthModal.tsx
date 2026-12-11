import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signup' | 'login';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'signup',
}) => {
  const [mode, setMode] = useState<'signup' | 'login'>(initialMode);
  const [storeName, setStoreName] = useState('');
  const [email, setEmail] = useState('');
  const [segment, setSegment] = useState('Moda & Acessórios');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      // simulate auto-close or redirect
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in"
    >
      <div
        className="relative w-full max-w-md liquid-glass rounded-2xl border border-white/10 p-6 sm:p-8 shadow-2xl text-[#F7F8FA] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-5 right-5 text-white/40 hover:text-white transition-colors p-1"
        >
          <X className="w-5 h-5 stroke-[1.5]" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Check className="w-6 h-6 stroke-[2]" />
            </div>
            <h3 className="text-xl font-medium tracking-tight text-white">
              {mode === 'signup' ? 'Ambiente preparado' : 'Acesso validado'}
            </h3>
            <p className="text-sm text-white/60">
              {mode === 'signup'
                ? 'Conta criada. Redirecionando para o painel da sua loja...'
                : 'Conectando à sua conta Lojario...'}
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <div className="text-xs uppercase tracking-wider text-white/40 mb-1">
                Lojario
              </div>
              <h2 className="text-2xl font-medium tracking-tight text-white">
                {mode === 'signup' ? 'Comece por R$ 49,90 no primeiro mês' : 'Entrar na Lojario'}
              </h2>
              <p className="text-xs text-white/60 mt-1.5">
                {mode === 'signup'
                  ? 'Plano Essencial: depois do primeiro mês, R$ 129,90/mês. Cancele quando quiser, sem burocracia.'
                  : 'Acesse o painel de inteligência da sua loja.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Nome da sua loja
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Boutique Aurora"
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#1A8CFF] focus:ring-1 focus:ring-[#1A8CFF] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1.5">
                      Segmento da loja
                    </label>
                    <select
                      value={segment}
                      onChange={(e) => setSegment(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#07090D] border border-white/10 text-white text-sm focus:outline-none focus:border-[#1A8CFF] focus:ring-1 focus:ring-[#1A8CFF] transition-all"
                    >
                      <option value="Moda & Acessórios">Moda & Acessórios</option>
                      <option value="Calçados">Calçados</option>
                      <option value="Cosméticos & Beleza">Cosméticos & Beleza</option>
                      <option value="Eletrônicos & Informática">Eletrônicos & Informática</option>
                      <option value="Casa & Decoração">Casa & Decoração</option>
                      <option value="Outro Varejo Físico">Outro Varejo Físico</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1.5">
                  E-mail profissional
                </label>
                <input
                  type="email"
                  required
                  placeholder="ramon@sualoja.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#1A8CFF] focus:ring-1 focus:ring-[#1A8CFF] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1.5">
                  Senha
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white/[0.04] border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#1A8CFF] focus:ring-1 focus:ring-[#1A8CFF] transition-all"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full mt-2 py-3 px-4 rounded-lg bg-[#1A8CFF] hover:bg-[#3B9DFF] text-white text-sm font-medium transition-colors shadow-[0_10px_25px_-5px_rgba(26,140,255,0.4)] whitespace-nowrap"
              >
                {mode === 'signup' ? 'Criar minha conta' : 'Entrar no sistema'}
              </button>
            </form>

            <div className="mt-5 pt-4 border-t border-white/[0.06] text-center text-xs text-white/50">
              {mode === 'signup' ? (
                <span>
                  Já possui uma loja cadastrada?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('login')}
                    className="text-[#1A8CFF] hover:underline font-medium"
                  >
                    Entrar
                  </button>
                </span>
              ) : (
                <span>
                  Ainda não tem conta?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="text-[#1A8CFF] hover:underline font-medium"
                  >
                    Começar por R$ 49,90
                  </button>
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
