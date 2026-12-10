import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FINE_POINTER, matches } from '../lib/useScene';

/**
 * Refined custom cursor for fine-pointer devices. The native cursor is never
 * hidden; the follower only adds meaning (View / Explore / Open) where a
 * target opts in through `data-cursor`.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const labelText = useRef('');

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER);
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled || !root.current || !dot.current || !ring.current || !label.current) return;
    const rootEl = root.current;
    const dotEl = dot.current;
    const ringEl = ring.current;
    const labelEl = label.current;

    const dx = gsap.quickTo(dotEl, 'x', { duration: 0.1, ease: 'power3.out' });
    const dy = gsap.quickTo(dotEl, 'y', { duration: 0.1, ease: 'power3.out' });
    const rx = gsap.quickTo(ringEl, 'x', { duration: 0.42, ease: 'power3.out' });
    const ry = gsap.quickTo(ringEl, 'y', { duration: 0.42, ease: 'power3.out' });

    let raf = 0;
    let pending: PointerEvent | null = null;

    const resolve = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const tagged = target?.closest?.('[data-cursor]') as HTMLElement | null;
      const text = tagged?.dataset.cursor ?? '';
      if (text !== labelText.current) {
        labelText.current = text;
        labelEl.textContent = text;
        rootEl.classList.toggle('is-active', !!text);
      }
      const themed = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-theme]') as HTMLElement | null;
      rootEl.classList.toggle('on-gold', themed?.dataset.theme === 'gold');
    };

    const onMove = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      pending = e;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (pending) resolve(pending);
        });
      }
    };

    const onLeave = () => {
      gsap.to([dotEl, ringEl], { autoAlpha: 0, duration: 0.2 });
    };
    const onEnter = () => {
      gsap.to([dotEl, ringEl], { autoAlpha: 1, duration: 0.2 });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled || !matches(FINE_POINTER)) return null;

  return (
    <div className="cursor" ref={root} aria-hidden="true">
      <div className="cursor__ring" ref={ring}>
        <span className="cursor__label" ref={label} />
      </div>
      <div className="cursor__dot" ref={dot} />
    </div>
  );
}
