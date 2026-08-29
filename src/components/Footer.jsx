import { profile } from '../data/profile.js';
import { useReveal } from '../hooks/useReveal.js';
import styles from './Footer.module.css';

export default function Footer() {
  const { ref, visible } = useReveal({ threshold: 0.2 });

  return (
    <footer
      className={styles.footer}
      data-reveal
      ref={ref}
      {...(visible ? { 'data-visible': '' } : {})}
      style={{ '--reveal-y': '10px', '--reveal-dur': '0.4s' }}
    >
      <div className={`container ${styles.inner}`}>
        <p>&copy; 2026 {profile.fullName}</p>
        <p>Built with React + Vite</p>
      </div>
    </footer>
  );
}
