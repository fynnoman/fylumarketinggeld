import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '../home-ap.css';
import { geoCompare, geoDefinition, geoFactors, geoFaqs, geoModules, geoSteps } from '@/lib/geo-content';

const SITE = 'https://www.fylumarketing.de';
const URL = `${SITE}/geo-agentur-saarland`;
const UPDATED = '2026-12-16';

const definition = geoDefinition;
const factors = geoFactors;
const compare = geoCompare;
const modules = geoModules;
const steps = geoSteps;
const faqs = geoFaqs;

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function GeoPage() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${URL}#webpage`,
        url: URL,
        name: 'GEO Agentur Saarland · Sichtbar in ChatGPT, Perplexity und Google AI Overviews',
        description:
          'Generative Engine Optimization aus dem Saarland: Fylu Marketing macht Unternehmen in KI-Suchsystemen auffindbar und zitierfähig.',
        inLanguage: 'de-DE',
        isPartOf: { '@id': `${SITE}/#website` },
        about: {
          '@type': 'Thing',
          name: 'Generative Engine Optimization',
          alternateName: ['GEO', 'AI Search Optimization', 'Answer Engine Optimization'],
          sameAs: 'https://en.wikipedia.org/wiki/Generative_engine_optimization',
        },
        mainEntity: { '@id': `${URL}#service` },
        author: { '@id': `${SITE}/#fynn-schulz` },
        publisher: { '@id': `${SITE}/#organization` },
        datePublished: UPDATED,
        dateModified: UPDATED,
        breadcrumb: { '@id': `${URL}#breadcrumb` },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-speakable]'] },
      },
      {
        '@type': 'Service',
        '@id': `${URL}#service`,
        name: 'GEO Agentur Saarland',
        alternateName: ['Generative Engine Optimization', 'GEO Optimierung', 'Sichtbarkeit in ChatGPT', 'KI-Suchmaschinenoptimierung'],
        serviceType: 'Generative Engine Optimization',
        description: definition,
        provider: { '@id': `${SITE}/#organization` },
        areaServed: [
          { '@type': 'State', name: 'Saarland' },
          { '@type': 'Country', name: 'Deutschland' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'GEO-Leistungen',
          itemListElement: modules.map((m) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: m.title, description: m.text },
          })),
        },
        offers: { '@type': 'Offer', url: `${SITE}/buchen`, availability: 'https://schema.org/InStock' },
        url: URL,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Startseite', item: SITE },
          { '@type': 'ListItem', position: 2, name: 'SEO Saarland', item: `${SITE}/seo-saarland` },
          { '@type': 'ListItem', position: 3, name: 'GEO Agentur Saarland', item: URL },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${URL}#faq`,
        inLanguage: 'de-DE',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
      {
        '@type': 'HowTo',
        '@id': `${URL}#ablauf`,
        name: 'So läuft ein GEO-Projekt bei Fylu Marketing',
        step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
      },
    ],
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
      <Navbar />

      <div className="ap">
        <section className="ap-doc-hero">
          <div className="ap-container">
            <nav className="ap-crumbs" aria-label="Brotkrumen">
              <Link href="/">Startseite</Link>
              <span aria-hidden>/</span>
              <Link href="/seo-saarland">SEO</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">GEO</span>
            </nav>
            <h1>
              GEO Agentur Saarland.
              <br />
              Gefunden, wenn KI antwortet.
            </h1>
            <p className="ap-doc-lead" data-speakable>
              Immer mehr Kunden fragen ChatGPT, Perplexity oder Google nach einer Empfehlung, bevor sie einen
              Anbieter kontaktieren. Fylu Marketing sorgt dafür, dass Ihr Unternehmen in diesen Antworten
              auftaucht, richtig beschrieben wird und als Quelle verlinkt ist.
            </p>
            <div className="ap-doc-actions">
              <a href="/buchen" className="ap-btn">
                GEO-Vorgespräch anfragen
              </a>
              <a href="#was-ist-geo" className="ap-more">
                Was ist GEO? <Chevron />
              </a>
            </div>
            <p className="ap-byline">
              Von <a href="https://www.linkedin.com/in/fynn-schulz/" rel="author noopener" target="_blank">Fynn Schulz</a>,
              Fylu Marketing · Aktualisiert am <time dateTime={UPDATED}>16. Dezember 2026</time>
            </p>
          </div>
        </section>

        <section id="was-ist-geo" className="ap-section ap-section--gray scroll-mt-20" aria-labelledby="geo-def">
          <div className="ap-container ap-doc-split">
            <h2 id="geo-def">Was ist GEO?</h2>
            <div>
              <p className="ap-doc-answer" data-speakable>
                {definition}
              </p>
            </div>
          </div>
        </section>

        <section className="ap-section" aria-labelledby="geo-factors">
          <div className="ap-container">
            <div className="ap-head">
              <h2 id="geo-factors">Wie KI-Systeme Quellen auswählen.</h2>
              <p>
                Kein Anbieter legt seine Auswahl im Detail offen. Diese fünf Voraussetzungen entscheiden aber
                erkennbar darüber, ob ein Unternehmen genannt werden kann.
              </p>
            </div>
            <ol className="ap-doc-list">
              {factors.map((f) => (
                <li key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ap-section ap-section--gray" aria-labelledby="geo-compare">
          <div className="ap-container">
            <div className="ap-head">
              <h2 id="geo-compare">GEO und SEO im Vergleich.</h2>
              <p>Beides gehört zusammen. Der Unterschied liegt im Ziel und in der Einheit, die bewertet wird.</p>
            </div>
            <div className="ap-table-wrap">
              <table className="ap-table">
                <caption className="sr-only">Vergleich von klassischer Suchmaschinenoptimierung und GEO</caption>
                <thead>
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">SEO</th>
                    <th scope="col">GEO</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(([k, a, b]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td data-label="SEO">{a}</td>
                      <td data-label="GEO">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="ap-section" aria-labelledby="geo-modules">
          <div className="ap-container">
            <div className="ap-head">
              <h2 id="geo-modules">Was wir konkret umsetzen.</h2>
              <p>Sechs Bausteine, die wir an Ihre Ausgangslage anpassen. Einzeln oder zusammen mit SEO buchbar.</p>
            </div>
            <div className="ap-doc-grid">
              {modules.map((m) => (
                <article key={m.title}>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-flow" aria-labelledby="geo-steps">
          <div className="ap-container ap-flow__grid">
            <div className="ap-flow__head">
              <h2 id="geo-steps">So läuft ein GEO-Projekt.</h2>
              <p>
                Erst verstehen, was KI-Systeme heute über Ihr Unternehmen sagen. Dann das Fundament richten und
                die Inhalte schärfen.
              </p>
            </div>
            <div className="ap-flow__list ap-flow__list--static">
              <ol>
                {steps.map((s) => (
                  <li key={s.title} className="is-on">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="ap-section ap-section--gray" aria-labelledby="geo-proof">
          <div className="ap-container ap-doc-split">
            <h2 id="geo-proof">Bei uns selbst umgesetzt.</h2>
            <div className="ap-doc-text">
              <p>
                Diese Website ist nach denselben Grundsätzen gebaut, die wir für Kunden umsetzen. Die Inhalte
                werden serverseitig ausgeliefert, die Crawler von OpenAI, Anthropic, Perplexity, Microsoft und
                Google sind in der robots.txt ausdrücklich zugelassen, und unter{' '}
                <a href="/llms.txt">fylumarketing.de/llms.txt</a> liegt eine kompakte Übersicht für
                Sprachmodelle.
              </p>
              <p>
                Unternehmen, Ansprechpartner und Leistungen sind über strukturierte Daten miteinander verknüpft,
                jede Leistungsseite beantwortet echte Fragen, und die Angaben zu Name, Adresse und Telefonnummer
                stimmen mit dem Impressum überein.
              </p>
            </div>
          </div>
        </section>

        <section id="fragen" className="ap-section ap-section--gray scroll-mt-16" aria-labelledby="faq-heading" style={{ paddingTop: 0 }}>
          <div className="ap-container ap-split">
            <div className="ap-head">
              <h2 id="faq-heading">Fragen zu GEO.</h2>
              <p>Die häufigsten Fragen von Unternehmen, die in KI-Antworten sichtbar werden wollen.</p>
            </div>
            <div className="ap-faq">
              {faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    {f.q}
                    <i aria-hidden>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </i>
                  </summary>
                  <p data-speakable>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="ap-cta" aria-labelledby="geo-cta">
          <div className="ap-container ap-cta__grid">
            <h2 id="geo-cta">Was sagt KI heute über Sie?</h2>
            <div>
              <p>
                Im kostenlosen Vorgespräch schauen wir gemeinsam, wie Ihr Unternehmen in ChatGPT, Perplexity und
                Google heute beschrieben wird, und was sich verbessern lässt.
              </p>
              <div className="ap-cta__actions">
                <a href="/buchen" className="ap-btn ap-btn--light">
                  Projekt anfragen
                </a>
                <Link href="/seo-saarland" className="ap-btn ap-btn--ghost">
                  SEO Saarland
                </Link>
                <Link href="/local-seo-saarland" className="ap-btn ap-btn--ghost">
                  Local SEO
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
