import { approach } from '../data/content';
import { curtain, fadeUp, gsap, maskImage, MOTION, qAll, revealLines } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Split } from '../components/ui';

/**
 * 16 — THE CREVELLO APPROACH
 * A visual interpretation of how the three existing services connect:
 * Business Advisory → Digital Solutions → Marketing and Lead Generation.
 * Desktop: one pinned sequence with a continuous progress line.
 * Mobile / reduced motion: a natural vertical sequence with the same content.
 */
export function Approach() {
  const ref = useScene<HTMLElement>(({ reduced, isDesktop }) => {
    if (reduced) return;
    const el = ref.current!;

    curtain(el, { from: 'top', start: 'top 100%', end: 'top 55%' });

    if (!isDesktop) {
      fadeUp(el, '.approach__top > *', { trigger: el, start: 'top 70%' });
      qAll<HTMLElement>('.approach__item', el).forEach((item) => {
        fadeUp(item, '.approach__num, .approach__name, .approach__text', { trigger: item, start: 'top 82%', stagger: 0.1 });
        maskImage(item, '.approach__image', { start: 'top 90%' });
      });
      return;
    }

    const items = qAll<HTMLElement>('.approach__item', el);
    const railItems = qAll<HTMLElement>('.approach__rail-item', el);
    gsap.set(items.slice(1), { opacity: 0 });
    gsap.set(railItems, { opacity: 0.42 });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: el, start: 'top top', end: '+=320%', pin: true, scrub: 0.7, anticipatePin: 1 },
    });

    tl.fromTo('.approach__rail-fill', { scaleX: 0 }, { scaleX: 1, duration: 3, ease: 'none' }, 0);

    // Stage 01 is already composed when the sequence pins
    const first = items[0];
    gsap.from(first.querySelector('.approach__num'), {
      yPercent: 60,
      opacity: 0,
      duration: 1.05,
      ease: MOTION.ease.outStrong,
      scrollTrigger: { trigger: el, start: 'top 72%', once: true },
    });
    revealLines(first, '.approach__name .split-line__inner', { trigger: el, start: 'top 72%' });
    fadeUp(first, '.approach__text', { trigger: el, start: 'top 66%' });
    maskImage(first, '.approach__image', { start: 'top 78%' });

    items.forEach((item, i) => {
      const at = i;
      const num = item.querySelector('.approach__num');
      const lines = item.querySelectorAll('.split-line__inner');
      const text = item.querySelector('.approach__text');
      const img = item.querySelector('.approach__image');

      if (i > 0) {
        tl.set(item, { opacity: 1 }, at - 0.03)
          .to(railItems[i], { opacity: 1, duration: 0.2 }, at)
          .fromTo(num, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: MOTION.ease.out }, at)
          .from(lines, { yPercent: 118, duration: 0.5, ease: MOTION.ease.out, stagger: 0.07 }, at + 0.05)
          .from(text, { y: 26, opacity: 0, duration: 0.45, ease: MOTION.ease.out }, at + 0.22)
          .fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: MOTION.ease.out }, at + 0.08);
      }

      if (i < items.length - 1) {
        tl.to(num, { yPercent: -100, opacity: 0, duration: 0.4, ease: 'power3.in' }, at + 0.74)
          .to(lines, { yPercent: -118, duration: 0.4, ease: 'power3.in', stagger: 0.04 }, at + 0.74)
          .to(text, { y: -20, opacity: 0, duration: 0.35, ease: 'power3.in' }, at + 0.76)
          .to(img, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.45, ease: 'power3.in' }, at + 0.78)
          .to(railItems[i], { opacity: 0.42, duration: 0.2 }, at + 0.9)
          .set(item, { opacity: 0 }, at + 1.2);
      }
    });

    tl.to({}, { duration: 0.01 }, 3);
  });

  return (
    <section id="approach" className="approach section section--gold" data-theme="gold" data-nav="services" ref={ref} aria-labelledby="approach-title">
      <div className="approach__pin">
        <div className="approach__top">
          <h2 id="approach-title" className="label">
            {approach.label}
          </h2>
          <p className="label">01 — 03</p>
        </div>

        <div className="approach__stage">
          {approach.stages.map((stage) => (
            <article className="approach__item" key={stage.num}>
              <p className="approach__num display" aria-hidden="true">
                {stage.num}
              </p>
              <div className="approach__copy">
                <Split as="h3" className="approach__name display" lines={[stage.title]} />
                <p className="approach__text">{stage.text}</p>
              </div>
              <figure className="approach__image">
                <img src={stage.image} alt={stage.alt} loading="lazy" decoding="async" />
              </figure>
            </article>
          ))}
        </div>

        <div className="approach__rail" aria-hidden="true">
          <span className="approach__rail-line" />
          <span className="approach__rail-fill" />
          {approach.stages.map((stage) => (
            <span className="approach__rail-item" key={stage.num}>
              <i>{stage.num}</i>
              {stage.title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
