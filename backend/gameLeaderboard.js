const { createHash, randomUUID } = require('node:crypto');
const { setTimeout: wait } = require('node:timers/promises');

const GAME_BATCH = 'course-game-pilot';
const TABLE = 'product-game-dev';
const DAY = 86400000;

// Ankit's cohort rules. A later personal unlock never moves the due date.
// Only completion timestamps count. The in-game XP amount is independent.
function dailyPoints(ledger, start) {
  const days = new Map();
  for (const { missionId, at } of ledger || []) {
    const day = /^m(0[1-9]|[12]\d|30)$/.exec(missionId)?.[1];
    const elapsed = Math.floor((Date.parse(at) - start) / DAY);
    if (!day || !Number.isFinite(elapsed) || elapsed < Number(day) - 1) continue;
    const late = elapsed - (Number(day) - 1);
    const points = late === 0 ? 100 : late === 1 ? 90 : late <= 2 ? 80 : 70;
    days.set(day, Math.max(days.get(day) || 0, points));
  }
  return Object.fromEntries(days);
}

function gamePoints(ledger, start) {
  return Object.values(dailyPoints(ledger, start)).reduce((sum, value) => sum + value, 0);
}

async function scoreRows({ issuer, students, currentUserId, read }) {
  if (!issuer) throw Error('Missing Cognito issuer');
  const roster = new Map();
  for (const student of students) {
    const hash = createHash('sha256').update(issuer + '#' + student.userId).digest('hex');
    roster.set('LMS#' + GAME_BATCH + '#' + hash, student);
  }
  const calendar = 'BATCH#' + GAME_BATCH;
  const records = new Map();
  async function batch(keys, projection, names) {
    for (let i = 0; i < keys.length; i += 100) {
      let request = { [TABLE]: {
        Keys: keys.slice(i, i + 100), ConsistentRead: true,
        ProjectionExpression: projection,
        ExpressionAttributeNames: names,
      } };
      for (let attempt = 0; ; attempt++) {
        const result = await read(request);
        for (const row of result.Responses[TABLE]) records.set(row.pk, row);
        request = result.UnprocessedKeys;
        if (!request?.[TABLE]?.Keys?.length) break;
        if (attempt >= 3) throw Error('Incomplete game leaderboard read');
        await wait(50 * 2 ** attempt);
      }
    }
  }
  await batch([{ pk: calendar, sk: 'CALENDAR' }, ...Array.from(roster.keys(), pk => ({ pk, sk: 'SCORE' }))],
    'pk, sk, startDate, #tz, #total, #days', { '#days': 'days', '#tz': 'timeZone', '#total': 'total' });
  const config = records.get(calendar);
  const start = Date.parse(config?.startDate + 'T00:00:00+05:30');
  if (config?.timeZone !== 'Asia/Kolkata' || !Number.isFinite(start)) throw Error('Invalid game calendar');
  // Older players migrate on their next save. A calendar change also
  // invalidates totals until that player's next write.
  const legacy = [];
  for (const pk of roster.keys()) {
    const row = records.get(pk);
    if (row?.startDate !== config.startDate || !Number.isSafeInteger(row.total) || row.total < 0 || !row.days) {
      records.delete(pk);
      legacy.push({ pk, sk: 'CURRENT' });
    }
  }
  await batch(legacy, 'pk, sk, #state.#ledger, #state.gameScore', { '#state': 'state', '#ledger': 'ledger' });
  return Array.from(roster, ([pk, { userId, displayName }]) => {
    const row = records.get(pk);
    const summary = row?.state?.gameScore;
    const days = row?.days ?? dailyPoints(row?.state?.ledger, start);
    const legacyTotal = summary?.startDate === config.startDate && Number.isSafeInteger(summary.total) &&
      summary.total >= 0 ? summary.total : null;
    const score = row?.total ?? legacyTotal ?? Object.values(days).reduce((sum, points) => sum + points, 0);
    return { userId, displayName, days, score, totalPoints: score, isCurrentUser: userId === currentUserId, gamePoints: score };
  });
}

async function gameLeaderboard(options) {
  return rankRows(await scoreRows(options));
}

// Only enrollment IDs are needed to fetch scores. Resolve display names in
// parallel, then use them for deterministic tie-breaking before publishing.
async function buildColdStandings({ issuer, loadIds, loadProfiles, nameFor, read }) {
  const [profiles, rows] = await Promise.all([
    loadProfiles(),
    loadIds().then(ids => scoreRows({
      issuer, read, students: Array.from(ids, userId => ({ userId })),
    })),
  ]);
  for (const row of rows) row.displayName = nameFor(profiles.get(row.userId), row.userId);
  return rankRows(rows);
}

function compareRows(a, b) {
  return b.score - a.score || a.displayName.localeCompare(b.displayName) || a.userId.localeCompare(b.userId);
}
function rankRows(rows) {
  return rows.sort(compareRows).map((entry, i) => ({ ...entry, rank: i + 1 }));
}

// The persisted rows are already ranked. Only the interval crossed by the
// changed student needs new ranks. Never mutate a warm snapshot in place.
function replaceScore(rows, index, { isCurrentUser, ...student }) {
  const next = rows.slice();
  next.splice(index, 1);
  let low = 0, high = next.length;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (compareRows(next[mid], student) < 0) low = mid + 1;
    else high = mid;
  }
  next.splice(low, 0, student);
  for (let i = Math.min(index, low); i <= Math.max(index, low); i++) {
    next[i] = { ...next[i], rank: i + 1 };
  }
  return next;
}

// Only the game cohort uses this snapshot. Personalize a copy after the caller
// has passed the normal enrollment check. Never cache a rejected rebuild.
const BOARD_TTL = 30_000;
// Only callers without a local display copy need this fast path. The client
// requests a normal refresh separately so the first response never waits on
// a roster scan when a recent persisted board is available.
async function dashboardStandings(userId, ops, getStandings) {
  const result = await loadDashboardStandings(userId, ops, getStandings);
  if (!ops.compact) return result;
  return {
    ...result,
    leaderboard: result.leaderboard.map(({ userId, displayName, rank, gamePoints, isCurrentUser }) =>
      ({ userId, displayName, rank, gamePoints, isCurrentUser })),
  };
}

async function gameProgressSummary({ issuer, userId, read, now = new Date() }) {
  const hash = createHash('sha256').update(issuer + '#' + userId).digest('hex');
  const pk = 'LMS#' + GAME_BATCH + '#' + hash;
  const calendarPk = 'BATCH#' + GAME_BATCH;
  const result = await read({ [TABLE]: {
    Keys: [{ pk: calendarPk, sk: 'CALENDAR' }, { pk, sk: 'CURRENT' }],
    ConsistentRead: true,
    ProjectionExpression: 'pk, sk, startDate, #timeZone, #state.#missions, #state.#score, #state.#calendar, #state.#ledger',
    ExpressionAttributeNames: { '#timeZone': 'timeZone', '#state': 'state', '#missions': 'missions', '#score': 'gameScore', '#calendar': 'calendar', '#ledger': 'ledger' },
  } });
  const rows = result.Responses?.[TABLE] || [];
  const calendarRow = rows.find(row => row.pk === calendarPk && row.sk === 'CALENDAR');
  const currentRow = rows.find(row => row.pk === pk && row.sk === 'CURRENT') || (rows.length === 1 && !rows[0].startDate ? rows[0] : null);
  const state = currentRow?.state || {};
  const missions = state.missions || {};
  const scoreDays = state.gameScore?.days || {};
  const ledger = Array.isArray(state.ledger) ? state.ledger : [];
  const dayNumber = missionId => Number(/^m(0[1-9]|[12]\d|30)$/.exec(missionId)?.[1] || 0);
  const completed = new Set();
  const completedDateSet = new Set();
  const dayDates = new Map();
  const toIstDate = (value) => {
    const ms = typeof value === 'number' ? value : Date.parse(value);
    return Number.isFinite(ms) ? new Date(ms + 19800000).toISOString().slice(0, 10) : null;
  };
  const shiftDateKey = (dateKey, deltaDays) => {
    const [year, month, dayNum] = dateKey.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, dayNum + deltaDays)).toISOString().slice(0, 10);
  };

  Object.entries(missions).forEach(([missionId, mission]) => {
    const day = dayNumber(missionId);
    if (day >= 1 && day <= 30 && (mission?.completedAt || scoreDays[String(day).padStart(2, '0')])) {
      completed.add(day);
      const dateStr = toIstDate(mission?.completedAt);
      if (dateStr) {
        completedDateSet.add(dateStr);
        dayDates.set(day, dateStr);
      }
    }
  });
  for (const entry of ledger) {
    const day = dayNumber(entry?.missionId);
    if (day >= 1 && day <= 30) {
      completed.add(day);
      if (!dayDates.has(day)) {
        const dateStr = toIstDate(entry?.at);
        if (dateStr) {
          completedDateSet.add(dateStr);
          dayDates.set(day, dateStr);
        }
      }
    }
  }
  Object.keys(scoreDays).forEach(dayKey => {
    const day = Number(dayKey);
    if (day >= 1 && day <= 30 && scoreDays[dayKey]) {
      completed.add(day);
      if (!dayDates.has(day)) {
        const roomTimes = Object.values(missions['m' + String(day).padStart(2, '0')]?.roomCompletedAt || {})
          .map(v => (typeof v === 'number' ? v : Date.parse(v)))
          .filter(Number.isFinite);
        if (roomTimes.length > 0) {
          const dateStr = toIstDate(Math.max(...roomTimes));
          if (dateStr) {
            completedDateSet.add(dateStr);
            dayDates.set(day, dateStr);
          }
        }
      }
    }
  });

  const startMs = calendarRow?.timeZone === 'Asia/Kolkata'
    ? Date.parse(calendarRow.startDate + 'T00:00:00+05:30')
    : NaN;
  const calendarReleased = Number.isFinite(startMs)
    ? Math.max(0, Math.min(30, Math.floor((now.getTime() - startMs) / DAY) + 1))
    : Math.max(0, Math.min(30, Number(state.calendar?.released) || 0));
  const highestUnlocked = Object.entries(missions).reduce((max, [missionId, mission]) => {
    const day = dayNumber(missionId);
    return day && (mission?.unlockedAt || completed.has(day)) ? Math.max(max, day) : max;
  }, 0);
  const limit = Math.max(1, calendarReleased || highestUnlocked || 1);

  // Match Engine.currentMission(): the first released, unfinished day is where the student starts/resumes.
  let day = limit;
  for (let d = 1; d <= limit; d++) {
    if (!completed.has(d)) { day = d; break; }
  }
  const dayKey = String(day).padStart(2, '0');
  const mission = missions['m' + dayKey] || {};
  const isComplete = completed.has(day);
  const roomsCompleted = Math.max(
    Array.isArray(mission.completed) ? mission.completed.length : 0,
    Object.keys(mission.roomCompletedAt || {}).length,
  );
  const explicitTotalRooms = Number(mission.totalRooms) || (Array.isArray(mission.rooms) ? mission.rooms.length : 0);
  const totalRooms = explicitTotalRooms > 0
    ? explicitTotalRooms
    : (isComplete && roomsCompleted > 0 ? roomsCompleted : 8);
  const missionProgress = isComplete
    ? 100
    : Math.min(100, Math.max(0, Math.round((roomsCompleted / totalRooms) * 100)));
  const hasProgress = roomsCompleted > 0 ||
    (Array.isArray(mission.time) && mission.time.length > 0) ||
    !!mission.introPlayedAt || !!mission.revealedAt || !!mission.goalRevealedAt;
  const status = isComplete ? 'completed' : hasProgress ? 'resume' : 'start';
  const resumeRoom = status === 'resume' ? roomsCompleted + 1 : null;

  const todayKey = toIstDate(now.getTime());
  const validDates = new Set(
    Array.from(completedDateSet).filter(d => !todayKey || d <= todayKey)
  );
  const yesterdayKey = todayKey ? shiftDateKey(todayKey, -1) : null;
  let streak = 0;
  let cursor = todayKey && validDates.has(todayKey)
    ? todayKey
    : (yesterdayKey && validDates.has(yesterdayKey) ? yesterdayKey : null);
  while (cursor && validDates.has(cursor)) {
    streak++;
    cursor = shiftDateKey(cursor, -1);
  }

  const sortedDates = Array.from(validDates).sort();
  let longestStreak = 0;
  let run = 0;
  let prevDate = null;
  for (const dateKey of sortedDates) {
    run = prevDate && shiftDateKey(prevDate, 1) === dateKey ? run + 1 : 1;
    if (run > longestStreak) longestStreak = run;
    prevDate = dateKey;
  }

  const summary = state.gameScore;
  const computedDays = Number.isFinite(startMs) ? dailyPoints(ledger, startMs) : null;
  const summaryTotal = calendarRow?.startDate && summary?.startDate === calendarRow.startDate &&
    Number.isSafeInteger(summary.total) && summary.total >= 0 ? summary.total : null;
  const gamePointsValue = summaryTotal ?? (
    computedDays && Object.keys(computedDays).length > 0
      ? Object.values(computedDays).reduce((sum, points) => sum + points, 0)
      : Object.values(scoreDays).reduce((sum, points) => sum + (Number.isFinite(points) ? points : 0), 0)
  );

  return {
    completedDays: completed.size,
    currentDay: day,
    roomsCompleted,
    totalRooms,
    missionProgress,
    resumeRoom,
    streak,
    longestStreak,
    completedDates: Array.from(completedDateSet).sort(),
    status,
    gamePoints: gamePointsValue,
  };
}

async function loadDashboardStandings(userId, ops, getStandings) {
  if (ops.preferCached && !ops.force) {
    const saved = await ops.read();
    const age = Date.now() - saved?.updatedAt;
    if (Array.isArray(saved?.rows) && age >= 0 && age < 300000) {
      return {
        leaderboard: saved.rows.map(row => ({ ...row, isCurrentUser: row.userId === userId })),
        boardUpdatedAt: saved.updatedAt,
        refreshNeeded: age >= BOARD_TTL,
      };
    }
    // Reuse the first read on a miss. Conflict retries must read again.
    const read = ops.read;
    let first = true;
    ops = { ...ops, read: async () => {
      if (!first) return read();
      first = false;
      return saved;
    } };
  }
  return { leaderboard: await getStandings(userId, ops) };
}

function createStandingsCache() {
  let snapshot;
  const pending = new Map();
  const valid = row => Array.isArray(row?.rows) && row.updatedAt <= Date.now() &&
    Date.now() - row.updatedAt < BOARD_TTL;

  async function refresh(ops, userId) {
    for (let attempt = 0; ; attempt++) {
      const saved = await ops.read();
      const now = Date.now();
      const fresh = valid(saved);
      const rosterFresh = Number.isFinite(saved?.rosterAt) && saved.rosterAt <= now && now - saved.rosterAt < 60000;
      if (fresh && rosterFresh && !ops.force && !ops.rebuild) return saved;
      const index = fresh && ops.force && !ops.rebuild
        ? saved.rows.findIndex(row => row.userId === userId) : -1;
      let result;
      if (index >= 0) {
        const [mine] = await ops.build([saved.rows[index]]);
        if (mine?.userId !== userId) throw Error('Unexpected game score owner');
        result = { updatedAt: saved.updatedAt, rosterAt: saved.rosterAt,
          rows: replaceScore(saved.rows, index, mine) };
      } else {
        const reuse = !ops.rebuild && !ops.force && Array.isArray(saved?.rows) && rosterFresh;
        const rows = (await ops.build(reuse ? saved.rows : null))
          .map(({ isCurrentUser, ...entry }) => entry);
        result = { updatedAt: now, rosterAt: reuse ? saved.rosterAt : now, rows };
      }
      // Two writes can start in the same millisecond. Compare the exact
      // snapshot we read and reapply the reward if another writer wins.
      result.revision = randomUUID();
      try {
        await ops.write(result, saved);
        return result;
      } catch (error) {
        if (error.name !== 'ConditionalCheckFailedException' || attempt >= 2) throw error;
        await wait(20 * 2 ** attempt * (1 + Math.random()));
      }
    }
  }
  return async (userId, ops) => {
    if (ops.force || ops.rebuild || !valid(snapshot)) {
      const key = ops.rebuild ? 'rebuild' : ops.force ? 'reward:' + userId : 'read';
      if (!pending.has(key)) {
        const baseline = snapshot;
        const task = refresh(ops, userId).then(result => {
          if (snapshot === baseline || ops.force || ops.rebuild) snapshot = result;
          return result;
        }).finally(() => pending.delete(key));
        pending.set(key, task);
      }
      const result = await pending.get(key);
      return result.rows.map(row => ({ ...row, isCurrentUser: row.userId === userId }));
    }
    return snapshot.rows.map(row => ({ ...row, isCurrentUser: row.userId === userId }));
  };
}

module.exports = { GAME_BATCH, gamePoints, gameLeaderboard, createStandingsCache, dashboardStandings, gameProgressSummary, buildColdStandings };
