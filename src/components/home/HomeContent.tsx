import { company, companyFacts } from '@/lib/company';
import { homeFaqs } from '@/lib/home-faqs';
import QuoteText from './QuoteText';
import { testimonials } from '@/lib/testimonials';


const d = (n: number) => ({ ['--d' as string]: n }) as React.CSSProperties;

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
              <QuoteText text={t.quote} />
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

/* ---------------- In Kürze ---------------- */
export function HomeFacts() {
  return (
    <section id="in-kuerze" className="ap-section scroll-mt-16" aria-labelledby="ap-facts-title">
      <div className="ap-container ap-facts2">
        <div data-reveal>
          <h2 id="ap-facts-title">Fylu Marketing in Kürze.</h2>
          <p data-speakable>{company.summary}</p>
        </div>
        <dl data-reveal style={d(1)}>
          {companyFacts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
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
