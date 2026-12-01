/**
 * Poster / placeholder-photo renderer. Not shipped with the site.
 * Usage (via scripts/generate-images.mjs): /?scene=hero | switch-motorcycle | switch-scooter | steps&stage=1 | photo&model=motorcycle&color=%23c81e1e&rot=-0.6
 */
import { createRoot } from 'react-dom/client';
import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import HeroScene from '../../src/components/three/scenes/HeroScene';
import SwitcherScene from '../../src/components/three/scenes/SwitcherScene';
import StepsScene from '../../src/components/three/scenes/StepsScene';
import { LookAt, ReadySignal, Studio, applyExplode, collectRig } from '../../src/components/three/scenes/common';
import { Motorcycle } from '../../src/components/three/models/Motorcycle';
import { Scooter } from '../../src/components/three/models/Scooter';
import { useFrame } from '@react-three/fiber';

const q = new URLSearchParams(location.search);
const scene = q.get('scene') ?? 'hero';
const ready = () => {
  setTimeout(() => ((window as any).__READY = true), 400);
};

function PhotoRig({ model, color, rot, explode }: { model: string; color: string; rot: number; explode: number }) {
  const g = useRef<THREE.Group>(null);
  const done = useRef(false);
  useFrame(() => {
    if (done.current || !g.current) return;
    applyExplode(collectRig(g.current).parts, explode);
    done.current = true;
  });
  return (
    <group rotation={[0, rot, 0]}>
      {model === 'scooter' ? <Scooter ref={g} color={color} /> : <Motorcycle ref={g} color={color} />}
    </group>
  );
}

function Photo() {
  const model = q.get('model') ?? 'motorcycle';
  const color = q.get('color') ?? '#ff6a13';
  const rot = Number(q.get('rot') ?? -0.5);
  const explode = Number(q.get('explode') ?? 0);
  const cam = (q.get('cam') ?? '2.8,1.3,3.1').split(',').map(Number) as [number, number, number];
  const target = (q.get('target') ?? '0,0.55,0').split(',').map(Number) as [number, number, number];
  const fov = Number(q.get('fov') ?? 32);
  return (
    <Canvas frameloop="demand" dpr={2} camera={{ position: cam, fov }} gl={{ antialias: true, preserveDrawingBuffer: true }}>
      <LookAt target={target} position={cam} />
      <Studio />
      <PhotoRig model={model} color={color} rot={rot} explode={explode} />
      <ReadySignal onReady={ready} />
    </Canvas>
  );
}

function App() {
  switch (scene) {
    case 'hero':
      return <HeroScene still onReady={ready} />;
    case 'switch-motorcycle':
      return <SwitcherScene still vehicle="motorcycle" onReady={ready} />;
    case 'switch-scooter':
      return <SwitcherScene still vehicle="scooter" onReady={ready} />;
    case 'steps':
      return <StepsScene still fixedStage={Number(q.get('stage') ?? 1)} onReady={ready} />;
    default:
      return <Photo />;
  }
}

createRoot(document.getElementById('root')!).render(<App />);
