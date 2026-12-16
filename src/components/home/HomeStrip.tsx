'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

type Part = { word: string } | { img: string; alt: string; pos?: string };

const rows: Part[][] = [
  [
    { word: 'Marke' },
    { img: '/oufa-foto.jpg', alt: 'Oufa Hairstyling', pos: '50% 30%' },
    { word: 'Website' },
    { img: '/sportcenter-kenn-hero.png', alt: 'Website Sportcenter Kenn', pos: 'top' },
    { word: 'Marke' },
    { img: '/kc3.jpg', alt: 'KC3 GmbH', pos: '50% 30%' },
    { word: 'Website' },
  ],
  [
    { word: 'Sichtbarkeit' },
    { img: '/PB.jpg', alt: 'PB Fahrzeugpflege', pos: '50% 35%' },
    { word: 'Google' },
    { img: '/demir.png', alt: 'Website Demir SpeedConnect', pos: 'top' },
    { word: 'AI Search' },
    { img: '/galabau-eifler.jpeg', alt: 'Galabau Eifler', pos: '50% 60%' },
  ],
  [
    { word: 'Infrastruktur' },
    { img: '/staudt-hero.png', alt: 'Website Fahrzeugtechnik Staudt', pos: 'top' },
    { word: 'Wachstum' },
    { img: '/milana.jpeg', alt: 'Milana Kollmann', pos: '50% 60%' },
    { word: 'Infrastruktur' },
    { img: '/salif-hero.png', alt: 'Website SALIF Gebäudeservice', pos: 'top' },
  ],
];

function Row({ parts, p, dir, i }: { parts: Part[]; p: MotionValue<number>; dir: 1 | -1; i: number }) {
  const x = useTransform(p, (v) => `${(dir === 1 ? -6 - v * 34 : -40 + v * 34) + i}%`);
  return (
    <motion.div className="fy-strip__row" style={{ x }} aria-hidden={i > 0}>
      {parts.map((part, k) =>
        'word' in part ? (
          <span key={k} className="fy-strip__word">
            {part.word}
          </span>
        ) : (
          <span key={k} className="fy-strip__pill">
            <Image src={part.img} alt={i > 0 ? '' : part.alt} fill sizes="22vw" style={{ objectPosition: part.pos ?? 'center' }} />
          </span>
        ),
      )}
    </motion.div>
  );
}

export default function HomeStrip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <section ref={ref} className="fy-strip" aria-label="Marke, Website, Sichtbarkeit, Infrastruktur">
      <h2 className="sr-only">Marke, Website, Sichtbarkeit und Infrastruktur aus einer Hand</h2>
      <Row parts={rows[0]} p={scrollYProgress} dir={1} i={0} />
      <Row parts={rows[1]} p={scrollYProgress} dir={-1} i={1} />
      <Row parts={rows[2]} p={scrollYProgress} dir={1} i={2} />
    </section>
  );
}
