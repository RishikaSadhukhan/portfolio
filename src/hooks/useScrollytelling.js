/**
 * useScrollytelling
 *
 * Tracks scroll progress through a tall pinned container and maps it to a
 * discrete step index.  Clicking a tab programmatically scrolls to the
 * corresponding position so the visual state and the scroll position stay in
 * sync at all times.
 *
 * Also exposes `stepProgress` (0 → 1) — how far through the current step
 * the scroll position is — for driving sub-step micro-animations.
 *
 * Automatically disabled when:
 *   - prefers-reduced-motion is set (accessibility)
 *   - viewport is narrower than 768 px (mobile)
 *
 * @param {number} totalSteps   - number of discrete states
 * @returns {{ ref, activeIndex, stepProgress, isScrolly, scrollToStep }}
 */
import { useRef, useState, useEffect, useCallback } from 'react';

export function useScrollytelling(totalSteps) {
  const ref = useRef(null);

  // Synchronously resolve on the first render so there is no flash between
  // the non-scrolly and scrolly layouts (safe because this is a CSR-only app).
  const [isScrolly] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
      window.innerWidth >= 768
    );
  });

  // Single state object — one batched React update per scroll frame instead
  // of two separate setState calls for index and progress.
  const [state, setState] = useState({ activeIndex: 0, stepProgress: 0 });

  useEffect(() => {
    if (!isScrolly) return;
    const el = ref.current;
    if (!el) return;

    let rafId = null;

    function update() {
      const rect = el.getBoundingClientRect();
      const vh   = window.innerHeight;
      // Total scrollable distance within this section
      const totalScroll = Math.max(el.offsetHeight - vh, 1);
      // How far past the section top we've scrolled (negative rect.top once visible)
      const scrolled    = -rect.top;
      const rawProgress = Math.max(0, Math.min(1, scrolled / totalScroll));

      // Overall progress scaled to step count
      const scaled      = rawProgress * totalSteps;
      const idx         = Math.min(Math.floor(scaled), totalSteps - 1);
      // How far through the *current* step (0 → 1)
      const withinStep  = idx === totalSteps - 1 ? 1 : scaled - Math.floor(scaled);

      setState((prev) => {
        // Skip re-render if nothing changed
        if (prev.activeIndex === idx && prev.stepProgress === withinStep) return prev;
        return { activeIndex: idx, stepProgress: withinStep };
      });

      rafId = null;
    }

    function onScroll() {
      if (!rafId) rafId = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update(); // Resolve immediately on mount in case section is already in view
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isScrolly, totalSteps]);

  /**
   * Smoothly scrolls so the section lands at the given step's midpoint.
   * Safe to call even when isScrolly is false (no-op).
   */
  const scrollToStep = useCallback((index) => {
    const el = ref.current;
    if (!el || !isScrolly) return;
    const vh          = window.innerHeight;
    const totalScroll = el.offsetHeight - vh;
    // Scroll to the vertical mid-point of the step's range
    const stepFraction  = (index + 0.5) / totalSteps;
    const sectionTop    = el.getBoundingClientRect().top + window.scrollY;
    const targetScrollY = sectionTop + stepFraction * totalScroll;
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
  }, [isScrolly, totalSteps]);

  return {
    ref,
    activeIndex:  state.activeIndex,
    stepProgress: state.stepProgress,
    isScrolly,
    scrollToStep,
  };
}
