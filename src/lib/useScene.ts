import { useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';

/**
 * Scene context handed to every animation setup.
 * - isDesktop: ≥1024px, motion allowed  → pinned / horizontal / cursor-driven work
 * - isMobile:  <1024px, motion allowed  → dedicated mobile motion strategy
 * - reduced:   prefers-reduced-motion   → no animation, content is static
 */
export type SceneCtx = { isDesktop: boolean; isMobile: boolean; reduced: boolean };

/**
 * Creates a scoped GSAP context with matchMedia conditions so each scene is
 * built for the device it is on and fully reverted on unmount / breakpoint
 * change. Nothing is ever left half-animated.
 */
export function useScene<T extends HTMLElement = HTMLElement>(
  setup: (ctx: SceneCtx) => void | (() => void),
  deps: unknown[] = [],
): RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          isMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
          reduced: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const c = context.conditions as Record<string, boolean>;
          return setup({ isDesktop: !!c.isDesktop, isMobile: !!c.isMobile, reduced: !!c.reduced }) || undefined;
        },
      );
      return () => mm.revert();
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Fine pointer + motion allowed: used for magnetic and cursor interactions. */
export const FINE_POINTER = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export const DESKTOP_MOTION = '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

export function matches(query: string) {
  return typeof window !== 'undefined' && window.matchMedia(query).matches;
}
