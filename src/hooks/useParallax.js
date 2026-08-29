/**
 * useParallax – scroll-progress-based parallax for a section.
 *
 * PERFORMANCE NOTE: This hook writes directly to a DOM element's style
 * property inside a requestAnimationFrame callback instead of going through
 * React state. This avoids React reconciliation on every scroll frame and
 * keeps the parallax silky even on mid-range devices.
 *
 * Usage:
 *   const { sectionRef, layerRef } = useParallax({ speed: 0.12 });
 *   <section ref={sectionRef}>
 *     <div ref={layerRef} style={{ willChange: 'transform' }}>...</div>
 *   </section>
 *
 * `speed`  – fraction of element-height to travel over a full viewport pass.
 *            0.12 is a very subtle nudge; 0.3+ is noticeable. Default: 0.10.
 *
 * Automatically disabled when prefers-reduced-motion is on or viewport < 768px.
 */
import { useRef, useEffect } from 'react';

export function useParallax({ speed = 0.10 } = {}) {
  const sectionRef = useRef(null);
  const layerRef   = useRef(null);
  const frameRef   = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const layer   = layerRef.current;
    if (!section || !layer) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const narrow  = window.innerWidth < 768;
    if (reduced || narrow) return;

    // Prime will-change once – avoids compositing cost per frame
    layer.style.willChange = 'transform';

    function tick() {
      const rect = section.getBoundingClientRect();
      const vh   = window.innerHeight;
      // -1 when section bottom enters from below, +1 when top exits above
      const raw  = 1 - (rect.top + rect.height / 2) / (vh / 2 + rect.height / 2);
      const clamped = Math.max(-1, Math.min(1, raw));
      // Convert to pixel offset: a full pass (-1→1) moves `speed * sectionHeight`
      const offset = clamped * speed * rect.height;
      // Use translate3d to stay on the compositor thread
      layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      frameRef.current = null;
    }

    function onScroll() {
      if (!frameRef.current) {
        frameRef.current = requestAnimationFrame(tick);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    tick(); // set initial position without waiting for scroll

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      // Reset so the element snaps back if the hook unmounts
      layer.style.transform  = '';
      layer.style.willChange = '';
    };
  }, [speed]);

  return { sectionRef, layerRef };
}
