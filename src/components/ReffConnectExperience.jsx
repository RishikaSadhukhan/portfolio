import { useRef, useState } from 'react';
import { reffconnect } from '../data/experience.js';
import { contributions } from '../data/contributions.js';
import ContributionPanel from './ContributionPanel.jsx';
import { useScrollytelling } from '../hooks/useScrollytelling.js';
import styles from './ReffConnectExperience.module.css';

const STEPS = contributions.length; // 5

export default function ReffConnectExperience() {
  /* ── Scrollytelling ───────────────────────────────────────────────────── */
  const { ref: scrollyRef, activeIndex, stepProgress, isScrolly, scrollToStep } =
    useScrollytelling(STEPS);

  /* ── Fallback tab state (used on mobile / reduced-motion) ────────────── */
  const [selectedId, setSelectedId] = useState(contributions[0].id);
  const [previewId,  setPreviewId]  = useState(null);
  const tabRefs = useRef([]);

  /* ── Derived active item ─────────────────────────────────────────────── */
  const scrollyId  = contributions[activeIndex]?.id;
  const fallbackId = previewId ?? selectedId;
  const activeId   = isScrolly ? scrollyId : fallbackId;
  const active     = contributions.find((c) => c.id === activeId) ?? contributions[0];

  /* ── Tab interaction ─────────────────────────────────────────────────── */
  function selectTab(id) {
    if (isScrolly) {
      // Drive the view by scrolling to the matching step position
      const idx = contributions.findIndex((c) => c.id === id);
      if (idx !== -1) scrollToStep(idx);
    } else {
      setSelectedId(id);
      setPreviewId(null);
    }
  }

  function focusTab(index) {
    const next = (index + STEPS) % STEPS;
    selectTab(contributions[next].id);
    tabRefs.current[next]?.focus();
  }

  function handleKeyDown(event, index) {
    const moves = {
      ArrowDown:  index + 1,
      ArrowRight: index + 1,
      ArrowUp:    index - 1,
      ArrowLeft:  index - 1,
      Home:       0,
      End:        STEPS - 1,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    focusTab(moves[event.key]);
  }

  /* ── Shared inner article markup ─────────────────────────────────────── */
  const innerArticle = (
    <article className={`${styles.block} ${isScrolly ? styles.blockScrolly : ''}`}>
      {/* Company header */}
      <header className={styles.head}>
        <h3 className={styles.company}>{reffconnect.company}</h3>
        <p className={styles.role}>{reffconnect.role}</p>
        <span className={styles.headRule} aria-hidden="true" />
        <p className={styles.period}>{reffconnect.period}</p>
      </header>

      {/* App-window panel */}
      <div className={`${styles.panel} ${isScrolly ? styles.panelScrolly : ''}`}>
        <div className={styles.panelBar}>
          <span className={styles.dots} aria-hidden="true">
            <i /><i /><i />
          </span>
          {/* key forces the barTitleIn animation to replay on every step change */}
          <span className={styles.panelTitle} key={active.id}>{active.barTitle}</span>
          <span className={styles.panelStatus}>{reffconnect.panelStatus}</span>
        </div>

        <div className={`${styles.panelBody} ${isScrolly ? styles.panelBodyScrolly : ''}`}>
          {/* Left rail / tablist */}
          <div className={styles.rail}>
            <p className={styles.railLabel} id="reff-rail-label">
              AREAS I WORKED ON
            </p>
            <div
              className={styles.railList}
              role="tablist"
              aria-orientation="vertical"
              aria-labelledby="reff-rail-label"
            >
              {contributions.map((item, i) => {
                const isSelected = item.id === (isScrolly ? scrollyId : selectedId);
                const isShowing  = item.id === activeId;
                return (
                  <button
                    type="button"
                    key={item.id}
                    id={`reff-tab-${item.id}`}
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="reff-panel"
                    tabIndex={isSelected ? 0 : -1}
                    ref={(el) => { tabRefs.current[i] = el; }}
                    className={`${styles.railItem} ${isShowing ? styles.railItemOn : ''}`}
                    onClick={() => selectTab(item.id)}
                    onMouseEnter={() => !isScrolly && setPreviewId(item.id)}
                    onMouseLeave={() => !isScrolly && setPreviewId(null)}
                    onFocus={() => selectTab(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, i)}
                  >
                    <span className={styles.railTitle}>{item.title}</span>
                    <span className={styles.railMeta}>{item.meta}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content / diagram panel */}
          <div
            className={`${styles.diagram} ${isScrolly ? styles.diagramScrolly : ''}`}
            id="reff-panel"
            role="tabpanel"
            aria-labelledby={`reff-tab-${activeId}`}
            tabIndex={0}
            style={isScrolly ? { '--step-progress': stepProgress } : undefined}
          >
            {/* key forces a remount → contributionIn animation replays */}
            <div className={styles.panelSwap} key={active.id}>
              <ContributionPanel item={active} />
            </div>
          </div>
        </div>

        {reffconnect.stats?.length > 0 && (
          <ul className={`${styles.stats} ${isScrolly ? styles.statsScrolly : ''}`}>
            {reffconnect.stats.map((stat) => (
              <li className={styles.stat} key={stat.label}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {reffconnect.tags?.length > 0 && (
        <ul className={`${styles.tags} ${isScrolly ? styles.tagsScrolly : ''}`}>
          {reffconnect.tags.map((tag) => (
            <li key={tag} className={styles.tag}>{tag}</li>
          ))}
        </ul>
      )}
    </article>
  );

  /* ── Non-scrolly: plain article ──────────────────────────────────────── */
  if (!isScrolly) {
    return innerArticle;
  }

  /* ── Scrolly: pinned 550 vh wrapper with sticky viewport ────────────────── */
  return (
    <div className={styles.scrollyOuter} ref={scrollyRef}>
      <div className={styles.scrollyInner}>

        {/* ── Right-side progress dots ── */}
        <div className={styles.progressTrack} aria-hidden="true">
          {contributions.map((_, i) => (
            <button
              key={i}
              className={[
                styles.progressDot,
                i === activeIndex ? styles.progressDotActive : '',
                i <  activeIndex  ? styles.progressDotDone   : '',
              ].join(' ')}
              onClick={() => scrollToStep(i)}
              tabIndex={-1}
            />
          ))}
        </div>

        {/* ── Step counter (e.g. 02 / 05) ── */}
        <div className={styles.stepCounter} aria-live="polite" aria-atomic="true">
          <span className={styles.stepCurrent}>
            {String(activeIndex + 1).padStart(2, '0')}
          </span>
          <span className={styles.stepSep} aria-hidden="true">/</span>
          <span className={styles.stepTotal}>
            {String(STEPS).padStart(2, '0')}
          </span>
        </div>

        {innerArticle}

        {/* ── Scroll-to-explore hint (visible only at first step) ── */}
        <div
          className={[
            styles.scrollHint,
            activeIndex > 0 ? styles.scrollHintGone : '',
          ].join(' ')}
          aria-hidden="true"
        >
          <span className={styles.scrollHintLabel}>Scroll to explore</span>
          <svg
            width="18"
            height="26"
            viewBox="0 0 18 26"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="7.5" y="3" width="3" height="5"
              rx="1.5" fill="currentColor" opacity="0.55"
            />
            <rect
              x="1" y="1" width="16" height="24"
              rx="8" stroke="currentColor" strokeOpacity="0.25"
            />
            <path
              d="M9 16L6.5 19.5L9 23L11.5 19.5L9 16Z"
              fill="currentColor" opacity="0.35"
            />
          </svg>
        </div>

      </div>
    </div>
  );
}
