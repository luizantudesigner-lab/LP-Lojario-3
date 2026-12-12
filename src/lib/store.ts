export const panel = 'https://painel.lojario.com/';
export const contact = 'contato@lojario.com.br';
export const money = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const env = import.meta.env ?? {};

export const allowance =
  env.VITE_ESSENCIAL_IA?.trim() ||
  'Franquia mensal de IA em definição. Confirme o limite com a equipe antes de contratar.';
export const plans = [
  {
    id: 'essencial',
    name: 'Essencial',
    first: 49.9,
    regular: 129.9,
    ai: allowance,
    url: env.VITE_CHECKOUT_ESSENCIAL,
  },
  {
    id: 'ilimitado',
    name: 'Ilimitado',
    first: 79.9,
    regular: 199.9,
    ai: 'Uso de IA sem limite de perguntas e análises.',
    url: env.VITE_CHECKOUT_ILIMITADO,
  },
] as const;

export type Plan = (typeof plans)[number];

export function checkout(url?: string) {
  if (!url) return;
  try {
    const target = new URL(url);
    if (target.protocol === 'https:' && !target.username && !target.password) return target.href;
  } catch {
    /* Use the contact option if the URL is invalid. */
  }
}

export function inquiry(plan: Plan) {
  const subject = 'Interesse no plano ' + plan.name;
  const message =
    'Olá! Tenho interesse no plano ' +
    plan.name +
    ' da Lojario, por ' +
    money(plan.first) +
    ' no primeiro mês e ' +
    money(plan.regular) +
    '/mês depois. ' +
    (plan.id === 'essencial' ? 'Qual é a franquia de IA e o que acontece quando ela acaba? ' : '') +
    'Como posso contratar?';
  return (
    'mailto:' +
    contact +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(message)
  );
}

export function estimate(hours: number, rate: number, percent: number, monthly: number) {
  const savedHours = (((hours * 52) / 12) * percent) / 100;
  const gross = Math.round(savedHours * rate * 100) / 100;
  return { savedHours, gross, net: Math.round((gross - monthly) * 100) / 100 };
}
