import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Instagram, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { Logo } from '@/components/brand';
import { INSTAGRAM_URL, PHONE_DISPLAY, useLocale, whatsappUrl } from '@/i18n/locale';
import { LOCALES, type Locale } from '@/i18n/translations';
import { track } from '@/lib/analytics';

const SECTIONS = ['services', 'approach', 'industries', 'work', 'why'] as const;

function LanguageSwitcher({ onDone }: { onDone?: () => void }) {
  const { locale, t } = useLocale();
  const [location, navigate] = useLocation();
  const switchTo = (l: Locale) => {
    if (l === locale) return;
    const rest = location.replace(/^\/(en|fr|ar)(?=\/|$)/, '');
    const hash = window.location.hash;
    track('language_switch', { from: locale, to: l });
    navigate(`/${l}${rest || '/'}${hash}`);
    onDone?.();
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'auto' }));
    }
  };
  return (
    <div role="group" aria-label={t.nav.language} className="relative flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5" dir="ltr">
      {LOCALES.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          onClick={() => switchTo(l)}
          aria-pressed={l === locale}
          data-testid={`button-lang-${l}`}
          className={`relative z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-colors ${l === locale ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
        >
          {l === locale && <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'border-b border-white/[0.06] glass' : 'border-b border-transparent'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 rounded bg-primary px-3 py-2 text-sm text-primary-foreground">{t.nav.skip}</a>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <a href="#top" aria-label="PROFTIFY" data-testid="link-logo"><Logo /></a>
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {SECTIONS.map((s) => (
            <a key={s} href={`#${s}`} data-testid={`link-nav-${s}`} className="rounded-full px-3.5 py-2 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground hover:bg-white/[0.04]">
              {t.nav[s]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <a
            href="#contact"
            onClick={() => track('cta_click', { location: 'header' })}
            data-testid="link-header-cta"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[13px] font-semibold text-background transition-transform hover:-translate-y-px"
          >
            {t.nav.cta}
          </a>
          <button type="button" onClick={() => setOpen(true)} aria-label={t.nav.menu} data-testid="button-menu" className="lg:hidden rounded-full border border-white/10 p-2.5">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex min-h-[100dvh] flex-col bg-background/98 px-6 pb-8"
            role="dialog"
            aria-modal="true"
          >
            <div className="flex h-[72px] items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} aria-label={t.nav.close} data-testid="button-menu-close" className="rounded-full border border-white/10 p-2.5"><X className="h-4 w-4" /></button>
            </div>
            <nav className="mt-8 flex flex-col">
              {[...SECTIONS, 'contact' as const].map((s, i) => (
                <motion.a
                  key={s}
                  href={`#${s}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="font-display border-b border-white/[0.06] py-4 text-2xl font-semibold"
                  data-testid={`link-mobile-${s}`}
                >
                  {t.nav[s]}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex items-center justify-between gap-4">
              <LanguageSwitcher onDone={() => setOpen(false)} />
              <a href="#contact" onClick={() => setOpen(false)} className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground" data-testid="link-mobile-cta">{t.nav.cta}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="relative border-t border-white/[0.06] pt-20 pb-10">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 font-display text-lg text-foreground/90">{t.brand.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.footer.desc}</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground rtl:tracking-normal">{t.footer.explore}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {[...SECTIONS, 'contact' as const].map((s) => (
              <li key={s}><a href={`#${s}`} className="text-foreground/80 hover:text-foreground" data-testid={`link-footer-${s}`}>{t.nav[s]}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground rtl:tracking-normal">{t.footer.contact}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={whatsappUrl(t.float.message)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'footer' })} className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground" data-testid="link-footer-whatsapp">
                <MessageCircle className="h-4 w-4 text-primary" /> {t.contact.whatsapp}
              </a>
            </li>
            <li>
              <a href="tel:+212680375613" className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground" data-testid="link-footer-phone">
                <Phone className="h-4 w-4 text-primary" /> <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('instagram_click', { location: 'footer' })} className="inline-flex items-center gap-2 text-foreground/80 hover:text-foreground" data-testid="link-footer-instagram">
                <Instagram className="h-4 w-4 text-primary" /> <span dir="ltr">@proftify_growth</span> <ArrowUpRight className="h-3 w-3 rtl-flip" />
              </a>
            </li>
            <li className="text-muted-foreground" dir="ltr">proftify.com</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] px-5 pt-8 text-xs text-muted-foreground md:px-8">
        <p>© {new Date().getFullYear()} PROFTIFY. {t.footer.rights}</p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-foreground" data-testid="link-back-top">{t.footer.top} <ArrowUp className="h-3 w-3" /></a>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  const { t } = useLocale();
  return (
    <a
      href={whatsappUrl(t.float.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.float.whatsapp}
      title={t.float.whatsapp}
      onClick={() => track('whatsapp_click', { location: 'floating' })}
      data-testid="link-whatsapp-float"
      className="group fixed bottom-5 end-5 z-40 flex items-center gap-2 rounded-full border border-white/10 bg-[hsl(152_55%_38%)] p-3.5 text-white shadow-[0_10px_30px_-10px_hsl(152_60%_30%/0.7)] transition-transform hover:-translate-y-0.5 md:bottom-8 md:end-8"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium transition-all duration-500 group-hover:max-w-[240px] group-hover:pe-1 md:inline">{t.float.whatsapp}</span>
    </a>
  );
}
