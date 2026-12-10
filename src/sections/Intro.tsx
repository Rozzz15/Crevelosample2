import { intro } from '../data/content';
import { curtain, drawPath, drawRules, fadeUp, gsap, revealLines, qAll } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Split } from '../components/ui';

/**
 * 10 — INTRODUCTION · WHAT WE COULD BUILD TOGETHER?
 * The gold rises over the dark hero as a scroll-synchronised curtain.
 */
export function Intro() {
  const ref = useScene<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    const el = ref.current!;

    curtain(el, { from: 'bottom', start: 'top 100%', end: 'top 30%' });
    fadeUp(el, '.intro__num', { trigger: el, start: 'top 58%' });
    revealLines(el, '.intro__title .split-line__inner', { trigger: el, start: 'top 56%', stagger: 0.14 });
    drawRules(el, '.intro__rule', { trigger: el, start: 'top 50%' });

    // Selected words resolve as the visitor reads
    const words = qAll<HTMLElement>('.intro__lead .split-word', el);
    gsap.fromTo(
      words,
      { opacity: 0.2 },
      { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '.intro__lead', start: 'top 92%', end: 'bottom 55%', scrub: 0.5 } },
    );

    // A fine line leaves the introduction and points to the founder story
    const path = el.querySelector<SVGPathElement>('.intro__connector-line');
    const head = el.querySelector<SVGPathElement>('.intro__connector-head');
    if (path) drawPath(path, { trigger: '.intro__connector', start: 'top 100%', end: 'bottom 25%' });
    if (head) {
      gsap.fromTo(
        head,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.out', scrollTrigger: { trigger: '.intro__connector', start: 'bottom 45%', end: 'bottom 10%', scrub: true } },
      );
    }
  });

  return (
    <section id="intro" className="intro section section--gold" data-theme="gold" ref={ref} aria-labelledby="intro-title">
      <div className="grid">
        <p className="label intro__num">
          {intro.num} — {intro.label}
        </p>

        <Split
          as="h2"
          id="intro-title"
          className="intro__title display"
          lines={[
            { parts: [{ text: intro.headline[0] }], className: 'intro__title-a' },
            { parts: [{ text: `${intro.headline[1]} ` }, { text: intro.headline[2], className: 'editorial' }], className: 'intro__title-b' },
          ]}
        />

        <div className="rule intro__rule" />

        <Split as="p" mode="words" className="intro__lead" lines={[intro.lead]} />

        <svg className="intro__connector" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="intro__connector-line"
            d="M590 0 V112 Q590 160 542 160 H150 Q102 160 102 196 V220"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="intro__connector-head"
            d="M92 208 L102 220 L112 208"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </section>
  );
}
