import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const BG = '#0f1013';
const damp = THREE.MathUtils.damp;

export type SceneProps = {
  /** Stop rendering completely (off-screen). */
  paused?: boolean;
  reducedMotion?: boolean;
  /** Lower quality for phones. */
  lowPower?: boolean;
  /** Static render for poster generation (no animation, preserveDrawingBuffer). */
  still?: boolean;
  onReady?: () => void;
};

/** Studio lighting + procedural environment (no HDR download) + reflective floor. */
export function Studio({ lowPower = false, reflect = true }: { lowPower?: boolean; reflect?: boolean }) {
  return (
    <>
      <color attach="background" args={[BG]} />
      <fog attach="fog" args={[BG, 4.2, 9]} />
      <ambientLight intensity={0.35} />
      <spotLight position={[2.5, 5, 3]} angle={0.45} penumbra={0.9} intensity={70} color="#ffffff" decay={2} />
      <directionalLight position={[-4, 2.5, -3]} intensity={2.2} color="#ff7a1a" />
      <directionalLight position={[3, 1.5, -4]} intensity={0.8} color="#9fb4ff" />
      <Environment resolution={lowPower ? 32 : 64} frames={1}>
        <Lightformer form="rect" intensity={2.5} position={[0, 4, 0]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={3} color="#ff8a3d" position={[-4, 1.2, 1]} rotation-y={Math.PI / 2} scale={[6, 0.6, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[4, 1.5, -1]} rotation-y={-Math.PI / 2} scale={[6, 1, 1]} />
        <Lightformer form="ring" intensity={1.2} position={[0, 1.5, -5]} scale={2.5} />
      </Environment>
      <Floor lowPower={lowPower} reflect={reflect} />
      <BlobShadow />
    </>
  );
}

function Floor({ lowPower, reflect }: { lowPower: boolean; reflect: boolean }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[18, 18]} />
      {reflect ? (
        <MeshReflectorMaterial
          resolution={lowPower ? 256 : 512}
          blur={[300, 100]}
          mixBlur={1}
          mixStrength={lowPower ? 18 : 28}
          roughness={1}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#15171b"
          metalness={0.6}
          mirror={0.6}
        />
      ) : (
        <meshStandardMaterial color="#15171b" metalness={0.4} roughness={0.6} />
      )}
    </mesh>
  );
}

/** Cheap soft shadow: a radial-gradient texture on a plane instead of shadow maps. */
function BlobShadow() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grd.addColorStop(0, 'rgba(0,0,0,0.75)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} scale={[2.6, 1.1, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  );
}

/**
 * Points the camera at `target` and pulls it back on narrow (portrait) canvases
 * so the whole vehicle always fits.
 */
export function LookAt({
  target,
  position,
  fitAspect = 1.3,
}: {
  target: [number, number, number];
  position: [number, number, number];
  fitAspect?: number;
}) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const k = Math.max(1, Math.pow(fitAspect / aspect, 0.85));
    const t = new THREE.Vector3(...target);
    camera.position.copy(new THREE.Vector3(...position).sub(t).multiplyScalar(k).add(t));
    camera.lookAt(t);
    invalidate();
  }, [camera, size.width, size.height]);
  return null;
}

/** Calls onReady after the first couple of frames have actually been drawn. */
export function ReadySignal({ onReady }: { onReady?: () => void }) {
  const frames = useRef(0);
  const done = useRef(false);
  const invalidate = useThree((s) => s.invalidate);
  useFrame(() => {
    if (done.current) return;
    frames.current++;
    if (frames.current >= 3) {
      done.current = true;
      onReady?.();
    } else invalidate();
  });
  return null;
}

/**
 * Horizontal drag-to-orbit that keeps vertical page scrolling working on phones
 * (touch-action: pan-y), plus keyboard arrows when the stage has focus.
 */
export function useDragRotate(
  target: RefObject<THREE.Group | null>,
  { auto = 0, initial = 0, enabled = true }: { auto?: number; initial?: number; enabled?: boolean },
) {
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const s = useRef({ dragging: false, lastX: 0, lastY: 0, vel: 0, rotY: initial, rotX: 0, interacted: false });

  useEffect(() => {
    if (!enabled) return;
    const el = gl.domElement;
    el.style.touchAction = 'pan-y';
    el.style.cursor = 'grab';
    const st = s.current;
    const down = (e: PointerEvent) => {
      st.dragging = true;
      st.interacted = true;
      st.lastX = e.clientX;
      st.lastY = e.clientY;
      el.style.cursor = 'grabbing';
      invalidate();
    };
    const move = (e: PointerEvent) => {
      if (!st.dragging) return;
      const dx = e.clientX - st.lastX;
      const dy = e.clientY - st.lastY;
      st.lastX = e.clientX;
      st.lastY = e.clientY;
      st.rotY += dx * 0.011;
      st.vel = dx * 0.011;
      if (e.pointerType === 'mouse') st.rotX = THREE.MathUtils.clamp(st.rotX + dy * 0.004, -0.2, 0.3);
      invalidate();
    };
    const up = () => {
      st.dragging = false;
      el.style.cursor = 'grab';
      invalidate();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        st.interacted = true;
        st.rotY += e.key === 'ArrowLeft' ? -0.3 : 0.3;
        invalidate();
      }
    };
    const stage = el.closest('[data-three-stage]') as HTMLElement | null;
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    stage?.addEventListener('keydown', key);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
      stage?.removeEventListener('keydown', key);
    };
  }, [gl, enabled]);

  useFrame((_, dt) => {
    const st = s.current;
    const g = target.current;
    if (!g) return;
    const d = Math.min(dt, 0.05);
    if (!st.dragging) {
      st.rotY += auto * d + st.vel;
      st.vel *= 0.9;
    }
    g.rotation.y = damp(g.rotation.y, st.rotY, 7, d);
    g.rotation.x = damp(g.rotation.x, st.rotX, 7, d);
    const settling = Math.abs(g.rotation.y - st.rotY) > 1e-3 || Math.abs(st.vel) > 1e-4 || Math.abs(g.rotation.x - st.rotX) > 1e-3;
    if (settling) invalidate();
  });
  return s;
}

/** Collects explode-able parts & spinning wheels of a model for imperative animation. */
export function collectRig(root: THREE.Object3D | null) {
  const parts: { obj: THREE.Object3D; offset: THREE.Vector3 }[] = [];
  const wheels: THREE.Object3D[] = [];
  if (!root) return { parts, wheels };
  root.children.forEach((c) => {
    const o = c.userData?.offset as number[] | undefined;
    if (o) parts.push({ obj: c, offset: new THREE.Vector3(o[0], o[1], o[2]) });
  });
  root.traverse((o) => {
    if (o.userData?.spin) wheels.push(o);
  });
  return { parts, wheels };
}

export function applyExplode(parts: ReturnType<typeof collectRig>['parts'], e: number) {
  for (const p of parts) p.obj.position.copy(p.offset).multiplyScalar(e);
}

/* ------------------------------------------------------------------ */
/* Sparks + wrench cursor (hover effect)                               */
/* ------------------------------------------------------------------ */

const MAX_SPARKS = 140;

export type SparksHandle = { emit: (p: THREE.Vector3, n?: number) => void; alive: () => boolean };

export function Sparks({ handle }: { handle: React.RefObject<SparksHandle | null> }) {
  const invalidate = useThree((s) => s.invalidate);
  const data = useMemo(() => {
    const pos = new Float32Array(MAX_SPARKS * 3).fill(-99);
    const col = new Float32Array(MAX_SPARKS * 3);
    const vel = new Float32Array(MAX_SPARKS * 3);
    const life = new Float32Array(MAX_SPARKS);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return { pos, col, vel, life, geo, cursor: 0, count: 0 };
  }, []);

  useEffect(() => {
    handle.current = {
      emit(p, n = 6) {
        for (let k = 0; k < n; k++) {
          const i = data.cursor;
          data.cursor = (data.cursor + 1) % MAX_SPARKS;
          data.pos[i * 3] = p.x;
          data.pos[i * 3 + 1] = p.y;
          data.pos[i * 3 + 2] = p.z;
          const a = Math.random() * Math.PI * 2;
          const sp = 0.6 + Math.random() * 1.4;
          data.vel[i * 3] = Math.cos(a) * sp * 0.6;
          data.vel[i * 3 + 1] = 0.6 + Math.random() * 1.6;
          data.vel[i * 3 + 2] = Math.sin(a) * sp * 0.6;
          data.life[i] = 0.5 + Math.random() * 0.5;
        }
        invalidate();
      },
      alive: () => data.life.some((l) => l > 0),
    };
  }, [data]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    let any = false;
    for (let i = 0; i < MAX_SPARKS; i++) {
      if (data.life[i] <= 0) continue;
      any = true;
      data.life[i] -= d * 1.4;
      data.vel[i * 3 + 1] -= 4.5 * d;
      data.pos[i * 3] += data.vel[i * 3] * d;
      data.pos[i * 3 + 1] += data.vel[i * 3 + 1] * d;
      data.pos[i * 3 + 2] += data.vel[i * 3 + 2] * d;
      if (data.pos[i * 3 + 1] < 0.01) {
        data.pos[i * 3 + 1] = 0.01;
        data.vel[i * 3 + 1] *= -0.35;
      }
      const l = Math.max(data.life[i], 0);
      data.col[i * 3] = 1 * l + 0.2;
      data.col[i * 3 + 1] = 0.55 * l * l;
      data.col[i * 3 + 2] = 0.12 * l * l * l;
      if (data.life[i] <= 0) {
        data.col[i * 3] = data.col[i * 3 + 1] = data.col[i * 3 + 2] = 0;
        data.pos[i * 3 + 1] = -99;
      }
    }
    if (any) {
      data.geo.attributes.position.needsUpdate = true;
      data.geo.attributes.color.needsUpdate = true;
      invalidate();
    }
  });

  return (
    <points geometry={data.geo} frustumCulled={false}>
      <pointsMaterial size={0.035} vertexColors transparent depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

/** Small low-poly spanner that follows the hover point. */
export function WrenchCursor({ target }: { target: React.RefObject<{ p: THREE.Vector3; on: boolean }> }) {
  const g = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#dfe3e8', metalness: 1, roughness: 0.2 }), []);
  useFrame((st, dt) => {
    const o = g.current;
    if (!o) return;
    const d = Math.min(dt, 0.05);
    const t = target.current;
    const s = damp(o.scale.x, t.on ? 1 : 0, 10, d);
    o.scale.setScalar(s);
    o.visible = s > 0.01;
    if (t.on) {
      o.position.x = damp(o.position.x, t.p.x + 0.12, 14, d);
      o.position.y = damp(o.position.y, t.p.y + 0.14, 14, d);
      o.position.z = damp(o.position.z, t.p.z + 0.12, 14, d);
      o.rotation.z = Math.sin(st.clock.elapsedTime * 9) * 0.35 - 0.6;
      invalidate();
    } else if (s > 0.01) invalidate();
  });
  return (
    <group ref={g} scale={0}>
      <mesh material={mat} position={[0, -0.09, 0]}>
        <boxGeometry args={[0.03, 0.2, 0.012]} />
      </mesh>
      <mesh material={mat} position={[0, 0.03, 0]} rotation={[0, 0, Math.PI * 0.3]}>
        <torusGeometry args={[0.035, 0.012, 5, 10, Math.PI * 1.45]} />
      </mesh>
    </group>
  );
}
