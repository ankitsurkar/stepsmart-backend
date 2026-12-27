/**
 * DRAFT CONCEPT — NOT DEPLOYED
 * Scope: The Product Game (course-game-pilot) ONLY.
 *
 * Lives in docs/ so it is safe to commit and push without being bundled,
 * routed, or deployed into frontend/. Wire into frontend/src/pages/DashboardPage.js
 * only when explicitly approved.
 */

import React, { useEffect, useId, useRef, useState } from 'react';
import './ProductGameDashboardConcept.css';

const NAV_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'rounds', label: 'Rounds' },
  { id: 'you', label: 'You' },
];

const MENU_LINKS = [
  { id: 'map', label: 'Living Map' },
  { id: 'evidence', label: 'Evidence Log' },
  { id: 'sessions', label: 'Live Sessions' },
  { id: 'resources', label: 'Game Guide' },
  { id: 'cohort', label: 'Cohort' },
  { id: 'profile', label: 'Profile' },
];

const QUICK_CHIPS = [
  { id: 'review', label: 'Week 1 Review · 28 Dec, 7 PM', primary: true },
  { id: 'warmup', label: '2-min library warm-up', primary: false },
  { id: 'map', label: 'Open living map', primary: false, dimOnDay1: true },
];

const WEEK_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const PREVIEW_STATES = {
  d1: {
    time: '~20 min + walk',
    sub: 'Round 01 · Day 01 of 30',
    next: 'Next up: Crack the client brief',
    cta: 'Start Day 01',
    pct: 4,
    rhythm: {
      count: 0,
      days: 0,
      rooms: 0,
      clues: 0,
      active: [false, false, false, false, false, false, false],
      today: 6,
      note: "Finish Day 01 whenever you're ready to start your rhythm. Catch-up days always count.",
    },
  },
  d4: {
    time: '~25 min fieldwork',
    sub: 'Round 01 · Day 04 of 30',
    next: 'Next up: Field Notes — 2 open clues left',
    cta: 'Resume Day 04',
    pct: 26,
    rhythm: {
      count: 3,
      days: 3,
      rooms: 17,
      clues: 12,
      active: [true, true, true, false, false, false, false],
      today: 3,
      note: '3 days explored. Missed a day? Jump right back in—your map and progress never expire.',
    },
  },
};

function PreviewSwitch({ mode, onChange, variant }) {
  return (
    <div
      className={`pgd-state-switch pgd-state-switch--${variant}`}
      role="group"
      aria-label="Preview game day state"
    >
      <button
        type="button"
        className="pgd-state-btn"
        aria-pressed={mode === 'd1'}
        onClick={() => onChange('d1')}
      >
        Day 01
      </button>
      <button
        type="button"
        className="pgd-state-btn"
        aria-pressed={mode === 'd4'}
        onClick={() => onChange('d4')}
      >
        Day 04
      </button>
    </div>
  );
}

export default function ProductGameDashboardConcept({
  playerName = 'Player Preview',
  isAdmin = false,
  showDraftControls = true,
  dateLabel = 'Sun · 27 Dec 2026',
  progress,
  onStartGame,
  onNavigate,
  onOpenAdmin,
  onSignOut,
}) {
  const [activeTab, setActiveTab] = useState('home');
  const [previewMode, setPreviewMode] = useState('d1');
  const [openPopover, setOpenPopover] = useState(null); // 'rhythm' | 'menu' | null
  const [toast, setToast] = useState('');

  const controlsRef = useRef(null);
  const rhythmBtnRef = useRef(null);
  const menuBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const toastTimerRef = useRef(null);

  const rhythmPopoverId = useId();
  const menuPopoverId = useId();

  const liveState = progress
    ? (() => {
        const currentDay = Math.max(1, Number(progress.currentDay) || 1);
        const completedDays = Math.max(0, Number(progress.completedDays) || 0);
        const roomsCompleted = Math.max(0, Number(progress.roomsCompleted) || 0);
        const dayStr = String(currentDay).padStart(2, '0');
        const pct = Math.max(0, Math.min(100, Math.round((completedDays / 30) * 100)));
        const isResumable = progress.status === 'resume';
        const isComplete = progress.status === 'completed';

        return {
          time: '30-day simulation',
          sub: `Day ${dayStr} of 30`,
          next: isComplete
            ? "Today's game day is complete."
            : isResumable && progress.resumeRoom
              ? `Next up: Resume Room ${String(progress.resumeRoom).padStart(2, '0')} of Day ${dayStr}`
              : `Next up: Complete Day ${dayStr} rooms`,
          cta: isComplete ? `Day ${dayStr} completed` : isResumable ? `Resume Day ${dayStr}` : `Start Day ${dayStr}`,
          pct,
          rhythm: {
            count: Math.max(0, Number(progress.streak) || 0),
            days: completedDays,
            rooms: roomsCompleted,
            clues: 0,
            active: [false, false, false, false, false, false, false],
            today: 6,
            note:
              completedDays === 0
                ? "Finish Day 01 whenever you're ready to start your rhythm. Catch-up days always count."
                : `${completedDays} ${completedDays === 1 ? 'day' : 'days'} explored. Catch-up days always count.`,
          },
        };
      })()
    : PREVIEW_STATES[previewMode];

  const { rhythm } = liveState;

  const flash = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2400);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!openPopover) return undefined;

    function handlePointerDown(event) {
      if (controlsRef.current && !controlsRef.current.contains(event.target)) {
        setOpenPopover(null);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenPopover(null);
        if (lastTriggerRef.current) {
          lastTriggerRef.current.focus();
          lastTriggerRef.current = null;
        }
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openPopover]);

  const togglePopover = (name, ref) => {
    setOpenPopover((prev) => {
      if (prev === name) return null;
      lastTriggerRef.current = ref.current;
      return name;
    });
  };

  const handleNav = (id, label) => {
    setActiveTab(id);
    setOpenPopover(null);
    if (onNavigate) onNavigate(id);
    else flash(`Switched tab: ${label}`);
  };

  const handleMenuLink = (id, label) => {
    setOpenPopover(null);
    if (onNavigate) onNavigate(id);
    else flash(`Would open: ${label}`);
  };

  const handleStart = () => {
    if (onStartGame) onStartGame();
    else flash(`Would launch The Product Game — ${liveState.next.replace('Next up: ', '')}`);
  };

  return (
    <div className="pgd-root">
      {/* Razor-thin single top bar (NO left sidebar, Game course only) */}
      <header className="pgd-topbar">
        <div className="pgd-topbar-inner">
          <div className="pgd-brand-group">
            <a
              href="#home"
              className="pgd-brand"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home', 'Home');
              }}
            >
              <span className="pgd-brand-mark" aria-hidden="true">S</span>
              <span>StepSmart</span>
              <span className="pgd-course-pill">The Product Game · Draft</span>
            </a>

            <nav className="pgd-nav" aria-label="Product Game navigation">
              {NAV_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className="pgd-nav-tab"
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                  onClick={() => handleNav(tab.id, tab.label)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="pgd-controls" ref={controlsRef}>
            {showDraftControls && !progress && (
              <PreviewSwitch mode={previewMode} onChange={setPreviewMode} variant="desktop" />
            )}

            {/* Single compact pill replacing Days + Rooms + Streak + Calendar boxes */}
            <button
              ref={rhythmBtnRef}
              type="button"
              className="pgd-rhythm-btn"
              aria-expanded={openPopover === 'rhythm'}
              aria-controls={rhythmPopoverId}
              aria-label="Open learning rhythm"
              onClick={() => togglePopover('rhythm', rhythmBtnRef)}
            >
              <span>{rhythm.count}</span>
              <span
                className={`pgd-rhythm-dot${rhythm.count > 0 ? ' is-active' : ''}`}
                aria-hidden="true"
              >
                ●
              </span>
            </button>

            {/* Secondary Product Game links tucked neatly here */}
            <button
              ref={menuBtnRef}
              type="button"
              className="pgd-menu-btn"
              aria-expanded={openPopover === 'menu'}
              aria-controls={menuPopoverId}
              aria-label="More Product Game links"
              onClick={() => togglePopover('menu', menuBtnRef)}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />
              </svg>
            </button>

            {/* Rhythm Popover */}
            {openPopover === 'rhythm' && (
              <div
                id={rhythmPopoverId}
                className="pgd-popover pgd-rhythm-popover"
                role="region"
                aria-label="Learning rhythm"
              >
                <div className="pgd-pop-head">
                  <div className="pgd-pop-days-wrap">
                    <span className="pgd-pop-days">{rhythm.days}</span>
                    <span className="pgd-pop-days-label">days explored</span>
                  </div>
                  <span className="pgd-pop-badge">No penalties</span>
                </div>

                <p className="pgd-pop-note">{rhythm.note}</p>

                <div className="pgd-pop-week">
                  {WEEK_LABELS.map((label, idx) => {
                    const done = rhythm.active[idx];
                    const isToday = idx === rhythm.today;
                    const circleClass = done ? ' is-done' : isToday ? ' is-today' : '';
                    return (
                      <div key={idx} className="pgd-week-day">
                        <span
                          className={`pgd-week-circle${circleClass}`}
                          aria-label={`${label}${done ? ' completed' : isToday ? ' today' : ''}`}
                        >
                          {done ? '✓' : '·'}
                        </span>
                        <span
                          className={`pgd-week-label${isToday ? ' is-today' : ''}`}
                          aria-hidden="true"
                        >
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pgd-pop-stats">
                  <div>
                    <div className="pgd-stat-value">{rhythm.rooms}</div>
                    <div className="pgd-stat-label">Rooms cleared</div>
                  </div>
                  <div>
                    <div className="pgd-stat-value">{rhythm.clues}</div>
                    <div className="pgd-stat-label">Evidence links</div>
                  </div>
                </div>

                <div className="pgd-pop-footer">
                  <span>{dateLabel}</span>
                  <button
                    type="button"
                    className="pgd-text-link-btn"
                    onClick={() => handleMenuLink('calendar', '30-day Product Game calendar')}
                  >
                    View calendar
                  </button>
                </div>
              </div>
            )}

            {/* Menu Drawer (Product Game focused) */}
            {openPopover === 'menu' && (
              <div
                id={menuPopoverId}
                className="pgd-popover pgd-menu-drawer"
                role="region"
                aria-label="Product Game menu"
              >
                <div className="pgd-menu-header">
                  <div className="pgd-menu-user">{playerName}</div>
                  <div className="pgd-menu-course">
                    The Product Game · {isAdmin ? 'Admin Preview' : 'Pilot'}
                  </div>
                </div>

                <div className="pgd-menu-mobile-nav">
                  {NAV_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className="pgd-menu-link"
                      onClick={() => handleNav(tab.id, tab.label)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="pgd-menu-section">
                  {MENU_LINKS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="pgd-menu-link"
                      onClick={() => handleMenuLink(item.id, item.label)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="pgd-menu-section pgd-menu-divider">
                  <button
                    type="button"
                    className="pgd-menu-link pgd-menu-link--muted"
                    onClick={() => {
                      setOpenPopover(null);
                      if (onOpenAdmin) onOpenAdmin();
                      else flash('Would open: Open Admin');
                    }}
                  >
                    Open Admin
                  </button>
                  <button
                    type="button"
                    className="pgd-menu-link pgd-menu-link--muted"
                    onClick={() => {
                      setOpenPopover(null);
                      if (onSignOut) onSignOut();
                      else flash('Would open: Sign Out');
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main single-column stage */}
      <main className="pgd-stage">
        {showDraftControls && !progress && (
          <PreviewSwitch mode={previewMode} onChange={setPreviewMode} variant="mobile" />
        )}

        <h1 className="pgd-greeting">What should we explore today?</h1>

        {/* Single focal Hero Card — exclusively The Product Game */}
        <section className="pgd-hero-card" aria-label="Continue The Product Game">
          <div className="pgd-hero-meta">
            <span>Continue learning</span>
            <span className="pgd-hero-time">{liveState.time}</span>
          </div>

          <div className="pgd-hero-body">
            <div className="pgd-emblem" aria-hidden="true">
              <svg
                width="52"
                height="24"
                viewBox="0 0 64 28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="14" r="8" />
                <path d="M32 6l9 16H23L32 6z" />
                <rect x="46" y="6" width="14" height="16" rx="2" />
              </svg>
            </div>

            <h2 className="pgd-hero-title">The Product Game</h2>
            <p className="pgd-hero-subtitle">The Canteen Challenge · 30-day simulation</p>
            <p className="pgd-hero-round">{liveState.sub}</p>

            <div
              className="pgd-progress-track"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={liveState.pct}
              aria-label="30-day game progress"
            >
              <div className="pgd-progress-fill" style={{ width: `${liveState.pct}%` }} />
            </div>

            <p className="pgd-hero-next">{liveState.next}</p>

            <button type="button" className="pgd-cta-btn" onClick={handleStart}>
              {liveState.cta}
            </button>
          </div>
        </section>

        {/* 3 quiet chips below */}
        <div className="pgd-chips">
          {QUICK_CHIPS.map((chip) => {
            const isDim = chip.dimOnDay1 && !progress && previewMode === 'd1';
            const cls = [
              'pgd-chip',
              chip.primary ? 'pgd-chip--primary' : '',
              isDim ? 'is-dim' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={chip.id}
                type="button"
                className={cls}
                onClick={() => flash(`Would open: ${chip.label}`)}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <p className="pgd-toast" role="status" aria-live="polite">
          {toast}
        </p>

        {showDraftControls && (
          <div className="pgd-concept-note">
            <strong>Draft scope (The Product Game only — not deployed):</strong>{' '}
            Removed left sidebar (moved to <code>≡</code>), removed all other courses and the
            multi-course switcher/dots, removed the empty dark banner, collapsed the 4 separate
            stat/calendar boxes into the top-right rhythm popover, replaced the empty Weekly
            Reminder box with 1 chip below, and removed{' '}
            <strong>Game standings / midnight-IST pts</strong> from Home.
          </div>
        )}
      </main>
    </div>
  );
}
