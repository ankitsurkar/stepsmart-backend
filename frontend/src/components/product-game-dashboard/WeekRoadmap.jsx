import React from 'react';
import { ArrowLeft, Check, ChevronRight, Lock, Play } from 'lucide-react';
import { CURRICULUM_IS_PLACEHOLDER } from './productGameCurriculum';

export default function WeekRoadmap({ week, hasLiveData, onBackToPaths, onOpenDay }) {
  return (
    <section aria-label={`${week.label} day-wise roadmap`}>
      <nav className="pgd-breadcrumb" aria-label="Breadcrumb">
        <button type="button" className="pgd-breadcrumb-link" onClick={onBackToPaths}>
          Paths
        </button>
        <ChevronRight size={14} aria-hidden="true" />
        <span>The Product Game</span>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page" style={{ color: 'var(--pgd-fg)', fontWeight: 600 }}>
          {week.label}
        </span>
      </nav>

      <div className="pgd-roadmap-card">
        <div className="pgd-roadmap-head">
          <div>
            <span className="pgd-eyebrow">{week.label}</span>
            <h1 className="pgd-roadmap-title">{week.title}</h1>
            <p className="pgd-roadmap-sub">
              {hasLiveData
                ? `${week.completedCount} of ${week.totalCount} days completed`
                : `${week.totalCount} days in this week`}
            </p>
          </div>
          <button type="button" className="pgd-btn-secondary" onClick={onBackToPaths}>
            <ArrowLeft size={15} aria-hidden="true" />
            <span>All Weeks</span>
          </button>
        </div>

        {CURRICULUM_IS_PLACEHOLDER && (
          <div className="pgd-curriculum-notice" role="note">
            <strong>Pending curriculum titles:</strong> Approved day titles are not yet stored in
            this repository. Selecting any unlocked day launches the existing Product Game
            experience.
          </div>
        )}

        <ol className="pgd-roadmap-list">
          {week.days.map((day) => {
            const isCompleted = day.state === 'completed';
            const isCurrent = day.state === 'current';
            const isUpcoming = day.state === 'upcoming';
            const badgeText = isCompleted
              ? 'Completed'
              : isCurrent
                ? 'Current'
                : 'Upcoming';

            return (
              <li
                key={day.id}
                className={`pgd-roadmap-item${isCompleted ? ' is-completed' : ''}`}
              >
                <div className="pgd-roadmap-rail" aria-hidden="true">
                  <div className={`pgd-day-node is-${day.state}`}>
                    {isCompleted ? (
                      <Check size={16} strokeWidth={2.75} />
                    ) : isCurrent ? (
                      <Play size={14} fill="currentColor" />
                    ) : (
                      <Lock size={14} />
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  className={`pgd-day-btn is-${day.state}`}
                  onClick={() => onOpenDay(day)}
                  aria-label={`${day.title} — ${badgeText}. Opens The Product Game.`}
                >
                  <div>
                    <div className="pgd-day-label">{day.label}</div>
                    <div className="pgd-day-title">{day.title}</div>
                  </div>
                  <span className={`pgd-day-badge is-${day.state}`}>
                    {badgeText}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        {!hasLiveData && (
          <p className="pgd-streak-note" style={{ marginTop: '1.5rem' }}>
            Per-day completion status requires live backend progress. Selecting a day launches the
            existing Product Game.
          </p>
        )}
      </div>
    </section>
  );
}
