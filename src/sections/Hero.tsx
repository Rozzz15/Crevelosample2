import { hero } from '../data/content';
import { gsap, MOTION } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Arrow, Cta, Split } from '../components/ui';
import { Magnetic } from '../components/Magnetic';

/**
 * 09 — HERO · THE CREVELLO ADVANTAGE
 * Oversized type that crosses a portrait; imagery reveals through clip-paths;
 * on scroll the headline, portrait and secondary layer leave at different speeds.
 */
export function Hero({ ready }: { ready: boolean }) {
  const ref = useScene<HTMLElement>(
    ({ reduced }) => {
      if (reduced) return;
      const el = ref.current!;
      const scrub = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };

      // Cinematic departure — each layer has its own velocity
      gsap.fromTo('.hero__title', { yPercent: 0 }, { yPercent: -26, ease: 'none', scrollTrigger: scrub });
      gsap.fromTo('.hero__portrait', { yPercent: 0 }, { yPercent: 16, ease: 'none', scrollTrigger: scrub });
      gsap.fromTo('.hero__portrait-inner', { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: scrub });
      gsap.fromTo('.hero__landscape', { yPercent: 0 }, { yPercent: -36, ease: 'none', scrollTrigger: scrub });
      gsap.fromTo('.hero__meta, .hero__foot', { yPercent: 0 }, { yPercent: -10, ease: 'none', scrollTrigger: scrub });

      if (!ready) return;

      // Entrance — plays once the brand introduction has lifted
      gsap
        .timeline({ defaults: { ease: MOTION.ease.outStrong } })
        .from('.hero__meta .label', { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.1, ease: MOTION.ease.out }, 0.05)
        .from('.hero__title-sans .split-char', { yPercent: 120, duration: 1.0, stagger: 0.032 }, 0.15)
        .from('.hero__title-serif .split-char', { yPercent: 120, duration: 1.05, stagger: 0.045 }, 0.5)
        .fromTo('.hero__portrait', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: MOTION.ease.expo }, 0.3)
        .fromTo('.hero__portrait img', { scale: 1.14 }, { scale: 1, duration: 1.7, ease: MOTION.ease.expo }, 0.3)
        .fromTo('.hero__landscape', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: MOTION.ease.expo }, 0.7)
        .fromTo('.hero__landscape img', { scale: 1.22 }, { scale: 1, duration: 1.5, ease: MOTION.ease.expo }, 0.7)
        .from('.hero__lede, .hero__actions > *', { y: 30, opacity: 0, duration: 0.9, stagger: 0.09, ease: MOTION.ease.out }, 0.95)
        .from('.hero__scroll', { opacity: 0, duration: 0.6, ease: 'power2.out' }, 1.25)
        .from('.hero__scroll-line', { scaleY: 0, transformOrigin: 'top center', duration: 0.9, ease: MOTION.ease.expo }, 1.25);
    },
    [ready],
  );

  return (
    <section id="top" className="hero" data-theme="dark" data-nav="top" ref={ref} aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <figure className="hero__portrait">
          <div className="hero__portrait-inner">
            <img src="media/img/work-02.webp" alt="" width={1920} height={2399} fetchPriority="high" decoding="async" />
          </div>
        </figure>
        <figure className="hero__landscape">
          <img src="media/img/photo-01.webp" alt="" width={1920} height={1080} decoding="async" />
        </figure>
      </div>

      <div className="hero__meta">
        <p className="label">{hero.label}</p>
        <p className="label">{hero.location}</p>
      </div>

      <Split
        as="h1"
        id="hero-title"
        className="hero__title"
        mode="chars"
        lines={[
          { parts: [{ text: hero.headline[0] }], className: 'hero__title-sans' },
          { parts: [{ text: hero.headline[1] }], className: 'hero__title-serif' },
        ]}
      />

      <div className="hero__foot">
        <p className="hero__lede">{hero.lede}</p>
        <div className="hero__actions">
          <Magnetic>
            <Cta href="#contact">{hero.cta}</Cta>
          </Magnetic>
          <a className="link" href="#expertise">
            {hero.secondary}
            <Arrow dir="down" size={16} />
          </a>
        </div>
        <a className="hero__scroll" href="#intro" aria-label="Scroll to the introduction">
          <span className="label">Scroll</span>
          <span className="hero__scroll-line" aria-hidden="true">
            <i />
          </span>
        </a>
      </div>
    </section>
  );
}
