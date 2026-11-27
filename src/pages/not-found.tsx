import { Link } from 'wouter';
import { ArrowLeft } from 'lucide-react';
import { useLocale } from '@/i18n/locale';

export default function NotFound() {
  const { t, locale } = useLocale();
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
      <span className="font-display pointer-events-none absolute end-[-4vw] top-1/2 -translate-y-1/2 select-none text-[38vw] font-extrabold leading-none text-white/[0.025]" aria-hidden="true" dir="ltr">404</span>
      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <p className="font-mono text-sm text-primary" data-testid="text-404-code">{t.notFound.code}</p>
        <h1 className="font-display mt-5 max-w-2xl text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold leading-[1.04]">{t.notFound.title}</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">{t.notFound.body}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href={`/${locale}/`} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground" data-testid="link-404-home">
            <ArrowLeft className="h-4 w-4 rtl-flip" />{t.notFound.home}
          </Link>
          <Link href={`/${locale}/#contact`} className="inline-flex items-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium hover:bg-white/[0.04]" data-testid="link-404-contact">
            {t.notFound.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
