import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import DashboardPage from './DashboardPage';
import { rememberEnrollment, clearEnrollment } from '../utils/enrollmentCache';
import { getMyCourses, getCourseWeeks, getProgress } from '../utils/api';

jest.mock('../utils/api', () => ({ getMyCourses: jest.fn(), getCourseWeeks: jest.fn(), getProgress: jest.fn() }));
jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ loading: false, user: { username: 'test', userId: 'abc', enrollmentKey: 'session1' } }),
}));
jest.mock('../components/ProductGame', () => ({
  __esModule: true, GAME_BATCH: 'course-game-pilot', default: () => 'Launch game now',
}));
jest.mock('../components/AssignmentUpload', () => () => null);
jest.mock('../components/PeerSessionsTab', () => () => null);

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
