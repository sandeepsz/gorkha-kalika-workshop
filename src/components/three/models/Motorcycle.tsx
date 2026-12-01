import { forwardRef, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { ExplodePart, Tube, Wheel, useMaterials, type Vec3 } from './parts';

export type ModelProps = {
  color?: string;
  explode?: number;
  onPointerMove?: (e: any) => void;
  onPointerOut?: () => void;
};

/**
 * Stylised low-poly street motorcycle built only from primitives (no external model / licence needed).
 * Units ≈ metres. Front of the bike points to +X, ground is y = 0.
 * Direct children carry `userData.offset` so a scene can animate an exploded view.
 */
export const Motorcycle = forwardRef<THREE.Group, ModelProps>(function Motorcycle(
  { color = '#ff6a13', explode = 0, onPointerMove, onPointerOut },
  ref,
) {
  const m = useMaterials(color);
  const FR: Vec3 = [0.7, 0.33, 0];
  const RR: Vec3 = [-0.68, 0.33, 0];
  const head: Vec3 = [0.44, 0.98, 0];

  const tankGeo = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 10, 7);
    g.scale(0.34, 0.15, 0.17);
    return g;
  }, []);

  const tailGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0.42, 0.02);
    s.lineTo(0.5, 0.12);
    s.lineTo(0.06, 0.1);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1 });
    g.translate(0, 0, -0.08);
    return g;
  }, []);

  const fenderGeo = useMemo(() => new THREE.TorusGeometry(0.31, 0.055, 4, 14, Math.PI * 0.55), []);

  return (
    <group ref={ref} onPointerMove={onPointerMove} onPointerOut={onPointerOut} name="motorcycle">
      {/* Frame (static core) */}
      <group userData={{ offset: [0, 0, 0] }}>
        <Tube a={head} b={[-0.22, 0.82, 0]} r={0.028} m={m.darkMetal} />
        <Tube a={head} b={[0.18, 0.42, 0]} r={0.026} m={m.darkMetal} />
        <Tube a={[-0.22, 0.82, 0]} b={[-0.14, 0.42, 0]} r={0.026} m={m.darkMetal} />
        <Tube a={[-0.22, 0.82, 0.07]} b={[-0.78, 0.9, 0.07]} r={0.015} m={m.darkMetal} />
        <Tube a={[-0.22, 0.82, -0.07]} b={[-0.78, 0.9, -0.07]} r={0.015} m={m.darkMetal} />
        <mesh position={head} rotation={[0, 0, -0.42]} material={m.darkMetal}>
          <cylinderGeometry args={[0.04, 0.04, 0.16, 8]} />
        </mesh>
        {/* swingarm */}
        <Tube a={[-0.14, 0.42, 0.09]} b={[RR[0], RR[1], 0.09]} r={0.022} m={m.steel} />
        <Tube a={[-0.14, 0.42, -0.09]} b={[RR[0], RR[1], -0.09]} r={0.022} m={m.steel} />
        {/* rear shocks */}
        {[0.1, -0.1].map((z) => (
          <group key={z}>
            <Tube a={[-0.56, 0.38, z]} b={[-0.46, 0.84, z]} r={0.018} m={m.chrome} />
            <Tube a={[-0.54, 0.47, z]} b={[-0.48, 0.74, z]} r={0.032} m={m.spring} seg={6} />
          </group>
        ))}
        {/* side panel / number plate */}
        <mesh position={[-0.2, 0.68, 0]} rotation={[0, 0, 0.1]} material={m.paint}>
          <boxGeometry args={[0.2, 0.14, 0.2]} />
        </mesh>
        {/* foot pegs */}
        <Tube a={[-0.08, 0.36, 0.2]} b={[-0.08, 0.36, -0.2]} r={0.012} m={m.steel} />
      </group>

      {/* Front wheel */}
      <ExplodePart offset={[0.55, 0, 0]} explode={explode}>
        <group position={FR}>
          <group userData={{ spin: true }}>
            <Wheel m={m} />
          </group>
          <mesh material={m.paint} rotation={[0, 0, Math.PI * 0.18]}>
            <primitive object={fenderGeo} attach="geometry" />
          </mesh>
        </group>
      </ExplodePart>

      {/* Rear wheel */}
      <ExplodePart offset={[-0.5, 0, 0]} explode={explode}>
        <group position={RR}>
          <group userData={{ spin: true }}>
            <Wheel m={m} radius={0.33} tyre={0.075} />
          </group>
          <mesh position={[0, 0, -0.07]} rotation={[Math.PI / 2, 0, 0]} material={m.steel}>
            <cylinderGeometry args={[0.11, 0.11, 0.01, 14]} />
          </mesh>
        </group>
      </ExplodePart>

      {/* Fork, handlebar, headlight */}
      <ExplodePart offset={[0.35, 0.35, 0]} explode={explode}>
        {[0.075, -0.075].map((z) => (
          <group key={z}>
            <Tube a={[FR[0], FR[1], z]} b={[head[0] + 0.02, head[1] + 0.04, z]} r={0.022} m={m.chrome} />
            <Tube a={[FR[0] - 0.02, FR[1] + 0.05, z]} b={[FR[0] - 0.08, FR[1] + 0.32, z]} r={0.03} m={m.darkMetal} />
          </group>
        ))}
        <mesh position={[head[0] + 0.01, head[1] + 0.05, 0]} material={m.darkMetal}>
          <boxGeometry args={[0.08, 0.04, 0.22]} />
        </mesh>
        <Tube a={[0.4, 1.08, -0.34]} b={[0.4, 1.08, 0.34]} r={0.014} m={m.chrome} />
        <Tube a={[0.4, 1.08, -0.36]} b={[0.4, 1.08, -0.26]} r={0.022} m={m.rubber} />
        <Tube a={[0.4, 1.08, 0.36]} b={[0.4, 1.08, 0.26]} r={0.022} m={m.rubber} />
        {[0.27, -0.27].map((z) => (
          <group key={z}>
            <Tube a={[0.4, 1.08, z]} b={[0.36, 1.24, z * 1.15]} r={0.008} m={m.chrome} />
            <mesh position={[0.36, 1.26, z * 1.15]} rotation={[0, Math.PI / 2, 0]} material={m.plastic}>
              <cylinderGeometry args={[0.045, 0.045, 0.015, 8]} />
            </mesh>
          </group>
        ))}
        {/* headlight cowl */}
        <mesh position={[0.56, 0.92, 0]} rotation={[0, 0, -0.35]} material={m.paint}>
          <cylinderGeometry args={[0.07, 0.11, 0.18, 7]} />
        </mesh>
        <mesh position={[0.62, 0.9, 0]} rotation={[0, 0, Math.PI / 2 - 0.35]} material={m.headlight}>
          <cylinderGeometry args={[0.08, 0.08, 0.02, 12]} />
        </mesh>
        {[0.12, -0.12].map((z) => (
          <mesh key={z} position={[0.56, 0.86, z]} material={m.indicator}>
            <boxGeometry args={[0.05, 0.025, 0.025]} />
          </mesh>
        ))}
        {/* speedo */}
        <mesh position={[0.46, 1.1, 0]} rotation={[0, 0, 0.6]} material={m.plastic}>
          <cylinderGeometry args={[0.05, 0.05, 0.04, 10]} />
        </mesh>
      </ExplodePart>

      {/* Fuel tank */}
      <ExplodePart offset={[0.05, 0.45, 0]} explode={explode}>
        <mesh geometry={tankGeo} position={[0.14, 0.97, 0]} rotation={[0, 0, -0.12]} material={m.paint} castShadow />
        <mesh position={[0.18, 1.1, 0]} material={m.chrome}>
          <cylinderGeometry args={[0.03, 0.03, 0.015, 10]} />
        </mesh>
        {/* racing stripe */}
        <mesh position={[0.14, 1.02, 0]} rotation={[0, 0, -0.12]} scale={[0.3, 0.1, 0.035]} material={m.plastic}>
          <sphereGeometry args={[1, 8, 5]} />
        </mesh>
      </ExplodePart>

      {/* Seat & tail */}
      <ExplodePart offset={[-0.2, 0.32, 0]} explode={explode}>
        <RoundedBox args={[0.56, 0.08, 0.22]} radius={0.035} smoothness={2} position={[-0.36, 0.94, 0]} rotation={[0, 0, 0.05]} material={m.seat} />
        <mesh geometry={tailGeo} position={[-0.42, 0.85, 0]} rotation={[0, Math.PI, 0]} material={m.paint} />
        <mesh position={[-0.93, 0.95, 0]} material={m.taillight}>
          <boxGeometry args={[0.03, 0.04, 0.12]} />
        </mesh>
        <mesh position={[-0.88, 0.72, 0]} rotation={[0, 0, -0.3]} material={m.paint}>
          <boxGeometry args={[0.24, 0.02, 0.18]} />
        </mesh>
      </ExplodePart>

      {/* Engine */}
      <ExplodePart offset={[0, -0.05, 0.6]} explode={explode}>
        <mesh position={[0.02, 0.43, 0]} material={m.darkMetal} castShadow>
          <boxGeometry args={[0.38, 0.24, 0.22]} />
        </mesh>
        <mesh position={[0.0, 0.42, 0.12]} rotation={[Math.PI / 2, 0, 0]} material={m.steel}>
          <cylinderGeometry args={[0.1, 0.1, 0.04, 12]} />
        </mesh>
        {/* finned cylinder */}
        <group position={[0.14, 0.62, 0]} rotation={[0, 0, -0.35]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} position={[0, i * 0.035, 0]} material={i % 2 ? m.steel : m.darkMetal}>
              <boxGeometry args={[0.2 - i * 0.008, 0.02, 0.2 - i * 0.008]} />
            </mesh>
          ))}
        </group>
        <mesh position={[-0.12, 0.6, 0.0]} material={m.plastic}>
          <boxGeometry args={[0.1, 0.12, 0.14]} />
        </mesh>
      </ExplodePart>

      {/* Exhaust */}
      <ExplodePart offset={[-0.1, 0, 0.85]} explode={explode}>
        <Tube a={[0.24, 0.62, 0.06]} b={[0.26, 0.3, 0.1]} r={0.022} m={m.chrome} />
        <Tube a={[0.26, 0.3, 0.1]} b={[-0.1, 0.27, 0.15]} r={0.022} m={m.chrome} />
        <Tube a={[-0.1, 0.3, 0.16]} b={[-0.66, 0.5, 0.16]} r={0.048} m={m.chrome} seg={10} />
        <Tube a={[-0.6, 0.48, 0.16]} b={[-0.7, 0.52, 0.16]} r={0.054} m={m.darkMetal} seg={10} />
      </ExplodePart>
    </group>
  );
});
