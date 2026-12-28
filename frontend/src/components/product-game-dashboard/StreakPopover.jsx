import React from 'react';
import { Check } from 'lucide-react';

export default function StreakPopover({ id, progress, loading }) {
  const streakLabel = loading
    ? '…'
    : progress.hasLiveData && progress.currentStreak !== null
      ? progress.currentStreak
      : '—';

  const maxStreakLabel = loading
    ? '…'
    : progress.hasLiveData && progress.longestStreak !== null
      ? progress.longestStreak
      : '—';

  // Existing backend does not expose a Concepts Completed metric.
  const conceptsLabel = '—';

  return (
    <div
      id={id}
      className="pgd-popover pgd-streak-popover"
      role="region"
      aria-label="Learning streak summary"
    >
      <div className="pgd-streak-head">
        <h2 className="pgd-streak-title">Your streak</h2>
        <span className="pgd-streak-badge">IST schedule</span>
      </div>

      <div className="pgd-streak-metrics">
        <div className="pgd-streak-metric">
          <div className="pgd-streak-value">{streakLabel}</div>
          <div className="pgd-streak-label">Daily Streak</div>
        </div>
        <div className="pgd-streak-metric">
          <div className="pgd-streak-value">{maxStreakLabel}</div>
          <div className="pgd-streak-label">Max Streak</div>
        </div>
        <div className="pgd-streak-metric">
          <div className="pgd-streak-value" title="Not yet exposed by the backend endpoint">
            {conceptsLabel}
          </div>
          <div className="pgd-streak-label">Concepts Completed</div>
        </div>
      </div>

      <div className="pgd-streak-week" aria-label="This week activity">
        {progress.weekDays.map((day) => {
          const dotCls = [
            'pgd-week-dot',
            day.isCompleted ? 'is-done' : day.isToday ? 'is-today' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return (
            <div key={day.dateStr} className="pgd-week-dot-col">
              <span
                className={dotCls}
                aria-label={`${day.weekday}${day.isCompleted ? ' completed' : day.isToday ? ' today' : ''}`}
              >
                {day.isCompleted ? <Check size={13} strokeWidth={2.75} aria-hidden="true" /> : '·'}
              </span>
              <span
                className={`pgd-week-dot-label${day.isToday ? ' is-today' : ''}`}
                aria-hidden="true"
              >
                {day.label}
              </span>
            </div>
          );
        })}
      </div>

      <p className="pgd-streak-note">
        {progress.hasLiveData
          ? progress.completedToday
            ? "Today's day is complete. Great consistency!"
            : 'Complete today’s day in The Product Game to keep your streak going.'
          : loading
            ? 'Loading streak from your StepSmart account…'
            : 'Streak data is unavailable until backend progress loads.'}
        {' '}
        Concepts Completed is currently unavailable from the existing API.
      </p>
    </div>
  );
}
