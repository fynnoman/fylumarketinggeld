'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

/** Butterweiches Scrollen (Lenis). Aus bei reduced-motion und auf Touch-Geraeten (nativ). */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -80 },
      syncTouch: false,
    });
    document.documentElement.classList.add('lenis');
    let id = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      document.documentElement.classList.remove('lenis');
    };
  }, []);
  return null;
}
