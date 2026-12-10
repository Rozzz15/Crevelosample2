import { kinetic } from '../data/content';
import { curtain, fadeUp, gsap } from '../lib/motion';
import { useScene } from '../lib/useScene';

/**
 * 18 — KINETIC BRAND STATEMENT
 * Two tracks of approved brand language move in opposite directions, tied to
 * scroll. Nothing runs on a timer, so nothing moves when the section is away.
 */
export function Kinetic() {
  const ref = useScene<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    const el = ref.current!;

    curtain(el, { from: 'left', start: 'top 100%', end: 'top 60%' });

    const travel = (track: HTMLElement) => (window.innerWidth * 0.42 * 100) / Math.max(1, track.scrollWidth);
    const scrub = { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true };
    const sans = el.querySelector<HTMLElement>('.kinetic__track--sans')!;
    const serif = el.querySelector<HTMLElement>('.kinetic__track--serif')!;

    gsap.fromTo(sans, { xPercent: 0 }, { xPercent: () => -travel(sans), ease: 'none', scrollTrigger: scrub });
    gsap.fromTo(serif, { xPercent: () => -travel(serif) }, { xPercent: 0, ease: 'none', scrollTrigger: scrub });

    fadeUp(el, '.kinetic__center', { trigger: el, start: 'top 70%' });
  });

  return (
    <section className="kinetic section section--gold" data-theme="gold" ref={ref} aria-label="Crevello brand statement">
      <div className="kinetic__track kinetic__track--sans" aria-hidden="true">
        {[0, 1].map((rep) => (
          <span key={rep}>
            {kinetic.trackOne.map((word) => (
              <span className="kinetic__word" key={word}>
                {word}
                <i>—</i>
              </span>
            ))}
          </span>
        ))}
      </div>

      <p className="kinetic__center">{kinetic.center}</p>

      <div className="kinetic__track kinetic__track--serif" aria-hidden="true">
        {[0, 1].map((rep) => (
          <span key={rep}>
            {kinetic.trackTwo.map((word) => (
              <span className="kinetic__word" key={word}>
                {word}
                <i>—</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}
