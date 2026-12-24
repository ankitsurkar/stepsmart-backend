// A display copy for this tab and sign-in only. Never use it to grant access.
const key = 'stepsmart.gameStandings.v1';
const maxAge = 5 * 60 * 1000;

export function clearStandings() {
  try { sessionStorage.removeItem(key); } catch { /* storage disabled */ }
}

export function validStandings(rows) {
  return Array.isArray(rows) && rows.every(row =>
    typeof row?.userId === 'string' && typeof row.displayName === 'string' &&
    Number.isFinite(row.gamePoints) && Number.isInteger(row.rank) && row.rank > 0);
}

export function readStandings(owner) {
  if (!owner) return;
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    const age = Date.now() - saved?.at;
    if (saved?.owner === owner && age >= 0 && age < maxAge && validStandings(saved.rows)) {
      return saved;
    }
  } catch { /* invalid or unavailable storage */ }
}

export function saveStandings(owner, rows, at = Date.now(), gameProgress = null) {
  if (!owner) return;
  const display = rows.map(({ userId, displayName, rank, gamePoints, isCurrentUser }) =>
    ({ userId, displayName, rank, gamePoints, isCurrentUser }));
  try {
    sessionStorage.setItem(key, JSON.stringify({ owner, rows: display, at, gameProgress }));
  } catch { /* keep in-memory results */ }
}
