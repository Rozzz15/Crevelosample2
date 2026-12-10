import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { nav, site } from '../data/content';
import { MOTION, qAll } from '../lib/motion';
import { scrollToTarget, setScrollLocked } from '../lib/smooth';
import { Arrow } from './ui';

type Theme = 'dark' | 'gold';

export function Header({ ready }: { ready: boolean }) {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const isOpen = useRef(false);
  const reduced = useRef(false);
  const prevImage = useRef(0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [compact, setCompact] = useState(false);
  const [activeNav, setActiveNav] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  /* ---- Header adapts to the section beneath it + progress + active nav ---- */
  useEffect(() => {
    let raf = 0;
    const probe = () => {
      raf = 0;
      const y = window.scrollY;
      setCompact(y > 48);

      const headerMid = (headerRef.current?.offsetHeight ?? 72) * 0.55;
      const mid = window.innerHeight * 0.45;
      let nextTheme: Theme = 'dark';
      document.querySelectorAll<HTMLElement>('main [data-theme]').forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= headerMid && r.bottom > headerMid) nextTheme = s.dataset.theme === 'gold' ? 'gold' : 'dark';
      });
      let nextNav = '';
      document.querySelectorAll<HTMLElement>('[data-nav]').forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) nextNav = s.dataset.nav ?? '';
      });
      setTheme(nextTheme);
      setActiveNav(nextNav);

      const doc = document.documentElement;
      const p = y / Math.max(1, doc.scrollHeight - window.innerHeight);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(probe);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    probe();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* ---- Header entrance, after the brand introduction ---- */
  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const groups = qAll<HTMLElement>('.header__mark, .header__link, .header__cta, .header__burger', el);
    const letters = qAll<HTMLElement>('.header__word span', el);

    if (reduce) return;
    if (!ready) {
      gsap.set(groups, { opacity: 0 });
      gsap.set(letters, { yPercent: 115 });
      return;
    }

    const ctx = gsap.context(() => {
      const done = { clearProps: 'opacity,transform' };
      gsap.fromTo('.header__mark', { opacity: 0, scale: 0.5, rotation: -40 }, { opacity: 1, scale: 1, rotation: 0, duration: 1.1, ease: MOTION.ease.expo, onComplete: () => gsap.set('.header__mark', done) });
      gsap.to(letters, { yPercent: 0, duration: 0.85, ease: MOTION.ease.outStrong, stagger: 0.04, delay: 0.2, onComplete: () => gsap.set(letters, { clearProps: 'transform' }) });
      gsap.to(groups.filter((g) => !g.classList.contains('header__mark')), { opacity: 1, y: 0, duration: 0.85, ease: MOTION.ease.out, stagger: 0.07, delay: 0.45, onComplete: () => gsap.set(groups, done) });
      gsap.fromTo(groups.filter((g) => !g.classList.contains('header__mark')), { y: -14 }, { y: 0, duration: 0.85, ease: MOTION.ease.out, stagger: 0.07, delay: 0.45 });
    }, el);
    return () => ctx.revert();
  }, [ready]);

  /* ---- Full-screen menu timeline ---- */
  useLayoutEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      timeline.current = gsap
        .timeline({ paused: true, onReverseComplete: () => menu.classList.remove('is-open') })
        .fromTo(menu, { clipPath: 'inset(0% 0% 0% 100%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power4.inOut' })
        .from('.menu__link-inner', { yPercent: 120, duration: 0.95, ease: MOTION.ease.outStrong, stagger: 0.07 }, 0.38)
        .from('.menu__num', { opacity: 0, duration: 0.5, ease: 'power2.out', stagger: 0.07 }, 0.55)
        .from('.menu__media', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.15, ease: MOTION.ease.expo }, 0.5)
        .from('.menu__contact > *', { y: 26, opacity: 0, duration: 0.7, ease: MOTION.ease.out, stagger: 0.08 }, 0.7);
    }, menu);

    return () => ctx.revert();
  }, []);

  const open = useCallback(() => {
    if (isOpen.current) return;
    isOpen.current = true;
    setMenuOpen(true);
    setActiveImage(0);
    prevImage.current = 0;
    menuRef.current?.classList.add('is-open');
    setScrollLocked(true);
    if (reduced.current) timeline.current?.progress(1);
    else timeline.current?.timeScale(1).play();
  }, []);

  const close = useCallback((returnFocus = true) => {
    if (!isOpen.current) return;
    isOpen.current = false;
    setMenuOpen(false);
    setScrollLocked(false);
    if (reduced.current) {
      timeline.current?.progress(0).pause();
      menuRef.current?.classList.remove('is-open');
    } else {
      timeline.current?.reverse().timeScale(1.7);
    }
    if (returnFocus) burgerRef.current?.focus({ preventScroll: true });
  }, []);

  /* ---- Focus management, Escape, focus trap ---- */
  useEffect(() => {
    if (!menuOpen) return;
    menuRef.current?.querySelector<HTMLElement>('.menu__link')?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusables = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
      if (burgerRef.current) focusables.push(burgerRef.current);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, close]);

  /* ---- Contextual menu image: cinematic clipping transition ---- */
  useEffect(() => {
    if (!menuOpen || !menuRef.current) return;
    const imgs = qAll<HTMLElement>('.menu__img', menuRef.current);
    const prev = prevImage.current;
    const reduce = reduced.current;
    imgs.forEach((img, i) => {
      if (i === activeImage) {
        gsap.set(img, { zIndex: 2, opacity: 1 });
        if (prev !== activeImage && !reduce) {
          gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: MOTION.ease.out });
        } else {
          gsap.set(img, { clipPath: 'inset(0% 0% 0% 0%)' });
        }
      } else if (i === prev) {
        gsap.set(img, { zIndex: 1, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' });
      } else {
        gsap.set(img, { zIndex: 0, opacity: 0 });
      }
    });
    prevImage.current = activeImage;
  }, [activeImage, menuOpen]);

  /* ---- Warm the menu imagery once the page is idle ---- */
  useEffect(() => {
    if (!ready) return;
    const id = window.setTimeout(() => {
      nav.menu.forEach((item) => {
        const img = new Image();
        img.src = item.image;
      });
    }, 2600);
    return () => window.clearTimeout(id);
  }, [ready]);

  const onMenuLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    e.stopPropagation();
    setScrollLocked(false);
    close(false);
    window.setTimeout(() => scrollToTarget(href), reduced.current ? 0 : 380);
  };

  const headerTheme: Theme = menuOpen ? 'gold' : theme;

  return (
    <>
      <header
        ref={headerRef}
        className={`header ${compact ? 'is-compact' : ''}`}
        data-theme={headerTheme}
        data-cursor=""
      >
        <a className="header__brand" href="#top" aria-label={`${site.name} — back to top`}>
          <img className="header__mark" src="media/brand/monogram.png" alt="" width={46} height={44} decoding="async" />
          <span className="header__word" aria-hidden="true">
            {'Crevello'.split('').map((ch, i) => (
              <span key={i}>{ch}</span>
            ))}
          </span>
        </a>

        <nav className="header__nav" aria-label="Primary">
          {nav.primary.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`header__link ${activeNav === item.href.slice(1) ? 'is-active' : ''}`}
              aria-current={activeNav === item.href.slice(1) ? 'true' : undefined}
            >
              {item.label}
              <i />
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a className="header__cta" href="#contact">
            Book your strategy call
            <Arrow />
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="header__burger"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => (menuOpen ? close() : open())}
          >
            <span className="header__burger-text">{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="header__burger-lines" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        <div className="header__progress" ref={progressRef} aria-hidden="true" />
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="menu__nav" aria-label="Full navigation">
          <ul className="menu__list">
            {nav.menu.map((item, i) => (
              <li className="menu__item" key={item.href}>
                <a
                  className="menu__link"
                  href={item.href}
                  onMouseEnter={() => setActiveImage(i)}
                  onFocus={() => setActiveImage(i)}
                  onClick={(e) => onMenuLink(e, item.href)}
                  data-cursor="Open"
                >
                  <span className="menu__link-inner">
                    <span className="menu__num">{item.num}</span>
                    <span>{item.label}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu__media" aria-hidden="true">
          {nav.menu.map((item, i) => (
            <img
              className="menu__img"
              key={item.href}
              src={item.image}
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
        </div>

        <div className="menu__contact">
          <div>
            <span className="label">Email</span>
            <a href={site.email.href}>{site.email.display}</a>
          </div>
          <div>
            <span className="label">Phone</span>
            <a href={site.phone.href}>{site.phone.display}</a>
          </div>
          <div>
            <span className="label">Location</span>
            <span>{site.location}</span>
          </div>
          <div>
            <span className="label">Web</span>
            <a href={site.web.href} target="_blank" rel="noopener noreferrer">
              {site.web.display}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
