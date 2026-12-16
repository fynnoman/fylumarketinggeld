import type { Metadata } from 'next';

const URL = 'https://www.fylumarketing.de/geo-agentur-saarland';

export const metadata: Metadata = {
  title: 'GEO Agentur Saarland · Sichtbar in ChatGPT, Perplexity und Google AI Overviews',
  description:
    'Generative Engine Optimization aus dem Saarland: Fylu Marketing macht Unternehmen in ChatGPT, Perplexity, Claude, Microsoft Copilot und Google AI Overviews auffindbar und zitierfähig.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'GEO Agentur Saarland · Fylu Marketing',
    description:
      'Gefunden werden, wenn KI antwortet: GEO für ChatGPT, Perplexity, Claude, Copilot und Google AI Overviews.',
    url: URL,
    siteName: 'Fylu Marketing',
    locale: 'de_DE',
    type: 'website',
    images: [{ url: '/herob.png', width: 1200, height: 630, alt: 'GEO Agentur Saarland · Fylu Marketing' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GEO Agentur Saarland · Fylu Marketing',
    description: 'Sichtbar in ChatGPT, Perplexity, Claude, Copilot und Google AI Overviews.',
    images: ['/herob.png'],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
