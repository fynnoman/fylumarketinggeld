import './home.css';
import './home-ap.css';
import HomeHero from '@/components/home/HomeHero';
import HomeIntro from '@/components/home/HomeIntro';
import HomeTryout from '@/components/home/HomeTryout';
import HomeStrip from '@/components/home/HomeStrip';
import HomeServices from '@/components/home/HomeServices';
import HomeWork from '@/components/home/HomeWork';
import HomeSteps from '@/components/home/HomeSteps';
import RevealInit from '@/components/home/RevealInit';
import { HomeQuotes, HomeFacts, HomeFaq } from '@/components/home/HomeContent';
import { HomeCta, HomeFooter, RevealInitAp } from '@/components/home/HomeInteractive';
import { homeFaqs } from '@/lib/home-faqs';
import { testimonials } from '@/lib/testimonials';

export default function Home() {
  return (
    <main className="fy">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': 'https://www.fylumarketing.de/#faqpage',
            inLanguage: 'de-DE',
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['#faq-heading', '[id^="faq-panel-"]'],
            },
            mainEntity: homeFaqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': 'https://www.fylumarketing.de/#webpage',
            url: 'https://www.fylumarketing.de/',
            name: 'Fylu Marketing · Webdesign, SEO und Software aus dem Saarland',
            description:
              'Fylu Marketing, Saarland: Websites, SEO, Google Ads und Softwareentwicklung. Wir helfen Unternehmen jeder Phase, ihre Online-Präsenz aufzubauen und zu skalieren.',
            inLanguage: 'de-DE',
            isPartOf: { '@id': 'https://www.fylumarketing.de/#website' },
            about: { '@id': 'https://www.fylumarketing.de/#organization' },
            author: { '@id': 'https://www.fylumarketing.de/#fynn-schulz' },
            dateModified: '2026-12-16',
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: 'https://www.fylumarketing.de/herob.png',
              width: 1200,
              height: 630,
            },
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['h1', '[data-speakable]', '#ap-facts-title', '#faq-heading', '[id^="faq-panel-"]'],
            },
            significantLink: [
              'https://www.fylumarketing.de/webdesign-saarland',
              'https://www.fylumarketing.de/seo-saarland',
              'https://www.fylumarketing.de/google-ads-saarland',
              'https://www.fylumarketing.de/software-saarland',
              'https://www.fylumarketing.de/geo-agentur-saarland',
              'https://www.fylumarketing.de/referenzen',
              'https://www.fylumarketing.de/buchen',
            ],
          }),
        }}
      />
      {testimonials.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              '@id': 'https://www.fylumarketing.de/#testimonials',
              inLanguage: 'de-DE',
              itemListElement: testimonials.map((t, i) => ({
                '@type': 'Review',
                position: i + 1,
                reviewBody: t.quote,
                author: {
                  '@type': 'Person',
                  name: t.author,
                  ...(t.role || t.company
                    ? { jobTitle: [t.role, t.company].filter(Boolean).join(', ') }
                    : {}),
                },
                ...(typeof t.rating === 'number'
                  ? {
                      reviewRating: {
                        '@type': 'Rating',
                        ratingValue: String(t.rating),
                        bestRating: '5',
                        worstRating: '1',
                      },
                    }
                  : {}),
                ...(t.publishedAt ? { datePublished: t.publishedAt } : {}),
                itemReviewed: { '@id': 'https://www.fylumarketing.de/#organization' },
              })),
            }),
          }}
        />
      )}
      <HomeHero />
      <HomeIntro />
      <HomeTryout />
      <HomeStrip />
      <HomeServices />
      <HomeWork />
      <div className="ap">
        <HomeQuotes />
        <HomeSteps />
        <HomeFacts />
        <HomeFaq />
        <HomeCta />
        <HomeFooter />
      </div>
      <RevealInit />
      <RevealInitAp />
    </main>
  );
}
