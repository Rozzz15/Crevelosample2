import { digital } from '../data/content';
import { fadeUp, gsap, maskImage, MOTION, revealLines, qAll } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Arrow, Split } from '../components/ui';

/**
 * 14 — SERVICE 02 · DIGITAL SOLUTIONS
 * A scroll-driven case study of the approved sample website: the desktop
 * preview expands across the composition, makes room for the mobile screens,
 * then the supporting copy and the live link arrive.
 */
export function Digital() {
  const ref = useScene<HTMLElement>(({ reduced, isDesktop }) => {
    if (reduced) return;
    const el = ref.current!;

    if (!isDesktop) {
      revealLines(el, '.service__title .split-line__inner', { trigger: el });
      fadeUp(el, '.service__sub', { trigger: el, start: 'top 72%' });
      maskImage(el, '.digital__desktop', { start: 'top 88%' });
      maskImage(el, '.digital__mobile', { start: 'top 90%' });
      fadeUp(el, '.digital__copy p', { trigger: '.digital__copy', start: 'top 90%', stagger: 0.14 });
      fadeUp(el, '.digital__foot', { trigger: '.digital__foot', start: 'top 95%' });
      return;
    }

    revealLines(el, '.service__title .split-line__inner', { trigger: el, start: 'top 82%' });
    fadeUp(el, '.service__sub', { trigger: el, start: 'top 82%' });

    const stage = el.querySelector<HTMLElement>('.digital__stage')!;
    const win = el.querySelector<HTMLElement>('.digital__desktop')!;
    const mobile = el.querySelector<HTMLElement>('.digital__mobile')!;
    const copy = qAll<HTMLElement>('.digital__copy p', el);
    const maxScale = () =>
      Math.min(1.7, (stage.clientHeight * 0.94) / win.offsetHeight, (stage.clientWidth * 0.84) / win.offsetWidth);

    gsap
      .timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: '+=260%', pin: true, scrub: 0.7, anticipatePin: 1, invalidateOnRefresh: true },
      })
      .fromTo(win, { xPercent: 112, scale: 0.5 }, { xPercent: 56.4, scale: maxScale, duration: 1.5, ease: 'power2.inOut' })
      .to(win, { xPercent: 0, scale: 1, duration: 1.3, ease: 'power2.inOut' }, '+=0.3')
      .fromTo(mobile, { clipPath: 'inset(100% 0% 0% 0%)', yPercent: 14 }, { clipPath: 'inset(0% 0% 0% 0%)', yPercent: 0, duration: 1.0, ease: MOTION.ease.out }, '<0.85')
      .from(copy, { y: 34, opacity: 0, duration: 0.9, ease: MOTION.ease.out, stagger: 0.16 }, '<0.2')
      .fromTo('.digital__link-line', { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: MOTION.ease.expo }, '-=0.3')
      .to('.digital__link .arrow', { x: 6, y: -6, duration: 0.5, ease: 'power2.out' }, '<');
  });

  return (
    <section id="digital" className="service digital section section--gold" data-theme="gold" data-nav="services" ref={ref} aria-labelledby="digital-title">
      <div className="digital__pin">
        <div className="digital__head">
          <p className="service__num display" aria-hidden="true">
            {digital.num}
          </p>
          <Split
            as="h2"
            id="digital-title"
            className="service__title display"
            lines={[{ parts: [{ text: `${digital.title[0]} ` }, { text: digital.title[1], className: 'editorial' }] }]}
          />
          <p className="service__sub">{digital.sub}</p>
        </div>

        <div className="digital__stage">
          <div className="digital__slot digital__slot--desktop">
            <figure className="digital__window digital__desktop">
              <img src={digital.project.desktop} alt={digital.project.desktopAlt} width={1680} height={656} loading="lazy" decoding="async" />
            </figure>
          </div>
          <div className="digital__slot digital__slot--mobile">
            <figure className="digital__window digital__mobile">
              <img src={digital.project.mobile} alt={digital.project.mobileAlt} width={1680} height={1200} loading="lazy" decoding="async" />
            </figure>
          </div>
          <div className="digital__copy">
            {digital.text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <div className="digital__foot">
          <span className="label">{digital.project.label}</span>
          <a className="digital__link" href={digital.project.href} target="_blank" rel="noopener noreferrer" data-cursor="Open">
            <span className="digital__link-text">{digital.project.name}</span>
            <span className="digital__link-line" aria-hidden="true" />
            <Arrow dir="up-right" size={28} />
          </a>
        </div>
      </div>
    </section>
  );
}
