'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { references } from '@/lib/references';

/** Bildverhaeltnisse (Breite / Hoehe). */
const ratio: Record<string, number> = {
  '/kc3.jpg': 1200 / 1600,
  '/sportcenter-kenn-hero.png': 2940 / 1666,
  '/kaeltebus.jpg': 4032 / 3024,
  '/kaeltebus-hero.jpg': 1600 / 907,
  '/milana.jpeg': 2624 / 3936,
  '/galabau-eifler.jpeg': 1200 / 1599,
  '/PB.jpg': 1600 / 900,
  '/salif-hero.png': 2940 / 1666,
  '/staudt-hero.png': 2940 / 1666,
  '/demir.png': 2940 / 1666,
  '/mg-gebaeude.png': 2940 / 1666,
  '/oufa-foto.jpg': 1200 / 1600,
};

const order = [
  'sportcenter-kenn',
  'kc3-gmbh',
  'staudt',
  'oufa-hairstyling',
  'demir-speedconnect',
  'kaeltebus-saarbruecken',
  'galabau-eifler',
  'salif-gebaeudeservice',
  'pb-fahrzeugpflege',
  'mg-gebaeude',
  'mb-zahnabrechnung',
];

const items = order
  .map((key) => references.find((r) => r.slug.includes(key)))
  .filter((r): r is NonNullable<typeof r> => Boolean(r))
  .map((r) => {
    const img = r.images.find((i) => i.mode === 'screenshot') ?? r.images[0];
    return { ref: r, img, ratio: ratio[img.src] ?? 1.6 };
  });

/** Referenzen als horizontale Galerie: auf Desktop gepinnt und scroll-gesteuert, auf dem Handy zum Wischen. */
export default function HomeWork() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      const t = track.current;
      if (!t) return;
      const pin = window.matchMedia('(min-width: 768px)').matches;
      setDist(pin ? Math.max(0, t.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (v) => -v * dist);
  const bar = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  return (
    <section
      ref={section}
      id="referenzen"
      className="fy-work scroll-mt-20"
      aria-labelledby="fy-work-title"
      style={dist ? { height: `calc(100svh + ${dist}px)` } : undefined}
    >
      <div className={`fy-work__stage ${dist ? 'is-pinned' : ''}`}>
        <div className="fy-work__top fy-wrap">
          <h2 id="fy-work-title" data-reveal>
            Referenzen
          </h2>
          <p data-reveal style={{ ['--d' as string]: 1 }}>
            Websites und Marken für Unternehmen im Saarland, in Rheinland-Pfalz und darüber hinaus.{' '}
            <Link href="/referenzen" className="fy-link" style={{ fontWeight: 600 }}>
              Alle Projekte ansehen
            </Link>
          </p>
        </div>

        <motion.div ref={track} className="fy-track" style={{ x }}>
          {items.map(({ ref, img, ratio: rt }) => (
            <a
              key={ref.slug}
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="fy-card"
              style={{ ['--r' as string]: rt }}
              aria-label={`${ref.client}, Website öffnen`}
            >
              <span className="fy-card__img">
                <Image
                  src={img.src}
                  alt={img.alt ?? `${ref.client}, ${ref.industry}, ${ref.location}`}
                  fill
                  sizes="(max-width: 767px) 80vw, 60vw"
                  style={{ objectPosition: img.mode === 'photo' ? '50% 35%' : 'top center' }}
                />
              </span>
              <span className="fy-card__cap">
                <span className="fy-card__name">{ref.client}</span>
                <span>
                  {ref.industry}, {ref.location.split(' · ')[0]}
                </span>
              </span>
            </a>
          ))}
        </motion.div>

        <div className="fy-work__bar fy-wrap" aria-hidden>
          <span>
            <motion.i style={{ width: bar }} />
          </span>
        </div>
      </div>
    </section>
  );
}
