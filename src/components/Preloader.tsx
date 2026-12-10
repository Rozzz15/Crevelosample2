import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const KEY = 'crevello-intro-seen';

/**
 * First-visit brand introduction (~1.4s): wordmark through a type mask, a thin
 * gold line that expands into a curtain, then the curtain lifts off the hero.
 * No counters. Skipped for reduced motion and on every later visit.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    onDone();
  };

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === '1';
    } catch {
      seen = false;
    }

    if (reduced || seen) {
      el.style.display = 'none';
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          onComplete: () => {
            el.style.display = 'none';
            try {
              sessionStorage.setItem(KEY, '1');
            } catch {
              /* storage unavailable — the intro simply replays next visit */
            }
            finish();
          },
        })
        .from('.preloader__word span', { yPercent: 118, duration: 0.5, ease: 'power4.out', stagger: 0.03 })
        .fromTo('.preloader__line', { scaleX: 0 }, { scaleX: 1, duration: 0.38, ease: 'power3.inOut' }, 0.2)
        .to('.preloader__word span', { yPercent: -125, duration: 0.26, ease: 'power3.in', stagger: 0.012 }, 0.6)
        .to('.preloader__line', { scaleX: 1.85, scaleY: window.innerHeight, duration: 0.42, ease: 'power2.inOut' }, 0.72)
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.5, ease: 'power4.inOut' }, 0.98);
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="preloader" ref={ref} aria-hidden="true">
      <p className="preloader__word">
        {'Crevello'.split('').map((ch, i) => (
          <span key={i}>{ch}</span>
        ))}
      </p>
      <span className="preloader__line" />
    </div>
  );
}
