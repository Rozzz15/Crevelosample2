import { useEffect, useRef, useState } from 'react';
import { expertise } from '../data/content';
import { curtain, fadeUp, gsap, maskImage, MOTION, revealLines, qAll } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Arrow, Split } from '../components/ui';

/**
 * 12 — OUR EXPERTISE · INTERACTIVE SERVICE INDEX
 * Full-width editorial rows. Hover or focus shifts the title, rotates the
 * arrow and swaps a contextual preview in its own column — never over text.
 */
export function Expertise() {
  const [active, setActive] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const prev = useRef(0);
  const first = useRef(true);

  const ref = useScene<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    const el = ref.current!;

    curtain(el, { from: 'right', start: 'top 100%', end: 'top 55%' });
    revealLines(el, '.expertise__title .split-line__inner', { trigger: el, start: 'top 62%', stagger: 0.13 });
    fadeUp(el, '.expertise__num, .expertise__tag', { trigger: el, start: 'top 62%' });
    gsap.from('.service-row', {
      yPercent: 24,
      opacity: 0,
      duration: 0.95,
      ease: MOTION.ease.out,
      stagger: 0.13,
      scrollTrigger: { trigger: '.expertise__list', start: 'top 84%', once: true },
    });
    maskImage(el, '.expertise__preview', { start: 'top 86%' });
  });

  // Contextual preview with a cinematic clipping transition
  useEffect(() => {
    const root = previewRef.current;
    if (!root) return;
    const imgs = qAll<HTMLElement>('img', root);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const p = prev.current;

    imgs.forEach((img, i) => {
      if (i === active) {
        gsap.set(img, { zIndex: 2 });
        if (!first.current && !reduce) {
          gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: MOTION.ease.out });
        } else {
          gsap.set(img, { clipPath: 'inset(0% 0% 0% 0%)' });
        }
      } else if (i === p && !first.current) {
        gsap.set(img, { zIndex: 1, clipPath: 'inset(0% 0% 0% 0%)' });
      } else {
        gsap.set(img, { zIndex: 0, clipPath: 'inset(100% 0% 0% 0%)' });
      }
    });
    prev.current = active;
    first.current = false;
  }, [active]);

  return (
    <section id="expertise" className="expertise section section--gold" data-theme="gold" data-nav="expertise" ref={ref} aria-labelledby="expertise-title">
      <div className="grid">
        <p className="label expertise__num">
          {expertise.num} — {expertise.label}
        </p>
        <Split
          as="h2"
          id="expertise-title"
          className="expertise__title display"
          lines={[{ parts: [{ text: expertise.headline[0] }] }, { parts: [{ text: expertise.headline[1], className: 'editorial' }] }]}
        />
        <p className="label expertise__tag">{expertise.tagline}</p>
      </div>

      <div className="grid expertise__body">
        <ul className="expertise__list">
          {expertise.services.map((service, i) => (
            <li className="service-row" key={service.id}>
              <a
                className="service-row__link"
                href={service.href}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-cursor="Explore"
              >
                <span className="service-row__num">{service.num}</span>
                <span className="service-row__main">
                  <span className="service-row__title display">{service.title}</span>
                  <span className="service-row__intro">{service.intro}</span>
                </span>
                <span className="service-row__arrow">
                  <Arrow size={30} />
                </span>
              </a>
              <figure className="service-row__media">
                <img src={service.image} alt={service.imageAlt} loading="lazy" decoding="async" />
              </figure>
            </li>
          ))}
        </ul>

        <div className="expertise__preview" ref={previewRef} aria-hidden="true">
          {expertise.services.map((service, i) => (
            <img key={service.id} src={service.image} alt="" loading="lazy" decoding="async" style={{ opacity: i === 0 ? 1 : 0 }} />
          ))}
        </div>
      </div>
    </section>
  );
}
