'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

/**
 * Das Foto oeffnet sich beim Scrollen von einem kleinen Ausschnitt zur ganzen Flaeche,
 * waehrend "Persoenlich." und "Direkt." auseinanderfahren.
 */
export default function HomeOpen() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const clip = useTransform(p, (v) => {
    const t = Math.min(1, Math.max(0, v / 0.7));
    const e = 1 - Math.pow(1 - t, 3);
    const y = 24 * (1 - e);
    const x = 34 * (1 - e);
    return `inset(${y}% ${x}% ${y}% ${x}%)`;
  });
  const scale = useTransform(p, (v) => 1.25 - Math.min(1, v / 0.7) * 0.25);
  const left = useTransform(p, (v) => `${-Math.min(1, v / 0.6) * 70}vw`);
  const right = useTransform(p, (v) => `${Math.min(1, v / 0.6) * 70}vw`);
  const capOpacity = useTransform(p, (v) => Math.min(1, Math.max(0, (v - 0.62) / 0.18)));
  const capY = useTransform(p, (v) => 24 * (1 - Math.min(1, Math.max(0, (v - 0.62) / 0.18))));

  return (
    <section ref={ref} className="fy-open" aria-labelledby="fy-open-title">
      <div className="fy-open__stage">
        <motion.div className="fy-open__pic" style={{ clipPath: clip }}>
          <motion.div style={{ scale }} className="fy-open__img">
            <Image
              src="/hero-fylu.png"
              alt="Fynn Schulz bei der Arbeit im Büro"
              fill
              sizes="100vw"
              style={{ objectPosition: '62% 45%' }}
            />
          </motion.div>
          <div className="fy-open__scrim" />
        </motion.div>

        <h2 id="fy-open-title" className="fy-open__words">
          <motion.span style={{ x: left }}>Persönlich.</motion.span>
          <motion.span style={{ x: right }}>Direkt.</motion.span>
        </h2>

        <motion.p className="fy-open__cap" style={{ opacity: capOpacity, y: capY }}>
          Fynn Schulz führt jedes Projekt selbst, vom ersten Gespräch über Design und Code bis zur
          Sichtbarkeit bei Google.
        </motion.p>
      </div>
    </section>
  );
}
