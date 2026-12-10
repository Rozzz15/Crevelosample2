import { advisory } from '../data/content';
import { curtain, drawPath, fadeUp, gsap, maskImage, MOTION, revealLines, qAll } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Cta, Split } from '../components/ui';
import { Magnetic } from '../components/Magnetic';

/**
 * 13 — SERVICE 01 · BUSINESS ADVISORY
 * The approved sample advisory document is revealed through a rectangular
 * clip, settles into place on scroll, and is annotated with drawn lines.
 */
export function Advisory() {
  const ref = useScene<HTMLElement>(({ reduced, isDesktop }) => {
    if (reduced) return;
    const el = ref.current!;

    curtain(el, { from: 'bottom', start: 'top 100%', end: 'top 58%' });
    gsap.from('.service__num', {
      yPercent: 45,
      opacity: 0,
      duration: 1.05,
      ease: MOTION.ease.outStrong,
      scrollTrigger: { trigger: el, start: 'top 72%', once: true },
    });
    revealLines(el, '.service__title .split-line__inner', { trigger: el, start: 'top 70%' });
    fadeUp(el, '.service__sub, .service__text', { trigger: el, start: 'top 62%', stagger: 0.14 });

    maskImage(el, '.advisory__board', { start: 'top 84%' });

    gsap.fromTo(
      '.advisory__doc',
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: MOTION.ease.expo, scrollTrigger: { trigger: '.advisory__doc', start: 'top 84%', once: true } },
    );
    gsap.fromTo(
      '.advisory__doc img',
      { scale: 1.16 },
      { scale: 1.06, duration: 1.5, ease: MOTION.ease.expo, scrollTrigger: { trigger: '.advisory__doc', start: 'top 84%', once: true } },
    );
    if (isDesktop) {
      gsap.fromTo(
        '.advisory__doc-wrap',
        { y: 110 },
        { y: 0, ease: 'none', scrollTrigger: { trigger: '.advisory__showcase', start: 'top bottom', end: 'bottom bottom', scrub: true } },
      );
      gsap.fromTo(
        '.advisory__doc img',
        { yPercent: 3 },
        { yPercent: -3, ease: 'none', scrollTrigger: { trigger: '.advisory__doc', start: 'top bottom', end: 'bottom top', scrub: true } },
      );
    }

    const lines = qAll<SVGPathElement>('.advisory__lines path', el);
    if (lines.length) drawPath(lines, { trigger: '.advisory__doc', start: 'top 72%', end: 'bottom 85%' });
    fadeUp(el, '.advisory__note', { trigger: '.advisory__notes', start: 'top 90%', stagger: 0.14 });
    fadeUp(el, '.advisory__pillar', { trigger: '.advisory__pillars', start: 'top 86%', stagger: 0.1 });
    fadeUp(el, '.service__cta', { trigger: '.service__cta', start: 'top 94%' });
  });

  return (
    <section id="advisory" className="service advisory section section--dark" data-theme="dark" data-nav="services" ref={ref} aria-labelledby="advisory-title">
      <div className="grid">
        <p className="service__num display" aria-hidden="true">
          {advisory.num}
        </p>
        <Split
          as="h2"
          id="advisory-title"
          className="service__title display"
          lines={[{ parts: [{ text: advisory.title[0] }] }, { parts: [{ text: advisory.title[1], className: 'editorial' }] }]}
        />
        <p className="service__sub">{advisory.sub}</p>
        <p className="service__text">{advisory.text}</p>
      </div>

      <div className="grid advisory__showcase">
        <figure className="advisory__board">
          <img src={advisory.board.image} alt={advisory.board.alt} width={2400} height={1500} loading="lazy" decoding="async" />
        </figure>

        <div className="advisory__doc-wrap">
          <p className="label advisory__doc-label">{advisory.document.label}</p>
          <figure className="advisory__doc">
            <img src={advisory.document.image} alt={advisory.document.alt} width={2400} height={1800} loading="lazy" decoding="async" />
            <svg className="advisory__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {advisory.document.notes.map((n) => (
                <path
                  key={n.num}
                  d={`M78.5 ${n.y} H100 M78.5 ${n.y - 1} V${n.y + 1}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
          </figure>
          <ul className="advisory__notes">
            {advisory.document.notes.map((n) => (
              <li className="advisory__note" key={n.num}>
                <span className="advisory__note-num">{n.num}</span>
                <span>
                  <strong>{n.title}</strong> — {n.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="grid advisory__pillars">
        {advisory.pillars.map((pillar) => (
          <li className="advisory__pillar" key={pillar.num}>
            <span className="label">
              {pillar.num} / {pillar.label}
            </span>
            <h3 className="advisory__pillar-title">{pillar.title}</h3>
            <p>{pillar.text}</p>
          </li>
        ))}
      </ul>

      <div className="grid service__cta">
        <Magnetic>
          <Cta href="#contact">Book your strategy call</Cta>
        </Magnetic>
      </div>
    </section>
  );
}
