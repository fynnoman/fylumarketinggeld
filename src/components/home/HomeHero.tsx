'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact';
import { trackEvent } from '@/lib/track';

const links = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Referenzen', href: '#referenzen' },
  { label: 'Ablauf', href: '#ablauf' },
];

/** Mosaik: echte Fotos von Fynn mit Kunden vor Ort, dazwischen Farbflaechen der Marke. */
type Cell =
  | { kind: 'photo'; src: string; alt: string; style: React.CSSProperties; phone?: boolean; pos?: string }
  | { kind: 'tile'; color: string; style: React.CSSProperties; phone?: boolean };

const cells: Cell[] = [
  { kind: 'photo', src: '/hero-fylu.png', alt: 'Fynn Schulz am Schreibtisch im Büro', style: { gridColumn: '1 / span 2', gridRow: '1' }, phone: true, pos: '60% 40%' },
  { kind: 'tile', color: 'var(--petrol)', style: { gridColumn: '3', gridRow: '1 / span 2' } },
  { kind: 'photo', src: '/PB.jpg', alt: 'Fynn Schulz mit Karsten Becker von PB Fahrzeugpflege', style: { gridColumn: '4', gridRow: '1' }, phone: true, pos: '45% 40%' },
  { kind: 'tile', color: 'var(--ice)', style: { gridColumn: '5', gridRow: '1' }, phone: true },
  { kind: 'photo', src: '/oufa-foto.jpg', alt: 'Fynn Schulz mit der Inhaberin von Oufa Hairstyling', style: { gridColumn: '6', gridRow: '1' }, pos: '50% 30%' },
  { kind: 'tile', color: 'var(--ink)', style: { gridColumn: '1', gridRow: '2' }, phone: true },
  { kind: 'tile', color: 'var(--accent)', style: { gridColumn: '2', gridRow: '2' } },
  { kind: 'tile', color: 'var(--sand)', style: { gridColumn: '4', gridRow: '2' } },
  { kind: 'photo', src: '/galabau-eifler.jpeg', alt: 'Fynn Schulz mit dem Inhaber von Galabau Eifler', style: { gridColumn: '5 / span 2', gridRow: '2' }, phone: true, pos: '50% 62%' },
];

// Jede Kachel bewegt sich beim Scrollen mit eigener Geschwindigkeit
const speeds = [0.1, -0.16, 0.22, -0.08, 0.3, 0.18, -0.12, 0.26, -0.2];

function Cell({ c, i }: { c: Cell; i: number }) {
  const { scrollY } = useScroll();
  // Bild verschiebt sich im Rahmen: Tiefe ohne Luecken im Mosaik
  const y = useTransform(scrollY, (v) => Math.min(v, 900) * speeds[i % speeds.length] * 0.5);
  const cls = `fy-c${i} ${c.phone ? '' : 'fy-d'}`;
  if (c.kind === 'tile') return <div className={cls} style={{ ...c.style, background: c.color }} />;
  return (
    <div className={cls} style={c.style}>
      <motion.div style={{ y, scale: 1.3, position: 'absolute', inset: 0 }}>
        <Image
          src={c.src}
          alt={c.alt}
          fill
          priority={i < 3}
          sizes="(max-width: 767px) 66vw, 34vw"
          style={{ objectPosition: c.pos ?? 'center' }}
        />
      </motion.div>
    </div>
  );
}

export default function HomeHero() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <section className="fy-hero" aria-labelledby="fy-title">
      <header className="fy-head">
        <Link href="/" className="fy-head__mark" aria-label="Fylu Marketing, Startseite">
          <Image src="/logo-fylu.webp" alt="Fylu Marketing" width={120} height={63} priority className="h-10 w-auto" />
        </Link>
        <nav className="fy-head__tab" aria-label="Hauptnavigation">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="fy-head__end">
          <a
            href="/buchen"
            className="fy-btn fy-btn--ink"
            style={{ minHeight: 44 }}
            onClick={() => trackEvent('cta_click', { location: 'home_header', label: 'projekt_anfragen', destination: '/buchen' })}
          >
            Projekt anfragen
          </a>
        </div>
        <button type="button" className="fy-head__menu" aria-expanded={open} onClick={() => setOpen(true)}>
          Menü
        </button>
      </header>

      <div className="fy-band">
        {cells.map((c, i) => (
          <Cell key={i} c={c} i={i} />
        ))}
      </div>

      <div className="fy-hero__body fy-wrap fy-grid">
        <p className="fy-hero__stand fy-after" data-speakable>
          Marke, Website und Sichtbarkeit aus einer Hand. Im Saarland zuhause, für Unternehmen überall.
        </p>
        <div className="fy-hero__title">
          <h1 id="fy-title">
            <span className="fy-line">
              <span>Wir bauen Marken,</span>
            </span>
            <span className="fy-line">
              <span>die wachsen.</span>
            </span>
          </h1>
          <div className="fy-hero__actions fy-after">
            <a
              href="/buchen"
              className="fy-btn"
              onClick={() => trackEvent('cta_click', { location: 'hero', label: 'projekt_anfragen', destination: '/buchen' })}
            >
              Projekt anfragen
              <Arrow />
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="fy-link"
              onClick={() => trackEvent('cta_click', { location: 'hero', label: 'anrufen', destination: 'tel' })}
            >
              Oder direkt anrufen: {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {open && (
        <div className="fy-menu" role="dialog" aria-modal="true" aria-label="Menü">
          <div className="fy-menu__top">
            <span>Fylu Marketing</span>
            <button type="button" onClick={() => setOpen(false)} className="fy-link" style={{ fontWeight: 600 }}>
              Schließen
            </button>
          </div>
          <nav aria-label="Mobile Navigation">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
            <a href="/buchen" onClick={() => setOpen(false)}>
              Projekt anfragen
            </a>
          </nav>
        </div>
      )}
    </section>
  );
}

export function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
