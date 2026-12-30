import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { sendGameRequest } from '../components/gameRequest';
import DashboardPage from './DashboardPage';
import { rememberEnrollment, clearEnrollment } from '../utils/enrollmentCache';
import { getMyCourses, getCourseWeeks, getProgress } from '../utils/api';

jest.mock('../components/gameRequest', () => ({ PRODUCT_GAME_API: '/pilot', sendGameRequest: jest.fn() }));
jest.mock('../utils/api', () => ({ getMyCourses: jest.fn(), getCourseWeeks: jest.fn(), getProgress: jest.fn() }));
jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ loading: false, user: { username: 'test', userId: 'abc', enrollmentKey: 'session1' } }),
}));
jest.mock('../components/ProductGame', () => ({
  __esModule: true, GAME_BATCH: 'course-game-pilot', default: () => 'Launch game now',
}));
jest.mock('../components/AssignmentUpload', () => () => null);
jest.mock('../components/PeerSessionsTab', () => () => null);

test('unknown course avoids speculative lesson and progress requests for the default course', async () => {
  const { clearStandings } = require('../utils/standingsCache');
  clearEnrollment();
  clearStandings();
  localStorage.removeItem('stepsmart_selected_course_id');
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  let enroll;
  getMyCourses.mockImplementation(() => new Promise(resolve => { enroll = resolve; }));
  getCourseWeeks.mockClear().mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockClear().mockImplementation(async (id, params) => ({
    data: params.standingsOnly ? { leaderboard: [
      { userId: 'abc', displayName: 'New student', rank: 1, gamePoints: 0 },
    ] } : {},
  }));
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    expect(getCourseWeeks).not.toHaveBeenCalled();
    expect(getProgress).not.toHaveBeenCalled();
    await act(async () => enroll({ data: { courses: [{ courseId: 'course-game-pilot' }] } }));
    expect(getProgress.mock.calls[0][1].standingsOnly).toBe(true);
    expect(container.textContent).toContain('New student');
  } finally {
    act(() => root.unmount());
    localStorage.removeItem('stepsmart_selected_course_id');
    clearStandings();
    clearEnrollment();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('warm refresh mounts the game before enrollment resolves and removes it on denial', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  let respond;
  getMyCourses.mockImplementation(() => new Promise(resolve => { respond = resolve; }));
  rememberEnrollment('session1', [{ courseId: 'course-game-pilot' }]);
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=courses&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    expect(container.textContent).toContain('Launch game now');
    expect(getMyCourses).toHaveBeenCalledTimes(1);
    expect(getCourseWeeks).not.toHaveBeenCalled();
    expect(getProgress).not.toHaveBeenCalled();
    await act(async () => respond({ data: { courses: [] } }));
    expect(container.textContent).not.toContain('Launch game now');
    expect(container.textContent).toContain('requires confirmed batch enrollment');
  } finally {
    act(() => root.unmount());
    clearEnrollment();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

jest.mock('date-fns-tz', () => ({
  toZonedTime: value => new Date(value),
  formatInTimeZone: (value, zone, pattern) => require('date-fns').format(value, pattern),
}));

test.each(['offline', 'success', 'denied'])('cached rankings appear before enrollment resolves and handle %s', async outcome => {
  const { saveStandings, clearStandings, readStandings } = require('../utils/standingsCache');
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  const courses = [{ courseId: 'course-game-pilot' }];
  const row = { rank: 1, userId: 'a', displayName: 'Cached student', gamePoints: 70 };
  rememberEnrollment('session1', courses);
  saveStandings('session1', [row]);
  expect(readStandings('another-session')).toBeUndefined();
  let enroll, reject, update;
  getMyCourses.mockImplementation(() => new Promise(resolve => { enroll = resolve; }));
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockImplementation((id, params) => params.standingsOnly
    ? new Promise((resolve, fail) => { update = resolve; reject = fail; }) : Promise.resolve({ data: {} }));
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    expect(container.textContent).toContain('Cached student');
    await act(async () => enroll({ data: { courses } }));
    expect(container.textContent).toContain('Cached student');
    if (outcome === 'offline') {
      await act(async () => reject(new Error('offline')));
      expect(container.textContent).toContain('Cached student');
    } else if (outcome === 'denied') {
      await act(async () => reject({ response: { status: 403 } }));
      expect(container.textContent).not.toContain('Cached student');
      expect(readStandings('session1')).toBeUndefined();
    } else {
      const fresh = { ...row, displayName: 'Updated student', gamePoints: 100 };
      await act(async () => update({ data: { leaderboard: [fresh] } }));
      expect(container.textContent).toContain('Updated student');
      expect(readStandings('session1').rows[0].gamePoints).toBe(100);
    }
  } finally {
    act(() => root.unmount());
    clearStandings();
    clearEnrollment();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('first visit overlaps standings with enrollment and reuses the response after confirmation', async () => {
  const { clearStandings, readStandings } = require('../utils/standingsCache');
  clearEnrollment();
  clearStandings();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  let enroll;
  getMyCourses.mockImplementation(() => new Promise(resolve => { enroll = resolve; }));
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  const row = { userId: 'abc', displayName: 'First student', rank: 1, gamePoints: 100 };
  getProgress.mockClear().mockImplementation(async (id, params) => ({
    data: params.standingsOnly ? { leaderboard: [row], gameProgress: {
      currentDay: 5, roomsCompleted: 3, status: 'resume', resumeRoom: 1,
    } } : {},
  }));
  const boardReads = () => getProgress.mock.calls.filter(([, params]) => params.standingsOnly);
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    expect(boardReads()).toHaveLength(1);
    expect(boardReads()[0][1].compactStandings).toBe(true);
    expect(container.textContent).not.toContain('First student');
    expect(readStandings('session1')).toBeUndefined();
    await act(async () => enroll({ data: { courses: [{ courseId: 'course-game-pilot' }] } }));
    expect(container.textContent).toContain('First student');
    expect(container.textContent).toContain('resume from Room 04 of Day 05');
    expect(container.textContent).not.toContain('Day 05 · Room 01');
    expect(boardReads()).toHaveLength(1);
  } finally {
    act(() => root.unmount());
    clearStandings();
    clearEnrollment();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test.each([
  ['course-001', 'interview', 'Filter Interview Questions'],
  ['course-ai-001', 'courses', 'Module 0'],
  ['course-ai-001', 'prompts', 'व्यस्त सप्ताह का रियलिस्टिक शेड्यूल प्लानर'],
])('direct refresh of %s loads %s materials on demand', async (courseId, view, expected) => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  getMyCourses.mockResolvedValue({ data: { courses: [{ courseId, name: courseId }] } });
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockResolvedValue({ data: {} });
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={[`/dashboard?view=${view}&course=${courseId}`]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    expect(container.textContent).toContain(expected);
  } finally {
    act(() => root.unmount());
    clearEnrollment();
    localStorage.clear();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test.each([4, 5])('a historical award still lets a learner resume Day 5 Room %i', async room => {
  const { clearStandings } = require('../utils/standingsCache');
  clearEnrollment();
  clearStandings();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  getMyCourses.mockResolvedValue({ data: { courses: [{ courseId: 'course-game-pilot' }] } });
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockImplementation(async (id, params) => ({
    data: params.standingsOnly ? { leaderboard: [], gameProgress: {
      currentDay: 5, completedDays: 5, roomsCompleted: 8, status: 'completed',
    } } : {},
  }));
  sendGameRequest.mockResolvedValue({ status: 200, result: { resumeRoom: room } });
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    const resume = [...container.querySelectorAll('button')].find(b => b.textContent.includes('Resume Day 05'));
    expect(resume.textContent).toContain('Room 0' + room);
    expect(resume.disabled).toBe(false);
  } finally {
    act(() => root.unmount());
    clearStandings();
    clearEnrollment();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test.each([
  ['new student (0/8 rooms)', { completedDays: 0, currentDay: 1, roomsCompleted: 0, totalRooms: 8, missionProgress: 0, status: 'start' }, '0', ['0%', '0%', '0%', '0%', '0%']],
  ['partial mission (2/8 rooms = 25%)', { completedDays: 0, currentDay: 1, roomsCompleted: 2, totalRooms: 8, missionProgress: 25, status: 'resume' }, '25', ['100%', '25%', '0%', '0%', '0%']],
  ['partial mission (4/8 rooms = 50%)', { completedDays: 0, currentDay: 1, roomsCompleted: 4, totalRooms: 8, missionProgress: 50, status: 'resume' }, '50', ['100%', '100%', '50%', '0%', '0%']],
  ['completed mission (100%)', { completedDays: 1, currentDay: 1, roomsCompleted: 8, totalRooms: 8, missionProgress: 100, status: 'completed' }, '100', ['100%', '100%', '100%', '100%', '100%']],
  ['next game day Day 05 with 0/8 rooms (0%, not 4/30)', { completedDays: 4, currentDay: 5, roomsCompleted: 0, totalRooms: 8, missionProgress: 0, status: 'start' }, '0', ['0%', '0%', '0%', '0%', '0%']],
])('Active Course progress bar matches Product Game mission completion for %s', async (_label, gameProgress, expectedValueNow, expectedSegmentWidths) => {
  const { clearStandings } = require('../utils/standingsCache');
  clearEnrollment();
  clearStandings();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  getMyCourses.mockResolvedValue({ data: { courses: [{ courseId: 'course-game-pilot' }] } });
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockResolvedValue({
    data: {
      leaderboard: [{ userId: 'abc', displayName: 'Aayush', rank: 1, gamePoints: 310, isCurrentUser: true }],
      gameProgress,
    },
  });
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    const bar = container.querySelector('[aria-label="Active game day progress"]');
    expect(bar).not.toBeNull();
    expect(bar.getAttribute('aria-valuenow')).toBe(expectedValueNow);
    const segmentWidths = Array.from(bar.children).map(seg => seg.firstChild.style.width);
    expect(segmentWidths).toEqual(expectedSegmentWidths);
  } finally {
    act(() => root.unmount());
    clearStandings();
    clearEnrollment();
    localStorage.clear();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('Game standings shows Top 5 with Rank, Name, and actual Points plus daily scoring rules and trophy badge', async () => {
  const { clearStandings } = require('../utils/standingsCache');
  clearEnrollment();
  clearStandings();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  getMyCourses.mockResolvedValue({ data: { courses: [{ courseId: 'course-game-pilot' }] } });
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockResolvedValue({
    data: {
      leaderboard: [
        { userId: 'u1', displayName: 'Player One', rank: 1, gamePoints: 410 },
        { userId: 'abc', displayName: 'Player Two', rank: 2, gamePoints: 405, isCurrentUser: true },
        { userId: 'u3', displayName: 'Player Three', rank: 3, gamePoints: 390 },
        { userId: 'u4', displayName: 'Player Four', rank: 4, gamePoints: 380 },
        { userId: 'u5', displayName: 'Player Five', rank: 5, gamePoints: 370 },
        { userId: 'u6', displayName: 'Player Six', rank: 6, gamePoints: 360 },
      ],
      gameProgress: { completedDays: 4, currentDay: 5, roomsCompleted: 0, totalRooms: 8, missionProgress: 0, status: 'start' },
    },
  });
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    const standingsRegion = container.querySelector('[aria-label="Game standings"]');
    expect(standingsRegion).not.toBeNull();
    const headers = Array.from(standingsRegion.querySelectorAll('thead th')).map(th => th.textContent.trim());
    expect(headers).toEqual(['Rank', 'Top 5', 'Points']);
    expect(standingsRegion.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(standingsRegion.textContent).toContain('Player Five');
    expect(standingsRegion.textContent).not.toContain('Player Six');
    expect(standingsRegion.textContent).toContain('410');
    expect(standingsRegion.textContent).toContain('370');
    const scoreBadge = container.querySelector('.lms-score-badge');
    expect(scoreBadge).not.toBeNull();
    expect(scoreBadge.getAttribute('aria-label')).toBe('Your Points: 405');
    expect(scoreBadge.textContent.trim()).toBe('405');
    const tooltip = container.querySelector('#your-points-tooltip');
    expect(tooltip).not.toBeNull();
    expect(tooltip.textContent.trim()).toBe('Your Points');
    expect(tooltip.className).not.toContain('lms-score-tooltip-open');
    await act(async () => { scoreBadge.dispatchEvent(new FocusEvent('focusin', { bubbles: true })); });
    expect(tooltip.className).toContain('lms-score-tooltip-open');
    await act(async () => { scoreBadge.dispatchEvent(new FocusEvent('focusout', { bubbles: true })); });
    expect(tooltip.className).not.toContain('lms-score-tooltip-open');
    expect(container.querySelector('[aria-label="Daily scoring system"]').textContent).toContain('100 pts');
    const symbols = container.querySelector('.symbols');
    expect(symbols).not.toBeNull();
    expect(symbols.textContent.trim()).toBe('○ △ □');
    expect(symbols.style.fontWeight).toBe('800');
  } finally {
    act(() => root.unmount());
    clearStandings();
    clearEnrollment();
    localStorage.clear();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});

test('excluded/admin account still sees own score in badge from gameProgress without appearing on standings', async () => {
  const { clearStandings } = require('../utils/standingsCache');
  clearEnrollment();
  clearStandings();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement('div');
  const root = createRoot(container);
  getMyCourses.mockResolvedValue({ data: { courses: [{ courseId: 'course-game-pilot' }] } });
  getCourseWeeks.mockResolvedValue({ data: { weeks: [] } });
  getProgress.mockResolvedValue({
    data: {
      leaderboard: [
        { userId: 'u1', displayName: 'Kanak Sharma', rank: 1, gamePoints: 790 },
      ],
      gameProgress: {
        completedDays: 9,
        currentDay: 9,
        roomsCompleted: 7,
        totalRooms: 8,
        missionProgress: 100,
        status: 'completed',
        gamePoints: 720,
      },
    },
  });
  try {
    await act(async () => root.render(
      <MemoryRouter initialEntries={['/dashboard?view=dashboard&course=course-game-pilot']}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <DashboardPage />
      </MemoryRouter>
    ));
    const standingsRegion = container.querySelector('[aria-label="Game standings"]');
    expect(standingsRegion.querySelectorAll('tbody tr')).toHaveLength(1);
    expect(standingsRegion.textContent).not.toContain('720');
    const scoreBadge = container.querySelector('.lms-score-badge');
    expect(scoreBadge.textContent.trim()).toBe('720');
    expect(scoreBadge.getAttribute('aria-label')).toBe('Your Points: 720');
  } finally {
    act(() => root.unmount());
    clearStandings();
    clearEnrollment();
    localStorage.clear();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
