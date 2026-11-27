import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Instagram, MessageCircle, Phone, Plus, Star } from 'lucide-react';
import { HeroVisual } from '@/components/hero-visual';
import { Eyebrow, Reveal, ServiceGlyph, Spotlight } from '@/components/brand';
import { EnquiryForm } from '@/components/enquiry-form';
import { INSTAGRAM_URL, PHONE_DISPLAY, useLocale, whatsappUrl } from '@/i18n/locale';
import { track } from '@/lib/analytics';

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-5 text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] text-balance">{title}</h2>
      {sub && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

function Hero() {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  const fade = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
  return (
    <section id="top" className="relative overflow-hidden pt-[120px] pb-16 md:pt-[140px] md:pb-24">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-40 start-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px] rtl:translate-x-1/2" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <motion.div {...fade(0)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              {t.hero.eyebrow}
            </span>
          </motion.div>
          <motion.h1 {...fade(0.08)} className="font-display mt-7 text-[clamp(2.5rem,6.2vw,5.2rem)] font-extrabold leading-[1.02] text-balance">
            <span className="block">{t.hero.titleA}</span>
            <span className="text-grad block">{t.hero.titleB}</span>
          </motion.h1>
          <motion.p {...fade(0.18)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">{t.hero.sub}</motion.p>
          <motion.div {...fade(0.26)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" onClick={() => track('cta_click', { location: 'hero_primary' })} data-testid="link-hero-primary" className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-[15px] font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_40px_-14px_hsl(258_90%_66%/0.8)]">
              {t.hero.primary}
              <ArrowRight className="h-4 w-4 rtl-flip transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </a>
            <a href="#services" onClick={() => track('cta_click', { location: 'hero_secondary' })} data-testid="link-hero-secondary" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 text-[15px] font-medium text-foreground transition-colors hover:border-white/30 hover:bg-white/[0.04]">
              {t.hero.secondary}
            </a>
          </motion.div>
          <motion.p {...fade(0.34)} className="mt-8 flex items-center gap-2.5 text-sm text-foreground/70">
            <Check className="h-4 w-4 text-accent" />
            {t.hero.trust}
          </motion.p>
        </div>
        <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
          <HeroVisual />
        </motion.div>
      </div>
      <div className="relative mx-auto mt-14 grid max-w-7xl gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.06] px-0 sm:grid-cols-3 mx-5 md:mx-8 xl:mx-auto">
        {t.hero.pillars.map((p, i) => (
          <div key={p} className="flex items-center gap-4 bg-background px-6 py-5">
            <span className="font-mono text-xs text-primary">0{i + 1}</span>
            <span className="text-sm font-medium text-foreground/85">{p}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Ticker() {
  const { t } = useLocale();
  const items = [...t.ticker, ...t.ticker];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]" aria-hidden="true">
      <div className="marquee flex w-max gap-12" dir="ltr">
        {items.map((x, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap text-sm text-muted-foreground">
            {x}
            <Plus className="h-3 w-3 text-primary/60" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Services() {
  const { t } = useLocale();
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead eyebrow={t.services.eyebrow} title={t.services.title} sub={t.services.sub} />
      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {t.services.items.map((s, i) => (
          <Reveal key={s.title} delay={(i % 2) * 0.08}>
            <Spotlight testId={`card-service-${i}`} className="h-full p-8 md:p-10">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <h3 className="font-display mt-3 text-2xl font-bold md:text-[28px]">{s.title}</h3>
                </div>
                <ServiceGlyph i={i} />
              </div>
              <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">{s.desc}</p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li key={p} className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[13px] text-foreground/80">{p}</li>
                ))}
              </ul>
              <a href="#contact" onClick={() => track('cta_click', { location: `service_${i}` })} data-testid={`link-service-explore-${i}`} className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground">
                {t.services.explore}
                <ArrowUpRight className="h-4 w-4 rtl-flip" />
              </a>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Philosophy() {
  const { t } = useLocale();
  return (
    <section id="approach" className="relative border-y border-white/[0.06] bg-card/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead eyebrow={t.philosophy.eyebrow} title={t.philosophy.title} />
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{t.philosophy.body}</p>
            <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-foreground">{t.philosophy.note}</p>
          </Reveal>
        </div>
        <ol className="relative">
          <span className="absolute start-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-primary via-accent/50 to-transparent" aria-hidden="true" />
          {t.philosophy.steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <li className="relative flex gap-7 pb-12 last:pb-0" data-testid={`step-${i}`}>
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/10 bg-background font-mono text-sm text-primary">{s.n}</span>
                <div className="pt-2.5">
                  <h3 className="font-display text-2xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Industries() {
  const { t } = useLocale();
  return (
    <section id="industries" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead eyebrow={t.industries.eyebrow} title={t.industries.title} sub={t.industries.sub} />
      <div className="mt-16 overflow-hidden rounded-2xl border border-white/[0.07]">
        {t.industries.items.map((it, i) => (
          <Reveal key={it.name}>
            <div className="group grid gap-6 border-b border-white/[0.06] p-7 transition-colors last:border-b-0 hover:bg-white/[0.02] md:grid-cols-[0.8fr_1fr_1fr] md:gap-10 md:p-9" data-testid={`row-industry-${i}`}>
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display text-xl font-bold transition-colors group-hover:text-primary">{it.name}</h3>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground rtl:tracking-normal">{t.industries.problem}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/75">{it.problem}</p>
              </div>
              <div className="md:border-s md:border-white/[0.06] md:ps-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent rtl:tracking-normal">{t.industries.solution}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground/90">{it.solution}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Projects registry: add new entries here as engagements complete. */
function LouSpaMock() {
  const { t } = useLocale();
  return (
    <div className="relative mx-auto w-full max-w-[300px] rounded-[2rem] border border-white/10 bg-[hsl(30_25%_92%)] p-3 shadow-[0_40px_80px_-30px_hsl(258_80%_30%/0.6)]" aria-hidden="true">
      <div className="rounded-[1.5rem] bg-[hsl(32_30%_96%)] p-5 text-[hsl(25_20%_18%)]">
        <div className="flex items-center justify-between text-[10px] tracking-[0.25em]" dir="ltr"><span className="font-semibold">LOU SPA</span><span>· · ·</span></div>
        <div className="mt-5 h-28 rounded-2xl bg-gradient-to-br from-[hsl(28_35%_78%)] via-[hsl(20_30%_70%)] to-[hsl(260_20%_62%)]" />
        <p className="mt-4 font-[Manrope] text-lg font-bold leading-tight">{t.work.mock.services}</p>
        <div className="mt-3 space-y-2">
          {[62, 48, 70].map((w, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg bg-white/70 px-3 py-2">
              <span className="h-2 rounded bg-[hsl(25_15%_70%)]" style={{ width: `${w}%` }} />
              <span className="h-2 w-6 rounded bg-[hsl(25_15%_80%)]" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[hsl(152_45%_34%)] py-2.5 text-[11px] font-semibold text-white"><MessageCircle className="h-3.5 w-3.5" />{t.work.mock.book}</div>
        <div className="mt-3 flex items-center justify-center gap-1 text-[10px] text-[hsl(25_15%_45%)]">
          {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3 w-3" />)}
          <span className="ms-1">{t.work.mock.review}</span>
        </div>
      </div>
    </div>
  );
}

function Work() {
  const { t } = useLocale();
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
      <SectionHead eyebrow={t.work.eyebrow} title={t.work.title} sub={t.work.sub} />
      <div className="mt-16 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <article className="relative h-full overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-card via-card to-primary/10" data-testid="card-project-lou-spa">
            <div className="grid items-center gap-10 p-8 md:grid-cols-[1.1fr_1fr] md:p-12">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-xs font-semibold text-amber-200" data-testid="badge-demo">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />{t.work.demoBadge}
                </span>
                <p className="mt-6 text-sm text-muted-foreground">{t.work.louSector}</p>
                <h3 className="font-display mt-1 text-4xl font-extrabold" dir="ltr" style={{ textAlign: 'start' }}>{t.work.louTitle}</h3>
                <p className="mt-4 leading-relaxed text-foreground/80">{t.work.louDesc}</p>
                <p className="mt-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground rtl:tracking-normal">{t.work.scopeLabel}</p>
                <ul className="mt-3 space-y-2">
                  {t.work.louScope.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-foreground/85"><Check className="h-3.5 w-3.5 text-primary" />{s}</li>
                  ))}
                </ul>
                <p className="mt-7 border-s-2 border-amber-300/40 ps-3 text-xs leading-relaxed text-muted-foreground">{t.work.demoNote}</p>
              </div>
              <LouSpaMock />
            </div>
          </article>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col justify-between rounded-3xl border border-dashed border-white/15 p-8 md:p-10" data-testid="card-project-next">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-full border border-white/10"><Plus className="h-5 w-5 text-primary" /></span>
              <h3 className="font-display mt-6 text-2xl font-bold">{t.work.nextTitle}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{t.work.nextDesc}</p>
            </div>
            <a href="#contact" onClick={() => track('cta_click', { location: 'work_next' })} data-testid="link-work-next" className="mt-10 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-foreground">
              {t.work.nextCta}<ArrowRight className="h-4 w-4 rtl-flip" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Why() {
  const { t } = useLocale();
  return (
    <section id="why" className="border-t border-white/[0.06] bg-card/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHead eyebrow={t.why.eyebrow} title={t.why.title} />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-6">
          {t.why.items.map((w, i) => (
            <div key={w.title} className={`group bg-background p-8 transition-colors hover:bg-card md:p-10 ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`} data-testid={`card-why-${i}`}>
              <Reveal delay={i * 0.05}>
                <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="font-display mt-4 text-xl font-bold md:text-[22px]">{w.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{w.desc}</p>
                <span className="mt-6 block h-px w-10 bg-primary/60 transition-all duration-500 group-hover:w-20" />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const { t } = useLocale();
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[420px] max-w-4xl -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
      <Reveal className="relative mx-auto max-w-4xl px-5 text-center md:px-8">
        <h2 className="font-display text-[clamp(2.2rem,5.6vw,4.6rem)] font-extrabold leading-[1.04] text-balance">{t.final.title}</h2>
        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground">{t.final.sub}</p>
        <div className="mt-11 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="#contact" onClick={() => track('cta_click', { location: 'final_primary' })} data-testid="link-final-primary" className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-[15px] font-semibold text-background transition-transform hover:-translate-y-0.5">
            {t.final.primary}<ArrowRight className="h-4 w-4 rtl-flip" />
          </a>
          <a href={whatsappUrl(t.float.message)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'final' })} data-testid="link-final-whatsapp" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 text-[15px] font-medium transition-colors hover:bg-white/[0.04]">
            <MessageCircle className="h-4 w-4" />{t.final.secondary}
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  const { t } = useLocale();
  const c = t.contact;
  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-36">
      <div className="grid overflow-hidden rounded-3xl border border-white/[0.08] bg-card/60 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative border-b border-white/[0.06] p-8 md:p-12 lg:border-b-0 lg:border-e">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 className="font-display mt-5 text-4xl font-bold leading-tight md:text-5xl">{c.title}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">{c.sub}</p>
          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground rtl:tracking-normal">{c.expect}</p>
          <ol className="mt-4 space-y-3">
            {c.expectSteps.map((s, i) => (
              <li key={s} className="flex gap-3 text-sm text-foreground/85"><span className="font-mono text-xs text-primary pt-0.5">0{i + 1}</span>{s}</li>
            ))}
          </ol>
          <p className="mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground rtl:tracking-normal">{c.direct}</p>
          <div className="mt-4 space-y-2">
            <a href={whatsappUrl(t.float.message)} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp_click', { location: 'contact' })} className="flex items-center justify-between rounded-xl border border-white/[0.08] px-4 py-3.5 text-sm transition-colors hover:border-primary/40" data-testid="link-contact-whatsapp">
              <span className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-primary" />{c.whatsapp}</span>
              <span dir="ltr" className="text-muted-foreground">{PHONE_DISPLAY}</span>
            </a>
            <a href="tel:+212680375613" className="flex items-center justify-between rounded-xl border border-white/[0.08] px-4 py-3.5 text-sm transition-colors hover:border-primary/40" data-testid="link-contact-phone">
              <span className="flex items-center gap-3"><Phone className="h-4 w-4 text-primary" />{c.phone}</span>
              <span dir="ltr" className="text-muted-foreground">{PHONE_DISPLAY}</span>
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => track('instagram_click', { location: 'contact' })} className="flex items-center justify-between rounded-xl border border-white/[0.08] px-4 py-3.5 text-sm transition-colors hover:border-primary/40" data-testid="link-contact-instagram">
              <span className="flex items-center gap-3"><Instagram className="h-4 w-4 text-primary" />{c.instagram}</span>
              <span dir="ltr" className="text-muted-foreground">@proftify_growth</span>
            </a>
          </div>
        </div>
        <div className="relative p-8 md:p-12">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    const h = window.location.hash;
    if (h) requestAnimationFrame(() => document.getElementById(h.slice(1))?.scrollIntoView());
  }, []);
  return (
    <>
      <Hero />
      <Ticker />
      <Services />
      <Philosophy />
      <Industries />
      <Work />
      <Why />
      <FinalCta />
      <Contact />
    </>
  );
}
