import { marketing } from '../data/content';
import { fadeUp, gsap, maskImage, MOTION, parallax, revealLines } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { useAutoplayVideo } from '../lib/hooks';
import { Cta, Split } from '../components/ui';
import { Magnetic } from '../components/Magnetic';

function Reel() {
  const ref = useAutoplayVideo<HTMLVideoElement>();
  return (
    <video ref={ref} src={marketing.reel.src} poster={marketing.reel.poster} muted loop playsInline preload="none" aria-label={marketing.reel.alt} />
  );
}

/**
 * 15 — SERVICE 03 · MARKETING AND LEAD GENERATION
 * An image-driven showcase: original campaign artwork is the primary visual,
 * layered with multi-plane parallax and staggered masks.
 */
export function Marketing() {
  const ref = useScene<HTMLElement>(({ reduced, isDesktop }) => {
    if (reduced) return;
    const el = ref.current!;

    revealLines(el, '.service__title .split-line__inner', { trigger: el });
    fadeUp(el, '.service__sub, .service__text p', { trigger: el, start: 'top 66%', stagger: 0.12 });

    maskImage(el, '.marketing__board', { start: 'top 84%' });
    maskImage(el, '.marketing__reel, .marketing__phone', { start: 'top 88%', stagger: 0.2 });

    if (isDesktop) {
      const board = el.querySelector<HTMLElement>('.marketing__board img');
      const reel = el.querySelector<HTMLElement>('.marketing__reel');
      const phone = el.querySelector<HTMLElement>('.marketing__phone');
      if (board) parallax(board, 10, { trigger: '.marketing__showcase', start: 'top bottom', end: 'bottom top' });
      if (reel) parallax(reel, -14, { trigger: '.marketing__showcase', start: 'top bottom', end: 'bottom top' });
      if (phone) parallax(phone, 12, { trigger: '.marketing__showcase', start: 'top bottom', end: 'bottom top' });
    }

    gsap.from('.marketing__label', {
      yPercent: 110,
      opacity: 0,
      duration: 0.75,
      ease: MOTION.ease.out,
      stagger: 0.08,
      scrollTrigger: { trigger: '.marketing__labels', start: 'top 92%', once: true },
    });
    fadeUp(el, '.marketing__system-item', { trigger: '.marketing__system', start: 'top 84%', stagger: 0.14 });
    fadeUp(el, '.service__cta', { trigger: '.service__cta', start: 'top 94%' });
  });

  return (
    <section id="marketing" className="service marketing section section--dark" data-theme="dark" data-nav="services" ref={ref} aria-labelledby="marketing-title">
      <div className="grid">
        <p className="service__num display" aria-hidden="true">
          {marketing.num}
        </p>
        <Split
          as="h2"
          id="marketing-title"
          className="service__title display"
          lines={[{ parts: [{ text: marketing.title[0] }] }, { parts: [{ text: marketing.title[1], className: 'editorial' }] }]}
        />
        <p className="service__sub">{marketing.sub}</p>
        <div className="service__text">
          {marketing.text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>

      <div className="grid marketing__showcase">
        <figure className="marketing__board">
          <img src={marketing.board.image} alt={marketing.board.alt} width={1920} height={2400} loading="lazy" decoding="async" />
        </figure>
        <figure className="marketing__reel">
          <Reel />
        </figure>
        <figure className="marketing__phone">
          <img src={marketing.phone.image} alt={marketing.phone.alt} width={1080} height={1920} loading="lazy" decoding="async" />
        </figure>
      </div>

      <ul className="grid marketing__labels" aria-label="What this service includes">
        {marketing.categories.map((category) => (
          <li className="marketing__label label" key={category}>
            {category}
          </li>
        ))}
      </ul>

      <div className="grid marketing__system">
        {marketing.system.map((group) => (
          <article className="marketing__system-item" key={group.num}>
            <span className="label">
              {group.num} — {group.title}
            </span>
            <p className="marketing__system-text">{group.text}</p>
            <ul>
              {group.items.map(([name, detail]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="grid service__cta">
        <Magnetic>
          <Cta href="#contact">Book your strategy call</Cta>
        </Magnetic>
      </div>
    </section>
  );
}
