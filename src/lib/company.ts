// Gesicherte Unternehmensangaben. Grundlage für sichtbare Fakten, llms.txt und strukturierte Daten.
// Nur Angaben, die im Impressum oder auf der Website bereits belegt sind.

export const SITE_URL = 'https://www.fylumarketing.de';

export const company = {
  name: 'Fylu Marketing',
  shortName: 'Fylu',
  owner: 'Fynn Schulz',
  street: 'Heiligenbornstr. 7',
  postalCode: '66359',
  city: 'Bous',
  region: 'Saarland',
  country: 'Deutschland',
  phone: '+49 151 684 88999',
  email: 'kontakt@fylumarketing.de',
  linkedin: 'https://www.linkedin.com/in/fynn-schulz/',
  instagram: 'https://www.instagram.com/fylumarketing/',
  summary:
    'Fylu Marketing ist eine Agentur für Marke, Website und Sichtbarkeit aus dem Saarland. Positionierung, Branding, Webdesign, technisches SEO, Local SEO, GEO für KI-Suchsysteme, Google Ads und die technische Infrastruktur entstehen aus einer Hand, mit Fynn Schulz als festem Ansprechpartner vom ersten Gespräch bis zum Launch. Fylu Marketing arbeitet für Unternehmen im ganzen Saarland und in ganz Deutschland.',
};

export const companyFacts: { label: string; value: string }[] = [
  { label: 'Was', value: 'Agentur für Marke, Website, SEO, GEO, Google Ads und Software' },
  { label: 'Wo', value: 'Saarland, für Unternehmen im ganzen Saarland und deutschlandweit' },
  { label: 'Ansprechpartner', value: 'Fynn Schulz, vom ersten Gespräch bis zum Launch' },
  { label: 'Für wen', value: 'Handwerk, Praxen, Kanzleien, Steuerberater, Immobilienmakler, B2B-Dienstleister, Mittelstand' },
  { label: 'Dauer', value: 'Kompakte Auftritte zwei bis vier Wochen, größere Vorhaben vier bis sechs Wochen' },
  { label: 'Kosten', value: 'Individuelles Angebot nach dem Vorgespräch, keine monatliche Grundgebühr' },
  { label: 'Erstgespräch', value: 'Kostenlos, fünfzehn bis dreißig Minuten, telefonisch oder per Video' },
];

export const servicePages: { name: string; path: string; text: string }[] = [
  { name: 'Webdesign Saarland', path: '/webdesign-saarland', text: 'Individuell gestaltete Websites ohne Template, Design, Texte und Entwicklung aus einer Hand.' },
  { name: 'Website erstellen lassen', path: '/website-erstellen-lassen', text: 'Ablauf, Umfang und Voraussetzungen für eine neue Unternehmenswebsite.' },
  { name: 'Landingpage erstellen lassen', path: '/landingpage-erstellen-lassen', text: 'Fokussierte Seiten für Kampagnen, Google Ads und Meta Ads.' },
  { name: 'SEO Saarland', path: '/seo-saarland', text: 'Technische Grundlage, Inhalte, Local SEO und laufende Betreuung.' },
  { name: 'SEO Agentur Saarland', path: '/seo-agentur-saarland', text: 'Suchmaschinenoptimierung als laufende Zusammenarbeit.' },
  { name: 'Local SEO Saarland', path: '/local-seo-saarland', text: 'Google-Unternehmensprofil, einheitliche Unternehmensangaben, Bewertungen und lokale Signale.' },
  { name: 'GEO Agentur Saarland', path: '/geo-agentur-saarland', text: 'Sichtbarkeit in ChatGPT, Perplexity, Claude, Microsoft Copilot und Google AI Overviews.' },
  { name: 'Google Ads Saarland', path: '/google-ads-saarland', text: 'Kampagnen-Setup, Conversion-Tracking, Betreuung und Landingpage-Optimierung.' },
  { name: 'Software Saarland', path: '/software-saarland', text: 'Web-Apps, individuelle Software, ERP, CRM, API- und KI-Integration.' },
  { name: 'Programmierer Saarland', path: '/programmierer-saarland', text: 'Webentwicklung und Softwareentwicklung mit TypeScript, React, Next.js, Node.js und Python.' },
  { name: 'App entwickeln lassen', path: '/app-entwickeln-lassen', text: 'Web-Apps, PWAs sowie Apps für iOS und Android.' },
  { name: 'Webdesign für Handwerksbetriebe', path: '/webdesign-handwerk', text: 'Websites für etablierte Handwerksbetriebe.' },
  { name: 'Webdesign für Autoaufbereitung', path: '/webdesign-autoaufbereitung', text: 'Websites für Fahrzeugaufbereitung und Autopflege.' },
  { name: 'Referenzen', path: '/referenzen', text: 'Umgesetzte Projekte mit Kunde, Branche, Ort und Leistungen.' },
  { name: 'Projekt anfragen', path: '/buchen', text: 'Kostenloses Vorgespräch anfragen.' },
];
