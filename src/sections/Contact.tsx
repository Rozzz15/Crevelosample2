import { contact, site } from '../data/content';
import { fadeUp, gsap, MOTION, revealLines } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { Arrow, Split } from '../components/ui';
import { Magnetic } from '../components/Magnetic';

/**
 * 19 — CONTACT · LET'S BUILD WHAT'S NEXT.
 * Verified details only. No form, no fake submission: the conversion is a
 * working email and telephone interaction.
 */
export function Contact() {
  const ref = useScene<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    const el = ref.current!;

    revealLines(el, '.contact__title .split-line__inner', { trigger: el, start: 'top 76%', stagger: 0.14 });
    gsap.from('.contact__rule', {
      scaleX: 0,
      duration: 1.35,
      ease: MOTION.ease.expo,
      scrollTrigger: { trigger: '.contact__rule', start: 'top 90%', once: true },
    });
    fadeUp(el, '.contact__label', { trigger: el, start: 'top 80%' });
    fadeUp(el, '.contact__lead', { trigger: '.contact__rule', start: 'top 84%' });
    gsap.from('.contact__cta', {
      y: 44,
      opacity: 0,
      duration: 1,
      ease: MOTION.ease.out,
      scrollTrigger: { trigger: '.contact__cta', start: 'top 92%', once: true },
    });
    gsap.from('.contact__big .arrow', {
      x: -36,
      opacity: 0,
      duration: 1,
      ease: MOTION.ease.expo,
      scrollTrigger: { trigger: '.contact__cta', start: 'top 90%', once: true },
    });
    fadeUp(el, '.contact__details li', { trigger: '.contact__details', start: 'top 94%', stagger: 0.09 });
  });

  return (
    <section id="contact" className="contact section section--dark" data-theme="dark" data-nav="contact" ref={ref} aria-labelledby="contact-title">
      <div className="grid">
        <p className="label contact__label">
          {contact.label} — {site.locationLong}
        </p>

        <Split
          as="h2"
          id="contact-title"
          className="contact__title display"
          lines={[{ parts: [{ text: contact.headline[0] }] }, { parts: [{ text: contact.headline[1], className: 'editorial' }] }]}
        />

        <div className="contact__rule" />

        <p className="contact__lead">{contact.lead}</p>

        <div className="contact__cta">
          <Magnetic strength={0.22}>
            <a className="contact__big" href={site.email.href} data-cursor="Open">
              <span>{site.email.display}</span>
              <Arrow dir="up-right" size={40} />
            </a>
          </Magnetic>
        </div>

        <ul className="contact__details">
          <li>
            <span className="label">Email</span>
            <a href={site.email.href}>{site.email.display}</a>
          </li>
          <li>
            <span className="label">Phone</span>
            <a href={site.phone.href}>{site.phone.display}</a>
          </li>
          <li>
            <span className="label">Web</span>
            <a href={site.web.href} target="_blank" rel="noopener noreferrer">
              {site.web.display}
            </a>
          </li>
          <li>
            <span className="label">Location</span>
            <span>{site.location}</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
