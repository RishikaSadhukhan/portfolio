import { techStrip } from '../data/profile.js';
import styles from './TechStrip.module.css';

export default function TechStrip() {
  return (
    <div className={styles.strip}>
      <ul className={`container ${styles.list}`}>
        {techStrip.map((tech, i) => (
          <li key={tech} className={styles.item}>
            {i > 0 && (
              <span className={styles.sep} aria-hidden="true">
                &middot;
              </span>
            )}
            <span>{tech}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
