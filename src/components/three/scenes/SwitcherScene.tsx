import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Motorcycle } from '../models/Motorcycle';
import { Scooter } from '../models/Scooter';
import { LookAt, ReadySignal, Studio, useDragRotate, type SceneProps } from './common';

export type Vehicle = 'motorcycle' | 'scooter';
export const SWITCH_CAMERA = { position: [2.9, 1.35, 3.0] as [number, number, number], fov: 32, target: [0, 0.55, 0] as [number, number, number] };
export const SWITCH_INITIAL_ROT = -0.5;

const damp = THREE.MathUtils.damp;

function Rig({ vehicle, still, reducedMotion }: { vehicle: Vehicle; still?: boolean; reducedMotion?: boolean }) {
  const turntable = useRef<THREE.Group>(null);
  const moto = useRef<THREE.Group>(null);
  const scoot = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const rot = useDragRotate(turntable, { initial: SWITCH_INITIAL_ROT, enabled: !still });
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    // showcase spin on every switch (skipped for reduced motion)
    if (!reducedMotion) rot.current.rotY += Math.PI * 2;
    invalidate();
  }, [vehicle]);

  useFrame((_, dt) => {
    const d = still ? 1 : Math.min(dt, 0.05);
    let moving = false;
    for (const [ref, on] of [
      [moto, vehicle === 'motorcycle'],
      [scoot, vehicle === 'scooter'],
    ] as const) {
      const g = ref.current;
      if (!g) continue;
      const target = on ? 1 : 0;
      const s = still || reducedMotion ? target : damp(g.scale.x, target, 9, d);
      g.scale.setScalar(Math.max(s, 0.0001));
      g.position.y = (1 - s) * -0.4;
      g.visible = s > 0.01;
      if (Math.abs(s - target) > 1e-3) moving = true;
    }
    if (moving) invalidate();
  });

  return (
    <group ref={turntable} rotation={[0, SWITCH_INITIAL_ROT, 0]}>
      <group ref={moto}>
        <Motorcycle color="#ff6a13" />
      </group>
      <group ref={scoot} scale={0.0001} visible={false}>
        <Scooter color="#cfd5dd" />
      </group>
      {/* turntable disc */}
      <mesh position={[0, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.18, 1.24, 64]} />
        <meshBasicMaterial color="#ff7a1a" transparent opacity={0.55} />
      </mesh>
    </group>
  );
}

export default function SwitcherScene({ paused, reducedMotion, lowPower, still, onReady, vehicle = 'motorcycle' }: SceneProps & { vehicle?: Vehicle }) {
  return (
    <Canvas
      frameloop={paused ? 'never' : 'demand'}
      dpr={still ? 2 : [1, 1.5]}
      camera={{ position: SWITCH_CAMERA.position, fov: SWITCH_CAMERA.fov, near: 0.1, far: 30 }}
      gl={{ antialias: true, preserveDrawingBuffer: !!still }}
    >
      <LookAt target={SWITCH_CAMERA.target} position={SWITCH_CAMERA.position} />
      <Studio lowPower={lowPower} />
      <Rig vehicle={vehicle} still={still} reducedMotion={reducedMotion} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
