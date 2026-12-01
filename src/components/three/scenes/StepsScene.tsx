import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Motorcycle } from '../models/Motorcycle';
import { LookAt, ReadySignal, Studio, applyExplode, collectRig, type SceneProps } from './common';

export const STEPS_CAMERA = { position: [1.2, 1.5, 4.1] as [number, number, number], fov: 34, target: [0, 0.6, 0] as [number, number, number] };

const damp = THREE.MathUtils.damp;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** 0 → 1 → 0 window */
const bump = (a: number, b: number, c: number, d: number, v: number) => smooth(a, b, v) * (1 - smooth(c, d, v));

/** Rotation keyframes per stage: diagnose · repair · test ride · delivery */
const ROT = [0.15, -0.65, 0.0, -0.85];
const rotAt = (t: number) => {
  const i = Math.min(Math.floor(t), 2);
  const f = smooth(0.35, 0.85, t - i);
  return ROT[i] + (ROT[i + 1] - ROT[i]) * f;
};

/** Reads the scroll position of the How-we-repair section and keeps a 0..3 stage value. */
function useScrollStage(sectionId: string, fixed?: number) {
  const target = useRef(fixed ?? 0);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (fixed !== undefined) return;
    const el = document.getElementById(sectionId);
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = clamp01((vh * 0.45 - r.top) / Math.max(r.height - vh * 0.7, 1));
      target.current = p * 3;
      invalidate();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [sectionId, fixed]);
  return target;
}

function Rig({ sectionId, fixedStage, reducedMotion }: { sectionId: string; fixedStage?: number; reducedMotion?: boolean }) {
  const bike = useRef<THREE.Group>(null);
  const holder = useRef<THREE.Group>(null);
  const scanner = useRef<THREE.Mesh>(null);
  const wrench = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const streaks = useRef<THREE.Group>(null);
  const rig = useRef<ReturnType<typeof collectRig> | null>(null);
  const stage = useRef(fixedStage ?? 0);
  const target = useScrollStage(sectionId, fixedStage);
  const invalidate = useThree((s) => s.invalidate);

  const scanMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffb067', transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }), []);
  const haloMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#36d27a', transparent: true, opacity: 0, depthWrite: false }), []);
  const streakMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff7a1a', transparent: true, opacity: 0 }), []);
  const steel = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e3e7ec', metalness: 1, roughness: 0.2 }), []);

  useFrame((st, dt) => {
    if (!rig.current) rig.current = collectRig(bike.current);
    const d = Math.min(dt, 0.05);
    const instant = fixedStage !== undefined || reducedMotion;
    stage.current = instant ? target.current : damp(stage.current, target.current, 5, d);
    const t = stage.current;

    // 1 Diagnose — a scanning ring sweeps the bike
    const scanOn = 1 - smooth(0.7, 1.0, t);
    if (scanner.current) {
      const sweep = (t % 1) / 1;
      scanner.current.position.x = -1.05 + 2.1 * (fixedStage !== undefined ? 0.55 : (Math.sin(st.clock.elapsedTime * 1.6) * 0.5 + 0.5) * 0.6 + sweep * 0.4);
      scanner.current.visible = scanOn > 0.01;
      scanMat.opacity = 0.85 * scanOn;
    }
    // 2 Repair — exploded view + spinning spanner
    const explode = bump(0.55, 1.05, 1.55, 2.0, t);
    if (rig.current) applyExplode(rig.current.parts, explode);
    if (wrench.current) {
      wrench.current.visible = explode > 0.05;
      wrench.current.scale.setScalar(explode);
      wrench.current.rotation.z = st.clock.elapsedTime * (reducedMotion ? 0 : 2.5);
    }
    // 3 Test ride — wheels spin, road streaks
    const ride = bump(1.75, 2.15, 2.65, 2.95, t);
    if (rig.current) for (const w of rig.current.wheels) w.rotation.z -= ride * d * 14;
    if (streaks.current) {
      streaks.current.children.forEach((c, i) => {
        c.position.x = ((((-st.clock.elapsedTime * 3.2 + i * 0.73) % 4) + 4) % 4) - 2;
      });
      streakMat.opacity = ride * 0.8;
      streaks.current.visible = ride > 0.01;
    }
    if (holder.current) holder.current.position.y = ride * Math.abs(Math.sin(st.clock.elapsedTime * 11)) * 0.008;
    // 4 Delivery — green halo + hero angle
    const done = smooth(2.55, 2.95, t);
    if (halo.current) {
      haloMat.opacity = done * 0.7;
      halo.current.scale.setScalar(0.85 + done * 0.25);
      halo.current.visible = done > 0.01;
    }
    if (holder.current) holder.current.rotation.y = rotAt(t);

    const animating = !instant && (Math.abs(stage.current - target.current) > 1e-3 || scanOn > 0.01 || ride > 0.01 || explode > 0.05);
    if (animating) invalidate();
  });

  return (
    <group ref={holder}>
      <Motorcycle ref={bike} color="#ff6a13" />
      <mesh ref={scanner} rotation={[0, Math.PI / 2, 0]} position={[0, 0.62, 0]} material={scanMat}>
        <torusGeometry args={[0.7, 0.008, 6, 48]} />
      </mesh>
      <group ref={wrench} position={[0.1, 1.15, 0.75]}>
        <mesh material={steel} position={[0, -0.12, 0]}>
          <boxGeometry args={[0.04, 0.26, 0.016]} />
        </mesh>
        <mesh material={steel} position={[0, 0.04, 0]} rotation={[0, 0, Math.PI * 0.3]}>
          <torusGeometry args={[0.045, 0.016, 5, 10, Math.PI * 1.45]} />
        </mesh>
      </group>
      <mesh ref={halo} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} material={haloMat}>
        <ringGeometry args={[1.1, 1.18, 64]} />
      </mesh>
      <group ref={streaks}>
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh key={i} material={streakMat} position={[0, 0.005, (i % 3) * 0.35 - 0.35]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[0.5, 0.012]} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function StepsScene({
  paused,
  reducedMotion,
  lowPower,
  still,
  onReady,
  sectionId = 'how-we-repair',
  fixedStage,
}: SceneProps & { sectionId?: string; fixedStage?: number }) {
  return (
    <Canvas
      frameloop={paused ? 'never' : 'demand'}
      dpr={still ? 2 : [1, 1.5]}
      camera={{ position: STEPS_CAMERA.position, fov: STEPS_CAMERA.fov, near: 0.1, far: 30 }}
      gl={{ antialias: true, preserveDrawingBuffer: !!still }}
    >
      <LookAt target={STEPS_CAMERA.target} position={STEPS_CAMERA.position} fitAspect={1.2} />
      <Studio lowPower={lowPower} />
      <Rig sectionId={sectionId} fixedStage={fixedStage} reducedMotion={reducedMotion} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
