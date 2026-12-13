import React, { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

/**
 * Lista de espera do lançamento (janeiro de 2027).
 *
 * Captura via Netlify Forms, sem backend: o formulário estático oculto no
 * index.html (name="lista-espera") permite a detecção pelo Netlify e este
 * modal envia os dados via POST url-encoded com o campo form-name.
 * Leads ficam em Netlify → Forms → lista-espera (exportável em CSV) e podem
 * disparar notificação por e-mail e webhook para a ferramenta de e-mail
 * marketing quando ela for definida.
 */

export type WaitlistPlan = 'Essencial' | 'Pro' | 'Intelligence' | 'Ainda não sei';

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: WaitlistPlan;
}

const PLAN_OPTIONS: { value: WaitlistPlan; label: string }[] = [
  { value: 'Essencial', label: 'Essencial — R$ 49,90 no primeiro mês' },
  { value: 'Pro', label: 'Pro — R$ 79,90 no primeiro mês (recomendado)' },
  { value: 'Intelligence', label: 'Intelligence — R$ 189,90 no primeiro mês' },
  { value: 'Ainda não sei', label: 'Ainda não sei — quero a promoção de lançamento' },
];

type Status = 'idle' | 'sending' | 'success' | 'error';

const inputClass =
  'w-full rounded-xl bg-white/[0.04] border border-white/12 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#087CFF]/70 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#087CFF]/25';

const labelClass = 'block text-xs font-semibold text-white/70 mb-1.5';

/** Máscara leve de WhatsApp brasileiro: (11) 99999-9999 */
function maskWhatsApp(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : '';
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidWhatsApp(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return (digits.length === 10 || digits.length === 11) && !digits.startsWith('0');
}

export const WaitlistModal: React.FC<WaitlistModalProps> = ({
  isOpen,
  onClose,
  initialPlan = 'Ainda não sei',
}) => {
  const [nome, setNome] = useState('');
  const [loja, setLoja] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [cidadeUf, setCidadeUf] = useState('');
  const [plano, setPlano] = useState<WaitlistPlan>(initialPlan);
  const [consentimento, setConsentimento] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [whatsappError, setWhatsappError] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const previouslyFocused = useRef<Element | null>(null);

  // Ao abrir: pré-seleciona o plano do botão clicado, foca o primeiro campo
  // e trava a rolagem da página atrás do modal.
  useEffect(() => {
    if (!isOpen) return;
    setPlano(initialPlan);
    setStatus('idle');
    setWhatsappError(false);
    previouslyFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => firstFieldRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused.current instanceof HTMLElement) {
        previouslyFocused.current.focus();
      }
    };
  }, [isOpen, initialPlan, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValidWhatsApp(whatsapp)) {
      setWhatsappError(true);
      return;
    }
    setWhatsappError(false);
    setStatus('sending');

    const formData = new FormData(e.currentTarget);
    const body = new URLSearchParams();
    formData.forEach((value, key) => body.append(key, String(value)));
    body.set('form-name', 'lista-espera');
    body.set('plano', plano);
    body.set('consentimento', consentimento ? 'sim' : 'nao');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-title"
        className="relative w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#08090B] border border-white/12 shadow-[0_40px_120px_-20px_rgba(8,124,255,0.35)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Brilho azul no topo, ecoando a identidade da LP */}
        <div
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#087CFF]/20 to-transparent rounded-t-3xl pointer-events-none"
          aria-hidden="true"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/[0.05] border border-white/10 text-white/70 hover:text-white hover:bg-white/[0.1] transition-colors"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        {status === 'success' ? (
          <div className="relative text-center py-8 space-y-4">
            <CheckCircle2 className="w-14 h-14 text-[#087CFF] mx-auto" strokeWidth={1.5} />
            <h2 id="waitlist-title" className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white text-balance">
              Pronto, seu desconto está garantido
            </h2>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-sm mx-auto">
              Você entrou na lista de espera da Lojário. Em{' '}
              <strong className="text-white">janeiro de 2027</strong>, entraremos em
              contato pelo seu WhatsApp e e-mail com a condição especial de
              lançamento e o passo a passo para ativar sua loja com o primeiro mês
              com desconto.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-primary px-8 py-3.5 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] active:scale-[0.99]"
            >
              Fechar
            </button>
          </div>
        ) : (
          <div className="relative">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-[#5AAEFF] uppercase px-3 py-1.5 rounded-full border border-[#087CFF]/25 bg-[#087CFF]/[0.07] mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Lançamento · Janeiro de 2027
            </div>
            <h2
              id="waitlist-title"
              className="text-2xl sm:text-[32px] font-semibold tracking-[-0.025em] leading-[1.15] text-white text-balance"
            >
              Garanta o desconto do primeiro mês
            </h2>
            <p className="text-sm sm:text-base text-white/65 leading-relaxed mt-3">
              A Lojário será lançada em <strong className="text-white">janeiro de 2027</strong>.
              Entre na lista de espera e garanta a condição especial de lançamento:
              o primeiro mês com desconto — Essencial por R$ 49,90, Pro por R$ 79,90
              ou Intelligence por R$ 189,90. Sem pagar nada agora.
            </p>

            <form
              name="lista-espera"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="mt-6 space-y-4"
            >
              <input type="hidden" name="form-name" value="lista-espera" />
              {/* Honeypot anti-spam: humanos não veem nem preenchem */}
              <p className="hidden" aria-hidden="true">
                <label>
                  Não preencha este campo: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                </label>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="waitlist-nome" className={labelClass}>
                    Seu nome
                  </label>
                  <input
                    ref={firstFieldRef}
                    id="waitlist-nome"
                    name="nome"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Como podemos te chamar?"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="waitlist-loja" className={labelClass}>
                    Nome da loja
                  </label>
                  <input
                    id="waitlist-loja"
                    name="loja"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder="Nome da sua loja"
                    value={loja}
                    onChange={(e) => setLoja(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="waitlist-email" className={labelClass}>
                  E-mail
                </label>
                <input
                  id="waitlist-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="voce@sualoja.com.br"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="waitlist-whatsapp" className={labelClass}>
                    WhatsApp (com DDD)
                  </label>
                  <input
                    id="waitlist-whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder="(11) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => {
                      setWhatsapp(maskWhatsApp(e.target.value));
                      setWhatsappError(false);
                    }}
                    aria-invalid={whatsappError}
                    className={`${inputClass} ${whatsappError ? 'border-red-400/70' : ''}`}
                  />
                  {whatsappError && (
                    <p className="text-xs text-red-400 mt-1.5">
                      Confira o WhatsApp: precisa ter DDD + número.
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="waitlist-cidade" className={labelClass}>
                    Cidade/UF <span className="text-white/35 font-normal">(opcional)</span>
                  </label>
                  <input
                    id="waitlist-cidade"
                    name="cidade-uf"
                    type="text"
                    autoComplete="address-level2"
                    placeholder="Ex.: Resende/RJ"
                    value={cidadeUf}
                    onChange={(e) => setCidadeUf(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="waitlist-plano" className={labelClass}>
                  Plano de interesse
                </label>
                <select
                  id="waitlist-plano"
                  name="plano"
                  value={plano}
                  onChange={(e) => setPlano(e.target.value as WaitlistPlan)}
                  className={`${inputClass} appearance-none [&>option]:bg-[#0F1115]`}
                >
                  {PLAN_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-white/55 leading-relaxed cursor-pointer">
                <input
                  type="checkbox"
                  name="consentimento"
                  value="sim"
                  required
                  checked={consentimento}
                  onChange={(e) => setConsentimento(e.target.checked)}
                  className="mt-0.5 w-4 h-4 shrink-0 accent-[#087CFF]"
                />
                <span>
                  Autorizo a Lojário a entrar em contato comigo por e-mail e WhatsApp
                  sobre o lançamento e a promoção especial, e a enviar e-mails de
                  marketing. Posso cancelar quando quiser.
                </span>
              </label>

              {status === 'error' && (
                <p role="alert" className="text-sm text-red-400 bg-red-400/[0.08] border border-red-400/25 rounded-xl px-4 py-3">
                  Não conseguimos enviar agora. Confira sua conexão e tente de novo —
                  seu desconto continua reservado para quem está na lista.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-primary w-full py-4 px-6 rounded-xl bg-[#087CFF] hover:bg-[#2B92FF] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base transition-all duration-200 shadow-[0_12px_28px_-6px_rgba(8,124,255,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(8,124,255,0.6)] active:scale-[0.99] flex items-center justify-center gap-2"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Garantindo sua vaga...
                  </>
                ) : status === 'error' ? (
                  'Tentar de novo'
                ) : (
                  'Garantir meu desconto'
                )}
              </button>
              <p className="text-xs text-white/45 text-center leading-relaxed">
                Sem cobrança agora. Você só paga quando a Lojário lançar e ativar sua
                loja — e pode sair da lista quando quiser.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
