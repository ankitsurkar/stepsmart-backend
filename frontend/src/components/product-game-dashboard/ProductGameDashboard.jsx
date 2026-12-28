import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getMyCourses, getProgress } from '../../utils/api';
import { fetchDashboardCourses } from '../../utils/courseAccess';
import ProductGame, { GAME_BATCH } from '../ProductGame';
import HomeView from './HomeView';
import PathsView from './PathsView';
import WeekRoadmap from './WeekRoadmap';
import YouView from './YouView';
import StreakPopover from './StreakPopover';
import DashboardMenu from './DashboardMenu';
import {
  buildDashboardProgress,
  buildWeeksWithProgress,
} from './productGameCurriculum';
import './product-game-dashboard.css';

const NAV_TABS = [
  { id: 'home', label: 'Home' },
  { id: 'paths', label: 'Paths' },
  { id: 'you', label: 'You' },
];

export default function ProductGameDashboard() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('home');
  const [selectedWeekNumber, setSelectedWeekNumber] = useState(null);
  const [openPopover, setOpenPopover] = useState(null); // 'streak' | 'menu' | null

  const [rawGameProgress, setRawGameProgress] = useState(null);
  const [enrolledInGame, setEnrolledInGame] = useState(null); // null | boolean
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [autoLaunchGame, setAutoLaunchGame] = useState(false);

  const actionsRef = useRef(null);
  const streakBtnRef = useRef(null);
  const menuBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const gameSectionRef = useRef(null);

  const streakPopoverId = useId();
  const menuPopoverId = useId();

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const courses = await fetchDashboardCourses(getMyCourses);
      const hasAccess = isAdmin || courses.some((c) => c.courseId === GAME_BATCH);
      setEnrolledInGame(hasAccess);

      if (!hasAccess) {
        setRawGameProgress(null);
        setLoading(false);
        return;
      }

      const response = await getProgress(GAME_BATCH, {
        includeLeaderboard: true,
        standingsOnly: true,
        compactStandings: true,
      });
      setRawGameProgress(response?.data?.gameProgress || null);
    } catch (error) {
      setLoadError(
        error?.response?.data?.message ||
        'Could not load live Product Game progress from the backend.'
      );
      setRawGameProgress(null);
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Close popovers on outside click or Escape.
  useEffect(() => {
    if (!openPopover) return undefined;

    function handlePointerDown(event) {
      if (actionsRef.current && !actionsRef.current.contains(event.target)) {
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

  const progress = useMemo(
    () => buildDashboardProgress(rawGameProgress),
    [rawGameProgress]
  );

  const weeks = useMemo(
    () => buildWeeksWithProgress(progress),
    [progress]
  );

  const selectedWeek = selectedWeekNumber
    ? weeks.find((w) => w.weekNumber === selectedWeekNumber) || null
    : null;

  const togglePopover = (name, ref) => {
    setOpenPopover((prev) => {
      if (prev === name) return null;
      lastTriggerRef.current = ref.current;
      return name;
    });
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setSelectedWeekNumber(null);
    setOpenPopover(null);
  };

  const handleOpenWeek = (weekNumber) => {
    setActiveTab('paths');
    setSelectedWeekNumber(weekNumber);
    setOpenPopover(null);
  };

  const handleStartGame = useCallback(() => {
    setAutoLaunchGame(true);
  }, []);

  const handleAutoStartConsumed = useCallback(() => {
    setAutoLaunchGame(false);
  }, []);

  const handleSignOut = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const displayUserName =
    (user?.profileName || '').trim() ||
    user?.email?.split('@')[0] ||
    user?.username ||
    'Learner';

  const streakBadgeText = loading
    ? '…'
    : progress.hasLiveData && progress.currentStreak !== null
      ? progress.currentStreak
      : '—';

  const logoSrc = `${process.env.PUBLIC_URL || ''}/stepsmart-logo.png`;

  return (
    <div className="pgd-root">
      <header className="pgd-header">
        <div className="pgd-header-inner">
          <div className="pgd-brand-group">
            <button
              type="button"
              className="pgd-brand"
              onClick={() => handleSelectTab('home')}
              aria-label="StepSmart Home"
            >
              <img
                src={logoSrc}
                alt="StepSmart"
                className="pgd-brand-logo"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <span>StepSmart</span>
            </button>

            <nav className="pgd-nav" aria-label="Primary dashboard navigation">
              {NAV_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className="pgd-nav-btn"
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                  onClick={() => handleSelectTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="pgd-header-actions" ref={actionsRef}>
            <button
              ref={streakBtnRef}
              type="button"
              className="pgd-streak-trigger"
              aria-expanded={openPopover === 'streak'}
              aria-controls={streakPopoverId}
              aria-label={`Learning streak: ${streakBadgeText}`}
              onClick={() => togglePopover('streak', streakBtnRef)}
            >
              <Flame
                size={16}
                className={`pgd-streak-icon${progress.currentStreak > 0 ? ' is-active' : ''}`}
                aria-hidden="true"
              />
              <span>{streakBadgeText}</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              className="pgd-menu-trigger"
              aria-expanded={openPopover === 'menu'}
              aria-controls={menuPopoverId}
              aria-label="Open navigation menu"
              onClick={() => togglePopover('menu', menuBtnRef)}
            >
              <Menu size={18} aria-hidden="true" />
            </button>

            {openPopover === 'streak' && (
              <StreakPopover
                id={streakPopoverId}
                progress={progress}
                loading={loading}
              />
            )}

            {openPopover === 'menu' && (
              <DashboardMenu
                id={menuPopoverId}
                userName={displayUserName}
                userEmail={user?.email || ''}
                isAdmin={isAdmin}
                activeTab={activeTab}
                onSelectTab={handleSelectTab}
                onClose={() => setOpenPopover(null)}
                onSignOut={handleSignOut}
              />
            )}
          </div>
        </div>
      </header>

      <main className="pgd-main">
        {loadError && (
          <div className="pgd-status-banner pgd-status-banner--error" role="alert">
            <span>{loadError}</span>
            <button type="button" className="pgd-banner-btn" onClick={loadDashboardData}>
              Retry
            </button>
          </div>
        )}

        {enrolledInGame === false && !loadError && (
          <div className="pgd-status-banner" role="status">
            <span>
              Your account is not confirmed as enrolled in The Product Game ({GAME_BATCH}).
              You can browse the structure below, or return to the main dashboard.
            </span>
          </div>
        )}

        {activeTab === 'home' && (
          <HomeView
            progress={progress}
            loading={loading}
            onStartGame={handleStartGame}
            onOpenPaths={() => handleSelectTab('paths')}
            onOpenWeek={handleOpenWeek}
          />
        )}

        {activeTab === 'paths' && !selectedWeek && (
          <PathsView
            weeks={weeks}
            progress={progress}
            onSelectWeek={(weekNumber) => setSelectedWeekNumber(weekNumber)}
          />
        )}

        {activeTab === 'paths' && selectedWeek && (
          <WeekRoadmap
            week={selectedWeek}
            hasLiveData={progress.hasLiveData}
            progressStatus={progress.status}
            onBackToPaths={() => setSelectedWeekNumber(null)}
            onOpenDay={handleStartGame}
          />
        )}

        {activeTab === 'you' && <YouView />}

        {/* Existing Product Game launcher — visually hidden unless launched */}
        {enrolledInGame !== false && (
          <div
            ref={gameSectionRef}
            style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
            aria-hidden={!autoLaunchGame}
          >
            <ProductGame
              autoStart={autoLaunchGame}
              onAutoStartConsumed={handleAutoStartConsumed}
              onReward={loadDashboardData}
            />
          </div>
        )}
      </main>
    </div>
  );
}
