import {
  computeGameStreakStats,
  getCurrentWeekGameDaysIST,
} from '../../utils/productGameStreak';

export const PRODUCT_GAME_COURSE_ID = 'course-game-pilot';
export const TOTAL_GAME_DAYS = 28;
export const DAYS_PER_WEEK = 7;
export const BACKEND_MAX_DAYS = 30;
export const HAS_DURATION_DISCREPANCY = BACKEND_MAX_DAYS !== TOTAL_GAME_DAYS;

/**
 * Approved Product Game curriculum metadata.
 *
 * STRUCTURE & DISCREPANCY NOTE:
 * - Roadmap structure: exactly 4 weeks × 7 days = 28 days total.
 * - Backend discrepancy: `backend/gameLeaderboard.js` currently parses mission
 *   IDs `m01`–`m30` (30 days max). No backend code was modified.
 * - Repository gap: Canonical week titles and day titles live on the external
 *   game host (https://game.stepsmart.net) and are not stored in this repo.
 *
 * Placeholder labels are kept neutral ("Week 1"–"Week 4", "Day 01"–"Day 28")
 * so no unapproved day names are invented.
 */
export const CURRICULUM_IS_PLACEHOLDER = true;

function buildDays(start, end) {
  return Array.from({ length: end - start + 1 }, (_, index) => {
    const dayNumber = start + index;
    const padded = String(dayNumber).padStart(2, '0');
    return {
      dayNumber,
      id: `m${padded}`,
      label: `Day ${padded}`,
      title: `Day ${padded} — Title pending curriculum sync`,
    };
  });
}

export const PRODUCT_GAME_WEEKS = [
  {
    weekNumber: 1,
    id: 'week-1',
    label: 'Week 1',
    title: 'Week 1 (Title pending curriculum)',
    description: null,
    days: buildDays(1, 7),
  },
  {
    weekNumber: 2,
    id: 'week-2',
    label: 'Week 2',
    title: 'Week 2 (Title pending curriculum)',
    description: null,
    days: buildDays(8, 14),
  },
  {
    weekNumber: 3,
    id: 'week-3',
    label: 'Week 3',
    title: 'Week 3 (Title pending curriculum)',
    description: null,
    days: buildDays(15, 21),
  },
  {
    weekNumber: 4,
    id: 'week-4',
    label: 'Week 4',
    title: 'Week 4 (Title pending curriculum)',
    description: null,
    days: buildDays(22, 28),
  },
];

/**
 * Normalize backend `gameProgress` payload from
 * GET /progress/course-game-pilot?includeLeaderboard=true&standingsOnly=true
 *
 * Never invents progress values when data is absent.
 */
export function buildDashboardProgress(rawProgress) {
  if (!rawProgress) {
    return {
      hasLiveData: false,
      completedDays: 0,
      currentDay: null,
      totalDays: TOTAL_GAME_DAYS,
      overallPercent: 0,
      status: 'unavailable',
      currentStreak: null,
      longestStreak: null,
      conceptsCompleted: null, // Not exposed by existing backend endpoint
      completedDates: [],
      weekDays: getCurrentWeekGameDaysIST([]),
      completedToday: false,
    };
  }

  const completedDays = Math.max(0, Math.min(TOTAL_GAME_DAYS, Number(rawProgress.completedDays) || 0));
  const currentDay = Number(rawProgress.currentDay)
    ? Math.max(1, Math.min(TOTAL_GAME_DAYS, Number(rawProgress.currentDay)))
    : null;
  const completedDates = Array.isArray(rawProgress.completedDates) ? rawProgress.completedDates : [];
  const streakStats = computeGameStreakStats(completedDates);
  const currentStreak = Math.max(streakStats.currentStreak, Number(rawProgress.streak) || 0);
  const longestStreak = Math.max(streakStats.longestStreak, Number(rawProgress.longestStreak) || 0);
  const overallPercent = Math.round((completedDays / TOTAL_GAME_DAYS) * 100);
  const status = ['start', 'resume', 'completed'].includes(rawProgress.status)
    ? rawProgress.status
    : 'start';

  return {
    hasLiveData: true,
    completedDays,
    currentDay,
    totalDays: TOTAL_GAME_DAYS,
    overallPercent,
    status,
    currentStreak,
    longestStreak,
    conceptsCompleted: null, // Not exposed by existing backend endpoint
    completedDates,
    weekDays: getCurrentWeekGameDaysIST(completedDates),
    completedToday: streakStats.completedToday,
  };
}

/**
 * Derive per-week progress and per-day state strictly from backend
 * `completedDays` / `currentDay` when available.
 *
 * Backend gap: Individual per-day completion flags are not returned by
 * `gameProgressSummary`. When live data is present, days strictly before
 * `currentDay` (or up to `completedDays`) are shown as completed,
 * `currentDay` is marked current, and later days are marked upcoming.
 */
export function buildWeeksWithProgress(progress) {
  const { hasLiveData, currentDay, completedDays, status } = progress;

  return PRODUCT_GAME_WEEKS.map((week) => {
    const days = week.days.map((day) => {
      let state = 'upcoming';
      if (hasLiveData) {
        if (currentDay && day.dayNumber < currentDay) {
          state = 'completed';
        } else if (currentDay && day.dayNumber === currentDay) {
          state = status === 'completed' ? 'completed' : 'current';
        } else if (!currentDay && day.dayNumber <= completedDays) {
          state = 'completed';
        } else {
          state = 'upcoming';
        }
      }
      return { ...day, state };
    });

    const completedInWeek = hasLiveData
      ? days.filter((d) => d.state === 'completed').length
      : 0;
    const hasCurrent = days.some((d) => d.state === 'current');
    const percent = week.days.length > 0
      ? Math.round((completedInWeek / week.days.length) * 100)
      : 0;

    return {
      ...week,
      days,
      completedCount: completedInWeek,
      totalCount: week.days.length,
      percent,
      hasCurrent,
      isComplete: hasLiveData && completedInWeek === week.days.length,
    };
  });
}

export function findWeekForDay(dayNumber) {
  if (!dayNumber) return PRODUCT_GAME_WEEKS[0];
  return (
    PRODUCT_GAME_WEEKS.find((week) =>
      week.days.some((day) => day.dayNumber === dayNumber)
    ) || PRODUCT_GAME_WEEKS[0]
  );
}
