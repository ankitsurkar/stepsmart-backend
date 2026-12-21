import React, { useEffect, useRef, useState } from 'react';

import { fetchAuthSession } from 'aws-amplify/auth';
import { useAuth } from '../context/AuthContext';

export const GAME_BATCH = 'course-game-pilot';
const GAME_ORIGIN = 'https://preview.d3dlv0xp5yp67p.amplifyapp.com';
const GAME_URL = GAME_ORIGIN + '/?preload=1&pilot=' + (window.location.hostname === 'stepsmart.net' ? 'apex' : 'www');
const API = 'https://hm9hgj1b5b.execute-api.eu-north-1.amazonaws.com/pilot';

export default function ProductGame() {
  const { user, isAdmin } = useAuth();
  const frame = useRef(null);
  const [exiting, setExiting] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [connecting, setConnecting] = useState(false);

  const [frameId, setFrameId] = useState(0);

  // On exit discard the active document, its identity and its save lock.
  // The replacement warms static files only while Courses is mounted.
  function closeGame() {
    setPlaying(false);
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
    const controller = new AbortController();
    const startup = setTimeout(() => setError('Game unavailable. Exit and try again.'), 15000);
    function accountChanged() {
      closeGame();
      setError('Your session changed. Refresh StepSmart before playing again.');
    }
    function storage(event) {
      if (!event.key || event.key.endsWith('.LastAuthUser')) accountChanged();
    }
    async function gameApi(path, body, run) {
      try {
        const session = await fetchAuthSession();
        if (!active) return;
        const token = session.tokens?.idToken;
        if (!token || token.payload.sub !== user.userId) return accountChanged();
        const response = await fetch(API, {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + token.toString(), 'Content-Type': 'application/json' },
          body: JSON.stringify({ path, body, run }),
          signal: controller.signal,
          redirect: 'error',
        });
        return { status: response.status, result: await response.json() };
      } catch {
        return { status: 503 };
      }
    }

    // Overlap the first authenticated read with the iframe download. Consume
    // it once, within this launch only. Reconnects and retries read fresh state.
    const started = performance.now();
    let initial = gameApi('/state');
    function startFrame() {
      frame.current.contentWindow.postMessage({ type: 'pilot-start' }, GAME_ORIGIN);
    }
    async function request(event) {
      if (event.origin !== GAME_ORIGIN || event.source !== frame.current?.contentWindow) return;
      // A quick click can precede the frame's message listener.
      if (event.data?.type === 'pilot-ready') return startFrame();
      if (event.data?.type !== 'pilot-request' || !event.ports[0]) return;
      clearTimeout(startup);
      setConnecting(false);
      setError('');
      const port = event.ports[0];
      const { path, body, run } = event.data;
      const firstRead = path === '/state' && body === undefined && run === undefined &&
        performance.now() - started < 15000;
      const pending = firstRead && initial;
      initial = null;
      try {
        const reply = await (pending || gameApi(path, body, run));
        if (active && reply) port.postMessage(reply);
      } finally {
        port.close();
      }
    }
    window.addEventListener('storage', storage);
    window.addEventListener('message', request);
    startFrame();
    modal.showModal();
    return () => {
      active = false;
      clearTimeout(startup);
      controller.abort();
      window.removeEventListener('storage', storage);
      window.removeEventListener('message', request);
      document.body.style.overflow = previous;
      modal.close();
    };
  }, [playing, user.userId]);

  function exit(event) {
    event.preventDefault();
    if (exiting) return;
    // Before the first request there is no playable state or unsaved edit.
    if (connecting) {
      closeGame();
      return;
    }
    setExiting(true);
    const { port1, port2 } = new MessageChannel();
    const timer = setTimeout(() => finish('unsafe'), 8000);
    function finish(status) {
      clearTimeout(timer);
      const warning = status === 'pending'
        ? 'Changes are saved on this device only. Reopen here to sync before switching devices. Exit now?'
        : 'Saving could not be confirmed. Recent changes may be lost. Exit anyway?';
      if (status === 'ready' || window.confirm(warning)) {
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
    background: '#ffda60', color: '#152539', fontWeight: 800, fontSize: '1rem',
    border: '2px solid #152539', borderRadius: 10, padding: '10px 20px', cursor: 'pointer',
  };

  return (
    <section style={{ background: '#fff', padding: '2rem', borderRadius: 16 }}>
      <h2 style={{ marginTop: 0 }}>The Canteen Challenge</h2>
      {isAdmin && <p>Admin preview · Choose any playable day. Preview saves are separate from student progress.</p>}
      <p>Start online. Changes save on this device first. Wait for sync before switching devices.</p>
      <button type="button" style={button} onClick={() => { setError(''); setExiting(false); setConnecting(true); setPlaying(true); }}>Start Game</button>
      {!playing && error && <p role="alert">{error}</p>}
      <dialog ref={dialog} aria-label="The Product Game" onCancel={exit}
        style={{ margin: 0, padding: 0, border: 0, width: '100%', maxWidth: 'none',
          height: '100%', maxHeight: 'none', display: playing ? 'flex' : 'none', flexDirection: 'column', background: '#101715' }}>
        <header style={{ padding: 8, display: 'flex', alignItems: 'center', gap: 8, color: 'white' }}>
          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {isAdmin && 'Admin preview · '}{user.profileName || user.email || user.username}
          </span>
          {error && <span role="alert">{error}</span>}
          <button type="button" style={button} disabled={exiting} onClick={exit}>
            {exiting ? 'Checking save…' : 'Exit to course'}
          </button>
        </header>
        {connecting && !error && (
          <div role="status" style={{ flex: 1, display: 'grid', placeItems: 'center', color: '#a8d7b2' }}>
            Opening the game and loading your progress…
          </div>
        )}
        <iframe key={user.userId + '-' + frameId} title="The Product Game" src={GAME_URL} ref={frame} referrerPolicy="no-referrer"
          style={{ border: 0, width: '100%', flex: connecting ? 0 : 1, minHeight: 0 }} />
      </dialog>
    </section>
  );
}
