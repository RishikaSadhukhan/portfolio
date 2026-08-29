import { profile } from '../data/profile.js';
import Skills from './Skills.jsx';
import portrait from '../assets/rishika.webp';
import { useReveal } from '../hooks/useReveal.js';
import styles from './About.module.css';

export default function About() {
  const label = useReveal();
  const lede  = useReveal();
  const skills = useReveal();
  const img   = useReveal();

  return (
    <section className={styles.section} id="about" aria-labelledby="about-heading">
      <div className="container">
        <h2
          id="about-heading"
          className={`sectionLabel ${styles.label}`}
          data-reveal="label"
          ref={label.ref}
          {...(label.visible ? { 'data-visible': '' } : {})}
        >
          01 &mdash; About me
        </h2>

        <p
          className={styles.lede}
          data-reveal="heading"
          ref={lede.ref}
          {...(lede.visible ? { 'data-visible': '' } : {})}
          style={{ '--reveal-delay': '100ms' }}
        >
          {profile.about}
        </p>

        <div className={styles.grid}>
          <div
            data-reveal
            ref={skills.ref}
            {...(skills.visible ? { 'data-visible': '' } : {})}
            style={{ '--reveal-delay': '220ms' }}
          >
            <Skills />
          </div>

          <div
            className={styles.portrait}
            data-reveal="image"
            ref={img.ref}
            {...(img.visible ? { 'data-visible': '' } : {})}
            style={{ '--reveal-delay': '340ms' }}
          >
            <img
              src={portrait}
              alt="Portrait of Rishika Sadhukhan"
              width="640"
              height="640"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
