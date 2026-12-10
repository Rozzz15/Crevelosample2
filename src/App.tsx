import { useEffect, useState } from 'react';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Cursor } from './components/Cursor';
import { Hero } from './sections/Hero';
import { Intro } from './sections/Intro';
import { Founder } from './sections/Founder';
import { Expertise } from './sections/Expertise';
import { Advisory } from './sections/Advisory';
import { Digital } from './sections/Digital';
import { Marketing } from './sections/Marketing';
import { Approach } from './sections/Approach';
import { Work } from './sections/Work';
import { Kinetic } from './sections/Kinetic';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { initSmoothScroll, refreshScroll, scrollToTarget } from './lib/smooth';

export function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const dispose = initSmoothScroll();

    // In-page anchors: smooth, focus-aware, and never a hard jump
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor || e.defaultPrevented) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const destination = document.querySelector<HTMLElement>(href);
      if (!destination) return;
      e.preventDefault();
      scrollToTarget(destination);
      window.history.replaceState(null, '', href);
    };
    document.addEventListener('click', onClick);

    const refresh = () => refreshScroll();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      dispose();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Preloader onDone={() => setReady(true)} />
      <Header ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <div className="hero-wordmark" aria-label="Crevello">
          <span aria-hidden="true">Crevello</span>
        </div>
        <Intro />
        <Founder />
        <Expertise />
        <Advisory />
        <Digital />
        <Marketing />
        <Approach />
        <Work />
        <Kinetic />
        <Contact />
      </main>
      <Footer />
      <Cursor />
    </>
  );
}

export default App;
