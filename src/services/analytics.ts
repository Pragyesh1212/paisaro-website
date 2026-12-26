type Consent = 'accepted' | 'rejected';
type AnalyticsEvent = 'generate_lead' | 'calculator_used' | 'calculator_reset' | 'calculator_preset_selected';
type Gtag = (...args: unknown[]) => void;
const id = String(import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim();
export const analyticsAvailable = /^G-[A-Z0-9]+$/.test(id) && location.hostname === 'paisaro.co.in' && !/^\/admin(?:\/|$)/.test(location.pathname);
const key = 'paisaro.analytics-consent.v1';
const w = window as Window & { dataLayer?: unknown[]; gtag?: Gtag };
const flags = window as unknown as Record<string, unknown>;
let started = false;
let calculatorUsed = false;
export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(key);
    return value === 'accepted' || value === 'rejected' ? value : null;
  } catch { return null; }
}
let consent = getConsent();
export function startAnalytics() {
  if (!analyticsAvailable || consent !== 'accepted' || started) return;
  started = true;
  flags['ga-disable-' + id] = false;
  w.dataLayer = w.dataLayer ?? [];
  w.gtag = function () { w.dataLayer?.push(arguments); };
  const path = ['/privacy', '/terms'].includes(location.pathname) ? location.pathname : '/';
  const context = { page_location: location.origin + path, page_referrer: '', page_title: path === '/privacy' ? 'Privacy Policy' : path === '/terms' ? 'Terms of Use' : 'Paisaro' };
  w.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  w.gtag('js', new Date());
  w.gtag('config', id, { ...context, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  w.gtag('event', 'page_view', context);
  const script = document.createElement('script');
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(script);
}
export function saveConsent(value: Consent) {
  consent = value;
  try { localStorage.setItem(key, value); } catch { /* preference remains in memory */ }
  if (value === 'accepted') {
    if (started) {
      flags['ga-disable-' + id] = false;
      w.gtag?.('consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    } else {
      startAnalytics();
    }
    return;
  }
  flags['ga-disable-' + id] = true;
  if (started) w.gtag?.('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0]?.trim();
    if (name && /^_ga(?:_|$)/.test(name)) {
      for (const domain of ['', '; domain=' + location.hostname, '; domain=.' + location.hostname]) {
        document.cookie = name + '=; Max-Age=0; path=/' + domain;
      }
    }
  }
}
export function trackEvent(event: AnalyticsEvent) {
  if (!started || consent !== 'accepted') return;
  try { w.gtag?.('event', event, { send_to: id }); } catch { /* analytics must not interrupt the product */ }
}
export function trackCalculatorUse() {
  if (calculatorUsed || !started || consent !== 'accepted') return;
  calculatorUsed = true;
  trackEvent('calculator_used');
}
export function openCookiePreferences() {
  window.dispatchEvent(new Event('paisaro:cookie-preferences'));
}
