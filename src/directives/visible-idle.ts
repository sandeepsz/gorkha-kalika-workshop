import type { ClientDirective } from 'astro';

/**
 * `client:visible-idle` = `client:visible` + "only after the page has loaded, then the first interaction or 1.5 s, then idle".
 *
 * The hero 3D island is visible immediately, so plain `client:visible` would download React
 * while the page is still painting — competing with the LCP image/text on 4G.
 * This directive keeps all island JS strictly behind first paint and the `load` event.
 */
const visibleIdle: ClientDirective = (load, opts, el) => {
  const value = opts.value as unknown as { rootMargin?: string } | boolean | undefined;
  const rootMargin = (typeof value === 'object' && value.rootMargin) || '200px';
  const hydrate = async () => {
    const run = await load();
    await run();
  };
  const whenIdle = () => {
    const ric = (window as any).requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => void) | undefined;
    if (ric) ric(hydrate, { timeout: 2500 });
    else setTimeout(hydrate, 300);
  };
  // After `load`, wait for the first interaction OR a short grace period. On fast connections `load`
  // fires ~150 ms in, right on top of first paint; this keeps React's download clearly after LCP
  // (Lighthouse/PageSpeed otherwise count it on the critical path in some runs).
  const GRACE_MS = 1500;
  const afterSettled = () => {
    let done = false;
    const evs = ['pointerdown', 'keydown', 'touchstart', 'scroll', 'wheel'] as const;
    const go = () => {
      if (done) return;
      done = true;
      evs.forEach((e) => window.removeEventListener(e, go));
      whenIdle();
    };
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    setTimeout(go, GRACE_MS);
  };
  const afterLoad = () =>
    document.readyState === 'complete' ? afterSettled() : window.addEventListener('load', afterSettled, { once: true });

  const io = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      afterLoad();
    },
    { rootMargin },
  );
  // <astro-island> is display:contents, so observe its rendered children (same as client:visible).
  const targets = el.children.length ? [...el.children] : [el];
  targets.forEach((t) => io.observe(t));
};

export default visibleIdle;
