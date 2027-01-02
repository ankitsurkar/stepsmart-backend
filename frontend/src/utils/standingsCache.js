// A display copy for this tab and sign-in only. Never use it to grant access.
const key = 'stepsmart.gameStandings.v1';
const maxAge = 5 * 60 * 1000;

// A saved checkpoint may be followed immediately by a hard reload. Keep the
// invalidation in this tab until a fresh progress read for this account succeeds.
const pendingKey = key + '.pending';
export function invalidateProgress(owner) {
  clearStandings();
  try { if (owner) sessionStorage.setItem(pendingKey, owner); } catch { /* storage disabled */ }
}
export function progressPending(owner) {
  try { return !!owner && sessionStorage.getItem(pendingKey) === owner; } catch { return false; }
}

export function clearStandings() {
  try { sessionStorage.removeItem(key); sessionStorage.removeItem(pendingKey); } catch { /* storage disabled */ }
}

export function validStandings(rows) {
  return Array.isArray(rows) && rows.every(row =>
    typeof row?.userId === 'string' && typeof row.displayName === 'string' &&
    Number.isFinite(row.gamePoints) && Number.isInteger(row.rank) && row.rank > 0);
}

export function readStandings(owner) {
  if (!owner || progressPending(owner)) return;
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
    if (gameProgress && progressPending(owner)) sessionStorage.removeItem(pendingKey);
    sessionStorage.setItem(key, JSON.stringify({ owner, rows: display, at, gameProgress }));
  } catch { /* keep in-memory results */ }
}
