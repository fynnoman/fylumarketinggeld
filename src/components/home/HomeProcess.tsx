'use client';

import { useState } from 'react';

const stages = [
  {
    name: 'Vorgespräch',
    text: 'Fünfzehn bis dreißig Minuten, telefonisch oder per Video. Wir hören zu, ordnen ein und geben eine ehrliche Einschätzung. Passt es, folgt zeitnah ein konkretes Angebot.',
    bg: '#083344',
    ink: '#ffffff',
  },
  {
    name: 'Positionierung',
    text: 'Wofür steht Ihr Unternehmen, wen wollen Sie erreichen, wie soll es wirken? Daraus entstehen Markenkern, Bildsprache und die Struktur der Website.',
    bg: '#0e7490',
    ink: '#ffffff',
  },
  {
    name: 'Umsetzung',
    text: 'Design, Texte, Entwicklung und Technik aus einer Hand. Sie sehen Zwischenstände früh und sprechen dabei immer mit derselben Person.',
    bg: '#0891b2',
    ink: '#ffffff',
  },
  {
    name: 'Launch',
    text: 'Domain, Hosting, Tracking und Rechtstexte werden sauber aufgesetzt. Dann geht der Auftritt live, technisch geprüft und von Anfang an auffindbar.',
    bg: '#22d3ee',
    ink: '#0c0e10',
  },
  {
    name: 'Begleitung',
    text: 'Die ersten Monate nach dem Launch begleiten wir weiter. Danach buchen Sie Betreuung, wenn Sie sie brauchen, ohne monatliche Grundgebühr.',
    bg: '#a9e9f3',
    ink: '#0c0e10',
  },
];

export default function HomeProcess() {
  const [open, setOpen] = useState(0);

  return (
    <section id="ablauf" className="fy-proc fy-wrap scroll-mt-20" aria-labelledby="fy-proc-title">
      <div className="fy-grid">
        <h2 id="fy-proc-title" data-reveal>
          So läuft ein Projekt
        </h2>
        <p className="fy-proc__lead" data-reveal style={{ ['--d' as string]: 1 }}>
          Kompakte Auftritte stehen in zwei bis vier Wochen, umfangreichere Vorhaben mit Branding,
          SEO-Aufbau und mehreren Unterseiten in vier bis sechs Wochen. Die Reihenfolge ist immer
          dieselbe, und vom Briefing bis zum Live-Gang haben Sie einen festen Ansprechpartner.
        </p>
      </div>
      <div className="fy-acc" data-reveal style={{ ['--d' as string]: 2 }}>
        {stages.map((s, i) => (
          <div
            key={s.name}
            role="button"
            tabIndex={0}
            className="fy-acc__panel"
            aria-expanded={open === i}
            aria-label={s.name}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setOpen(i);
              }
            }}
            style={{ background: s.bg, color: s.ink }}
          >
            <span className="fy-acc__sliver" aria-hidden={open === i}>
              {s.name}
            </span>
            <div className="fy-acc__open">
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
