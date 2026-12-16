import Image from 'next/image';

export default function HomeIntro() {
  return (
    <section className="fy-intro" aria-labelledby="fy-intro-title">
      <div className="fy-board">
        <div className="fy-tile fy-tile--a" data-reveal>
          <h2 id="fy-intro-title">
            Alles aus
            <br />
            einer Hand.
          </h2>
        </div>
        <div className="fy-tile fy-tile--b" data-reveal style={{ ['--d' as string]: 1 }}>
          <p>Saarlouis</p>
        </div>
        <figure className="fy-tile fy-tile--c" data-reveal style={{ ['--d' as string]: 2 }}>
          <Image
            src="/kaeltebus.jpg"
            alt="Fynn Schulz mit dem Team des Kältebus Saarbrücken e.V."
            fill
            sizes="(max-width: 767px) 50vw, 33vw"
            style={{ objectPosition: '55% 50%' }}
          />
          <figcaption>Mit dem Kältebus Saarbrücken e.V.</figcaption>
        </figure>
      </div>
      <div className="fy-intro__text">
        <p className="fy-intro__aside" data-reveal>
          Fynn Schulz, Ansprechpartner für Strategie, Design, Code und Sichtbarkeit.
        </p>
        <p data-reveal style={{ ['--d' as string]: 1 }}>
          Bei Fylu Marketing sprechen Sie direkt mit dem Menschen, der Ihr Projekt baut. Keine
          Account-Manager-Kette, keine Templates von der Stange. Positionierung, Corporate Design,
          Website, SEO, GEO und Google Ads entstehen als zusammenhängendes System, nicht als getrennte
          Silos. Wir arbeiten mit einer überschaubaren Zahl an Kunden gleichzeitig, damit jedes Projekt
          die Aufmerksamkeit bekommt, die es verdient. Vom Handwerksbetrieb bis zum Mittelstand, von der
          Praxis bis zur Kanzlei: Sie haben vom ersten Gespräch bis lange nach dem Launch einen festen
          Ansprechpartner.
        </p>
      </div>
    </section>
  );
}
