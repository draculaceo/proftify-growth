import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLocale } from '@/i18n/locale';

type P = { x: number; y: number; z: number; r: number; ph: number; sp: number; hub?: boolean };

/** Orbital lattice of intelligence: nodes on tilted rings, linked by proximity, with signal pulses travelling between hubs. */
export function HeroVisual() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const { t } = useLocale();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pts: P[] = [];
    const rings = [0.34, 0.52, 0.7, 0.88];
    rings.forEach((r, ri) => {
      const n = 10 + ri * 6;
      for (let i = 0; i < n; i++) {
        pts.push({ x: 0, y: 0, z: 0, r, ph: (i / n) * Math.PI * 2 + ri * 0.4, sp: (ri % 2 ? -1 : 1) * (0.05 + 0.02 * (3 - ri)), hub: i % 7 === 0 });
      }
    });
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const pulses: { a: number; b: number; p: number }[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const draw = (time: number) => {
      const s = time / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.5;
      const tilt = 0.42 + mouse.y * 0.08;
      const yaw = mouse.x * 0.25;

      // core
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.45);
      g.addColorStop(0, 'hsla(258,90%,70%,0.35)');
      g.addColorStop(0.5, 'hsla(220,90%,60%,0.08)');
      g.addColorStop(1, 'hsla(232,45%,5%,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R * 0.45, 0, Math.PI * 2); ctx.fill();

      // ring guides
      rings.forEach((r) => {
        ctx.strokeStyle = 'hsla(230,40%,70%,0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * r, R * r * tilt, yaw * 0.3, 0, Math.PI * 2);
        ctx.stroke();
      });

      for (const p of pts) {
        const a = p.ph + s * p.sp;
        const x3 = Math.cos(a) * p.r, z3 = Math.sin(a) * p.r;
        const xr = x3 * Math.cos(yaw * 0.3) - z3 * tilt * Math.sin(yaw * 0.3);
        const yr = x3 * Math.sin(yaw * 0.3) + z3 * tilt * Math.cos(yaw * 0.3);
        p.x = cx + xr * R; p.y = cy + yr * R; p.z = (Math.sin(a) + 1) / 2;
      }
      // links
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          const max = R * 0.24;
          if (d < max) {
            const al = (1 - d / max) * 0.35 * (0.4 + (a.z + b.z) / 2);
            ctx.strokeStyle = `hsla(${a.hub || b.hub ? 258 : 218},85%,72%,${al})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      // hubs to core
      const hubs = pts.map((p, i) => (p.hub ? i : -1)).filter((i) => i >= 0);
      for (const i of hubs) {
        const p = pts[i];
        ctx.strokeStyle = `hsla(258,90%,75%,${0.06 + p.z * 0.1})`;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      if (!reduce && Math.random() < 0.04 && pulses.length < 6) {
        pulses.push({ a: -1, b: hubs[Math.floor(Math.random() * hubs.length)], p: 0 });
      }
      for (let k = pulses.length - 1; k >= 0; k--) {
        const pu = pulses[k];
        pu.p += 0.012;
        const b = pts[pu.b];
        const x = cx + (b.x - cx) * pu.p, y = cy + (b.y - cy) * pu.p;
        ctx.fillStyle = `hsla(205,95%,78%,${1 - pu.p})`;
        ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        if (pu.p >= 1) pulses.splice(k, 1);
      }
      // nodes
      for (const p of pts) {
        const size = (p.hub ? 2.8 : 1.4) * (0.6 + p.z * 0.7);
        ctx.fillStyle = p.hub ? `hsla(258,95%,80%,${0.5 + p.z * 0.5})` : `hsla(220,60%,88%,${0.25 + p.z * 0.6})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, size, 0, Math.PI * 2); ctx.fill();
        if (p.hub) {
          ctx.strokeStyle = `hsla(258,95%,80%,${0.15 + p.z * 0.2})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, size + 5, 0, Math.PI * 2); ctx.stroke();
        }
      }
      // core node
      ctx.fillStyle = 'hsla(240,100%,97%,0.95)';
      ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'hsla(258,90%,80%,0.4)';
      ctx.beginPath(); ctx.arc(cx, cy, 12 + (reduce ? 0 : Math.sin(s * 1.6) * 3), 0, Math.PI * 2); ctx.stroke();

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    if (reduce) draw(4000);
    else raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduce]);

  const pos = ['top-[8%] start-[6%]', 'top-[18%] end-[2%]', 'bottom-[14%] start-[2%]', 'bottom-[6%] end-[10%]'];
  return (
    <div className="relative aspect-square w-full max-w-[620px] mx-auto" role="img" aria-label={t.hero.visualLabel}>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {t.hero.nodes.map((n, i) => (
        <span
          key={n}
          className={`absolute ${pos[i]} glass rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-medium tracking-wide text-foreground/80 flex items-center gap-2`}
          aria-hidden="true"
        >
          <span className={`h-1.5 w-1.5 rounded-full ${i % 2 ? 'bg-accent' : 'bg-primary'}`} />
          {n}
        </span>
      ))}
    </div>
  );
}
