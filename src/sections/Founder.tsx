import { founder } from '../data/content';
import { fadeUp, maskImage, parallax, revealLines } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Split } from '../components/ui';

/**
 * 11 — WHY CREVELLO? · FOUNDER STORY
 * Desktop: the founder photograph stays pinned while the story reads beside it.
 * Mobile: a natural vertical story. Reading pace is never forced.
 */
export function Founder() {
  const ref = useScene<HTMLElement>(({ reduced, isDesktop }) => {
    if (reduced) return;
    const el = ref.current!;

    maskImage(el, '.founder__figure', { start: 'top 82%' });
    if (isDesktop) {
      const inner = el.querySelector<HTMLElement>('.founder__figure-inner');
      if (inner) parallax(inner, -9, { trigger: el, start: 'top bottom', end: 'bottom top' });
    }

    revealLines(el, '.founder__title .split-line__inner', { trigger: '.founder__body', start: 'top 78%' });
    fadeUp(el, '.founder__body > p', { trigger: '.founder__body', start: 'top 68%', stagger: 0.16 });
    revealLines(el, '.founder__quote .split-line__inner', { trigger: '.founder__quote', start: 'top 84%', stagger: 0.12 });
    fadeUp(el, '.founder__sign > *', { trigger: '.founder__sign', start: 'top 90%', stagger: 0.12 });
  });

  return (
    <section id="why" className="founder section section--dark" data-theme="dark" data-nav="why" ref={ref} aria-labelledby="founder-title">
      <div className="grid founder__grid">
        <div className="founder__media">
          <div className="founder__sticky">
            <figure className="founder__figure">
              <div className="founder__figure-inner">
                <img src={founder.image} alt={founder.imageAlt} width={1122} height={1402} loading="lazy" decoding="async" />
              </div>
            </figure>
            <div className="founder__caption">
              <span className="label">{founder.names}</span>
              <span className="label">{founder.role}</span>
            </div>
          </div>
        </div>

        <div className="founder__body">
          <p className="label">
            {founder.num} — Founder story
          </p>
          <Split
            as="h2"
            id="founder-title"
            className="founder__title display"
            lines={[{ parts: [{ text: founder.headline[0] }] }, { parts: [{ text: founder.headline[1], className: 'editorial' }] }]}
          />
          {founder.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <Split
            as="blockquote"
            className="founder__quote"
            lines={['You may own the vision,', 'but you should never', 'have to build it alone.']}
          />
          <div className="founder__sign">
            <span className="founder__names">{founder.names}</span>
            <span className="label">{founder.role}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
