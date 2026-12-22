import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import ProductGame from './ProductGame';

jest.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: { userId: 'student', username: 'Student' } }),
}));
jest.mock('aws-amplify/auth', () => ({ fetchAuthSession: () => new Promise(() => {}) }));

test('retry a silent frame once and preserve the replacement after its first request', () => {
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
    act(() => jest.advanceTimersByTime(15000));
    const replacement = frame();
    expect(replacement).not.toBe(first);
    expect(replacement.src).toContain('pilot=www&retry=');
    expect(replacement.src).not.toContain('preload');
    act(() => jest.advanceTimersByTime(30000));
    expect(frame()).toBe(replacement);
    expect(host.textContent).toContain('Retry connection');
    act(() => dialog.querySelector('[role="status"] button').click());
    const ready = frame();
    expect(ready).not.toBe(replacement);
    const request = origin => window.dispatchEvent(new MessageEvent('message', {
      source: ready.contentWindow, origin, ports: [{}],
      data: { type: 'pilot-request', path: '/state' },
    }));
    act(() => { request('https://example.com'); });
    expect(host.textContent).toContain('Reopening');
    act(() => { request(new URL(ready.src).origin); });
    act(() => jest.advanceTimersByTime(60000));
    expect(frame()).toBe(ready);
    expect(host.textContent).not.toMatch(/Reopening|Retry connection/);
  } finally {
    act(() => root.unmount());
    host.remove();
    jest.useRealTimers();
  }
});
