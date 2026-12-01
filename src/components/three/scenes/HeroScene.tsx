import { useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Motorcycle } from '../models/Motorcycle';
import { LookAt, ReadySignal, Sparks, Studio, WrenchCursor, useDragRotate, type SceneProps, type SparksHandle } from './common';

export const HERO_CAMERA = { position: [2.7, 1.25, 3.3] as [number, number, number], fov: 32, target: [0, 0.55, 0] as [number, number, number] };
export const HERO_INITIAL_ROT = -0.35;

function Rig({ reducedMotion, still, lowPower }: Pick<SceneProps, 'reducedMotion' | 'still' | 'lowPower'>) {
  const bike = useRef<THREE.Group>(null);
  const sparks = useRef<SparksHandle | null>(null);
  const hover = useRef({ p: new THREE.Vector3(), on: false });
  const last = useRef(0);
  const invalidate = useThree((s) => s.invalidate);
  useDragRotate(bike, { auto: reducedMotion || still ? 0 : 0.28, initial: HERO_INITIAL_ROT, enabled: !still });

  const onMove = (e: any) => {
    if (still) return;
    hover.current.p.copy(e.point);
    hover.current.on = true;
    const now = performance.now();
    if (!reducedMotion && now - last.current > 45) {
      last.current = now;
      sparks.current?.emit(e.point, e.pointerType === 'touch' ? 10 : 4);
    }
    invalidate();
  };

  return (
    <>
      <group ref={bike} rotation={[0, HERO_INITIAL_ROT, 0]}>
        <Motorcycle onPointerMove={onMove} onPointerOut={() => (hover.current.on = false)} />
      </group>
      {!still && !lowPower && <WrenchCursor target={hover} />}
      {!still && <Sparks handle={sparks} />}
    </>
  );
}

export default function HeroScene({ paused, reducedMotion, lowPower, still, onReady }: SceneProps) {
  const frameloop = paused ? 'never' : still || reducedMotion ? 'demand' : 'always';
  return (
    <Canvas
      frameloop={frameloop}
      dpr={still ? 2 : [1, 1.5]}
      camera={{ position: HERO_CAMERA.position, fov: HERO_CAMERA.fov, near: 0.1, far: 30 }}
      gl={{ antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!still }}
    >
      <LookAt target={HERO_CAMERA.target} position={HERO_CAMERA.position} />
      <Studio lowPower={lowPower} />
      <Rig reducedMotion={reducedMotion} still={still} lowPower={lowPower} />
      <ReadySignal onReady={onReady} />
    </Canvas>
  );
}
