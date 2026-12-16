'use client';

import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '@/lib/contact';
import { trackEvent } from '@/lib/track';

export default function HomeContact() {
  return (
    <section id="kontakt" className="fy-contact scroll-mt-20" aria-labelledby="fy-contact-title">
      <div className="fy-row">
        <h2 id="fy-contact-title" data-reveal>
          Direkter Draht.
        </h2>
        <span className="fy-row__hint" data-reveal style={{ ['--d' as string]: 1 }}>
          Kostenlos, unverbindlich, meist innerhalb von 24 Stunden.
        </span>
      </div>
      <a
        className="fy-row"
        href={`tel:${PHONE_TEL}`}
        onClick={() => trackEvent('cta_click', { location: 'home_kontakt', label: 'anrufen', destination: 'tel' })}
      >
        <span>{PHONE_DISPLAY}</span>
        <span className="fy-row__hint">Anrufen</span>
      </a>
      <a
        className="fy-row"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('cta_click', { location: 'home_kontakt', label: 'whatsapp', destination: 'whatsapp' })}
      >
        <span>WhatsApp schreiben</span>
        <span className="fy-row__hint">Öffnet WhatsApp</span>
      </a>
      <a className="fy-row fy-row--mail" href="mailto:kontakt@fylumarketing.de">
        <span style={{ overflowWrap: 'anywhere' }}>kontakt@fylumarketing.de</span>
        <span className="fy-row__hint">E-Mail</span>
      </a>
      <div className="fy-row">
        <span>Saarlouis, Saarland</span>
        <span className="fy-row__hint">Für Unternehmen überall</span>
      </div>
      <a
        className="fy-row fy-row--go"
        href="/buchen"
        onClick={() => trackEvent('cta_click', { location: 'home_kontakt', label: 'projekt_anfragen', destination: '/buchen' })}
      >
        <span>Projekt anfragen</span>
        <span className="fy-row__ball" aria-hidden>
          <svg viewBox="0 0 16 16" fill="none">
            <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </a>
    </section>
  );
}
