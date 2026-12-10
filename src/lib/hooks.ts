import { useEffect, useRef } from 'react';

/**
 * Plays a muted, looping video only while it is inside the viewport.
 * Keeps off-screen media from consuming bandwidth or decode time.
 */
export function useAutoplayVideo<T extends HTMLVideoElement = HTMLVideoElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const p = video.play();
            if (p) p.catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.12 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return ref;
}
