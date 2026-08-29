import { threeSkill } from '../data/experience.js';
import { useReveal } from '../hooks/useReveal.js';
import styles from './ThreeSkillExperience.module.css';

/**
 * Three separate useReveal calls at the top level — one per card.
 * This replaces the previous pattern of calling hooks inside .map(),
 * which violated the Rules of Hooks. The card count is always exactly
 * 3, so this is equivalent and completely safe.
 */
export default function ThreeSkillExperience() {
  const head    = useReveal();
  const card0   = useReveal({ threshold: 0.1 });
  const card1   = useReveal({ threshold: 0.1 });
  const card2   = useReveal({ threshold: 0.1 });

  // Indexed array makes the map clean without touching hook call order
  const cardReveals = [card0, card1, card2];

  return (
    <article className={styles.block}>
      <header
        className={styles.head}
        data-reveal="heading"
        ref={head.ref}
        {...(head.visible ? { 'data-visible': '' } : {})}
      >
        <h3 className={styles.company}>{threeSkill.company}</h3>
        <p className={styles.role}>{threeSkill.role}</p>
        <span className={styles.headRule} aria-hidden="true" />
        <p className={styles.period}>{threeSkill.period}</p>
      </header>

      <ul className={styles.cards}>
        {threeSkill.cards.map((card, i) => {
          const { ref, visible } = cardReveals[i];
          return (
            <li
              className={styles.card}
              key={card.id}
              data-reveal
              ref={ref}
              {...(visible ? { 'data-visible': '' } : {})}
              style={{ '--reveal-delay': `${i * 160}ms` }}
            >
              <p className={styles.label}>{card.label}</p>
              <h4 className={styles.title}>{card.title}</h4>
              <p className={styles.body}>{card.body}</p>
            </li>
          );
        })}
      </ul>

      {threeSkill.tags && threeSkill.tags.length > 0 && (
        <ul className={styles.tags}>
          {threeSkill.tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
