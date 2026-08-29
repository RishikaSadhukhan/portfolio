import ReffConnectExperience from './ReffConnectExperience.jsx';
import ThreeSkillExperience from './ThreeSkillExperience.jsx';
import { useReveal } from '../hooks/useReveal.js';
import styles from './Experience.module.css';

export default function Experience() {
  const label = useReveal();

  return (
    <section
      className={styles.section}
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <h2
          id="experience-heading"
          className={`sectionLabel ${styles.label}`}
          data-reveal="label"
          ref={label.ref}
          {...(label.visible ? { 'data-visible': '' } : {})}
        >
          02 &mdash; Experience
        </h2>

        <div className={styles.blocks}>
          <ReffConnectExperience />
          <ThreeSkillExperience />
        </div>
      </div>
    </section>
  );
}
