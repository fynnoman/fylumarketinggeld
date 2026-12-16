'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { useCan3D } from '@/components/three/useCan3D';
import { trackEvent } from '@/lib/track';

const GlassSystemScene = dynamic(() => import('@/components/three/GlassSystemScene'), {
  ssr: false,
});

const stages = [
  {
    no: '01',
    title: 'Marke.',
    text: 'Positionierung, Naming, Logo und Corporate Design. Die Grundlage, auf der alles andere aufbaut.',
  },
  {
    no: '02',
    title: 'Website.',
    text: 'Design, Entwicklung und Technik aus einer Hand. Ein Auftritt, den man wiedererkennt.',
  },
  {
    no: '03',
    title: 'Wachstum.',
    text: 'SEO, GEO und SEA als System, nicht als getrennte Kanäle. Sichtbar dort, wo eure Kunden suchen.',
  },
];

function Stage({
  progress,
  index,
  data,
}: {
  progress: MotionValue<number>;
  index: number;
  data: (typeof stages)[number];
}) {
  // gleiche Taktung wie die 3D-Szene: stage = clamp(p*1.25-0.1)*2
  // Bewusst als Funktion gerechnet (kein Scroll-Timeline-Offload), damit die Stufen exakt sitzen.
  const local = useTransform(progress, (p) => {
    const stage = Math.min(1, Math.max(0, p * 1.25 - 0.1)) * 2;
    let d = stage - index; // <0 kommt noch, >0 ist vorbei
    if (index === 0) d = Math.max(0, d);
    if (index === stages.length - 1) d = Math.min(0, d);
    return d;
  });
  const opacity = useTransform(local, (d) => Math.max(0, 1 - Math.max(0, Math.abs(d) - 0.18) * 2.6));
  const y = useTransform(local, (d) => -d * 70);
  const filter = useTransform(local, (d) => `blur(${Math.min(14, Math.max(0, Math.abs(d) - 0.18) * 30)}px)`);

  return (
    <motion.div style={{ opacity, y, filter }} className="absolute inset-x-0 bottom-0 md:bottom-auto md:top-1/2 md:-translate-y-1/2">
      <div className="flex items-baseline gap-3 mb-5">
        <span className="font-display italic text-cyan-300 text-2xl leading-none">{data.no}</span>
        <span className="h-px w-10 bg-white/25" />
      </div>
      <h3 className="text-[16vw] sm:text-[12vw] md:text-[8.5vw] lg:text-[7.4rem] font-semibold leading-[0.88] tracking-[-0.05em] text-white">
        {data.title.slice(0, -1)}
        <span className="text-cyan-300">.</span>
      </h3>
      <p className="mt-6 max-w-md text-base md:text-lg text-stone-300 leading-relaxed">{data.text}</p>
    </motion.div>
  );
}

function Fallback() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[760px] max-h-[760px] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(165,243,252,0.55),rgba(14,116,144,0.25)_45%,transparent_70%)] blur-2xl" />
    </div>
  );
}

export default function SystemSection3D() {
  const ref = useRef<HTMLElement>(null);
  const can3D = useCan3D();
  const [active, setActive] = useState(false);
  const [mobile, setMobile] = useState(false);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const set = () => setMobile(mq.matches);
    set();
    mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Marke, Website, Wachstum"
      className="relative h-[340vh] bg-[var(--ink)] text-white"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden isolate">
        <div className="absolute inset-0 -z-10">
          {can3D ? (
            <GlassSystemScene progress={scrollYProgress} active={active} mobile={mobile} />
          ) : (
            <Fallback />
          )}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(90deg,rgba(12,14,16,0.85)_0%,rgba(12,14,16,0.35)_45%,transparent_70%)] max-md:bg-[linear-gradient(0deg,rgba(12,14,16,0.92)_0%,rgba(12,14,16,0.4)_45%,transparent_70%)]" />
          <div className="aurora-grain" style={{ opacity: 0.22 }} />
        </div>

        {/* Rahmen wie im Hero */}
        <div aria-hidden className="pointer-events-none absolute inset-4 md:inset-8 border border-white/[0.07]" />

        <div className="relative h-full max-w-7xl mx-auto px-8 md:px-14 flex flex-col">
          <div className="pt-28 md:pt-20 flex items-center justify-between">
            <div className="flex items-baseline gap-3">
              <span className="text-[11px] uppercase tracking-[0.32em] text-stone-400 font-medium">
                Das System
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-4 text-[10px] font-medium tracking-[0.34em] uppercase text-stone-400/80">
              <span>Marke</span>
              <span className="h-px w-6 bg-stone-500/60" />
              <span>Website</span>
              <span className="h-px w-6 bg-stone-500/60" />
              <span>Wachstum</span>
            </div>
          </div>

          <div className="relative flex-1 md:max-w-[46%] mb-28 md:mb-0">
            {stages.map((s, i) => (
              <Stage key={s.no} progress={scrollYProgress} index={i} data={s} />
            ))}
          </div>

          <div className="pb-12 md:pb-16 flex items-center gap-6">
            <div className="relative h-px flex-1 max-w-xs bg-white/15 overflow-hidden">
              <motion.div style={{ width: bar }} className="absolute inset-y-0 left-0 bg-cyan-300" />
            </div>
            <a
              href="/buchen"
              onClick={() =>
                trackEvent('cta_click', { location: 'system_3d', label: 'projekt_anfragen', destination: '/buchen' })
              }
              className="group inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.24em] uppercase text-stone-200 hover:text-white transition-colors"
            >
              <span className="border-b border-white/30 pb-1 group-hover:border-white/80 transition-colors">
                Projekt anfragen
              </span>
              <span className="text-cyan-300 transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
