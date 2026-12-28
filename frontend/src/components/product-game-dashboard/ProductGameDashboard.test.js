import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import ProductGameDashboard from './ProductGameDashboard';
import { getMyCourses, getProgress } from '../../utils/api';

let mockIsAdmin = false;
const mockLogout = jest.fn();
const mockUpdateProfile = jest.fn();
let lastProductGameProps = null;

jest.mock('../../utils/api', () => ({
  getMyCourses: jest.fn(),
  getProgress: jest.fn(),
}));

jest.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    user: {
      userId: 'user-1',
      username: 'learner',
      profileName: 'Aayush',
      email: 'aayush@stepsmart.net',
      website: 'https://linkedin.com/in/aayush',
    },
    isAdmin: mockIsAdmin,
    logout: mockLogout,
    updateProfile: mockUpdateProfile,
  }),
}));

jest.mock('../ProductGame', () => ({
  __esModule: true,
  GAME_BATCH: 'course-game-pilot',
  default: (props) => {
    lastProductGameProps = props;
    return <div data-testid="product-game-mock">{props.autoStart ? 'Launched' : 'Idle'}</div>;
  },
}));

function renderDashboard() {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  return {
    container,
    root,
    async mount() {
      await act(async () => {
        root.render(
          <MemoryRouter
            initialEntries={['/product-game-dashboard']}
            future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
          >
            <ProductGameDashboard />
          </MemoryRouter>
        );
      });
    },
    cleanup() {
      act(() => root.unmount());
      container.remove();
    },
  };
}

beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  mockIsAdmin = false;
  lastProductGameProps = null;
  mockLogout.mockClear();
  mockUpdateProfile.mockClear();
  getMyCourses.mockResolvedValue({
    data: { courses: [{ courseId: 'course-game-pilot' }] },
  });
  getProgress.mockResolvedValue({
    data: {
      gameProgress: {
        completedDays: 5,
        currentDay: 6,
        roomsCompleted: 2,
        totalRooms: 8,
        missionProgress: 25,
        streak: 4,
        longestStreak: 5,
        completedDates: ['2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28'],
        status: 'resume',
      },
    },
  });
});

afterEach(() => {
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

test('renders Home with real progress and launches existing ProductGame on Continue', async () => {
  const view = renderDashboard();
  try {
    await view.mount();
    expect(view.container.textContent).toContain('What should you do today?');
    expect(view.container.textContent).toContain('The Product Game');
    expect(view.container.textContent).toContain('5 / 28 days');
    expect(view.container.textContent).toContain('Continue Day 06');

    const cta = [...view.container.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Continue Day 06')
    );
    await act(async () => cta.click());
    expect(lastProductGameProps.autoStart).toBe(true);
  } finally {
    view.cleanup();
  }
});

test('Paths shows 4 Week cards (7 days each = 28 total) and interactive Week Roadmap', async () => {
  const view = renderDashboard();
  try {
    await view.mount();
    const pathsBtn = [...view.container.querySelectorAll('nav button')].find(
      (b) => b.textContent === 'Paths'
    );
    await act(async () => pathsBtn.click());

    const weekCards = [...view.container.querySelectorAll('.pgd-week-card')];
    expect(weekCards).toHaveLength(4);
    for (const card of weekCards) {
      expect(card.textContent).toContain('7 days');
    }

    // Verify Week 1 has exactly 7 nodes and redesigned learning-map elements
    await act(async () => weekCards[0].click());

    expect(view.container.querySelector('.pgd-week-info-card')).not.toBeNull();
    expect(view.container.querySelector('.pgd-map-week-eyebrow').textContent).toBe('WEEK 1');
    expect(view.container.querySelector('.pgd-map-week-title').textContent).toContain('Week 1');
    expect(view.container.querySelector('.pgd-map-week-title').textContent).not.toContain('Unit');

    const nodes = view.container.querySelectorAll('.pgd-platform-node');
    expect(nodes).toHaveLength(7);
    expect(view.container.querySelector('.pgd-map-nodes').textContent).not.toMatch(/\b(round|rounds|room|rooms)\b/i);

    // Day 06 is current (from mock gameProgress) so its floating CTA should launch ProductGame
    const floatingCta = view.container.querySelector('.pgd-floating-cta');
    expect(floatingCta).not.toBeNull();
    expect(floatingCta.disabled).toBe(false);
    expect(floatingCta.textContent).toContain('Continue Day 06');
    await act(async () => floatingCta.click());
    expect(lastProductGameProps.autoStart).toBe(true);

    // Day 07 is locked (upcoming after Day 06) so selecting it disables launch
    await act(async () => nodes[6].click());
    const lockedCta = view.container.querySelector('.pgd-floating-cta');
    expect(lockedCta.disabled).toBe(true);

    // Go back and check Weeks 2, 3, and 4 each have exactly 7 days
    for (const weekIdx of [1, 2, 3]) {
      const backBtn = view.container.querySelector('.pgd-week-info-back');
      await act(async () => backBtn.click());
      const nextWeekCard = view.container.querySelectorAll('.pgd-week-card')[weekIdx];
      await act(async () => nextWeekCard.click());
      expect(view.container.querySelectorAll('.pgd-platform-node')).toHaveLength(7);
    }
  } finally {
    view.cleanup();
  }
});

test('Streak popover shows Daily Streak, Max Streak, and Concepts Completed', async () => {
  const view = renderDashboard();
  try {
    await view.mount();
    const streakBtn = view.container.querySelector('.pgd-streak-trigger');
    await act(async () => streakBtn.click());

    const popover = view.container.querySelector('.pgd-streak-popover');
    expect(popover).not.toBeNull();
    expect(popover.textContent).toContain('Daily Streak');
    expect(popover.textContent).toContain('Max Streak');
    expect(popover.textContent).toContain('Concepts Completed');
    expect(popover.textContent).toContain('5');
  } finally {
    view.cleanup();
  }
});

test('Hamburger menu lists all 9 sections and gates Open Admin behind isAdmin', async () => {
  const nonAdminView = renderDashboard();
  try {
    await nonAdminView.mount();
    await act(async () => nonAdminView.container.querySelector('.pgd-menu-trigger').click());
    const menu = nonAdminView.container.querySelector('.pgd-menu-popover');
    for (const label of [
      'Home',
      'Courses',
      'PM Jobs',
      'Assignments',
      'Interview',
      'Resources',
      'Sessions',
      'Cohort',
      'Profile',
    ]) {
      expect(menu.textContent).toContain(label);
    }
    expect(menu.textContent).not.toContain('Open Admin');
  } finally {
    nonAdminView.cleanup();
  }

  mockIsAdmin = true;
  const adminView = renderDashboard();
  try {
    await adminView.mount();
    await act(async () => adminView.container.querySelector('.pgd-menu-trigger').click());
    const menu = adminView.container.querySelector('.pgd-menu-popover');
    expect(menu.textContent).toContain('Open Admin');
  } finally {
    adminView.cleanup();
  }
});
