import { useMemo, type ReactNode } from 'react';
import * as THREE from 'three';

export type Vec3 = [number, number, number];

export type Mats = ReturnType<typeof createMaterials>;

/** Shared PBR materials — created once per model instance. */
export function createMaterials(paint = '#ff6a13') {
  return {
    paint: new THREE.MeshStandardMaterial({ color: paint, metalness: 0.55, roughness: 0.28, flatShading: true }),
    chrome: new THREE.MeshStandardMaterial({ color: '#e9edf2', metalness: 1, roughness: 0.12 }),
    steel: new THREE.MeshStandardMaterial({ color: '#9aa3ad', metalness: 0.85, roughness: 0.35 }),
    darkMetal: new THREE.MeshStandardMaterial({ color: '#2a2d33', metalness: 0.7, roughness: 0.45, flatShading: true }),
    plastic: new THREE.MeshStandardMaterial({ color: '#141518', metalness: 0.1, roughness: 0.6, flatShading: true }),
    rubber: new THREE.MeshStandardMaterial({ color: '#0d0d0f', metalness: 0, roughness: 0.92, flatShading: true }),
    seat: new THREE.MeshStandardMaterial({ color: '#1b1c20', metalness: 0.05, roughness: 0.75, flatShading: true }),
    spring: new THREE.MeshStandardMaterial({ color: '#ff8a2a', metalness: 0.6, roughness: 0.3 }),
    headlight: new THREE.MeshStandardMaterial({ color: '#fff6dc', emissive: '#fff1c4', emissiveIntensity: 2.2, roughness: 0.2 }),
    taillight: new THREE.MeshStandardMaterial({ color: '#ff2a1a', emissive: '#ff1a0a', emissiveIntensity: 1.6, roughness: 0.3 }),
    indicator: new THREE.MeshStandardMaterial({ color: '#ffb02e', emissive: '#ff9a00', emissiveIntensity: 0.8, roughness: 0.3 }),
  };
}

export function useMaterials(paint: string) {
  const mats = useMemo(() => createMaterials(paint), [paint]);
  return mats;
}

const UP = new THREE.Vector3(0, 1, 0);

/** Cylinder stretched between two points — the building block of frames, forks and pipes. */
export function Tube({ a, b, r = 0.02, m, seg = 8 }: { a: Vec3; b: Vec3; r?: number; m: THREE.Material; seg?: number }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
    return { pos: va.add(vb).multiplyScalar(0.5), quat, len };
  }, [a[0], a[1], a[2], b[0], b[1], b[2]]);
  return (
    <mesh position={pos} quaternion={quat} material={m} castShadow>
      <cylinderGeometry args={[r, r, len, seg]} />
    </mesh>
  );
}

/** Low-poly wheel: tyre, rim, spokes, hub and brake disc. Rotates around Z. */
export function Wheel({
  radius = 0.32,
  tyre = 0.065,
  spokes = 5,
  disc = true,
  m,
  wheelRef,
}: {
  radius?: number;
  tyre?: number;
  spokes?: number;
  disc?: boolean;
  m: Mats;
  wheelRef?: React.Ref<THREE.Group>;
}) {
  const rimR = radius - tyre * 1.1;
  return (
    <group ref={wheelRef}>
      <mesh material={m.rubber} castShadow>
        <torusGeometry args={[radius - tyre * 0.5, tyre, 8, 28]} />
      </mesh>
      <mesh material={m.darkMetal}>
        <torusGeometry args={[rimR, tyre * 0.28, 6, 28]} />
      </mesh>
      {Array.from({ length: spokes }).map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i / spokes) * Math.PI * 2]} position={[0, 0, 0]} material={m.darkMetal}>
          <boxGeometry args={[0.022, rimR * 2 - 0.02, 0.018]} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} material={m.steel}>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 10]} />
      </mesh>
      {disc && (
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.055]} material={m.chrome}>
          <cylinderGeometry args={[rimR * 0.62, rimR * 0.62, 0.006, 20]} />
        </mesh>
      )}
    </group>
  );
}

/** Group that slides along `offset` as explode (0..1) grows — used by the exploded view. */
export function ExplodePart({
  offset,
  explode,
  children,
  partRef,
}: {
  offset: Vec3;
  explode: number;
  children: ReactNode;
  partRef?: React.Ref<THREE.Group>;
}) {
  return (
    <group ref={partRef} position={[offset[0] * explode, offset[1] * explode, offset[2] * explode]} userData={{ offset }}>
      {children}
    </group>
  );
}
