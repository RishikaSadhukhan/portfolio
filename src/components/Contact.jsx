import { profile } from '../data/profile.js';
import { ArrowUpRightIcon } from './Icons.jsx';
import { useReveal } from '../hooks/useReveal.js';
import styles from './Contact.module.css';

export default function Contact() {
  const label    = useReveal();
  const headline = useReveal();
  const body     = useReveal();
  const actions  = useReveal();
  const details  = useReveal();

  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <h2
          id="contact-heading"
          className={`sectionLabel ${styles.label}`}
          data-reveal="label"
          ref={label.ref}
          {...(label.visible ? { 'data-visible': '' } : {})}
        >
          04 &mdash; Contact
        </h2>

        <div className={styles.panel}>
          <p
            className={styles.headline}
            data-reveal="heading"
            ref={headline.ref}
            {...(headline.visible ? { 'data-visible': '' } : {})}
          >
            LET&rsquo;S BUILD
            <br />
            SOMETHING TOGETHER.
          </p>

          <p
            className={styles.body}
            data-reveal
            ref={body.ref}
            {...(body.visible ? { 'data-visible': '' } : {})}
            style={{ '--reveal-delay': '130ms' }}
          >
            I am graduating in September 2026 and looking for a software
            engineering role on a team that values practical products,
            thoughtful problem-solving, and clean execution.
          </p>

          <div
            className={styles.actions}
            data-reveal
            ref={actions.ref}
            {...(actions.visible ? { 'data-visible': '' } : {})}
            style={{ '--reveal-delay': '260ms' }}
          >
            <a className={styles.primary} href={`mailto:${profile.email}`}>
              {profile.email}
              <span className={styles.arrow}>
                <ArrowUpRightIcon size={18} />
              </span>
            </a>
            <a className={styles.secondary} href={profile.phoneHref}>
              {profile.phone}
            </a>
          </div>

          <dl
            className={styles.details}
            data-reveal
            ref={details.ref}
            {...(details.visible ? { 'data-visible': '' } : {})}
            style={{ '--reveal-delay': '390ms' }}
          >
            <div className={styles.detail}>
              <dt className={styles.detailLabel}>Location</dt>
              <dd className={styles.detailValue}>{profile.location}</dd>
            </div>
            <div className={styles.detail}>
              <dt className={styles.detailLabel}>LinkedIn</dt>
              <dd className={styles.detailValue}>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {profile.linkedinHandle}
                </a>
              </dd>
            </div>
            <div className={styles.detail}>
              <dt className={styles.detailLabel}>GitHub</dt>
              <dd className={styles.detailValue}>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {profile.githubHandle}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
