import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Lock,
  Play,
} from 'lucide-react';
import {
  CURRICULUM_IS_PLACEHOLDER,
  HAS_DURATION_DISCREPANCY,
  BACKEND_MAX_DAYS,
  TOTAL_GAME_DAYS,
} from './productGameCurriculum';

// Horizontal curve offsets (px) for the 7 day nodes along the vertical winding path.
const NODE_OFFSETS = [-44, -18, 24, 48, 22, -22, -44];
const ROW_STEP = 122;
const NODE_CENTER_Y_BASE = 46;

function buildConnectorPath(fromX, fromY, toX, toY) {
  const midY = (fromY + toY) / 2;
  return `M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${toY}`;
}

export default function WeekRoadmap({
  week,
  hasLiveData,
  progressStatus,
  onBackToPaths,
  onOpenDay,
}) {
  const defaultActiveDayId = useMemo(() => {
    const current = week.days.find((d) => d.state === 'current');
    if (current) return current.id;
    const firstCompleted = week.days[0];
    return firstCompleted ? firstCompleted.id : null;
  }, [week]);

  const [activeDayId, setActiveDayId] = useState(defaultActiveDayId);

  useEffect(() => {
    setActiveDayId(defaultActiveDayId);
  }, [defaultActiveDayId]);

  const logoSrc = `${process.env.PUBLIC_URL || ''}/stepsmart-logo.png`;
  const svgHeight = (week.days.length - 1) * ROW_STEP + NODE_CENTER_Y_BASE * 2;
  const centerX = 88;

  const nodeCoords = week.days.map((day, idx) => ({
    day,
    idx,
    x: centerX + (NODE_OFFSETS[idx] || 0),
    y: NODE_CENTER_Y_BASE + idx * ROW_STEP,
  }));

  return (
    <section aria-label={`${week.label} learning map`} className="pgd-roadmap-page">
      <nav className="pgd-breadcrumb" aria-label="Breadcrumb">
        <button type="button" className="pgd-breadcrumb-link" onClick={onBackToPaths}>
          Paths
        </button>
        <ChevronRight size={14} aria-hidden="true" />
        <span>The Product Game</span>
        <ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page" className="pgd-breadcrumb-current">
          {week.label}
        </span>
      </nav>

      <div className="pgd-roadmap-layout">
        {/* Left side — Sticky Week Information Card */}
        <aside className="pgd-week-info-card" aria-label="Selected week details">
          <div className="pgd-week-info-artwork" aria-hidden="true">
            <img
              src={logoSrc}
              alt=""
              className="pgd-week-info-logo"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>

          <span className="pgd-eyebrow">The Product Game</span>
          <h1 className="pgd-week-info-title">{week.title}</h1>

          {week.description && (
            <p className="pgd-week-info-desc">{week.description}</p>
          )}

          <div className="pgd-week-info-stats">
            <div className="pgd-week-info-stat">
              <CalendarDays size={15} aria-hidden="true" />
              <span>{week.totalCount} Days</span>
            </div>
            <div className="pgd-week-info-stat">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>
                {hasLiveData
                  ? `${week.completedCount} of ${week.totalCount} days completed`
                  : 'Progress unavailable'}
              </span>
            </div>
          </div>

          <div className="pgd-week-info-progress">
            <div className="pgd-continue-progress-row" style={{ marginBottom: '0.45rem' }}>
              <span>{week.label} progress</span>
              <span>{hasLiveData ? `${week.percent}%` : '—'}</span>
            </div>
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
          </div>

          <button
            type="button"
            className="pgd-btn-secondary pgd-week-info-back"
            onClick={onBackToPaths}
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>All Weeks</span>
          </button>

          {(CURRICULUM_IS_PLACEHOLDER || HAS_DURATION_DISCREPANCY) && (
            <p className="pgd-week-info-note" role="note">
              {CURRICULUM_IS_PLACEHOLDER && (
                <>Approved week/day titles are pending sync from the external game host. </>
              )}
              {HAS_DURATION_DISCREPANCY && (
                <>
                  Roadmap displays 4 weeks × 7 days ({TOTAL_GAME_DAYS} days); backend scoring
                  accepts up to {BACKEND_MAX_DAYS} days.
                </>
              )}
            </p>
          )}
        </aside>

        {/* Right side — Interactive Learning Map */}
        <div className="pgd-map-panel">
          <div className="pgd-map-week-header">
            <span className="pgd-map-week-eyebrow">{week.label.toUpperCase()}</span>
            <h2 className="pgd-map-week-title">{week.title}</h2>
          </div>

          <div className="pgd-map-canvas" style={{ minHeight: `${svgHeight}px` }}>
            {/* Winding curved SVG path behind the 7 platform nodes */}
            <svg
              className="pgd-map-svg"
              viewBox={`0 0 176 ${svgHeight}`}
              width="176"
              height={svgHeight}
              aria-hidden="true"
            >
              {nodeCoords.slice(0, -1).map((coord, idx) => {
                const next = nodeCoords[idx + 1];
                const isDoneSegment = coord.day.state === 'completed';
                return (
                  <path
                    key={`${coord.day.id}-${next.day.id}`}
                    d={buildConnectorPath(coord.x, coord.y, next.x, next.y)}
                    className={`pgd-map-path${isDoneSegment ? ' is-completed' : ''}`}
                    fill="none"
                  />
                );
              })}
            </svg>

            <ol className="pgd-map-nodes" aria-label={`${week.label} days`}>
              {nodeCoords.map(({ day, idx }) => {
                const offset = NODE_OFFSETS[idx] || 0;
                const isCompleted = day.state === 'completed';
                const isCurrent = day.state === 'current';
                const isLocked = hasLiveData && day.state === 'upcoming';
                const isSelected = activeDayId === day.id;

                const statusLabel = isCompleted
                  ? 'Completed'
                  : isCurrent
                    ? 'Current'
                    : isLocked
                      ? 'Locked'
                      : 'Upcoming';

                const actionLabel = isCompleted
                  ? `Review ${day.label}`
                  : isCurrent
                    ? progressStatus === 'resume'
                      ? `Continue ${day.label}`
                      : `Start ${day.label}`
                    : isLocked
                      ? 'Locked'
                      : `Start ${day.label}`;

                return (
                  <li
                    key={day.id}
                    className={[
                      'pgd-map-node-row',
                      `is-${day.state}`,
                      isSelected ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    style={{
                      '--node-offset': `${offset}px`,
                      height: `${ROW_STEP}px`,
                    }}
                    onMouseEnter={() => setActiveDayId(day.id)}
                  >
                    <div className="pgd-map-node-slot">
                      <button
                        type="button"
                        className={[
                          'pgd-platform-node',
                          `is-${day.state}`,
                          isSelected ? 'is-selected' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-label={`${day.title} — ${statusLabel}`}
                        aria-pressed={isSelected}
                        onFocus={() => setActiveDayId(day.id)}
                        onClick={() => setActiveDayId(day.id)}
                      >
                        <span className="pgd-platform-ring" aria-hidden="true">
                          <span className="pgd-platform-surface">
                            {isCompleted ? (
                              <Check size={20} strokeWidth={2.75} />
                            ) : isCurrent ? (
                              <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                            ) : (
                              <Lock size={16} />
                            )}
                          </span>
                        </span>
                      </button>

                      {/* Side day label */}
                      <div className="pgd-map-node-caption">
                        <span className="pgd-map-node-day">{day.label}</span>
                        <span className="pgd-map-node-title">{day.title}</span>
                      </div>
                    </div>

                    {/* Floating selection card near hovered/selected node */}
                    {isSelected && (
                      <div
                        className="pgd-floating-card"
                        role="region"
                        aria-label={`${day.label} details`}
                      >
                        <div className="pgd-floating-card-head">
                          <span className="pgd-floating-card-day">{day.label}</span>
                          <span className={`pgd-day-badge is-${day.state}`}>
                            {statusLabel}
                          </span>
                        </div>
                        <div className="pgd-floating-card-title">{day.title}</div>
                        <button
                          type="button"
                          className={`pgd-floating-cta${isLocked ? ' is-locked' : ''}`}
                          disabled={isLocked}
                          onClick={() => {
                            if (!isLocked) onOpenDay(day);
                          }}
                        >
                          {isLocked ? (
                            <>
                              <Lock size={14} aria-hidden="true" />
                              <span>Complete earlier days to unlock</span>
                            </>
                          ) : (
                            <>
                              <Play size={14} fill="currentColor" aria-hidden="true" />
                              <span>{actionLabel}</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
