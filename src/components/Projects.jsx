import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';
import ProjectCard from './ProjectCard.jsx';
import { useReveal } from '../hooks/useReveal.js';
import styles from './Projects.module.css';

export default function Projects() {
  const head = useReveal();

  return (
    <section
      className={styles.section}
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div
          className={styles.head}
          data-reveal="label"
          ref={head.ref}
          {...(head.visible ? { 'data-visible': '' } : {})}
        >
          <h2 id="projects-heading" className="sectionLabel">
            03 &mdash; Projects
          </h2>
          <a
            className={styles.allRepos}
            href={profile.githubRepos}
            target="_blank"
            rel="noreferrer noopener"
          >
            All repositories &rarr;
          </a>
        </div>

        <div className={styles.list}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
