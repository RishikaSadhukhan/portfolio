import { FlowArrowIcon } from './Icons.jsx';
import styles from './ContributionPanel.module.css';

function Track({ track }) {
  return (
    <div className={styles.track}>
      <div className={styles.trackHead}>
        <span className={styles.trackLabel}>{track.label}</span>
        <span className={styles.trackRule} aria-hidden="true" />
        <span className={styles.trackArrow} aria-hidden="true">
          <FlowArrowIcon />
        </span>
      </div>

      <ol className={styles.steps}>
        {track.steps.map((step) => (
          <li
            key={step.n}
            className={`${styles.step} ${step.highlight ? styles.stepOn : ''}`}
          >
            <span className={styles.stepNum} aria-hidden="true">
              {step.n}
            </span>
            <span className={styles.stepTitle}>
              {step.title}
              {step.highlight && (
                <span className="visuallyHidden"> — the handoff step</span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Notes({ notes }) {
  if (!notes || notes.length === 0) return null;
  return (
    <ul className={styles.notes}>
      {notes.map((note) => (
        <li
          key={note.tone}
          className={`${styles.note} ${
            note.tone === 'violet' ? styles.noteViolet : styles.noteTeal
          }`}
        >
          {note.text}
        </li>
      ))}
    </ul>
  );
}

/* A neutral wireframe stand-in for a page. Deliberately abstract — it is not
   a screenshot and should not read as one. */
function PagePreview() {
  return (
    <div className={styles.preview} aria-hidden="true">
      <span className={styles.previewBar} />
      <span className={styles.previewHero} />
      <span className={styles.previewLine} />
      <span className={styles.previewLineShort} />
      <span className={styles.previewRow}>
        <span />
        <span />
        <span />
      </span>
    </div>
  );
}

export default function ContributionPanel({ item }) {
  if (item.kind === 'workflow') {
    return (
      <div className={styles.body}>
        <Track track={item.track} />

        <div className={styles.handoff}>
          <span className={styles.handoffRule} aria-hidden="true" />
          <span className={styles.handoffChip}>{item.handoff}</span>
          <span className={styles.handoffRule} aria-hidden="true" />
        </div>

        <p className={styles.summary}>{item.summary}</p>
        <Notes notes={item.notes} />
      </div>
    );
  }

  if (item.kind === 'pages') {
    return (
      <div className={styles.body}>
        <ul className={styles.pageGrid}>
          {item.pages.map((page) => (
            <li className={styles.pageCard} key={page.id}>
              <div className={styles.pageMeta}>
                <h4 className={styles.pageName}>{page.name}</h4>
                <p className={styles.pageRole}>{page.role}</p>
              </div>
              <ul className={styles.didList}>
                {page.did.map((d) => (
                  <li className={styles.didItem} key={d}>
                    <span className={styles.didMark} aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p className={styles.summary}>{item.summary}</p>
      </div>
    );
  }

  if (item.kind === 'mission') {
    return (
      <div className={styles.body}>
        <dl className={styles.facts}>
          {item.facts.map((fact) => (
            <div className={styles.fact} key={fact.label}>
              <dt className={styles.factLabel}>{fact.label}</dt>
              <dd className={styles.factValue}>
                <span className={styles.factArrow} aria-hidden="true">
                  &rarr;
                </span>
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <p className={styles.summary}>{item.summary}</p>
      </div>
    );
  }

  if (item.kind === 'qa') {
    return (
      <div className={styles.body}>
        <div className={styles.qaGrid}>
          <div className={styles.qaFigure}>
            <span className={styles.qaValue}>{item.figure.value}</span>
            <span className={styles.qaLabel}>{item.figure.label}</span>
          </div>

          <ol className={styles.qaProcess}>
            {item.process.map((phase, i) => (
              <li className={styles.qaPhase} key={phase}>
                <span className={styles.qaPhaseNum} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.qaPhaseName}>{phase}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.qaAreas}>
          <p className={styles.qaAreasLabel}>AREAS I WORKED ON</p>
          <ul className={styles.qaAreaList}>
            {item.areas.map((area) => (
              <li className={styles.qaArea} key={area}>
                {area}
              </li>
            ))}
          </ul>
        </div>

        <p className={styles.summary}>{item.summary}</p>
      </div>
    );
  }

  return null;
}
