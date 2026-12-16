import { testimonials } from '@/lib/testimonials';

/** Wortlaut aus der Google-Bewertung von Karsten Becker (PB Fahrzeugpflege). */
const lines = [
  ['„Klare', 'Kommunikation,'],
  ['zügige', 'Umsetzung.“'],
];

export default function HomeQuote() {
  const others = testimonials.filter((t) => t.author !== 'Karsten Becker').slice(0, 2);

  return (
    <section className="fy-quote fy-wrap" aria-labelledby="fy-quote-title">
      <h2 id="fy-quote-title" className="sr-only">
        Stimmen von Kunden
      </h2>
      <figure>
        <blockquote>
          <p className="fy-quote__big">
            {lines.map((words, i) => (
              <span key={i} className="fy-quote__line" data-reveal style={{ ['--d' as string]: i }}>
                {words.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </span>
            ))}
          </p>
        </blockquote>
        <footer data-reveal style={{ ['--d' as string]: 2 }}>
          <span>Karsten Becker</span>
          <span>Inhaber</span>
          <span>PB Fahrzeugpflege, Google-Bewertung</span>
        </footer>
      </figure>

      {others.length > 0 && (
        <div className="fy-quote__more">
          {others.map((t, i) => (
            <figure key={t.author} data-reveal style={{ ['--d' as string]: i }}>
              <blockquote>
                <p>„{t.quote}“</p>
              </blockquote>
              <figcaption>
                {t.author}
                {t.company ? `, ${t.company}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
