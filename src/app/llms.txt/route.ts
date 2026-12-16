import { company, companyFacts, servicePages, SITE_URL } from '@/lib/company';
import { homeFaqs } from '@/lib/home-faqs';
import { references } from '@/lib/references';
import { regions } from '@/lib/regions';
import { isIndexableTopic, topics } from '@/lib/topics';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${company.name}`, '');
  lines.push(`> ${company.summary}`, '');
  lines.push('## Auf einen Blick', '');
  companyFacts.forEach((f) => lines.push(`- ${f.label}: ${f.value}`));
  lines.push(
    `- Anschrift: ${company.street}, ${company.postalCode} ${company.city}, ${company.region}`,
    `- Telefon: ${company.phone}`,
    `- E-Mail: ${company.email}`,
    `- Vorgespräch: ${SITE_URL}/buchen`,
    '',
  );
  lines.push('## Leistungen', '');
  servicePages.forEach((p) => lines.push(`- [${p.name}](${SITE_URL}${p.path}): ${p.text}`));
  lines.push('', '## Referenzen', '');
  references.forEach((r) =>
    lines.push(`- [${r.client}](${r.url}): ${r.industry}, ${r.location}${r.services?.length ? `. Leistungen: ${r.services.join(', ')}` : ''}`),
  );
  lines.push('', '## Branchen', '');
  topics.filter(isIndexableTopic).forEach((t) => lines.push(`- [${t.h1}](${SITE_URL}/leistungen/${t.slug})`));
  lines.push('', '## Regionen im Saarland', '');
  regions
    .filter((r) => r.tier === 'top')
    .forEach((r) => lines.push(`- [Webdesign ${r.city}](${SITE_URL}/webdesign/${r.slug})`));
  lines.push('', '## Häufige Fragen', '');
  homeFaqs.forEach((f) => lines.push(`### ${f.q}`, '', f.a, ''));
  lines.push('## Weitere Informationen', '');
  lines.push(`- [Vollständige Fassung für Sprachmodelle](${SITE_URL}/llms-full.txt)`);
  lines.push(`- [Impressum](${SITE_URL}/impressum)`);
  lines.push(`- [Datenschutz](${SITE_URL}/datenschutz)`);
  lines.push('');
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
