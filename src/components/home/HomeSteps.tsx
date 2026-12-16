'use client';

import { motion, useScroll } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    name: 'Vorgespräch',
    text: 'Fünfzehn bis dreißig Minuten, telefonisch oder per Video. Wir hören zu, ordnen ein und geben eine ehrliche Einschätzung. Passt es, folgt zeitnah ein konkretes Angebot.',
  },
  {
    name: 'Positionierung',
    text: 'Wofür steht Ihr Unternehmen, wen wollen Sie erreichen, wie soll es wirken? Daraus entstehen Markenkern, Bildsprache und die Struktur der Website.',
  },
  {
    name: 'Umsetzung',
    text: 'Design, Texte, Entwicklung und Technik aus einer Hand. Sie sehen Zwischenstände früh und sprechen dabei immer mit derselben Person.',
  },
  {
    name: 'Launch',
    text: 'Domain, Hosting, Tracking und Rechtstexte werden sauber aufgesetzt. Dann geht der Auftritt live, technisch geprüft und von Anfang an auffindbar.',
  },
  {
    name: 'Begleitung',
    text: 'Die ersten Monate nach dem Launch begleiten wir weiter. Danach buchen Sie Betreuung, wenn Sie sie brauchen, ohne monatliche Grundgebühr.',
  },
];

export default function HomeSteps() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 55%', 'end 55%'] });

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(items.indexOf(e.target));
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="ablauf" className="ap-flow scroll-mt-16" aria-labelledby="ap-steps-title">
      <div className="ap-container ap-flow__grid">
        <div className="ap-flow__head">
          <h2 id="ap-steps-title">So läuft ein Projekt.</h2>
          <p>
            Kompakte Auftritte stehen in zwei bis vier Wochen, umfangreichere Vorhaben mit Branding und
            SEO-Aufbau in vier bis sechs Wochen. Vom ersten Gespräch bis zum Live-Gang haben Sie einen
            festen Ansprechpartner.
          </p>
          <a href="/buchen" className="ap-btn">
            Vorgespräch vereinbaren
          </a>
        </div>
        <div className="ap-flow__list">
          <span className="ap-flow__track" aria-hidden>
            <motion.span style={{ scaleY: scrollYProgress }} />
          </span>
          <ol ref={list}>
            {steps.map((s, i) => (
              <li key={s.name} className={i <= active ? 'is-on' : ''}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
