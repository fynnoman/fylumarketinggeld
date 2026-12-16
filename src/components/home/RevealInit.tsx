'use client';

import { useEffect } from 'react';

/** Schaltet die Abschnitts-Eingaenge ein. Ohne JS bleibt alles sofort sichtbar. */
export default function RevealInit() {
  useEffect(() => {
    const root = document.querySelector('.fy');
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
    // Was beim Laden schon im Bild ist, sofort zeigen
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('is-in');
    });
    root.classList.add('fy-js');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    els.forEach((el) => !el.classList.contains('is-in') && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
