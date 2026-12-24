// A oferta segue src/billing/plans.mjs no painel. Valores em centavos.
// O checkout valida a oferta e o desconto. A URL só identifica o plano.
const offers = {
  essencial: { name: 'Essencial', first: 4990, monthly: 8990 },
  pro: { name: 'Pro', first: 7990, monthly: 14990 },
  intelligence: { name: 'Intelligence', first: 18990, monthly: 29990 },
} as const;

export type PlanId = keyof typeof offers;
export const panelUrl = 'https://painel.lojario.com/';
export const dailyLimits = { store: 6, service: 60 } as const;

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export function planDetails(id: PlanId) {
  const offer = offers[id];
  const checkout = new URL('checkout', panelUrl);
  checkout.searchParams.set('plano', id);
  return {
    name: offer.name,
    first: currency.format(offer.first / 100),
    monthly: currency.format(offer.monthly / 100),
    url: checkout.href,
  };
}

export const essential = planDetails('essencial');
export const pro = planDetails('pro');
export const intelligence = planDetails('intelligence');
