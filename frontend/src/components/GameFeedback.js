import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { PRODUCT_GAME_API, sendGameRequest } from './gameRequest';
import './GameFeedback.css';

const questions = [
  'What have you liked most about the Product Game so far?',
  'What, if anything, made it difficult for you to progress?',
  'If you could change one thing about the game, what would it be and why?',
];
const dateFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short',
});
const date = value => value ? dateFormat.format(new Date(value)) + ' IST' : 'Unavailable';
const day = value => value ? 'Day ' + value : 'None';

function Response({ entry }) {
  const { student, submittedAt, answers, progress } = entry;
  return (
    <article>
      <div className="gf-row">
        <div>
          <h3>{student.name || 'Player ' + student.player}</h3>
          <span>{student.email || 'Player ' + student.player}</span>
        </div>
        <span>Submitted {date(submittedAt)}</span>
      </div>
      <dl>
        <div><dt>Last started</dt><dd>{day(progress.lastMissionStarted)}</dd></div>
        <div><dt>Last completed</dt><dd>{day(progress.lastMissionCompleted)}</dd></div>
        <div><dt>Missions completed</dt><dd>{progress.missionsCompleted}</dd></div>
        <div><dt>Current mission and room</dt><dd>{day(progress.currentMission)} · Room {progress.currentRoom} · {progress.roomName}</dd></div>
        <div><dt>{progress.estimatedActivity ? 'Last recorded activity (estimate)' : 'Last activity'}</dt><dd>{date(progress.lastActivity)}</dd></div>
      </dl>
      {questions.map((question, index) => (
        <div key={question} className="gf-answer"><strong>{question}</strong><p>{answers[index]}</p></div>
      ))}
    </article>
  );
}

export default function GameFeedback() {
  const { user, isAdmin } = useAuth();
  const userId = user?.userId;
  const [page, setPage] = useState({});
  const [entries, setEntries] = useState([]);
  const [total, setTotal] = useState(null);
  const [next, setNext] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!userId || !isAdmin) return;
    let active = true;
    const controller = new AbortController();
    setLoading(true);
    setError(false);
    sendGameRequest(PRODUCT_GAME_API, userId, {
      path: '/admin/week1-feedback', run: 'preview', body: page,
    }, controller).then(({ status, result }) => {
      if (!active) return;
      if (status !== 200 || !Array.isArray(result?.responses)) {
        setError(true);
      } else {
        setTotal(result.total);
        setNext(result.next);
        setEntries(prev => page.before ? [...prev, ...result.responses] : result.responses);
      }
      setLoading(false);
    });
    return () => { active = false; controller.abort(); };
  }, [userId, isAdmin, page]);

  if (!isAdmin || !userId) return null;
  return (
    <section className="game-feedback">
      <div className="gf-row">
        <div>
          <h2>Product Game feedback</h2>
          <span>Week 1 · All Product Game students · Progress at submission</span>
        </div>
        <button disabled={loading} onClick={() => setPage({})}>Refresh</button>
      </div>
      {total !== null && <p>Showing {entries.length} of {total} {total === 1 ? 'response' : 'responses'}</p>}
      {entries.map(entry => <Response key={entry.id} entry={entry} />)}
      {loading && <p role="status">Loading feedback…</p>}
      {error && <p role="alert">Couldn’t load feedback. <button onClick={() => setPage({ ...page })}>Try again</button></p>}
      {!loading && !error && total === 0 && <article>No students have submitted feedback yet.</article>}
      {!loading && !error && next && <button onClick={() => setPage({ before: next })}>Load older responses</button>}
    </section>
  );
}
