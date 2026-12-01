import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react';

/**
 * Tiny runtime that decides *if* and *when* the heavy 3D chunk is downloaded.
 * Nothing in this file imports three.js — the scenes are dynamic imports.
 */

const AUTO_DELAY_MS = 3500;

export type Profile = { reducedMotion: boolean; lowEnd: boolean; lowPower: boolean; webgl: boolean };

export function deviceProfile(): Profile {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mem = nav.deviceMemory ?? 8;
  const cores = nav.hardwareConcurrency ?? 8;
  const conn = nav.connection;
  const lowEnd = mem < 3 || cores < 4 || !!conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '');
  const lowPower = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
  let webgl = false;
  try {
    const c = document.createElement('canvas');
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    webgl = false;
  }
  return { reducedMotion, lowEnd, lowPower, webgl };
}

let gate: Promise<void> | null = null;
/**
 * Resolves after the page has fully loaded AND (the user interacted OR a short delay passed)
 * AND the main thread is idle — so the 3D never competes with LCP or first input.
 */
export function whenPageIsCalm(): Promise<void> {
  if (gate) return gate;
  gate = new Promise((resolve) => {
    const idle = () => {
      const ric = (window as any).requestIdleCallback as undefined | ((cb: () => void, o?: { timeout: number }) => void);
      if (ric) ric(() => resolve(), { timeout: 2500 });
      else setTimeout(resolve, 200);
    };
    const afterLoad = () => {
      let fired = false;
      const evs = ['pointerdown', 'pointermove', 'touchstart', 'scroll', 'keydown', 'wheel'] as const;
      const fire = () => {
        if (fired) return;
        fired = true;
        evs.forEach((e) => window.removeEventListener(e, fire));
        idle();
      };
      evs.forEach((e) => window.addEventListener(e, fire, { passive: true, once: true }));
      setTimeout(fire, AUTO_DELAY_MS);
    };
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
  });
  return gate;
}

export function useInView<T extends Element>(rootMargin = '100px') {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

export type Status = 'idle' | 'manual' | 'loading' | 'ready' | 'unsupported';

/**
 * Loads a scene module when the stage is visible and the page is calm.
 * Reduced-motion or low-end devices get a "View in 3D" button instead (static poster stays).
 */
export function useLazyScene<P>(loader: () => Promise<{ default: ComponentType<P> }>, inView: boolean) {
  const [status, setStatus] = useState<Status>('idle');
  const [Scene, setScene] = useState<ComponentType<P> | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const started = useRef(false);

  const load = useCallback(async () => {
    if (started.current) return;
    started.current = true;
    setStatus('loading');
    try {
      const mod = await loader();
      setScene(() => mod.default);
    } catch {
      setStatus('unsupported');
    }
  }, [loader]);

  useEffect(() => {
    const p = deviceProfile();
    setProfile(p);
    if (!p.webgl) setStatus('unsupported');
    else if (p.reducedMotion || p.lowEnd) setStatus('manual');
  }, []);

  useEffect(() => {
    if (!profile || !profile.webgl || profile.reducedMotion || profile.lowEnd) return;
    if (!inView || started.current) return;
    let cancelled = false;
    whenPageIsCalm().then(() => {
      if (!cancelled) void load();
    });
    return () => {
      cancelled = true;
    };
  }, [inView, profile, load]);

  const onReady = useCallback(() => setStatus('ready'), []);
  return { status, Scene, profile, load, onReady };
}
