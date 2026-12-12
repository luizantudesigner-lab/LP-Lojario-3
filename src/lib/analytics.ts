// Only public IDs and named interactions. Never include demo fields or contact details.
const ga = import.meta.env.VITE_GA_ID?.trim();
const pixel = import.meta.env.VITE_META_PIXEL_ID?.trim();
const hasGA = /^G-[A-Z0-9]+$/.test(ga);
const hasPixel = /^\d+$/.test(pixel);
const key = 'lojario.measure.v1';
export const configured = hasGA || hasPixel;

type Pixel = ((...args: unknown[]) => void) & {
  queue: unknown[][];
  version: string;
  loaded: boolean;
  push: Pixel;
  callMethod?: (...args: unknown[]) => void;
};
declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

export function preference() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function load(src: string) {
  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  document.head.appendChild(script);
}
function gtag(..._args: unknown[]) {
  (window.dataLayer ??= []).push(arguments);
}
let active = false;
export function startAnalytics() {
  if (active || !configured || preference() !== 'yes') return;
  active = true;
  if (hasGA) {
    gtag('js', new Date());
    gtag('config', ga);
    load('https://www.googletagmanager.com/gtag/js?id=' + ga);
  }
  if (hasPixel) {
    const fbq: Pixel = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue.push(args);
    } as Pixel;
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = window._fbq = fbq;
    fbq('init', pixel);
    fbq('track', 'PageView');
    load('https://connect.facebook.net/en_US/fbevents.js');
  }
}

export function choose(allow: boolean) {
  try {
    localStorage.setItem(key, allow ? 'yes' : 'no');
  } catch {
    return false;
  }
  if (allow) startAnalytics();
  if (!allow && active) {
    window.fbq?.('consent', 'revoke');
    active = false;
    location.reload();
  }
  return true;
}

export function track(
  event: 'view_plans' | 'open_demo' | 'demo_sale' | 'select_plan' | 'contact_click' | 'checkout_click',
  item?: string,
) {
  if (!active) return;
  const params = item ? { item } : {};
  if (hasGA) gtag('event', event, params);
  window.fbq?.('trackCustom', event, params);
}
