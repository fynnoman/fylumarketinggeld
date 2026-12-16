'use client';

import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact';
import { openConsentSettings } from '@/lib/consent';

const nav = [
  { label: 'Webdesign', href: '/webdesign-saarland' },
  { label: 'SEO', href: '/seo-saarland' },
  { label: 'Google Ads', href: '/google-ads-saarland' },
  { label: 'Software', href: '/software-saarland' },
  { label: 'Referenzen', href: '/referenzen' },
  { label: 'Projekt anfragen', href: '/buchen' },
  { label: 'Impressum', href: '/impressum' },
  { label: 'Datenschutz', href: '/datenschutz' },
  { label: 'AGB', href: '/agb' },
];

export default function HomeFooter() {
  return (
    <footer className="fy-foot fy-wrap">
      <div className="fy-foot__top">
        <div className="fy-foot__notes">
          <p style={{ fontWeight: 600 }}>Fylu Marketing</p>
          <p>Marke, Website und Sichtbarkeit aus Saarlouis.</p>
          <p>Im Saarland zuhause, für Unternehmen überall.</p>
        </div>
        <a href="#fy-title" className="fy-link">
          Nach oben
        </a>
      </div>

      <a href={`tel:${PHONE_TEL}`} className="fy-foot__big" aria-label={`Anrufen: ${PHONE_DISPLAY}`}>
        {PHONE_DISPLAY}
      </a>

      <nav className="fy-foot__nav" aria-label="Footer">
        {nav.map((n) => (
          <Link key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <button type="button" onClick={openConsentSettings} style={{ font: 'inherit', color: 'inherit' }}>
          Cookie-Einstellungen
        </button>
      </nav>
      <div className="fy-foot__meta">
        <span>kontakt@fylumarketing.de</span>
        <span>© {new Date().getFullYear()} Fylu Marketing</span>
        <span>Saarlouis, Saarland</span>
      </div>
    </footer>
  );
}
