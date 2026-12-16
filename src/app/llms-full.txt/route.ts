import { company, companyFacts, servicePages, SITE_URL } from '@/lib/company';
import { geoCompare, geoDefinition, geoFactors, geoFaqs, geoModules, geoSteps } from '@/lib/geo-content';
import { homeFaqs } from '@/lib/home-faqs';
import { references } from '@/lib/references';
import { testimonials } from '@/lib/testimonials';

export const dynamic = 'force-static';

export function GET() {
  const l: string[] = [];
  l.push(`# ${company.name}: vollständige Fassung`, '');
  l.push(`> ${company.summary}`, '');
  l.push('## Unternehmen', '');
  companyFacts.forEach((f) => l.push(`- ${f.label}: ${f.value}`));
  l.push(
    `- Inhaber: ${company.owner}`,
    `- Anschrift: ${company.street}, ${company.postalCode} ${company.city}, ${company.region}, ${company.country}`,
    `- Telefon: ${company.phone}`,
    `- E-Mail: ${company.email}`,
    `- Website: ${SITE_URL}`,
    `- LinkedIn: ${company.linkedin}`,
    `- Instagram: ${company.instagram}`,
    '',
  );
  l.push('## Arbeitsweise', '');
  l.push(
    'Ein Projekt beginnt mit einem kostenlosen Vorgespräch von fünfzehn bis dreißig Minuten. Danach folgen Positionierung, Umsetzung, Launch und Begleitung in einer festen Reihenfolge. Design, Texte, Entwicklung und Technik entstehen aus einer Hand, und vom Briefing bis zum Live-Gang gibt es mit Fynn Schulz einen festen Ansprechpartner. Kompakte Auftritte stehen in zwei bis vier Wochen, umfangreichere Vorhaben mit Branding und SEO-Aufbau in vier bis sechs Wochen. Es gibt keine monatliche Grundgebühr; Betreuung wird gebucht, wenn sie gebraucht wird.',
    '',
  );
  l.push('## Leistungsseiten', '');
  servicePages.forEach((p) => l.push(`- [${p.name}](${SITE_URL}${p.path}): ${p.text}`));
  l.push('', '## GEO: Generative Engine Optimization', '', geoDefinition, '');
  l.push('### Wie KI-Systeme Quellen auswählen', '');
  geoFactors.forEach((f) => l.push(`- **${f.title}:** ${f.text}`));
  l.push('', '### GEO und SEO im Vergleich', '', '| | SEO | GEO |', '|---|---|---|');
  geoCompare.forEach(([k, a, b]) => l.push(`| ${k} | ${a} | ${b} |`));
  l.push('', '### GEO-Leistungen von Fylu Marketing', '');
  geoModules.forEach((m) => l.push(`- **${m.title}:** ${m.text}`));
  l.push('', '### Ablauf eines GEO-Projekts', '');
  geoSteps.forEach((s, i) => l.push(`${i + 1}. **${s.title}:** ${s.text}`));
  l.push('', '## Referenzen', '');
  references.forEach((r) => {
    l.push(`### ${r.client}`, '');
    l.push(`- Branche: ${r.industry}`, `- Ort: ${r.location}`, `- Website: ${r.url}`);
    if (r.services?.length) l.push(`- Leistungen: ${r.services.join(', ')}`);
    l.push('', r.title);
    if (r.story) l.push('', r.story);
    l.push('');
  });
  if (testimonials.length) {
    l.push('## Kundenstimmen', '');
    testimonials.forEach((t) => {
      l.push(`> ${t.quote}`, '>', `> ${[t.author, t.role, t.company].filter(Boolean).join(', ')}${t.source === 'google' ? ' (Google-Bewertung)' : ''}`, '');
    });
  }
  l.push('## Häufige Fragen', '');
  [...homeFaqs, ...geoFaqs].forEach((f) => l.push(`### ${f.q}`, '', f.a, ''));
  return new Response(l.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
