'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * WebGL-Layer fuer das Hero-Foto.
 * - Cursor zieht eine fluessige Spur (Trail-Canvas als Displacement-Map)
 * - Refraction + chromatische Aberration entlang der Spur
 * - Maus-Parallax und Scroll-Warp (Zoom, Wellen, RGB-Split)
 * Liegt exakt ueber dem next/image Foto (gleiches object-cover + object-position),
 * blendet erst nach dem Laden der Textur ein. Faellt das aus, bleibt das normale Bild.
 */

const TRAIL_SIZE = 256;

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform sampler2D uTrail;
  uniform vec2 uRes;
  uniform vec2 uImg;
  uniform float uPosX;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uScroll;
  uniform float uIntro;

  vec2 coverUv(vec2 uv) {
    float rs = uRes.x / uRes.y;
    float ri = uImg.x / uImg.y;
    vec2 scale = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
    vec2 offset = vec2((1.0 - scale.x) * uPosX, (1.0 - scale.y) * 0.5);
    return uv * scale + offset;
  }

  void main() {
    vec2 uv = vUv;

    // Trail: Hoehe + Gradient = Brechung
    float e = 1.5 / ${TRAIL_SIZE}.0;
    float h  = texture2D(uTrail, uv).r;
    float hx = texture2D(uTrail, uv + vec2(e, 0.0)).r - texture2D(uTrail, uv - vec2(e, 0.0)).r;
    float hy = texture2D(uTrail, uv + vec2(0.0, e)).r - texture2D(uTrail, uv - vec2(0.0, e)).r;
    vec2 grad = vec2(hx, hy);

    // Intro: leichte Wellen, die sich beim Laden beruhigen
    float introWave = sin(uv.y * 18.0 + uTime * 2.4) * 0.012 * (1.0 - uIntro);

    // Scroll-Warp: Zoom zum Zentrum + Wellen
    vec2 c = uv - 0.5;
    float s = uScroll;
    uv = 0.5 + c * (1.0 - s * 0.16);
    uv.x += sin(uv.y * 9.0 + uTime * 1.3) * 0.018 * s;

    // Maus-Parallax
    uv += (uMouse - 0.5) * -0.014;

    uv += introWave;
    uv -= grad * 0.10;

    vec2 base = coverUv(uv);
    float split = 0.0008 + h * 0.026 + s * 0.012;
    vec2 dir = normalize(grad + 0.0001) * split;
    float r = texture2D(uTex, base + dir).r;
    float g = texture2D(uTex, base).g;
    float b = texture2D(uTex, base - dir).b;
    vec3 col = vec3(r, g, b);

    // Cyan Glanz auf der Spur
    col += vec3(0.30, 0.82, 0.99) * h * 0.20;
    // Spekulare Kante
    col += pow(clamp(length(grad) * 6.0, 0.0, 1.0), 2.0) * 0.18;

    // Scroll: abdunkeln
    col *= 1.0 - s * 0.45;

    gl_FragColor = vec4(col, 1.0);
  }
`;

function createLiquid() {
  const canvas = document.createElement('canvas');
  canvas.width = TRAIL_SIZE;
  canvas.height = TRAIL_SIZE;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, TRAIL_SIZE, TRAIL_SIZE);
  const trail = new THREE.CanvasTexture(canvas);
  trail.minFilter = THREE.LinearFilter;
  trail.magFilter = THREE.LinearFilter;

  const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
      uTex: { value: null },
      uTrail: { value: trail },
      uRes: { value: new THREE.Vector2(1, 1) },
      uImg: { value: new THREE.Vector2(1536, 1024) },
      uPosX: { value: 0.85 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uIntro: { value: 0 },
    },
    depthTest: false,
    depthWrite: false,
  });

  const p = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, px: -1, py: -1, active: false };
  let intro = 0;
  let disposed = false;

  return {
    material,
    load(url: string, onReady: () => void) {
      new THREE.TextureLoader().load(url, (tex) => {
        if (disposed) return tex.dispose();
        // bewusst ohne sRGB-Konvertierung: Shader gibt die Pixel 1:1 aus
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
        material.uniforms.uTex.value = tex;
        onReady();
      });
    },
    setSize(w: number, h: number) {
      material.uniforms.uRes.value.set(w, h);
      // object-position aus dem Hero: 82% / 85% / 88%
      material.uniforms.uPosX.value = w >= 1024 ? 0.88 : w >= 768 ? 0.85 : 0.82;
    },
    pointer(x: number, y: number) {
      p.tx = x;
      p.ty = y;
      p.active = true;
    },
    update(time: number, delta: number, scroll: number) {
      const u = material.uniforms;
      u.uTime.value = time;
      if (u.uTex.value) intro = Math.min(1, intro + delta * 0.55);
      u.uIntro.value = 1 - Math.pow(1 - intro, 3);
      u.uScroll.value = scroll;

      p.x += (p.tx - p.x) * Math.min(1, delta * 9);
      p.y += (p.ty - p.y) * Math.min(1, delta * 9);
      u.uMouse.value.set(p.x, p.y);

      // Spur ausblenden + neuen Punkt malen
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(0,0,0,${Math.min(1, delta * 2.6)})`;
      ctx.fillRect(0, 0, TRAIL_SIZE, TRAIL_SIZE);

      if (p.active) {
        const cx = p.x * TRAIL_SIZE;
        const cy = (1 - p.y) * TRAIL_SIZE;
        const px = p.px < 0 ? cx : p.px;
        const py = p.py < 0 ? cy : p.py;
        const dist = Math.hypot(cx - px, cy - py);
        const steps = Math.max(1, Math.ceil(dist / 3));
        const speed = Math.min(1, dist / 14);
        const radius = TRAIL_SIZE * (0.07 + speed * 0.05);
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < steps; i++) {
          const t = (i + 1) / steps;
          const x = px + (cx - px) * t;
          const y = py + (cy - py) * t;
          const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
          const a = (0.05 + speed * 0.12) / Math.sqrt(steps);
          g.addColorStop(0, `rgba(255,255,255,${a})`);
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        }
        p.px = cx;
        p.py = cy;
      }
      trail.needsUpdate = true;
    },
    dispose() {
      disposed = true;
      material.uniforms.uTex.value?.dispose?.();
      material.dispose();
      trail.dispose();
    },
  };
}

function LiquidPlane({
  sectionRef,
  onReady,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  onReady: () => void;
}) {
  const { size } = useThree();
  const [liquid] = useState(createLiquid);
  const readyRef = useRef(onReady);

  useEffect(() => {
    readyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    liquid.load('/hero-fylu-gl.webp', () => readyRef.current());
    return () => liquid.dispose();
  }, [liquid]);

  useEffect(() => {
    liquid.setSize(size.width, size.height);
  }, [size, liquid]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const y = 1 - (e.clientY - r.top) / r.height;
      if (y < 0 || y > 1) return;
      liquid.pointer((e.clientX - r.left) / r.width, y);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [sectionRef, liquid]);

  useFrame((state, delta) => {
    const el = sectionRef.current;
    let scroll = 0;
    if (el) {
      const r = el.getBoundingClientRect();
      scroll = THREE.MathUtils.clamp(-r.top / r.height, 0, 1);
    }
    liquid.update(state.clock.elapsedTime, delta, scroll);
  });

  return (
    <mesh material={liquid.material} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

export default function HeroLiquid({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const wrapRef = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '100px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, [sectionRef]);

  return (
    <div
      ref={wrapRef}
      aria-hidden
      className="absolute inset-0 transition-opacity duration-700"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <Canvas
        orthographic
        dpr={[1, 1.5]}
        frameloop={visible ? 'always' : 'never'}
        gl={{ antialias: false, alpha: false, powerPreference: 'high-performance' }}
        style={{ position: 'absolute', inset: 0 }}
      >
        <LiquidPlane sectionRef={sectionRef} onReady={onReady} />
      </Canvas>
    </div>
  );
}
