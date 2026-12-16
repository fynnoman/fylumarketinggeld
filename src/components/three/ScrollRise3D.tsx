'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

/** Kippt ein Element beim Hereinscrollen aus der Tiefe nach vorne (scroll-gebunden). */
export default function ScrollRise3D({
  children,
  className = '',
  flip = false,
}: {
  children: ReactNode;
  className?: string;
  flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const rotateX = useTransform(p, [0, 1], [26, 0]);
  const rotateY = useTransform(p, [0, 1], [flip ? 10 : -10, 0]);
  const z = useTransform(p, [0, 1], [-220, 0]);

  return (
    <div ref={ref} className={`[perspective:1600px] ${className}`}>
      <motion.div style={{ rotateX, rotateY, z, transformOrigin: '50% 100%' }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
