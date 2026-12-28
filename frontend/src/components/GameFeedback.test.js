import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { useAuth } from '../context/AuthContext';
import { sendGameRequest } from './gameRequest';
import GameFeedback from './GameFeedback';

jest.mock('../context/AuthContext', () => ({ useAuth: jest.fn() }));
jest.mock('./gameRequest', () => ({ PRODUCT_GAME_API: '/pilot', sendGameRequest: jest.fn() }));

let host, root;
beforeEach(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  host = document.body.appendChild(document.createElement('div'));
  root = createRoot(host);
  useAuth.mockReturnValue({ user: { userId: 'admin' }, isAdmin: true });
});
afterEach(() => {
  act(() => root.unmount());
  host.remove();
  jest.clearAllMocks();
  delete global.IS_REACT_ACT_ENVIRONMENT;
});

test('only admins request the report', async () => {
  useAuth.mockReturnValue({ user: { userId: 'student' }, isAdmin: false });
  await act(async () => root.render(<GameFeedback />));
  expect(sendGameRequest).not.toHaveBeenCalled();
  expect(host.textContent).toBe('');
});

test('renders feedback and progress, then loads prior responses without replacing the first', async () => {
  const response = id => ({
    id, student: { name: 'Learner ' + id, email: 'sample@example.com' },
    answers: ['<img src=x>', 'Room 4 took too long', 'NA'],
    submittedAt: '2026-12-28T06:20:00Z',
    progress: { lastMissionStarted: 5, lastMissionCompleted: 4, missionsCompleted: 4,
      currentMission: 5, currentRoom: 4, roomName: 'Talk to Customers', lastActivity: '2026-12-27T08:00:00Z' },
  });
  sendGameRequest.mockResolvedValueOnce({ status: 200, result: { total: 2, next: 2, responses: [response(2)] } })
    .mockResolvedValueOnce({ status: 200, result: { total: 2, next: null, responses: [response(1)] } });
  await act(async () => root.render(<GameFeedback />));
  expect(host.textContent).toContain('Day 5 · Room 4 · Talk to Customers');
  expect(host.textContent).toContain('Room 4 took too long');
  expect(host.textContent).toContain('27 Dec 2026');
  expect(host.querySelector('img')).toBeNull();
  await act(async () => Array.from(host.querySelectorAll('button')).find(b => b.textContent.includes('older')).click());
  expect(sendGameRequest.mock.calls[1][2]).toEqual({ path: '/admin/week1-feedback', run: 'preview', body: { before: 2 } });
  expect(host.querySelectorAll('article')).toHaveLength(2);
});

test('a failed load offers retry and a successful empty response is distinct', async () => {
  sendGameRequest.mockResolvedValueOnce({ status: 403 }).mockResolvedValueOnce({ status: 200, result: { total: 0, responses: [] } });
  await act(async () => root.render(<GameFeedback />));
  await act(async () => host.querySelector('[role=alert] button').click());
  expect(host.textContent).toContain('No students have submitted');
});
