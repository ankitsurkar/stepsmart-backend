import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CURRICULUM_IS_PLACEHOLDER } from './productGameCurriculum';

export default function PathsView({ weeks, progress, onSelectWeek }) {
  const { hasLiveData, completedDays, totalDays, overallPercent } = progress;

  return (
    <section aria-label="Learning paths">
      <div className="pgd-paths-header">
        <div>
          <h1 className="pgd-page-heading">Paths</h1>
          <p className="pgd-page-sub" style={{ marginBottom: 0 }}>
            Your structured roadmap for The Product Game.
          </p>
        </div>
      </div>

      <div className="pgd-course-group">
        <div className="pgd-course-group-head">
          <div>
            <span className="pgd-eyebrow">Active Path</span>
            <h2 className="pgd-course-group-title">The Product Game</h2>
            <p className="pgd-course-group-sub">
              The Canteen Challenge · 4 weeks · {totalDays} days
            </p>
          </div>
          <div style={{ minWidth: '10rem' }}>
            <div className="pgd-continue-progress-row" style={{ marginBottom: '0.4rem' }}>
              <span>Overall</span>
              <span>{hasLiveData ? `${overallPercent}%` : '—'}</span>
            </div>
            <div
              className="pgd-progress-track pgd-progress-track--sm"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={hasLiveData ? overallPercent : 0}
              aria-label="The Product Game overall progress"
            >
              <div
                className={`pgd-progress-fill${overallPercent === 100 ? ' is-complete' : ''}`}
                style={{ width: `${hasLiveData ? overallPercent : 0}%` }}
              />
            </div>
            <div className="pgd-meta-text" style={{ marginTop: '0.35rem', fontSize: '0.76rem' }}>
              {hasLiveData ? `${completedDays} of ${totalDays} days completed` : 'Connect backend for progress'}
            </div>
          </div>
        </div>

        {CURRICULUM_IS_PLACEHOLDER && (
          <div className="pgd-curriculum-notice" role="note">
            <strong>Preview curriculum labels:</strong> Exact week titles, day titles, and final
            week-to-day distribution live on the external game host and are not yet stored in this
            repository. Progress counts reflect real backend data when available.
          </div>
        )}

        <div className="pgd-weeks-grid">
          {weeks.map((week) => {
            const statusClass = week.isComplete
              ? 'is-complete'
              : week.hasCurrent
                ? 'is-current'
                : '';
            const statusText = !hasLiveData
              ? `${week.totalCount} days`
              : week.isComplete
                ? 'Completed'
                : week.hasCurrent
                  ? 'In progress'
                  : 'Upcoming';
            const ctaText = week.isComplete
              ? 'Review Week'
              : week.hasCurrent
                ? 'Continue'
                : 'Start';

            return (
              <button
                key={week.id}
                type="button"
                className={`pgd-week-card${week.hasCurrent ? ' is-current' : ''}`}
                onClick={() => onSelectWeek(week.weekNumber)}
              >
                <div className="pgd-week-card-top">
                  <span className="pgd-week-number">{week.label}</span>
                  <span className={`pgd-week-status-pill ${statusClass}`}>
                    {statusText}
                  </span>
                </div>

                <h3 className="pgd-week-title">{week.title}</h3>
                {week.description && <p className="pgd-week-desc">{week.description}</p>}

                <div
                  className="pgd-progress-track pgd-progress-track--sm"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={hasLiveData ? week.percent : 0}
                  aria-label={`${week.label} progress`}
                >
                  <div
                    className={`pgd-progress-fill${week.isComplete ? ' is-complete' : ''}`}
                    style={{ width: `${hasLiveData ? week.percent : 0}%` }}
                  />
                </div>

                <div className="pgd-week-progress-meta">
                  <span>
                    {hasLiveData
                      ? `${week.completedCount} / ${week.totalCount} days`
                      : `${week.totalCount} days`}
                  </span>
                  <span>{hasLiveData ? `${week.percent}%` : '—'}</span>
                </div>

                <span className="pgd-week-cta">
                  <span>{ctaText}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
