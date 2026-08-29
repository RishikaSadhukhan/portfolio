import { useEffect, useRef } from 'react';
import { profile } from '../data/profile.js';
import {
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  ArrowRightIcon,
} from './Icons.jsx';
import styles from './Hero.module.css';

/**
 * Hero entrance: staggered sequence on mount.
 * Each element gets data-visible after a short delay — no IntersectionObserver
 * needed since the Hero is always in the initial viewport.
 */
export default function Hero() {
  const items = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      items.current.forEach((el) => el && el.setAttribute('data-visible', ''));
      return;
    }

    // Stagger: 80, 220, 370, 510, 640, 760ms — one continuous breath
    const delays = [80, 220, 370, 510, 640, 760];
    const timers = delays.map((delay, i) =>
      setTimeout(() => {
        const el = items.current[i];
        if (el) el.setAttribute('data-visible', '');
      }, delay)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  const r = (i) => (el) => { items.current[i] = el; };

  return (
    <section className={styles.hero} id="top">
      <svg
        className={styles.rings}
        width="760"
        height="760"
        viewBox="0 0 760 760"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="380" cy="380" r="379" stroke="#1c1a18" strokeWidth="1" />
      </svg>

      <div className={`container ${styles.inner}`}>
        <h1
          className={styles.displayHeading}
          data-reveal="heading"
          ref={r(0)}
        >
          <span className={styles.displayLine1}>Full-stack</span>
          <span className={styles.displayLine2}>Developer</span>
        </h1>

        <span className={styles.rule} aria-hidden="true" />

        <div
          className={styles.ctaGroup}
          data-reveal
          ref={r(1)}
          style={{ '--reveal-delay': '240ms' }}
        >
          <a href="#projects" className={styles.cta}>
            Projects
          </a>
          <a
            href="#projects"
            className={styles.ctaCircle}
            aria-label="Jump to projects"
          >
            <ArrowRightIcon />
          </a>
        </div>

        <p
          className={styles.intro}
          data-reveal
          ref={r(2)}
          style={{ '--reveal-delay': '360ms' }}
        >
          I design and build practical web experiences, from{' '}
          <span className={styles.introStrong}>user-facing interfaces</span> to
          the <span className={styles.introStrong}>workflows behind them</span>.
        </p>

        <ul
          className={styles.socials}
          data-reveal
          ref={r(3)}
          style={{ '--reveal-delay': '480ms' }}
        >
          <li>
            <a
              className={styles.pill}
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
            >
              <GithubIcon />
              Github
            </a>
          </li>
          <li>
            <a
              className={styles.pill}
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
            >
              <LinkedinIcon />
              Linkedin
            </a>
          </li>
          <li>
            <a className={styles.pill} href={`mailto:${profile.email}`}>
              <MailIcon />
              Email
            </a>
          </li>
          <li>
            <span className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {profile.availability}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
