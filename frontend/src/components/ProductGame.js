import React, { useEffect, useRef, useState } from 'react';

import { PRODUCT_GAME_API, sendGameRequest } from './gameRequest';
import { useAuth } from '../context/AuthContext';

export const GAME_BATCH = 'course-game-pilot';
const GAME_ORIGIN = 'https://game.stepsmart.net';
const PILOT = window.location.hostname === 'stepsmart.net' ? 'apex' : 'www';
const GAME_URL = GAME_ORIGIN + '/?preload=1&pilot=' + PILOT;
const API = PRODUCT_GAME_API;

export default function ProductGame({ onReward, autoStart = false, onAutoStartConsumed }) {
  const { user, isAdmin } = useAuth();
  const frame = useRef(null);
  const unsaved = useRef(false);
  const [exiting, setExiting] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const [retryAt, setRetryAt] = useState(0);
  const [frameId, setFrameId] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!autoStart) return;
    setError('');
    setExiting(false);
    setConnecting(true);
    setPlaying(true);
    onAutoStartConsumed?.();
  }, [autoStart, onAutoStartConsumed]);

  const displayPlayerName = (() => {
    const p = (user.profileName || '').trim();
    if (p && p.toLowerCase() !== 'user') return p;
    if (user.email) return user.email.split('@')[0];
    return user.username;
  })();

  // On exit discard the active document, its identity and its save lock.
  // The replacement warms static files only while Courses is mounted.
  function closeGame() {
    unsaved.current = false;
    setPlaying(false);
    setRetryAt(0);
    setFrameId(id => id + 1);
    setError('');
  }

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preconnect';
    link.href = new URL(API).origin;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
    return () => link.remove();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const modal = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let active = true;
    const requests = new Set();
    // Only replace a frame that never requested state. The direct launch
    // skips preload messaging and fetches a fresh copy of the game document.
    const startup = setTimeout(() => {
      if (!retryAt) setRetryAt(Date.now());
      else setError('The game could not connect. Try another network or an updated browser.');
    }, retryAt ? 30000 : 15000);
    function accountChanged() {
      closeGame();
      setError('Your session changed. Refresh StepSmart before playing again.');
    }
    function storage(event) {
      if (!event.key || event.key.endsWith('.LastAuthUser')) accountChanged();
    }
    async function gameApi(path, body, run) {
      const controller = new AbortController();
      requests.add(controller);
      try {
        const reply = await sendGameRequest(API, user.userId, { path, body, run }, controller);
        if (!active) return;
        const { status, result } = reply;
        const rawDay = path.split('/')[2] || '';
        const dayKey = rawDay.replace(/^m/i, '').padStart(2, '0');
        const missionKey = 'm' + dayKey;
        const hasMissionProgress = Boolean(
          /\/(complete|submit)$/.test(path) ||
          result?.replayed ||
          result?.state?.gameScore?.days?.[dayKey] ||
          result?.state?.missions?.[missionKey]?.completedAt ||
          result?.state?.missions?.[missionKey]?.completed?.length > 0 ||
          Object.keys(result?.state?.missions?.[missionKey]?.roomCompletedAt || {}).length > 0 ||
          (body !== undefined && path !== '/state' && (result?.state?.missions || result?.state?.gameScore))
        );
        // Invalidate the dashboard on each saved checkpoint, including the debrief.
        if (status === 200 && run === 'pilot' && hasMissionProgress) {
          onReward?.();
        }
        return reply;
      } finally {
        requests.delete(controller);
      }
    }

    // Overlap the first authenticated read with the iframe download. Consume
    // it once, within this launch only. Reconnects and retries read fresh state.
    const started = performance.now();
    const pendingReads = new Map();
    function requestGame(path, body, run) {
      if (path !== '/state' || body !== undefined) {
        pendingReads.clear();
        return gameApi(path, body, run);
      }
      if (pendingReads.has(run)) return pendingReads.get(run);
      const pending = gameApi(path, body, run).finally(() => {
        if (pendingReads.get(run) === pending) pendingReads.delete(run);
      });
      pendingReads.set(run, pending);
      return pending;
    }
    let initial = requestGame('/state');
    function startFrame() {
      frame.current.contentWindow.postMessage({ type: 'pilot-start' }, GAME_ORIGIN);
    }
    async function request(event) {
      if (event.origin !== GAME_ORIGIN || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === 'pilot-unsaved') {
        unsaved.current = event.data.pending === true;
        return;
      }
      // A quick click can precede the frame's message listener.
      if (event.data?.type === 'pilot-ready') return startFrame();
      if (event.data?.type !== 'pilot-request' || !event.ports[0]) return;
      clearTimeout(startup);
      setConnecting(false);
      setError('');
      const port = event.ports[0];
      const { path, body, run } = event.data;
      // Admin reports are only requested by the dashboard, never by a game iframe.
      if (typeof path !== 'string' || path.startsWith('/admin/')) {
        port.postMessage({ status: 403, result: { error: 'Not a gameplay request' } });
        port.close();
        return;
      }
      const firstRead = path === '/state' && body === undefined && run === undefined &&
        performance.now() - started < 15000;
      const pending = firstRead && initial;
      initial = null;
      try {
        const reply = await (pending || requestGame(path, body, run));
        if (active && reply) port.postMessage(reply);
      } finally {
        port.close();
      }
    }
    function warnOnLeave(event) {
      if (!unsaved.current) return;
      event.preventDefault();
      event.returnValue = '';
    }
    window.addEventListener('beforeunload', warnOnLeave);
    window.addEventListener('storage', storage);
    window.addEventListener('message', request);
    if (!retryAt) startFrame();
    modal.showModal();
    return () => {
      active = false;
      clearTimeout(startup);
      for (const request of requests) request.abort();
      window.removeEventListener('beforeunload', warnOnLeave);
      window.removeEventListener('storage', storage);
      window.removeEventListener('message', request);
      document.body.style.overflow = previous;
      modal.close();
    };
  }, [playing, user.userId, onReward, retryAt]);

  function exit(event) {
    event.preventDefault();
    if (exiting) return;
    // Before the first request there is no playable state or unsaved edit.
    if (connecting || error) {
      closeGame();
      return;
    }
    setExiting(true);
    const { port1, port2 } = new MessageChannel();
    const timer = setTimeout(() => finish('unsafe'), 8000);
    function finish(status) {
      clearTimeout(timer);
      if (status === 'ready') onReward?.();
      const warning = status === 'pending'
        ? 'Changes are saved on this device only. Reopen here to sync before switching devices. Exit now?'
        : 'Saving could not be confirmed. Recent changes may be lost. Exit anyway?';
      if (status === 'exported') {
        if (window.confirm('Your draft has not synced. Have you verified the download and want to leave with only that backup?')) {
          closeGame();
        } else port1.postMessage('resume');
      } else if (status === 'unsaved' || (status !== 'ready' && unsaved.current)) {
        port1.postMessage('resume');
        window.alert('Your changes are still in this tab. Reconnect and wait for Saved, or download your draft before leaving.');
      } else if (status === 'ready' || window.confirm(warning)) {
        closeGame();
      } else {
        port1.postMessage('resume');
      }
      setExiting(false);
      port1.close();
    }
    port1.onmessage = e => finish(e.data);
    frame.current.contentWindow.postMessage({ type: 'pilot-exit' }, GAME_ORIGIN, [port2]);
  }

  const button = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.55rem',
    background: hovered
      ? 'linear-gradient(180deg, #0f789e 0%, #0c6485 100%)'
      : 'linear-gradient(180deg, #1388b0 0%, #0f789e 100%)',
    color: '#ffffff',
    fontWeight: 600,
    fontSize: '0.9rem',
    letterSpacing: '0.01em',
    border: 'none',
    borderRadius: '12px',
    padding: '0.85rem 1.4rem',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(2, 122, 155, 0.22)',
    transition: 'background 0.15s ease, box-shadow 0.15s ease',
  };

  return (
    <section
      style={{
        background: '#ffffff',
        padding: '2rem',
        borderRadius: '20px',
        border: '1px solid rgba(20, 49, 86, 0.08)',
        boxShadow: '0 8px 24px rgba(15, 40, 80, 0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.65rem', flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: 'var(--accent-foreground, #027A9B)',
            background: 'var(--accent, #e0f2fe)',
            padding: '0.25rem 0.65rem',
            borderRadius: '999px',
          }}
        >
          Interactive Simulation
        </span>
        {isAdmin && (
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: '#0f172a',
              background: '#f1f5f9',
              padding: '0.25rem 0.65rem',
              borderRadius: '999px',
            }}
          >
            Admin Preview
          </span>
        )}
      </div>
      <h2 style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '1.5rem', fontWeight: 700, color: '#0f172a' }}>
        The Canteen Challenge
      </h2>
      {isAdmin && (
        <p style={{ margin: '0 0 0.4rem', color: 'var(--muted-foreground, #475569)', fontSize: '0.92rem' }}>
          Choose any playable day. Preview saves are separate from student progress.
        </p>
      )}
      <p style={{ margin: '0 0 1.35rem', color: 'var(--muted-foreground, #475569)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '680px' }}>
        A 30-day product management simulation set in a college canteen. Complete daily missions to map how the system really works, uncover hidden bottlenecks, and design and test your own solution.
      </p>
      <button
        type="button"
        style={button}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => { setError(''); setExiting(false); setConnecting(true); setPlaying(true); }}
      >
        <span aria-hidden="true">▶</span>
        <span>Start Game</span>
      </button>
      {!playing && error && (
        <p role="alert" style={{ marginTop: '1rem', color: '#dc2626', fontSize: '0.875rem', fontWeight: 500 }}>
          {error}
        </p>
      )}
      <dialog ref={dialog} aria-label="The Product Game" onCancel={exit}
        style={{ margin: 0, padding: 0, border: 0, width: '100%', maxWidth: 'none',
          height: '100%', maxHeight: 'none', display: playing ? 'flex' : 'none', flexDirection: 'column', background: '#101715' }}>
        <header style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, color: 'white', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.9rem', fontWeight: 600 }}>
            {isAdmin && 'Admin preview · '}{displayPlayerName}
          </span>
          {error && <span role="alert" style={{ color: '#fca5a5', fontSize: '0.85rem' }}>{error}</span>}
          <button
            type="button"
            style={{ ...button, padding: '0.55rem 1.05rem', borderRadius: '10px', fontSize: '0.85rem', boxShadow: 'none' }}
            disabled={exiting}
            onClick={exit}
          >
            {exiting ? 'Checking save…' : 'Exit to course'}
          </button>
        </header>
        {connecting && (
          <div role="status" style={{ flex: 1, display: 'grid', placeItems: 'center', color: '#a8d7b2' }}>
            {error ? (
              <button type="button" style={button} onClick={() => { setError(''); setRetryAt(Date.now()); }}>
                Retry connection
              </button>
            ) : retryAt ? 'Reopening the game…' : 'Opening the game and loading your progress…'}
          </div>
        )}
        <iframe key={user.userId + '-' + frameId + '-' + retryAt} title="The Product Game"
          src={retryAt ? GAME_ORIGIN + '/?pilot=' + PILOT + '&retry=' + retryAt : GAME_URL} ref={frame} referrerPolicy="no-referrer"
          style={{ border: 0, width: '100%', flex: connecting ? 0 : 1, minHeight: 0 }} />
      </dialog>
    </section>
  );
}
