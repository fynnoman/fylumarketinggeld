import { homeFaqs } from '@/lib/home-faqs';

export default function HomeFaq() {
  return (
    <section aria-labelledby="faq-heading">
      <div className="fy-faq__head fy-wrap">
        <h2 id="faq-heading" data-reveal>
          Häufige Fragen
        </h2>
      </div>
      <div>
        {homeFaqs.map((f, i) => (
          <div key={f.q} className="fy-faq__band fy-wrap">
            <div className="fy-grid">
              <h3 data-reveal>{f.q}</h3>
              <p id={`faq-panel-${i}`} data-reveal style={{ ['--d' as string]: 1 }}>
                {f.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
