const { createHash } = require('node:crypto');
const { setTimeout: wait } = require('node:timers/promises');

const GAME_BATCH = 'course-game-pilot';
const TABLE = 'product-game-dev';
const DAY = 86400000;

// Ankit's cohort rules. A later personal unlock never moves the due date.
// Only completion timestamps count. The in-game XP amount is independent.
function gamePoints(ledger, start) {
  const days = new Map();
  for (const { missionId, at } of ledger || []) {
    const day = /^m(0[1-9]|[12]\d|30)$/.exec(missionId)?.[1];
    const elapsed = Math.floor((Date.parse(at) - start) / DAY);
    if (!day || !Number.isFinite(elapsed) || elapsed < Number(day) - 1) continue;
    const late = elapsed - (Number(day) - 1);
    const points = late === 0 ? 100 : late === 1 ? 90 : late <= 3 ? 80 : 70;
    days.set(day, Math.max(days.get(day) || 0, points));
  }
  return [...days.values()].reduce((sum, value) => sum + value, 0);
}

async function gameLeaderboard({ issuer, students, currentUserId, read }) {
  if (!issuer) throw Error('Missing Cognito issuer');
  const roster = new Map();
  for (const student of students) {
    const hash = createHash('sha256').update(issuer + '#' + student.userId).digest('hex');
    roster.set('LMS#' + GAME_BATCH + '#' + hash, student);
  }
  const calendar = 'BATCH#' + GAME_BATCH;
  const keys = [{ pk: calendar, sk: 'CALENDAR' }, ...Array.from(roster.keys(), pk => ({ pk, sk: 'CURRENT' }))];
  const records = new Map();
  for (let i = 0; i < keys.length; i += 100) {
    let request = { [TABLE]: {
      Keys: keys.slice(i, i + 100), ConsistentRead: true,
      ProjectionExpression: 'pk, sk, startDate, #tz, #state.#ledger',
      ExpressionAttributeNames: { '#state': 'state', '#tz': 'timeZone', '#ledger': 'ledger' },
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
  const config = records.get(calendar);
  const start = Date.parse(config?.startDate + 'T00:00:00+05:30');
  if (config?.timeZone !== 'Asia/Kolkata' || !Number.isFinite(start)) throw Error('Invalid game calendar');
  return Array.from(roster, ([pk, { userId, displayName }]) => {
    const score = gamePoints(records.get(pk)?.state?.ledger, start);
    return { userId, displayName, score, totalPoints: score, isCurrentUser: userId === currentUserId, gamePoints: score };
  }).sort((a, b) => b.score - a.score || a.displayName.localeCompare(b.displayName) || a.userId.localeCompare(b.userId))
    .map((entry, i) => ({ ...entry, rank: i + 1 }));
}

module.exports = { GAME_BATCH, gamePoints, gameLeaderboard };
