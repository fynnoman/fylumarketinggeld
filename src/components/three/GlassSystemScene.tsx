'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
} from '@react-three/drei';
import type { MotionValue } from 'framer-motion';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

/**
 * Gepinnte 3D-Szene: ein Glaskoerper mit echter Lichtbrechung,
 * der sich beim Scrollen durch drei Formen bewegt:
 * 0 Marke (facettierter Kristall), 1 Website (Struktur), 2 Wachstum (Knoten).
 */

type Props = {
  progress: MotionValue<number>;
  active: boolean;
  mobile: boolean;
};

const smooth = (t: number) => t * t * (3 - 2 * t);

function GlassMaterial({ mobile, color }: { mobile: boolean; color: string }) {
  return (
    <MeshTransmissionMaterial
      samples={mobile ? 4 : 8}
      resolution={mobile ? 256 : 768}
      transmission={1}
      thickness={1.1}
      roughness={0.04}
      ior={1.45}
      chromaticAberration={0.55}
      anisotropicBlur={0.2}
      distortion={0.35}
      distortionScale={0.4}
      temporalDistortion={0.12}
      clearcoat={1}
      attenuationDistance={2.4}
      attenuationColor={color}
      color="#ffffff"
      backside={!mobile}
      backsideThickness={0.6}
    />
  );
}

function Shapes({ progress, mobile }: { progress: MotionValue<number>; mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const refA = useRef<THREE.Group>(null);
  const refB = useRef<THREE.Group>(null);
  const refC = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const p = progress.get();
    const stage = THREE.MathUtils.clamp(p * 1.25 - 0.1, 0, 1) * 2; // 0..2
    const t = state.clock.elapsedTime;

    pointer.current.x += (state.pointer.x - pointer.current.x) * Math.min(1, delta * 3);
    pointer.current.y += (state.pointer.y - pointer.current.y) * Math.min(1, delta * 3);

    if (group.current) {
      group.current.rotation.y = pointer.current.x * 0.5;
      group.current.rotation.x = -pointer.current.y * 0.35;
      group.current.position.x = mobile ? 0 : 1.5;
      group.current.position.y = mobile ? 0.8 : 0;
    }

    [refA.current, refB.current, refC.current].forEach((g, i) => {
      if (!g) return;
      const d = stage - i;
      const w = smooth(THREE.MathUtils.clamp(1 - Math.abs(d) * 1.35, 0, 1));
      g.visible = w > 0.002;
      const s = w * (mobile ? 0.56 : 1);
      g.scale.setScalar(Math.max(s, 0.0001));
      g.rotation.y = t * 0.25 + d * 2.4;
      g.rotation.x = Math.sin(t * 0.4) * 0.25 + d * 1.2;
      g.position.y = Math.sin(t * 0.8 + i) * 0.08 - d * 0.6;
    });
  });

  return (
    <group ref={group}>
      <group ref={refA}>
        <mesh>
          <icosahedronGeometry args={[1.45, 0]} />
          <GlassMaterial mobile={mobile} color="#a5f3fc" />
        </mesh>
      </group>
      <group ref={refB}>
        <RoundedBox args={[2.1, 2.1, 2.1]} radius={0.28} smoothness={6}>
          <GlassMaterial mobile={mobile} color="#e0f2fe" />
        </RoundedBox>
      </group>
      <group ref={refC}>
        <mesh>
          <torusKnotGeometry args={[0.95, 0.34, mobile ? 160 : 260, mobile ? 24 : 40, 2, 3]} />
          <GlassMaterial mobile={mobile} color="#fed7aa" />
        </mesh>
      </group>
    </group>
  );
}

/** Hinter dem Glas: leuchtende Linien und Orbit-Punkte, damit die Brechung sichtbar wird. */
function Backdrop({ progress, mobile }: { progress: MotionValue<number>; mobile: boolean }) {
  const bars = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  const dots = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const r = 2.4 + (i % 3) * 0.45;
        return {
          pos: [Math.cos(a) * r, Math.sin(a * 2) * 0.7, Math.sin(a) * r * 0.45 - 1.8] as [number, number, number],
          color: i % 5 === 0 ? '#fb923c' : i % 2 ? '#67e8f9' : '#f8fafc',
          size: 0.025 + (i % 4) * 0.012,
        };
      }),
    [],
  );

  useFrame((state) => {
    const p = progress.get();
    if (bars.current) {
      bars.current.position.x = (mobile ? 0 : 1.5) - p * 1.2;
      bars.current.rotation.z = -0.35 + p * 0.5;
    }
    if (orbit.current) {
      orbit.current.rotation.y = state.clock.elapsedTime * 0.12 + p * 2;
      orbit.current.position.x = mobile ? 0 : 1.5;
      orbit.current.position.y = mobile ? 0.8 : 0;
    }
  });

  return (
    <>
      <group ref={bars} position={[1.5, 0, -3]}>
        {Array.from({ length: 9 }, (_, i) => (
          <mesh key={i} position={[(i - 4) * 0.62, 0, 0]}>
            <planeGeometry args={[0.05 + (i % 3) * 0.03, 9]} />
            <meshBasicMaterial
              color={i === 4 ? '#fb923c' : '#22d3ee'}
              transparent
              opacity={i === 4 ? 0.95 : 0.25 + (i % 2) * 0.35}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
      <group ref={orbit}>
        {dots.map((d, i) => (
          <mesh key={i} position={d.pos}>
            <sphereGeometry args={[d.size, 16, 16]} />
            <meshBasicMaterial color={d.color} toneMapped={false} />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function GlassSystemScene({ progress, active, mobile }: Props) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.25] : [1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#0c0e10']} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <Backdrop progress={progress} mobile={mobile} />
      <Shapes progress={progress} mobile={mobile} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -2]} scale={[10, 1.4, 1]} />
        <Lightformer form="rect" intensity={2} color="#67e8f9" position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.6} color="#fdba74" position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="ring" intensity={2.5} position={[0, 0, 6]} scale={3} />
      </Environment>
    </Canvas>
  );
}
