import { useState } from 'react';
import { useInView, useLazyScene } from './runtime';
import type { Vehicle } from './scenes/SwitcherScene';

type Labels = { load: string; loading: string; hint: string; canvasLabel: string };

const loaders = {
  hero: () => import('./scenes/HeroScene'),
  steps: () => import('./scenes/StepsScene'),
};

function StageUI({ status, labels, onLoad, showHint }: { status: string; labels: Labels; onLoad: () => void; showHint: boolean }) {
  return (
    <>
      {status === 'manual' && (
        <button type="button" onClick={onLoad} className="three-btn absolute bottom-4 right-4 z-10">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" />
            <path d="m3 7 9 5 9-5M12 12v10" />
          </svg>
          {labels.load}
        </button>
      )}
      {status === 'loading' && (
        <span role="status" className="three-chip absolute bottom-4 right-4 z-10">
          <span className="three-spinner" aria-hidden="true" />
          {labels.loading}
        </span>
      )}
      {showHint && (
        <span className="three-chip three-hint absolute bottom-4 left-1/2 z-10 -translate-x-1/2" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 12h10M7 12l3-3M7 12l3 3M17 12l-3-3M17 12l-3 3" />
          </svg>
          {labels.hint}
        </span>
      )}
    </>
  );
}

/** Generic 3D stage island (hero + how-we-repair). The static poster lives underneath in Astro HTML. */
export default function ThreeStage({ scene, labels, sectionId }: { scene: keyof typeof loaders; labels: Labels; sectionId?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const { status, Scene, profile, load, onReady } = useLazyScene<any>(loaders[scene], inView);
  const ready = status === 'ready';
  return (
    <div
      ref={ref}
      data-three-stage
      className="absolute inset-0"
      tabIndex={ready && scene === 'hero' ? 0 : -1}
      role={ready ? 'img' : undefined}
      aria-label={ready ? labels.canvasLabel : undefined}
    >
      {Scene && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <Scene
            paused={!inView}
            reducedMotion={profile?.reducedMotion}
            lowPower={profile?.lowPower}
            onReady={onReady}
            sectionId={sectionId}
          />
        </div>
      )}
      <StageUI status={status} labels={labels} onLoad={load} showHint={ready && scene === 'hero'} />
    </div>
  );
}

type Poster = { src: string; srcset: string; sizes: string; width: number; height: number; alt: string };

/** "Bikes & Scooters" model switcher island: toggle works on posters first, then on the live 3D scene. */
export function ModelSwitcher({ labels, posters }: { labels: Labels & { motorcycle: string; scooter: string; switchLabel: string }; posters: Record<Vehicle, Poster> }) {
  const [vehicle, setVehicle] = useState<Vehicle>('motorcycle');
  const [ref, inView] = useInView<HTMLDivElement>();
  const { status, Scene, profile, load, onReady } = useLazyScene<any>(() => import('./scenes/SwitcherScene'), inView);
  const ready = status === 'ready';
  const p = posters[vehicle];
  return (
    <div>
      <div role="group" aria-label={labels.switchLabel} className="mb-4 inline-flex rounded-full border border-ink-700 bg-ink-900 p-1">
        {(['motorcycle', 'scooter'] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={vehicle === v}
            onClick={() => setVehicle(v)}
            className={`min-h-11 rounded-full px-5 font-display text-lg uppercase tracking-wide transition-colors ${
              vehicle === v ? 'bg-accent text-ink-950' : 'text-muted hover:text-fg'
            }`}
          >
            {labels[v]}
          </button>
        ))}
      </div>
      <div ref={ref} data-three-stage className="stage-frame relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
        <img
          src={p.src}
          srcSet={p.srcset}
          sizes={p.sizes}
          width={p.width}
          height={p.height}
          alt={p.alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {Scene && (
          <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}>
            <Scene paused={!inView} reducedMotion={profile?.reducedMotion} lowPower={profile?.lowPower} onReady={onReady} vehicle={vehicle} />
          </div>
        )}
        <StageUI status={status} labels={labels} onLoad={load} showHint={ready} />
      </div>
    </div>
  );
}
