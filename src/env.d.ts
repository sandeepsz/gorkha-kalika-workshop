/// <reference types="astro/client" />

declare module 'astro' {
  interface AstroClientDirectives {
    /** Hydrate when visible AND after window load + idle. See src/directives/visible-idle.ts */
    'client:visible-idle'?: boolean | { rootMargin?: string };
  }
}

export {};
