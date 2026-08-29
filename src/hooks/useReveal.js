/**
 * useReveal – fires a one-shot IntersectionObserver on an element ref.
 * Returns a `ref` to attach and a boolean `visible` state.
 *
 * Tuned for a cinematic, editorial feel:
 *  - Elements enter only after they are meaningfully in view (not at 12%).
 *  - rootMargin pulls the trigger point slightly lower so the element is
 *    already visually "arriving" when the animation starts.
 *
 * @param {object} options
 * @param {number}  [options.threshold=0.08]   - fraction visible before trigger
 * @param {string}  [options.rootMargin]        - margin around root
 * @param {boolean} [options.once=true]         - fire only once
 */
import { useRef, useState, useEffect } from 'react';

export function useReveal({
  threshold  = 0.08,
  rootMargin = '0px 0px -60px 0px',
  once       = true,
} = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect user preference - show immediately
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, visible };
}
