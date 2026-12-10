import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { work, type WorkMedia } from '../data/content';
import { fadeUp, gsap, MOTION, qAll, revealLines } from '../lib/motion';
import { useScene } from '../lib/useScene';
import { useAutoplayVideo } from '../lib/hooks';
import { setScrollLocked } from '../lib/smooth';
import { Arrow, Split } from '../components/ui';

type OpenHandler = (item: WorkMedia, trigger: HTMLElement) => void;

function VideoMedia({ item, onOpen }: { item: WorkMedia; onOpen: OpenHandler }) {
  const ref = useAutoplayVideo<HTMLVideoElement>();
  return (
    <button
      type="button"
      className={`work__media work__media--${item.slot}`}
      onClick={(e) => onOpen(item, e.currentTarget)}
      data-cursor="View"
      aria-label={`Open video — ${item.alt}`}
    >
      <video ref={ref} src={item.src} poster={item.poster} muted loop playsInline preload="none" />
    </button>
  );
}

function ImageMedia({ item, onOpen }: { item: WorkMedia; onOpen: OpenHandler }) {
  return (
    <button type="button" className={`work__media work__media--${item.slot}`} onClick={(e) => onOpen(item, e.currentTarget)} data-cursor="View">
      <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
    </button>
  );
}

/* ---------- Accessible project lightbox ---------- */

function Lightbox({
  items,
  index,
  title,
  onClose,
  onIndex,
}: {
  items: WorkMedia[];
  index: number;
  title: string;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onIndex((index + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onIndex((index - 1 + items.length) % items.length);
      } else if (e.key === 'Tab') {
        const nodes = qAll<HTMLElement>('button, video[controls]', root.current!);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onClose, onIndex]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${title} — ${index + 1} of ${items.length}`} ref={root}>
      <div className="lightbox__top">
        <span className="label">{title}</span>
        <button type="button" className="lightbox__close" onClick={onClose} ref={closeRef}>
          Close
          <Arrow dir="up-right" size={16} />
        </button>
      </div>

      <div className="lightbox__stage">
        {item.type === 'video' ? (
          <video key={item.src} src={item.src} poster={item.poster} controls autoPlay muted loop playsInline />
        ) : (
          <img key={item.src} src={item.src} alt={item.alt} />
        )}
      </div>

      <div className="lightbox__bottom">
        <p className="lightbox__caption">{item.alt}</p>
        <div className="lightbox__controls">
          <button type="button" className="lightbox__nav" onClick={() => onIndex((index - 1 + items.length) % items.length)} aria-label="Previous item">
            <Arrow dir="left" size={18} />
            Prev
          </button>
          <span className="lightbox__counter">
            {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
          </span>
          <button type="button" className="lightbox__nav" onClick={() => onIndex((index + 1) % items.length)} aria-label="Next item">
            Next
            <Arrow dir="right" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * 17 — SELECTED WORK · IMMERSIVE HORIZONTAL GALLERY
 * Desktop: vertical scroll drives a pinned horizontal sequence through the
 * four original project categories. Mobile: a vertical editorial portfolio
 * with touch-controlled, scroll-snapping strips.
 */
export function Work() {
  const [lightbox, setLightbox] = useState<{ items: WorkMedia[]; index: number; title: string } | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const total = work.categories.length;

  const open = useCallback((items: WorkMedia[], index: number, title: string, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setLightbox({ items, index, title });
    setScrollLocked(true);
  }, []);

  const close = useCallback(() => {
    setLightbox(null);
    setScrollLocked(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const setIndex = useCallback((i: number) => setLightbox((prev) => (prev ? { ...prev, index: i } : prev)), []);

  const ref = useScene<HTMLElement>(({ reduced, isDesktop }) => {
    if (reduced) return;
    const el = ref.current!;
    const track = el.querySelector<HTMLElement>('.work__track')!;
    const panels = qAll<HTMLElement>('.work__panel', el);

    if (!isDesktop) {
      revealLines(el, '.work__title .split-line__inner', { trigger: el, start: 'top 78%' });
      fadeUp(el, '.work__intro .label, .work__intro-list li', { trigger: el, start: 'top 78%', stagger: 0.07 });
      panels.forEach((panel) => {
        gsap.from(panel.querySelectorAll('.work__panel-head > *'), {
          y: 24,
          opacity: 0,
          duration: 0.8,
          ease: MOTION.ease.out,
          stagger: 0.08,
          scrollTrigger: { trigger: panel, start: 'top 86%', once: true },
        });
        gsap.from(panel.querySelectorAll('.work__media'), {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.0,
          ease: MOTION.ease.expo,
          stagger: 0.07,
          scrollTrigger: { trigger: panel, start: 'top 82%', once: true },
        });
      });
      return;
    }

    revealLines(el, '.work__title .split-line__inner', { trigger: el, start: 'top 62%' });
    fadeUp(el, '.work__intro .label, .work__intro-list li', { trigger: el, start: 'top 62%', stagger: 0.07 });

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

    const horizontal = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          if (counterRef.current) {
            const idx = Math.min(total, Math.floor(self.progress * total + 0.02) + 1);
            const next = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            if (counterRef.current.textContent !== next) counterRef.current.textContent = next;
          }
        },
      },
    });

    panels.forEach((panel) => {
      const st = { trigger: panel, containerAnimation: horizontal, start: 'left 90%', once: true };
      gsap.from(panel.querySelectorAll('.work__panel-title .split-line__inner'), {
        yPercent: 118,
        duration: 0.9,
        ease: MOTION.ease.outStrong,
        scrollTrigger: st,
      });
      gsap.from(panel.querySelectorAll('.work__panel-head > .label, .work__panel-arrow'), { opacity: 0, duration: 0.6, scrollTrigger: st });
      gsap.from(panel.querySelectorAll('.work__media'), {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.05,
        ease: MOTION.ease.expo,
        stagger: 0.06,
        scrollTrigger: st,
      });
      gsap.from(panel.querySelectorAll('.work__media img, .work__media video'), {
        scale: 1.18,
        duration: 1.4,
        ease: MOTION.ease.expo,
        stagger: 0.06,
        scrollTrigger: st,
      });
    });
  });

  return (
    <section id="work" className="work section section--dark" data-theme="dark" data-nav="work" ref={ref} aria-labelledby="work-title">
      <div className="work__pin">
        <div className="work__track">
          <header className="work__intro">
            <p className="label">{work.label}</p>
            <Split
              as="h2"
              id="work-title"
              className="work__title display"
              lines={[{ parts: [{ text: work.headline[0] }] }, { parts: [{ text: work.headline[1], className: 'editorial' }] }]}
            />
            <ol className="work__intro-list">
              {work.categories.map((category) => (
                <li key={category.id}>
                  <span className="label">{category.num}</span>
                  <span>{category.title}</span>
                </li>
              ))}
            </ol>
            <p className="label work__hint">
              Scroll
              <Arrow size={14} />
            </p>
          </header>

          {work.categories.map((category) => (
            <article className={`work__panel work__panel--${category.id}`} key={category.id} aria-label={category.title}>
              <header className="work__panel-head">
                <span className="label">
                  {category.num} / {String(total).padStart(2, '0')}
                </span>
                <Split as="h3" className="work__panel-title display" lines={[category.title]} />
                <span className="label work__panel-meta">{category.meta}</span>
                <span className="work__panel-arrow" aria-hidden="true">
                  <Arrow size={26} />
                </span>
              </header>
              <div className="work__panel-body">
                {category.media.map((item, i) =>
                  item.type === 'video' ? (
                    <VideoMedia key={item.src} item={item} onOpen={(_item, trigger) => open(category.media, i, category.title, trigger)} />
                  ) : (
                    <ImageMedia key={item.src} item={item} onOpen={(_item, trigger) => open(category.media, i, category.title, trigger)} />
                  ),
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="work__progress" aria-hidden="true">
          <span className="work__progress-bar">
            <span ref={barRef} />
          </span>
          <span className="label" ref={counterRef}>
            01 / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      {lightbox && createPortal(
        <Lightbox items={lightbox.items} index={lightbox.index} title={lightbox.title} onClose={close} onIndex={setIndex} />,
        document.body,
      )}
    </section>
  );
}
