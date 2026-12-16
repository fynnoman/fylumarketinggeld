'use client';

import Image from 'next/image';
import { useId, useState } from 'react';
import { trackEvent } from '@/lib/track';
import { Arrow } from './HomeHero';

/**
 * Live-Skizze: Firmenname + Branche + Richtung ergeben sofort einen ersten
 * Website-Eindruck. Laeuft komplett im Browser, nichts wird gespeichert oder gesendet.
 */

const branchen = {
  handwerk: {
    label: 'Handwerk',
    h: 'Meisterarbeit aus der Region.',
    sub: 'Termine in wenigen Klicks, ehrliche Beratung vor Ort und Arbeit, die lange hält.',
    links: ['Leistungen', 'Projekte', 'Kontakt'],
    cta: 'Termin anfragen',
    img: '/PB.jpg',
  },
  praxis: {
    label: 'Praxis',
    h: 'Medizin mit Zeit für Sie.',
    sub: 'Sprechzeiten, Leistungen und Online-Termin auf einen Blick, ruhig und verständlich erklärt.',
    links: ['Praxis', 'Leistungen', 'Team'],
    cta: 'Termin buchen',
    img: '/milana.jpeg',
  },
  kanzlei: {
    label: 'Kanzlei',
    h: 'Klarer Rat, wenn es darauf ankommt.',
    sub: 'Fachgebiete, Ansprechpartner und der direkte Weg zum Ersttermin, ohne Umwege.',
    links: ['Fachgebiete', 'Kanzlei', 'Kontakt'],
    cta: 'Ersttermin',
    img: '/kc3.jpg',
  },
  dienstleistung: {
    label: 'Dienstleistung',
    h: 'Zuverlässig vom ersten Anruf an.',
    sub: 'Was Sie anbieten, für wen und in welcher Region. Klar strukturiert und schnell gefunden.',
    links: ['Leistungen', 'Über uns', 'Kontakt'],
    cta: 'Angebot anfragen',
    img: '/galabau-eifler.jpeg',
  },
} as const;

const richtungen = {
  ruhig: { label: 'Ruhig', bg: '#f3f1ec', ink: '#1d2a2f', cta: '#1d2a2f', ctaInk: '#ffffff', cls: 'fy-shot--serif' },
  klar: { label: 'Klar', bg: '#ffffff', ink: '#0c0e10', cta: '#22d3ee', ctaInk: '#0c0e10', cls: '' },
  kraftvoll: { label: 'Kraftvoll', bg: '#0c0e10', ink: '#ffffff', cta: '#f97316', ctaInk: '#0c0e10', cls: 'fy-shot--bold' },
} as const;

type BKey = keyof typeof branchen;
type RKey = keyof typeof richtungen;

function slug(name: string) {
  const s = name
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/&/g, 'und')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return s || 'ihr-unternehmen';
}

export default function HomeTryout() {
  const [name, setName] = useState('');
  const [branche, setBranche] = useState<BKey>('handwerk');
  const [richtung, setRichtung] = useState<RKey>('klar');
  const id = useId();

  const b = branchen[branche];
  const r = richtungen[richtung];
  const shown = name.trim() || 'Ihr Unternehmen';

  return (
    <section className="fy-try fy-wrap" aria-labelledby="fy-try-title">
      <div className="fy-grid">
        <div className="fy-try__intro">
          <h2 id="fy-try-title" data-reveal>
            Ihr Name.
            <br />
            Ihr Auftritt.
          </h2>
          <p data-reveal style={{ ['--d' as string]: 1 }}>
            Tippen Sie Ihren Firmennamen ein und sehen Sie, wie sich ein erster Eindruck anfühlt, wenn
            Marke und Website zusammenpassen.
          </p>

          <form className="fy-try__form" onSubmit={(e) => e.preventDefault()} data-reveal style={{ ['--d' as string]: 2 }}>
            <label htmlFor={`${id}-name`}>
              Firmenname
              <input
                id={`${id}-name`}
                type="text"
                value={name}
                maxLength={40}
                autoComplete="organization"
                placeholder="z. B. Müller Haustechnik"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label htmlFor={`${id}-branche`}>
              Branche
              <select id={`${id}-branche`} value={branche} onChange={(e) => setBranche(e.target.value as BKey)}>
                {(Object.keys(branchen) as BKey[]).map((k) => (
                  <option key={k} value={k}>
                    {branchen[k].label}
                  </option>
                ))}
              </select>
            </label>
            <fieldset style={{ display: 'grid', gap: 8 }}>
              <legend style={{ fontWeight: 500, marginBottom: 8 }}>Richtung</legend>
              <div className="fy-chips">
                {(Object.keys(richtungen) as RKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className="fy-chip"
                    aria-pressed={richtung === k}
                    onClick={() => setRichtung(k)}
                  >
                    {richtungen[k].label}
                  </button>
                ))}
              </div>
            </fieldset>
          </form>
        </div>

        <div className="fy-try__stage" data-reveal style={{ ['--d' as string]: 1 }}>
          <div className={`fy-shot ${r.cls}`} data-ui aria-live="polite">
            <div className="fy-shot__bar" aria-hidden>
              <i />
              <i />
              <i />
              <span className="fy-shot__url">{slug(shown)}.de</span>
            </div>
            <div className="fy-shot__page" style={{ background: r.bg, color: r.ink }}>
              <div className="fy-shot__nav">
                <span className="fy-shot__name">{shown}</span>
                <span className="fy-shot__links" aria-hidden>
                  {b.links.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </span>
                <span className="fy-shot__cta" style={{ background: r.cta, color: r.ctaInk }}>
                  {b.cta}
                </span>
              </div>
              <div className="fy-shot__hero">
                <div>
                  <p className="fy-shot__h">{b.h}</p>
                  <p className="fy-shot__sub">{b.sub}</p>
                </div>
                <div className="fy-shot__pic">
                  <Image
                    src={b.img}
                    alt=""
                    fill
                    sizes="20vw"
                    style={{ filter: richtung === 'ruhig' ? 'grayscale(0.4)' : undefined }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="fy-try__note">
            <span>Eine erste Skizze. Ihre echte Marke entsteht gemeinsam mit Ihnen.</span>
            <a
              href="/buchen"
              className="fy-btn"
              onClick={() =>
                trackEvent('cta_click', { location: 'home_tryout', label: 'projekt_anfragen', destination: '/buchen', richtung, branche })
              }
            >
              Projekt anfragen
              <Arrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
