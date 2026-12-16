'use client';

import { useSyncExternalStore } from 'react';

let cached: boolean | null = null;

function detect() {
  if (cached !== null) return cached;
  cached = false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return cached;
  try {
    const c = document.createElement('canvas');
    cached = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    cached = false;
  }
  return cached;
}

const noop = () => () => {};

/** true, sobald WebGL verfuegbar ist und kein reduced-motion gewuenscht wird. Server: false. */
export function useCan3D() {
  return useSyncExternalStore(noop, detect, () => false);
}
