// Inhalte der GEO-Seite, auch genutzt von llms.txt und llms-full.txt

export const geoDefinition =
  'Generative Engine Optimization, kurz GEO, ist die Optimierung von Websites und Unternehmensinformationen für KI-gestützte Suchsysteme wie ChatGPT, Perplexity, Claude, Microsoft Copilot und die AI Overviews von Google. Diese Systeme beantworten Fragen direkt in ganzen Sätzen und nennen dabei einzelne Unternehmen und Quellen. GEO sorgt dafür, dass ein Unternehmen in diesen Antworten auftaucht, korrekt beschrieben wird und als Quelle verlinkt ist. Die Grundlage ist dieselbe wie bei klassischer Suchmaschinenoptimierung: eine technisch saubere, schnell ladende Website mit eindeutigen Inhalten. Dazu kommen Inhalte, die sich als eigenständige Antwort zitieren lassen, strukturierte Daten, die das Unternehmen für Maschinen eindeutig beschreiben, und konsistente Angaben überall dort, wo KI-Systeme Informationen über das Unternehmen sammeln.';

export const geoFactors = [
  {
    title: 'Zugang für KI-Crawler',
    text: 'Die Crawler von OpenAI, Anthropic, Perplexity, Microsoft und Google müssen die Website lesen dürfen und den Inhalt ohne JavaScript-Hürden im HTML vorfinden. Was ein Crawler nicht lesen kann, kann kein System zitieren.',
  },
  {
    title: 'Eine eindeutige Entität',
    text: 'Name, Adresse, Telefonnummer, Leistungen und Ansprechpartner müssen auf der Website, im Google-Unternehmensprofil und in Verzeichnissen identisch sein. Strukturierte Daten nach Schema.org verbinden diese Angaben zu einem klaren Bild.',
  },
  {
    title: 'Zitierfähige Passagen',
    text: 'KI-Systeme übernehmen gern kurze, in sich geschlossene Abschnitte, die eine Frage direkt beantworten. Definitionen, klare Abläufe, Fakten und echte Fragen mit Antworten sind dafür besser geeignet als allgemeine Werbesätze.',
  },
  {
    title: 'Ranking in der klassischen Suche',
    text: 'Google AI Overviews und viele andere Systeme greifen auf Suchindizes zurück. Wer bei Google und Bing gut auffindbar ist, hat deutlich bessere Chancen, auch in KI-Antworten genannt zu werden.',
  },
  {
    title: 'Bestätigung durch Dritte',
    text: 'Bewertungen, Erwähnungen auf anderen Websites, Einträge in Branchenverzeichnissen und Profile auf Plattformen wie LinkedIn zeigen KI-Systemen, dass ein Unternehmen real ist und einen Ruf hat.',
  },
];

export const geoCompare = [
  ['Ziel', 'Eine gute Position in der Ergebnisliste', 'Genannt und zitiert werden in der Antwort'],
  ['Wo es wirkt', 'Google, Bing und andere Suchmaschinen', 'ChatGPT, Perplexity, Claude, Copilot, Google AI Overviews'],
  ['Einheit', 'Die ganze Seite', 'Einzelne Passagen, Fakten und Entitäten'],
  ['Wichtige Signale', 'Relevanz, Technik, Links, Nutzersignale', 'Zusätzlich Eindeutigkeit, Zitierfähigkeit und Erwähnungen'],
  ['Erfolg sichtbar an', 'Rankings, Klicks, Anfragen', 'Nennungen in KI-Antworten, Verweise, Anfragen'],
];

export const geoModules = [
  {
    title: 'Technischer Zugang',
    text: 'Prüfung und Freigabe der KI-Crawler in der robots.txt, serverseitig gerenderte Inhalte, saubere Sitemap, schnelle Ladezeiten und eine llms.txt als ergänzende Übersicht für Sprachmodelle.',
  },
  {
    title: 'Strukturierte Daten',
    text: 'Organization, LocalBusiness, Service, Person, FAQPage und BreadcrumbList nach Schema.org, verknüpft über feste Kennungen, damit Unternehmen, Ansprechpartner und Leistungen eindeutig zusammengehören.',
  },
  {
    title: 'Entität und Konsistenz',
    text: 'Abgleich von Name, Adresse und Telefonnummer mit Impressum, Google-Unternehmensprofil, Bing Places, Apple Business Connect und den wichtigsten Verzeichnissen. Verknüpfung der offiziellen Profile.',
  },
  {
    title: 'Zitierfähige Inhalte',
    text: 'Überarbeitung der wichtigsten Seiten nach dem Prinzip Antwort zuerst: klare Definitionen, Abläufe, Vergleiche und echte Kundenfragen, so formuliert, dass jeder Abschnitt auch allein verständlich ist.',
  },
  {
    title: 'Vertrauen und Belege',
    text: 'Echte Referenzen und Bewertungen sichtbar machen, Autorenschaft und Aktualität kennzeichnen, Erwähnungen auf passenden Plattformen und in der Region aufbauen.',
  },
  {
    title: 'Beobachtung',
    text: 'Regelmäßige Tests mit den Fragen, die Ihre Kunden tatsächlich stellen, in ChatGPT, Perplexity, Copilot und Google. So sehen Sie, ob und wie Ihr Unternehmen genannt wird, und wir sehen, wo nachgeschärft werden muss.',
  },
];

export const geoSteps = [
  {
    title: 'Bestandsaufnahme',
    text: 'Wir prüfen, was KI-Systeme heute über Ihr Unternehmen sagen, ob die Crawler Ihre Website lesen können und wie eindeutig Ihre Angaben im Netz sind.',
  },
  {
    title: 'Fundament',
    text: 'Technik, strukturierte Daten und Konsistenz der Unternehmensangaben werden in Ordnung gebracht. Das wirkt gleichzeitig für Google und für KI-Suchsysteme.',
  },
  {
    title: 'Inhalte',
    text: 'Die wichtigsten Seiten bekommen zitierfähige Antworten, Definitionen und Fragen aus der Praxis. Neue Inhalte entstehen dort, wo Ihre Kunden Fragen haben.',
  },
  {
    title: 'Beobachten und nachschärfen',
    text: 'Wir testen regelmäßig mit echten Fragen, dokumentieren die Nennungen und passen Inhalte und Signale an.',
  },
];

export const geoFaqs = [
  {
    q: 'Was ist GEO?',
    a: 'GEO steht für Generative Engine Optimization. Gemeint ist die Optimierung einer Website und der Unternehmensinformationen für KI-gestützte Suchsysteme wie ChatGPT, Perplexity, Claude, Microsoft Copilot und Google AI Overviews, damit ein Unternehmen in deren Antworten genannt und als Quelle zitiert wird.',
  },
  {
    q: 'Was ist der Unterschied zwischen GEO und SEO?',
    a: 'SEO zielt auf gute Positionen in den Ergebnislisten von Suchmaschinen. GEO zielt darauf, in den ausformulierten Antworten von KI-Systemen genannt zu werden. Beides baut auf demselben Fundament auf: einer technisch sauberen Website mit klaren Inhalten. GEO legt zusätzlich Wert auf zitierfähige Passagen, strukturierte Daten und eine eindeutige, überall gleich beschriebene Unternehmensidentität.',
  },
  {
    q: 'Ersetzt GEO die klassische Suchmaschinenoptimierung?',
    a: 'Nein. Google beschreibt die Optimierung für seine KI-Funktionen ausdrücklich als Teil guter Suchmaschinenoptimierung, und viele KI-Systeme stützen sich auf Suchindizes. Wer bei Google und Bing gut gefunden wird, hat die besten Voraussetzungen, auch in KI-Antworten aufzutauchen. GEO ergänzt SEO, es ersetzt sie nicht.',
  },
  {
    q: 'In welchen KI-Systemen kann mein Unternehmen auftauchen?',
    a: 'Relevant sind vor allem ChatGPT mit seiner Websuche, Perplexity, Claude, Microsoft Copilot sowie die AI Overviews und der KI-Modus in der Google-Suche. Jedes System nutzt eigene Crawler und Quellen, deshalb setzen wir die Grundlagen so um, dass sie für alle gleichzeitig wirken.',
  },
  {
    q: 'Wie lange dauert es, bis GEO wirkt?',
    a: 'Technische Änderungen und strukturierte Daten werden mit dem nächsten Besuch der Crawler gelesen. Bis sich das in Antworten von KI-Systemen niederschlägt, vergehen je nach System und Wettbewerb einige Wochen bis Monate. Eine Garantie auf eine Nennung kann seriös niemand geben, weil die Systeme ihre Antworten selbst zusammenstellen.',
  },
  {
    q: 'Kann man eine Nennung in ChatGPT kaufen oder garantieren?',
    a: 'Nein. Die Antworten von ChatGPT, Perplexity und anderen Systemen lassen sich nicht kaufen. Man kann aber dafür sorgen, dass die Informationen über ein Unternehmen leicht zu finden, eindeutig und vertrauenswürdig sind. Genau daran arbeitet GEO.',
  },
  {
    q: 'Braucht meine Website eine llms.txt?',
    a: 'Eine llms.txt ist eine Textdatei, die Sprachmodellen eine kompakte Übersicht über die wichtigsten Inhalte einer Website gibt. Sie schadet nicht und ist schnell eingerichtet, ist aber kein Ersatz für gute Inhalte und saubere Technik. Wir richten sie als Ergänzung ein, der Schwerpunkt liegt auf den Inhalten selbst.',
  },
  {
    q: 'Für welche Unternehmen lohnt sich GEO?',
    a: 'Für alle, deren Kunden vor einer Entscheidung recherchieren: Handwerksbetriebe, Praxen, Kanzleien, Steuerberater, Immobilienmakler, B2B-Dienstleister und Mittelstand. Wer bei Fragen wie welcher Betrieb in meiner Region ist empfehlenswert genannt wird, gewinnt Vertrauen, bevor der erste Kontakt entsteht.',
  },
  {
    q: 'Bietet Fylu Marketing GEO auch außerhalb des Saarlands an?',
    a: 'Ja. Fylu Marketing sitzt im Saarland und betreut Unternehmen in der ganzen Region, arbeitet aber genauso für Unternehmen in ganz Deutschland. Die Zusammenarbeit läuft persönlich, telefonisch oder per Video.',
  },
];

