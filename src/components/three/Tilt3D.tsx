'use client';

import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { ReactNode } from 'react';

/**
 * 3D-Neigung mit Lichtreflex. Nur bei Maus (pointer: fine), Touch bleibt flach.
 */
export default function Tilt3D({
  children,
  className = '',
  max = 7,
  glare = true,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
}) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const go = useMotionValue(0);
  const cfg = { stiffness: 160, damping: 18, mass: 0.6 };
  const srx = useSpring(rx, cfg);
  const sry = useSpring(ry, cfg);
  const sgo = useSpring(go, cfg);
  const bg = useMotionTemplate`radial-gradient(520px circle at ${gx}% ${gy}%, rgba(255,255,255,0.32), rgba(103,232,249,0.10) 35%, transparent 60%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ry.set((x - 0.5) * max * 2);
    rx.set(-(y - 0.5) * max * 2);
    gx.set(x * 100);
    gy.set(y * 100);
    go.set(1);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    go.set(0);
  };

  return (
    <div className={`[perspective:1400px] ${className}`}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry }}
        className="relative h-full will-change-transform"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            style={{ background: bg, opacity: sgo }}
            className="pointer-events-none absolute inset-0 rounded-3xl mix-blend-soft-light z-20"
          />
        )}
      </motion.div>
    </div>
  );
}
