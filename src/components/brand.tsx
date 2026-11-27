import { useRef, useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} dir="ltr">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="hsl(258 90% 72%)" />
            <stop offset="1" stopColor="hsl(214 90% 62%)" />
          </linearGradient>
        </defs>
        <path d="M6 26V6h11a7 7 0 0 1 0 14h-6" fill="none" stroke="url(#lg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="11" cy="26" r="2.4" fill="hsl(228 30% 96%)" />
        <path d="M20 26l6-6" stroke="hsl(214 90% 62%)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="font-[Manrope] text-[17px] font-extrabold tracking-[0.18em] text-foreground">PROFTIFY</span>
    </span>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary/90 rtl:tracking-normal">
      <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent rtl:bg-gradient-to-l" />
      {children}
    </p>
  );
}

/** Spotlight card: a soft radial follows the cursor. */
export function Spotlight({ children, className = '', testId }: { children: ReactNode; className?: string; testId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -400, y: -400 });
  return (
    <div
      ref={ref}
      data-testid={testId}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={() => setPos({ x: -400, y: -400 })}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-card/70 transition-colors duration-500 hover:border-primary/30 ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, hsl(258 90% 66% / 0.10), transparent 60%)` }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

const glyphs = [
  // AI & Automation: neural mesh
  <g key="0">
    {[[20, 30], [20, 60], [20, 90], [60, 20], [60, 50], [60, 80], [60, 100], [100, 45], [100, 75]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={i > 6 ? 5 : 3} className={i > 6 ? 'fill-primary' : 'fill-foreground/60'} />
    ))}
    {[[20, 30, 60, 20], [20, 30, 60, 50], [20, 60, 60, 50], [20, 60, 60, 80], [20, 90, 60, 80], [20, 90, 60, 100], [60, 20, 100, 45], [60, 50, 100, 45], [60, 50, 100, 75], [60, 80, 100, 75], [60, 100, 100, 75]].map(([a, b, c, d], i) => (
      <line key={i} x1={a} y1={b} x2={c} y2={d} className="stroke-primary/40" strokeWidth="1" />
    ))}
  </g>,
  // Growth: rising stepped curve
  <g key="1">
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={12 + i * 20} y={100 - (i + 1) * 16} width="12" height={(i + 1) * 16} rx="2" className={i === 4 ? 'fill-accent' : 'fill-foreground/15'} />
    ))}
    <path d="M10 92 C40 88, 60 60, 112 18" fill="none" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 4" />
  </g>,
  // Creative: overlapping circles
  <g key="2" fill="none" strokeWidth="1.3">
    <circle cx="48" cy="52" r="30" className="stroke-primary/70" />
    <circle cx="74" cy="52" r="30" className="stroke-accent/70" />
    <circle cx="61" cy="76" r="30" className="stroke-foreground/30" />
    <circle cx="61" cy="60" r="4" className="fill-foreground stroke-none" />
  </g>,
  // Digital transformation: layered planes
  <g key="3" fill="none" strokeWidth="1.3">
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M60 ${30 + i * 22} L105 ${50 + i * 22} L60 ${70 + i * 22} L15 ${50 + i * 22} Z`} className={i === 0 ? 'stroke-primary fill-primary/10' : 'stroke-foreground/25'} />
    ))}
  </g>,
];

export function ServiceGlyph({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 120 120" className="h-24 w-24 transition-transform duration-700 group-hover:scale-105" aria-hidden="true">
      {glyphs[i]}
    </svg>
  );
}
