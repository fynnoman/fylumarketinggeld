import Image from 'next/image';
import Link from 'next/link';
import { references } from '@/lib/references';

/** Bildverhaeltnisse der ersten Referenzbilder (Breite / Hoehe). */
const ratio: Record<string, number> = {
  '/kc3.jpg': 1200 / 1600,
  '/sportcenter-kenn-hero.png': 2940 / 1666,
  '/kaeltebus.jpg': 4032 / 3024,
  '/milana.jpeg': 2624 / 3936,
  '/galabau-eifler.jpeg': 1200 / 1599,
  '/PB.jpg': 1600 / 900,
  '/salif-hero.png': 2940 / 1666,
  '/staudt-hero.png': 2940 / 1666,
  '/demir.png': 2940 / 1666,
  '/mg-gebaeude.png': 2940 / 1666,
  '/oufa-foto.jpg': 1200 / 1600,
  '/kaeltebus-hero.jpg': 1600 / 907,
};

const rowHeights = [360, 260, 320, 240];
const CAP = 32;

// Reihenfolge fuer eine ausgewogene Wand: Website-Screens und Fotos gemischt
const order = [
  'sportcenter-kenn',
  'kc3-gmbh',
  'staudt',
  'demir-speedconnect',
  'oufa-hairstyling',
  'salif-gebaeudeservice',
  'kaeltebus-saarbruecken',
  'mg-gebaeude',
  'galabau-eifler',
  'pb-fahrzeugpflege',
  'mb-zahnabrechnung',
];

const items = order
  .map((key) => references.find((r) => r.slug.includes(key)))
  .filter((r): r is NonNullable<typeof r> => Boolean(r))
  .map((r) => {
    const img = r.images.find((i) => i.mode === 'screenshot') ?? r.images[0];
    return { ref: r, img, ratio: ratio[img.src] ?? 1.5 };
  });

const rows = [items.slice(0, 3), items.slice(3, 6), items.slice(6, 9), items.slice(9)];

export default function HomeWork() {
  return (
    <section id="referenzen" className="fy-work fy-wrap scroll-mt-20" aria-labelledby="fy-work-title">
      <div className="fy-work__top">
        <h2 id="fy-work-title" data-reveal>
          Referenzen
        </h2>
        <p data-reveal style={{ ['--d' as string]: 1 }}>
          Websites und Marken für Unternehmen im Saarland, in Rheinland-Pfalz und darüber hinaus.{' '}
          <Link href="/referenzen" className="fy-link" style={{ fontWeight: 600 }}>
            Alle Projekte ansehen
          </Link>
        </p>
      </div>
      <div className="fy-wall">
        {rows.map((row, ri) => (
          <div key={ri} className="fy-wall__row" style={{ height: rowHeights[ri % rowHeights.length] + CAP }}>
            {row.map(({ ref, img, ratio: rt }, ti) => (
              <a
                key={ref.slug}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="fy-wall__tile"
                style={{ flex: `${rt} 1 0`, ['--d' as string]: ti }}
                data-reveal
                aria-label={`${ref.client}, Website öffnen`}
              >
                <span className="fy-wall__img">
                  <Image
                    src={img.src}
                    alt={img.alt ?? `${ref.client}, ${ref.industry}, ${ref.location}`}
                    fill
                    sizes="(max-width: 767px) 60vw, 40vw"
                    style={{ objectPosition: img.mode === 'photo' ? '50% 35%' : 'top center' }}
                  />
                </span>
                <span className="fy-wall__cap">
                  <span>{ref.client}</span>
                  <span>{ref.location.split(' · ')[0]}</span>
                </span>
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
