import { ArrowUpRightIcon } from './Icons.jsx';
import { useReveal } from '../hooks/useReveal.js';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index = 0 }) {
  const { ref, visible } = useReveal({ threshold: 0.06 });
  const hasRepo = Boolean(project.repo);
  // Cap stagger at 4 cards so later cards don't wait too long
  const delay = Math.min(index, 4) * 140;

  return (
    <article
      className={styles.card}
      data-reveal
      ref={ref}
      {...(visible ? { 'data-visible': '' } : {})}
      style={{ '--reveal-delay': `${delay}ms` }}
    >
      <div className={styles.headCol}>
        <p className={styles.kind}>
          <span className={styles.num}>{project.n}</span>
          {project.kind}
        </p>
        <h3 className={styles.title}>
          {hasRepo ? (
            <a
              className={styles.titleLink}
              href={project.repo}
              target="_blank"
              rel="noreferrer noopener"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
      </div>

      <p className={styles.description}>{project.description}</p>

      <div className={styles.metaCol}>
        <ul className={styles.stack}>
          {project.stack.map((tech) => (
            <li key={tech} className={styles.tech}>
              {tech}
            </li>
          ))}
        </ul>

        {hasRepo ? (
          <span className={styles.repo} aria-hidden="true">
            View repository
            <span className={styles.arrow}>
              <ArrowUpRightIcon />
            </span>
          </span>
        ) : (
          <span className={styles.todo} aria-hidden="true">TODO: ADD REPOSITORY URL</span>
        )}
      </div>
    </article>
  );
}
