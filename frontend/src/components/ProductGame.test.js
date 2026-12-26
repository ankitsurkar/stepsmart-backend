import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import ProductGame from './ProductGame';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { userId: 'student', username: 'Student' } }),
}));
jest.mock('aws-amplify/auth', () => ({ fetchAuthSession: () => new Promise(() => {}) }));

test.each(['preload', 'automatic retry', 'manual retry'])('keep the game open after a successful %s', mode => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  jest.useFakeTimers();
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  const frame = () => host.querySelector('iframe');
  try {
    act(() => root.render(<ProductGame />));
    const dialog = host.querySelector('dialog');
    dialog.showModal = dialog.close = jest.fn();
    const first = frame();
    act(() => host.querySelector('button').click());
    if (mode !== 'preload') {
      act(() => jest.advanceTimersByTime(15000));
      const replacement = frame();
      expect(replacement).not.toBe(first);
      expect(replacement.src).toContain('pilot=www&retry=');
      expect(replacement.src).not.toContain('preload');
      if (mode === 'manual retry') {
        act(() => jest.advanceTimersByTime(30000));
        expect(frame()).toBe(replacement);
        expect(host.textContent).toContain('Retry connection');
        act(() => dialog.querySelector('[role="status"] button').click());
        expect(frame()).not.toBe(replacement);
      }
    }
    const ready = frame();
    const request = origin => window.dispatchEvent(new MessageEvent('message', {
      source: ready.contentWindow, origin, ports: [{ postMessage: jest.fn(), close: jest.fn() }],
      data: { type: 'pilot-request', path: '/state' },
    }));
    act(() => { request('https://example.com'); });
    expect(host.textContent).toContain(mode === 'preload' ? 'Opening the game' : 'Reopening');
    act(() => { request(new URL(ready.src).origin); });
    act(() => jest.advanceTimersByTime(60000));
    expect(frame()).toBe(ready);
    expect(host.textContent).not.toMatch(/Opening the game|Reopening|Retry connection/);
    const setPending = pending => window.dispatchEvent(new MessageEvent('message', {
      source: ready.contentWindow, origin: new URL(ready.src).origin, data: { type: 'pilot-unsaved', pending },
    }));
    setPending(true);
    expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(false);
    setPending(false);
    expect(window.dispatchEvent(new Event('beforeunload', { cancelable: true }))).toBe(true);
  } finally {
    act(() => root.unmount());
    host.remove();
    jest.useRealTimers();
  }
});

describe('game request budgets and errors', () => {
  const { sendGameRequest } = require('./gameRequest');
  const auth = require('aws-amplify/auth');
  const oldFetch = global.fetch;
  const session = { tokens: { idToken: { payload: { sub: 'student' } } } };
  const send = () => sendGameRequest('/pilot', 'student', { path: '/state' }, new AbortController());
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(auth, 'fetchAuthSession').mockResolvedValue(session);
    global.fetch = jest.fn();
  });
  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
    global.fetch = oldFetch;
  });

  test('slow session refresh still allows 15 seconds for the entire response', async () => {
    auth.fetchAuthSession.mockImplementation(() => new Promise(resolve => setTimeout(() => resolve(session), 9000)));
    global.fetch.mockImplementation(async (_, { signal }) => ({
      ok: true, status: 200,
      json: () => new Promise((_, reject) => signal.addEventListener('abort', () => reject(new Error('abort')))),
    }));
    const reply = send();
    await act(async () => { jest.advanceTimersByTime(9000); });
    jest.advanceTimersByTime(14999);
    expect(global.fetch.mock.calls[0][1].signal.aborted).toBe(false);
    jest.advanceTimersByTime(1);
    expect(await reply).toMatchObject({ status: 504, result: { code: 'TimeoutError' } });
  });

  test('keep API failures distinguishable from network errors', async () => {
    global.fetch.mockResolvedValueOnce({ status: 403, json: async () => ({ message: 'Denied' }) })
      .mockResolvedValueOnce({ status: 401, json: async () => { throw new SyntaxError(); } })
      .mockRejectedValueOnce(new TypeError('Failed to fetch'));
    expect(await send()).toMatchObject({ status: 403, result: { error: 'Denied' } });
    expect(await send()).toMatchObject({ status: 401, result: { code: 'HTTP_401' } });
    expect(await send()).toMatchObject({ status: 503, result: { code: 'TypeError', error: 'Failed to fetch' } });
  });

  test('never send a save with another student’s token', async () => {
    auth.fetchAuthSession.mockResolvedValue({ tokens: { idToken: { payload: { sub: 'other' } } } });
    expect(await send()).toMatchObject({ status: 401 });
    expect(global.fetch).not.toHaveBeenCalled();
  });
});

test('triggers onReward immediately when completing a mission via /missions/m01/complete', async () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const auth = require('aws-amplify/auth');
  const oldFetch = global.fetch;
  jest.spyOn(auth, 'fetchAuthSession').mockResolvedValue({
    tokens: { idToken: { payload: { sub: 'student' }, toString: () => 'tok' } },
  });
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ state: { gameScore: { days: { '01': 100 } } } }),
  });

  const onReward = jest.fn();
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  try {
    act(() => root.render(<ProductGame onReward={onReward} />));
    const dialog = host.querySelector('dialog');
    dialog.showModal = dialog.close = jest.fn();
    act(() => host.querySelector('button').click());
    const iframe = host.querySelector('iframe');
    await act(async () => {
      window.dispatchEvent(new MessageEvent('message', {
        source: iframe.contentWindow,
        origin: new URL(iframe.src).origin,
        ports: [{ postMessage: jest.fn(), close: jest.fn() }],
        data: { type: 'pilot-request', path: '/missions/m01/complete', run: 'pilot' },
      }));
    });
    expect(onReward).toHaveBeenCalledTimes(1);
  } finally {
    act(() => root.unmount());
    host.remove();
    jest.restoreAllMocks();
    global.fetch = oldFetch;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
