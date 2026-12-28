import React from 'react';
import { ArrowRight, Play, Compass } from 'lucide-react';
import { findWeekForDay } from './productGameCurriculum';

export default function HomeView({
  progress,
  loading,
  onStartGame,
  onOpenPaths,
  onOpenWeek,
}) {
  const {
    hasLiveData,
    completedDays,
    currentDay,
    totalDays,
    overallPercent,
    status,
    currentStreak,
  } = progress;

  const dayStr = currentDay ? String(currentDay).padStart(2, '0') : '01';
  const currentWeek = findWeekForDay(currentDay || 1);

  const activityText = loading
    ? 'Loading your latest progress…'
    : !hasLiveData
      ? 'Progress unavailable right now. Open Paths to browse The Product Game.'
      : status === 'completed'
        ? `Day ${dayStr} is completed. Great work keeping up with the challenge.`
        : status === 'resume'
          ? `Continue where you left off: ${currentWeek.label} · Day ${dayStr} of ${totalDays}`
          : `Next up: ${currentWeek.label} · Day ${dayStr} of ${totalDays}`;

  const ctaLabel = !hasLiveData
    ? 'Open The Product Game'
    : status === 'completed'
      ? `Review Day ${dayStr}`
      : status === 'resume'
        ? `Continue Day ${dayStr}`
        : `Start Day ${dayStr}`;

  return (
    <div className="pgd-home">
      <h1 className="pgd-page-heading">What should you do today?</h1>
      <p className="pgd-page-sub">
        Pick up where you left off in The Product Game and build your streak one day at a time.
      </p>

      <section className="pgd-continue-card" aria-label="Continue learning The Product Game">
        <div className="pgd-continue-meta">
          <span className="pgd-eyebrow">Continue Learning</span>
          <span className="pgd-meta-text">
            {hasLiveData ? `${completedDays} / ${totalDays} days` : `${totalDays}-day course`}
          </span>
        </div>

        <h2 className="pgd-continue-title">The Product Game</h2>
        <p className="pgd-continue-activity">{activityText}</p>

        <div className="pgd-continue-progress-row">
          <span>Course progress</span>
          <span>{hasLiveData ? `${overallPercent}%` : '—'}</span>
        </div>
        <div
          className="pgd-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={hasLiveData ? overallPercent : 0}
          aria-label="Overall Product Game progress"
        >
          <div
            className={`pgd-progress-fill${overallPercent === 100 ? ' is-complete' : ''}`}
            style={{ width: `${hasLiveData ? overallPercent : 0}%` }}
          />
        </div>

        <div className="pgd-continue-actions">
          <button
            type="button"
            className="pgd-btn-primary"
            onClick={onStartGame}
          >
            <Play size={16} fill="currentColor" aria-hidden="true" />
            <span>{ctaLabel}</span>
          </button>

          <button
            type="button"
            className="pgd-btn-secondary"
            onClick={() => (hasLiveData ? onOpenWeek(currentWeek.weekNumber) : onOpenPaths())}
          >
            <Compass size={16} aria-hidden="true" />
            <span>{hasLiveData ? `View ${currentWeek.label}` : 'Browse Paths'}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </section>

      <div className="pgd-summary-grid" aria-label="Progress summary">
        <div className="pgd-summary-card">
          <div className="pgd-summary-value">
            {loading ? '…' : hasLiveData ? `${completedDays}/${totalDays}` : '—'}
          </div>
          <div className="pgd-summary-label">Days completed</div>
        </div>
        <div className="pgd-summary-card">
          <div className="pgd-summary-value">
            {loading ? '…' : hasLiveData && currentDay ? `Day ${dayStr}` : '—'}
          </div>
          <div className="pgd-summary-label">Current day</div>
        </div>
        <div className="pgd-summary-card">
          <div className="pgd-summary-value">
            {loading ? '…' : hasLiveData && currentStreak !== null ? currentStreak : '—'}
          </div>
          <div className="pgd-summary-label">Daily streak</div>
        </div>
      </div>
    </div>
  );
}
