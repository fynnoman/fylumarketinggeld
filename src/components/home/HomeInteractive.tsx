"use client";

import Link from "next/link";
import { useEffect } from "react";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/contact";
import { openConsentSettings } from "@/lib/consent";
import { trackEvent } from "@/lib/track";

/* ---------------- Abschluss ---------------- */
export function HomeCta() {
  return (
    <section
      id="kontakt"
      className="ap-cta scroll-mt-16"
      aria-labelledby="ap-cta-title"
    >
      <div className="ap-container">
        <div className="ap-cta__grid" data-reveal>
          <h2 id="ap-cta-title">Lassen Sie uns sprechen.</h2>
          <div>
            <p>
              Ein kostenloses Erstgespräch, fünfzehn bis dreißig Minuten. Sie
              hören persönlich von uns, meist innerhalb von 24 Stunden.
            </p>
            <div className="ap-cta__actions">
              <a
                href="/buchen"
                className="ap-btn ap-btn--light"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "home_cta",
                    label: "projekt_anfragen",
                    destination: "/buchen",
                  })
                }
              >
                Projekt anfragen
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="ap-btn ap-btn--ghost"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "home_cta",
                    label: "anrufen",
                    destination: "tel",
                  })
                }
              >
                {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ap-btn ap-btn--ghost"
                onClick={() =>
                  trackEvent("cta_click", {
                    location: "home_cta",
                    label: "whatsapp",
                    destination: "whatsapp",
                  })
                }
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function HomeFooter() {
  return (
    <footer className="ap-foot">
      <div className="ap-container">
        <div className="ap-foot__cols">
          <div className="ap-foot__brand">
            <h3>Fylu Marketing</h3>
            <p>
              Marke, Website und Sichtbarkeit aus dem Saarland. Im Saarland
              zuhause, für Unternehmen überall.
            </p>
          </div>
          <div>
            <h3>Leistungen</h3>
            <ul>
              <li>
                <Link href="/webdesign-saarland">Webdesign</Link>
              </li>
              <li>
                <Link href="/seo-saarland">SEO</Link>
              </li>
              <li>
                <Link href="/geo-agentur-saarland">GEO für KI-Suche</Link>
              </li>
              <li>
                <Link href="/local-seo-saarland">Local SEO</Link>
              </li>
              <li>
                <Link href="/google-ads-saarland">Google Ads</Link>
              </li>
              <li>
                <Link href="/software-saarland">Software</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Fylu</h3>
            <ul>
              <li>
                <Link href="/referenzen">Referenzen</Link>
              </li>
              <li>
                <Link href="/buchen">Projekt anfragen</Link>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href="mailto:kontakt@fylumarketing.de">
                  kontakt@fylumarketing.de
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3>Rechtliches</h3>
            <ul>
              <li>
                <Link href="/impressum">Impressum</Link>
              </li>
              <li>
                <Link href="/datenschutz">Datenschutz</Link>
              </li>
              <li>
                <Link href="/agb">AGB</Link>
              </li>
              <li>
                <button type="button" onClick={openConsentSettings}>
                  Cookie-Einstellungen
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="ap-foot__legal">
          <span>
            © {new Date().getFullYear()} Fylu Marketing. Alle Rechte
            vorbehalten.
          </span>
          <span>Saarland</span>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- Einblenden ---------------- */
export function RevealInitAp() {
  useEffect(() => {
    const root = document.querySelector(".ap");
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.9) el.classList.add("is-in");
    });
    root.classList.add("ap-js");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => !el.classList.contains("is-in") && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
