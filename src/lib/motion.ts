/**
 * CREVELLO — GLOBAL MOTION DESIGN SYSTEM
 * One source of truth for durations, easing, stagger and scroll behaviour.
 * Every scene in the site composes these primitives; none re-invents timing.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';

gsap.registerPlugin(ScrollTrigger, Flip);

export { gsap, ScrollTrigger, Flip };

export const MOTION = {
  /** seconds */
  duration: {
    micro: 0.22, // 180–300ms
    button: 0.34, // 250–400ms
    text: 0.9, // 700–1,100ms
    image: 1.15, // 900–1,400ms
    section: 1.0, // 700–1,200ms
  },
  ease: {
    out: 'power3.out',
    outStrong: 'power4.out',
    expo: 'expo.out',
    inOut: 'power2.inOut',
  },
  stagger: {
    char: 0.028, // 20–45ms
    line: 0.11, // 80–150ms
    item: 0.08,
  },
  trigger: {
    start: 'top 82%',
    startEarly: 'top 90%',
  },
} as const;

type RevealOptions = {
  trigger?: Element | string;
  start?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
};

const st = (opts: RevealOptions) =>
  opts.trigger
    ? { trigger: opts.trigger as Element, start: opts.start ?? MOTION.trigger.start, once: opts.once ?? true }
    : undefined;

/** Scoped element query that keeps the generic type. */
export function qAll<T extends Element = HTMLElement>(selector: string, scope: Element): T[] {
  return Array.from(scope.querySelectorAll<T>(selector));
}

/** Masked line-by-line rise. Targets `.split-line__inner`. */
export function revealLines(scope: Element, selector = '.split-line__inner', opts: RevealOptions = {}) {
  const targets = qAll<HTMLElement>(selector, scope);
  if (!targets.length) return;
  gsap.from(targets, {
    yPercent: 118,
    duration: MOTION.duration.text,
    ease: MOTION.ease.outStrong,
    stagger: opts.stagger ?? MOTION.stagger.line,
    delay: opts.delay ?? 0,
    scrollTrigger: st(opts),
  });
}

/** Controlled character stagger inside line masks. Targets `.split-char`. */
export function revealChars(scope: Element, selector = '.split-char', opts: RevealOptions = {}) {
  const targets = qAll<HTMLElement>(selector, scope);
  if (!targets.length) return;
  gsap.from(targets, {
    yPercent: 115,
    duration: 1.0,
    ease: MOTION.ease.outStrong,
    stagger: opts.stagger ?? MOTION.stagger.char,
    delay: opts.delay ?? 0,
    scrollTrigger: st(opts),
  });
}

/** Editorial content stagger: subtle rise + opacity. */
export function fadeUp(scope: Element, selector: string, opts: RevealOptions = {}) {
  const targets = qAll<HTMLElement>(selector, scope);
  if (!targets.length) return;
  gsap.from(targets, {
    y: 36,
    opacity: 0,
    duration: MOTION.duration.text,
    ease: MOTION.ease.out,
    stagger: opts.stagger ?? MOTION.stagger.item,
    delay: opts.delay ?? 0,
    scrollTrigger: st(opts),
  });
}

/** Image clipping + unmasking with inner scale settle. */
export function maskImage(scope: Element, selector: string, opts: RevealOptions & { from?: 'bottom' | 'left' | 'right' } = {}) {
  const figs = qAll<HTMLElement>(selector, scope);
  const clip = { bottom: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }[
    opts.from ?? 'bottom'
  ];
  figs.forEach((fig, i) => {
    const media = fig.querySelector<HTMLElement>('img, video');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: fig, start: opts.start ?? 'top 86%', once: true },
      delay: (opts.delay ?? 0) + i * (opts.stagger ?? 0),
    });
    tl.fromTo(fig, { clipPath: clip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: MOTION.duration.image, ease: MOTION.ease.expo });
    if (media) tl.fromTo(media, { scale: 1.16 }, { scale: 1, duration: 1.4, ease: MOTION.ease.expo }, 0);
  });
}

export type CurtainFrom = 'bottom' | 'top' | 'left' | 'right';

/**
 * Scroll-synchronised section curtain. The incoming section overlaps the
 * previous one (negative margin in CSS) and is revealed by a rectangular clip.
 */
export function curtain(el: Element, opts: { from?: CurtainFrom; start?: string; end?: string } = {}) {
  const hidden = {
    bottom: 'inset(100% 0% 0% 0%)',
    top: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[opts.from ?? 'bottom'];
  gsap.fromTo(
    el,
    { clipPath: hidden },
    {
      clipPath: 'inset(0% 0% 0% 0%)',
      ease: 'none',
      scrollTrigger: { trigger: el, start: opts.start ?? 'top 96%', end: opts.end ?? 'top 52%', scrub: 0.5 },
    },
  );
}

/** SVG line drawing, tied to scroll. */
export function drawPath(paths: SVGPathElement | SVGPathElement[], opts: { trigger: Element | string; start?: string; end?: string }) {
  const list = Array.isArray(paths) ? paths : [paths];
  list.forEach((p) => {
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    gsap.to(p, {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: { trigger: opts.trigger as Element, start: opts.start ?? 'top 80%', end: opts.end ?? 'bottom 55%', scrub: 0.5 },
    });
  });
}

/** Scroll-synchronised parallax on a transform-only property. */
export function parallax(el: Element, yPercent: number, opts: { trigger: Element | string; start?: string; end?: string }) {
  gsap.fromTo(
    el,
    { yPercent: -yPercent / 2 },
    {
      yPercent: yPercent / 2,
      ease: 'none',
      scrollTrigger: { trigger: opts.trigger as Element, start: opts.start ?? 'top bottom', end: opts.end ?? 'bottom top', scrub: true },
    },
  );
}

/** Hairline rules that draw across a section. */
export function drawRules(scope: Element, selector = '.rule', opts: RevealOptions = {}) {
  const targets = qAll<HTMLElement>(selector, scope);
  if (!targets.length) return;
  gsap.from(targets, {
    scaleX: 0,
    duration: 1.1,
    ease: MOTION.ease.expo,
    stagger: opts.stagger ?? 0.1,
    delay: opts.delay ?? 0,
    scrollTrigger: st(opts),
  });
}
