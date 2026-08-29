import { skillGroups } from '../data/skills.js';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <div className={styles.list}>
      {skillGroups.map((group) => (
        <div className={styles.card} key={group.id}>
          <h3 className={styles.label}>{group.label}</h3>
          <ul className={styles.items}>
            {group.items.map((item, i) => (
              <li key={item} className={styles.item}>
                {i > 0 && (
                  <span className={styles.sep} aria-hidden="true">
                    /
                  </span>
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
