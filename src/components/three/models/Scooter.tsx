import { forwardRef, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { ExplodePart, Tube, Wheel, useMaterials } from './parts';
import type { ModelProps } from './Motorcycle';

function extrudeProfile(points: [number, number][], depth: number, bevel = 0.03) {
  const s = new THREE.Shape();
  s.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) s.lineTo(points[i][0], points[i][1]);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
  });
  g.translate(0, 0, -depth / 2);
  return g;
}

/** Stylised low-poly step-through scooter (Activa/Dio style) from primitives. Front = +X. */
export const Scooter = forwardRef<THREE.Group, ModelProps>(function Scooter(
  { color = '#d7dce3', explode = 0, onPointerMove, onPointerOut },
  ref,
) {
  const m = useMaterials(color);
  const FR: [number, number, number] = [0.64, 0.25, 0];
  const RR: [number, number, number] = [-0.6, 0.25, 0];

  const apron = useMemo(
    () =>
      extrudeProfile(
        [
          [0.28, 0.3],
          [0.42, 0.3],
          [0.6, 0.62],
          [0.64, 0.88],
          [0.56, 1.0],
          [0.46, 1.0],
          [0.44, 0.78],
          [0.32, 0.5],
        ],
        0.3,
      ),
    [],
  );
  const rear = useMemo(
    () =>
      extrudeProfile(
        [
          [-0.18, 0.3],
          [-0.12, 0.42],
          [-0.2, 0.74],
          [-0.86, 0.8],
          [-0.94, 0.66],
          [-0.82, 0.46],
          [-0.5, 0.36],
        ],
        0.32,
        0.04,
      ),
    [],
  );
  const fenderGeo = useMemo(() => new THREE.TorusGeometry(0.24, 0.07, 4, 12, Math.PI * 0.6), []);

  return (
    <group ref={ref} onPointerMove={onPointerMove} onPointerOut={onPointerOut} name="scooter">
      <group userData={{ offset: [0, 0, 0] }}>
        {/* floorboard */}
        <RoundedBox args={[0.6, 0.06, 0.34]} radius={0.025} smoothness={2} position={[0.04, 0.3, 0]} material={m.plastic} />
        <Tube a={[0.36, 0.3, 0]} b={[-0.3, 0.3, 0]} r={0.03} m={m.darkMetal} />
      </group>

      <ExplodePart offset={[0.5, 0, 0]} explode={explode}>
        <group position={FR}>
          <group userData={{ spin: true }}>
            <Wheel m={m} radius={0.24} tyre={0.06} spokes={6} />
          </group>
          <mesh material={m.paint} rotation={[0, 0, Math.PI * 0.15]}>
            <primitive object={fenderGeo} attach="geometry" />
          </mesh>
        </group>
        <Tube a={[FR[0], FR[1], 0.06]} b={[0.52, 0.86, 0.06]} r={0.024} m={m.chrome} />
      </ExplodePart>

      <ExplodePart offset={[-0.45, 0, 0]} explode={explode}>
        <group position={RR}>
          <group userData={{ spin: true }}>
            <Wheel m={m} radius={0.24} tyre={0.065} spokes={6} disc={false} />
          </group>
        </group>
      </ExplodePart>

      {/* front apron + handlebar */}
      <ExplodePart offset={[0.35, 0.3, 0]} explode={explode}>
        <mesh geometry={apron} material={m.paint} castShadow />
        <RoundedBox args={[0.2, 0.1, 0.5]} radius={0.04} smoothness={2} position={[0.5, 1.07, 0]} material={m.paint} />
        <Tube a={[0.48, 1.08, -0.38]} b={[0.48, 1.08, 0.38]} r={0.013} m={m.chrome} />
        <Tube a={[0.48, 1.08, -0.4]} b={[0.48, 1.08, -0.3]} r={0.022} m={m.rubber} />
        <Tube a={[0.48, 1.08, 0.4]} b={[0.48, 1.08, 0.3]} r={0.022} m={m.rubber} />
        <mesh position={[0.61, 1.06, 0]} rotation={[0, 0, Math.PI / 2 - 0.2]} material={m.headlight}>
          <cylinderGeometry args={[0.06, 0.06, 0.02, 12]} />
        </mesh>
        <mesh position={[0.65, 0.8, 0]} material={m.headlight}>
          <boxGeometry args={[0.02, 0.06, 0.1]} />
        </mesh>
        {[0.2, -0.2].map((z) => (
          <group key={z}>
            <Tube a={[0.48, 1.08, z]} b={[0.44, 1.24, z * 1.2]} r={0.008} m={m.chrome} />
            <mesh position={[0.44, 1.26, z * 1.2]} rotation={[0, Math.PI / 2, 0]} material={m.plastic}>
              <cylinderGeometry args={[0.045, 0.045, 0.015, 8]} />
            </mesh>
          </group>
        ))}
        <mesh position={[0.46, 1.13, 0]} rotation={[0, 0, 0.5]} material={m.plastic}>
          <boxGeometry args={[0.06, 0.03, 0.18]} />
        </mesh>
      </ExplodePart>

      {/* rear body + seat */}
      <ExplodePart offset={[-0.15, 0.4, 0]} explode={explode}>
        <mesh geometry={rear} material={m.paint} castShadow />
        <RoundedBox args={[0.62, 0.09, 0.3]} radius={0.04} smoothness={2} position={[-0.5, 0.84, 0]} rotation={[0, 0, 0.04]} material={m.seat} />
        <mesh position={[-0.96, 0.7, 0]} rotation={[0, 0, 0.5]} material={m.taillight}>
          <boxGeometry args={[0.03, 0.06, 0.16]} />
        </mesh>
        <Tube a={[-0.7, 0.86, 0.18]} b={[-0.95, 0.83, 0.18]} r={0.012} m={m.chrome} />
        <Tube a={[-0.7, 0.86, -0.18]} b={[-0.95, 0.83, -0.18]} r={0.012} m={m.chrome} />
      </ExplodePart>

      {/* engine / CVT unit */}
      <ExplodePart offset={[0, -0.04, -0.6]} explode={explode}>
        <RoundedBox args={[0.5, 0.16, 0.12]} radius={0.04} smoothness={2} position={[-0.42, 0.3, -0.1]} material={m.darkMetal} />
        <mesh position={[-0.2, 0.36, -0.02]} material={m.steel}>
          <boxGeometry args={[0.16, 0.16, 0.18]} />
        </mesh>
      </ExplodePart>

      {/* muffler */}
      <ExplodePart offset={[0, 0, 0.7]} explode={explode}>
        <Tube a={[-0.2, 0.3, 0.12]} b={[-0.36, 0.36, 0.16]} r={0.02} m={m.chrome} />
        <Tube a={[-0.36, 0.36, 0.16]} b={[-0.8, 0.44, 0.16]} r={0.05} m={m.darkMetal} seg={10} />
        <Tube a={[-0.5, 0.42, 0.21]} b={[-0.76, 0.47, 0.21]} r={0.012} m={m.chrome} />
      </ExplodePart>
    </group>
  );
});
