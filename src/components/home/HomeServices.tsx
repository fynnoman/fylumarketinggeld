import Image from 'next/image';
import Link from 'next/link';

const blocks = [
  {
    title: 'Marke',
    img: '/milana.jpeg',
    pos: '50% 30%',
    caption: 'Milana Kollmann, Saarland',
    items: [
      'Positionierung und Naming',
      'Logo und Corporate Design',
      'Brand Guidelines für alle, die mit der Marke arbeiten',
      'Visitenkarten, Geschäftsausstattung und Print',
      'Social Assets im selben Auftritt',
    ],
  },
  {
    title: 'Website',
    img: '/kc3.jpg',
    pos: '50% 30%',
    caption: 'KC3 GmbH, Kenn',
    items: [
      'Websites und Landingpages ohne Template',
      'Design und Entwicklung aus einer Hand',
      'Texte, Struktur und Bildwelt, die zur Marke passen',
      'Admin-Zugang, damit Sie Inhalte selbst pflegen',
      'Impressum, Datenschutz und Cookie-Consent sauber aufgesetzt',
    ],
    more: { href: '/webdesign-saarland', label: 'Mehr über Webdesign' },
  },
  {
    title: 'Sichtbarkeit',
    img: '/salif-hero.png',
    pos: 'top center',
    caption: 'SALIF Gebäudeservice, Pirmasens',
    url: 'https://salif-gebaeudeservice.de',
    items: [
      'Technisches SEO und Local SEO',
      'GEO für Google AI Overviews, ChatGPT und Perplexity',
      'Google Ads mit sauberem Conversion-Tracking',
      'Google Unternehmensprofil',
      'Conversion-Optimierung bestehender Seiten',
    ],
    more: { href: '/seo-saarland', label: 'Mehr über SEO' },
    extra: { href: '/geo-agentur-saarland', label: 'Mehr über GEO' },
  },
  {
    title: 'Infrastruktur',
    img: '/galabau-eifler.jpeg',
    pos: '50% 60%',
    caption: 'Galabau Eifler, Saarbrücken',
    items: [
      'Domains und E-Mail-Postfächer',
      'Hosting auf Servern in Deutschland',
      'Backups, SSL und Monitoring',
      'Anbindung an CRM, Buchungs- und Warenwirtschaftssysteme',
      'Tracking und Automationen',
    ],
    more: { href: '/software-saarland', label: 'Mehr über Software' },
  },
];

export default function HomeServices() {
  return (
    <section id="leistungen" className="fy-serv fy-wrap scroll-mt-20" aria-labelledby="fy-serv-title">
      <div className="fy-grid">
        <div className="fy-serv__head">
          <div>
            <h2 id="fy-serv-title" data-reveal>
              Was wir
              <br />
              bauen
            </h2>
            <p data-reveal style={{ ['--d' as string]: 1 }}>
              Vier Bereiche, ein System. Einzeln buchbar oder als abgestimmtes Ganzes, ohne monatliche
              Grundgebühr.
            </p>
          </div>
        </div>
        <div className="fy-serv__list">
          {blocks.map((b, i) => (
            <article key={b.title} className={`fy-block ${i % 2 ? 'fy-block--flip' : ''}`}>
              <h3 data-reveal>{b.title}</h3>
              <div className="fy-block__row">
                <figure data-reveal style={{ ['--d' as string]: 1 }}>
                  <div>
                    <Image src={b.img} alt={`Projekt ${b.caption}`} fill sizes="(max-width: 767px) 92vw, 220px" style={{ objectPosition: b.pos }} />
                  </div>
                  <figcaption>
                    {b.url ? (
                      <a href={b.url} target="_blank" rel="noopener noreferrer" className="fy-link">
                        {b.caption}
                      </a>
                    ) : (
                      b.caption
                    )}
                  </figcaption>
                </figure>
                <div data-reveal style={{ ['--d' as string]: 2, flex: 1 }}>
                  <ul>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  {b.more && (
                    <Link href={b.more.href} className="fy-block__more fy-link">
                      {b.more.label}
                    </Link>
                  )}
                  {b.extra && (
                    <Link href={b.extra.href} className="fy-block__more fy-link" style={{ marginLeft: 24 }}>
                      {b.extra.label}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
