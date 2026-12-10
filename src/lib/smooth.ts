/**
 * Smooth scrolling with Lenis, wired to GSAP's ticker so there is exactly one
 * animation loop on the page. Disabled for reduced-motion users; native
 * scrolling, keyboard navigation and find-in-page keep working.
 */
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenis: Lenis | null = null;

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    touchMultiplier: 1,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis?.destroy();
    lenis = null;
  };
}

export function scrollToTarget(target: string | HTMLElement, offset = 0) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  const focusTarget = () => {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  };

  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 4), onComplete: focusTarget });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    focusTarget();
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0, { duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function setScrollLocked(locked: boolean) {
  document.documentElement.classList.toggle('is-locked', locked);
  if (lenis) locked ? lenis.stop() : lenis.start();
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}
