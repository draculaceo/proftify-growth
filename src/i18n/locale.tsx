import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { dictionaries, LOCALES, type Dict, type Locale } from './translations';

export const STORAGE_KEY = 'proftify.locale';
export const WHATSAPP_NUMBER = '212680375613';
export const PHONE_DISPLAY = '+212 680-375613';
export const INSTAGRAM_URL = 'https://www.instagram.com/proftify_growth/';
export const SITE_URL = 'https://proftify.com';

export function isLocale(v: unknown): v is Locale {
  return typeof v === 'string' && (LOCALES as readonly string[]).includes(v);
}

export function getStoredLocale(): Locale | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isLocale(v) ? v : null;
  } catch {
    return null;
  }
}

export function detectLocale(): Locale {
  const stored = getStoredLocale();
  if (stored) return stored;
  return 'en';
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

type Ctx = { locale: Locale; t: Dict; dir: 'ltr' | 'rtl' };
const LocaleContext = createContext<Ctx | null>(null);

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' };

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setLink(rel: string, href: string, hreflang?: string) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(sel);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function LocaleProvider({ locale, children, notFound }: { locale: Locale; children: ReactNode; notFound?: boolean }) {
  const t = dictionaries[locale];
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* storage unavailable */
    }
    document.title = notFound ? t.meta.notFoundTitle : t.meta.title;
    setMeta('name', 'description', t.meta.description);
    setMeta('property', 'og:title', t.meta.title);
    setMeta('property', 'og:description', t.meta.description);
    setMeta('property', 'og:locale', OG_LOCALE[locale]);
    setMeta('property', 'og:url', `${SITE_URL}/${locale}/`);
    setMeta('name', 'twitter:title', t.meta.title);
    setMeta('name', 'twitter:description', t.meta.description);
    setMeta('name', 'robots', notFound ? 'noindex, follow' : 'index, follow');
    setLink('canonical', `${SITE_URL}/${locale}/`);
    LOCALES.forEach((l) => setLink('alternate', `${SITE_URL}/${l}/`, l));
    setLink('alternate', `${SITE_URL}/en/`, 'x-default');
  }, [locale, dir, t, notFound]);

  return <LocaleContext.Provider value={{ locale, t, dir }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}
