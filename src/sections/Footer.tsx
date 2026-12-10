import { useLayoutEffect } from 'react';
import { footer, site } from '../data/content';
import { fadeUp, revealLines } from '../lib/motion';
import { refreshScroll, scrollToTop } from '../lib/smooth';
import { useScene } from '../lib/useScene';
import { Arrow, Split } from '../components/ui';

/**
 * 20 — CINEMATIC FOOTER
 * The footer sits sticky beneath the dark contact section, so scrolling
 * uncovers it rather than cutting to it. The oversized wordmark scales
 * with its container to keep the complete name visible.
 */
export function Footer() {


  const ref = useScene<HTMLElement>(({ reduced }) => {
    if (reduced) return;
    const el = ref.current!;
    revealLines(el, '.footer__word .split-line__inner', { trigger: el, start: 'top 88%' });
    fadeUp(el, '.footer__col, .footer__top-btn', { trigger: el, start: 'top 84%', stagger: 0.1 });
  });

  // The uncover effect only works while the footer fits the viewport.
  // If it is taller (small phones), it falls back to normal document flow
  // so no content can ever become unreachable.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const isStatic = el.offsetHeight >= window.innerHeight;
      if (el.classList.contains('is-static') !== isStatic) {
        el.classList.toggle('is-static', isStatic);
        refreshScroll();
      }
    };
    update();
    window.addEventListener('resize', update);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      window.removeEventListener('resize', update);
      ro.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer className="footer" data-theme="gold" ref={ref}>
      <div className="footer__grid">
        <div className="footer__col footer__col--brand">
          <h2 className="label">
            {site.name} — {site.descriptor}
          </h2>
          <p className="footer__blurb">{site.description}</p>
        </div>

        <nav className="footer__col footer__col--nav" aria-label="Footer navigation">
          <h2 className="label">Navigation</h2>
          <ul>
            {footer.navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__col footer__col--services" aria-label="Services">
          <h2 className="label">Services</h2>
          <ul>
            {footer.services.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col footer__col--contact">
          <h2 className="label">Contact</h2>
          <ul>
            <li>
              <a href={site.email.href}>{site.email.display}</a>
            </li>
            <li>
              <a href={site.phone.href}>{site.phone.display}</a>
            </li>
            <li>
              <a href={site.web.href} target="_blank" rel="noopener noreferrer">
                {site.web.display}
              </a>
            </li>
            <li>
              <span>{site.location}</span>
            </li>
          </ul>
        </div>

        <button type="button" className="footer__top-btn" onClick={scrollToTop} data-cursor="Open">
          Back to top
          <Arrow dir="up" size={16} />
        </button>
      </div>

      <div className="footer__word">
        <Split as="div" lines={['Crevello']} />
      </div>

      <div className="footer__bottom">
        <span>
          © {year} {site.name}. {site.descriptor}.
        </span>
        <span>{site.locationLong}</span>
      </div>
    </footer>
  );
}


