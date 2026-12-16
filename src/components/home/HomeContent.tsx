import { homeFaqs } from '@/lib/home-faqs';
import { testimonials } from '@/lib/testimonials';


const d = (n: number) => ({ ['--d' as string]: n }) as React.CSSProperties;

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d={path} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ---------------- Stimmen ---------------- */
function Stars() {
  return (
    <div className="ap-stars" aria-label="5 von 5 Sternen">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </div>
  );
}

export function HomeQuotes() {
  if (testimonials.length === 0) return null;
  return (
    <section className="ap-section ap-section--gray" aria-labelledby="ap-quotes-title">
      <div className="ap-container">
        <div className="ap-head" data-reveal>
          <h2 id="ap-quotes-title">Was Kunden sagen.</h2>
          <p>Echte Bewertungen von Unternehmen, mit denen wir zusammenarbeiten.</p>
        </div>
        <div className="ap-quotes">
          {testimonials.slice(0, 3).map((t, i) => (
            <figure key={t.author} className="ap-quote" data-reveal style={d(i)}>
              {t.rating === 5 && <Stars />}
              <blockquote>„{t.quote}“</blockquote>
              <figcaption>
                <strong>{t.author}</strong>
                <span>{[t.role, t.company].filter(Boolean).join(', ')}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Ablauf ---------------- */
const steps = [
  {
    name: 'Vorgespräch',
    text: 'Fünfzehn bis dreißig Minuten, telefonisch oder per Video. Danach eine ehrliche Einschätzung.',
    icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  },
  {
    name: 'Positionierung',
    text: 'Wofür Ihr Unternehmen steht und wen Sie erreichen wollen. Daraus entsteht die Richtung.',
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  },
  {
    name: 'Umsetzung',
    text: 'Design, Texte und Technik aus einer Hand. Sie sehen Zwischenstände früh.',
    icon: 'M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4',
  },
  {
    name: 'Launch',
    text: 'Domain, Hosting, Tracking und Rechtstexte sauber aufgesetzt. Dann geht es live.',
    icon: 'M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M14 4c3-1 6 0 6 0s1 3 0 6l-7 7-6-6 7-7Z',
  },
  {
    name: 'Begleitung',
    text: 'Die ersten Monate nach dem Launch begleiten wir weiter. Danach nach Bedarf.',
    icon: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  },
];

export function HomeSteps() {
  return (
    <section id="ablauf" className="ap-section scroll-mt-16" aria-labelledby="ap-steps-title">
      <div className="ap-container">
        <div className="ap-head" data-reveal>
          <h2 id="ap-steps-title">So läuft ein Projekt.</h2>
          <p>
            Kompakte Auftritte stehen in zwei bis vier Wochen, umfangreichere Vorhaben mit Branding und
            SEO-Aufbau in vier bis sechs Wochen.
          </p>
        </div>
        <ol className="ap-steps">
          {steps.map((s, i) => (
            <li key={s.name} className="ap-step" data-reveal style={d(i)}>
              <span className="ap-step__dot">
                <Icon path={s.icon} />
              </span>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function HomeFaq() {
  return (
    <section id="fragen" className="ap-section ap-section--gray scroll-mt-16" aria-labelledby="faq-heading">
      <div className="ap-container ap-split">
        <div className="ap-head" data-reveal>
          <h2 id="faq-heading">Häufige Fragen.</h2>
          <p>Was Unternehmen vor dem ersten Gespräch am häufigsten wissen möchten.</p>
        </div>
        <div className="ap-faq">
          {homeFaqs.map((f, i) => (
            <details key={f.q} data-reveal style={d(i % 3)}>
              <summary>
                {f.q}
                <i aria-hidden>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </i>
              </summary>
              <p id={`faq-panel-${i}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
