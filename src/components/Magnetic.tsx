import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { FINE_POINTER, matches } from '../lib/useScene';

/**
 * Magnetic wrapper for pointer-capable devices. Movement is capped at 12px so
 * the control stays easy to hit; keyboard and touch behaviour are untouched.
 */
export function Magnetic({ children, strength = 0.3, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !matches(FINE_POINTER)) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.55, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.55, ease: 'power3.out' });

    const clamp = (v: number) => Math.max(-12, Math.min(12, v));
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo(clamp((e.clientX - (r.left + r.width / 2)) * strength));
      yTo(clamp((e.clientY - (r.top + r.height / 2)) * strength));
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  return (
    <div ref={ref} className={`magnetic ${className ?? ''}`}>
      {children}
    </div>
  );
}
