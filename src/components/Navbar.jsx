import { useState } from 'react';
import { profile, navItems } from '../data/profile.js';
import { MenuIcon } from './Icons.jsx';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Closing the panel changes the page height, which cancels a native
  // smooth scroll started by the anchor. Close first, then scroll once
  // the layout has settled.
  function handleMobileNav(event, id) {
    const target = document.getElementById(id);
    if (!target) return;

    event.preventDefault();
    setOpen(false);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    });
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.wordmark}>
          {profile.firstName}
          <br />
          {profile.lastName}
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={styles.navLink}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.rail}>
          <a
            href={profile.linkedin}
            className={styles.railLink}
            target="_blank"
            rel="noreferrer noopener"
          >
            IN
          </a>
          <a
            href={profile.github}
            className={styles.railLink}
            target="_blank"
            rel="noreferrer noopener"
          >
            GH
          </a>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={`${styles.mobileNav} ${open ? styles.mobileNavOpen : ''}`}
        aria-label="Primary mobile"
        hidden={!open}
      >
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={styles.mobileLink}
                onClick={(e) => handleMobileNav(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.github}
              className={styles.mobileLink}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              className={styles.mobileLink}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => setOpen(false)}
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
