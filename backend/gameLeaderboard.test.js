const test = require('node:test');
const assert = require('node:assert/strict');
const { GAME_BATCH, gamePoints, gameLeaderboard } = require('./gameLeaderboard');

const start = Date.parse('2026-12-21T00:00:00+05:30');
const calendar = { pk: 'BATCH#' + GAME_BATCH, sk: 'CALENDAR', startDate: '2026-12-21', timeZone: 'Asia/Kolkata' };
const award = (missionId, at) => ({ missionId, at, xp: 999 });
for (const [date, expected] of [
  ['21T18:29:59.999Z', 100], ['21T18:30:00Z', 90], ['22T18:30:00Z', 80],
  ['23T18:30:00Z', 80], ['24T18:30:00Z', 70],
]) {
  test('Day 1 at ' + date + ' scores ' + expected, () => {
    assert.equal(gamePoints([award('m01', '2026-12-' + date)], start), expected);
  });
}

test('catch-up uses each release date once and ignores XP, early and invalid awards', () => {
  const at = '2026-12-23T10:10:00Z';
  const ledger = ['m01', 'm02', 'm02', 'm03', 'm04', 'other'].map(id => Object.freeze(award(id, at)));
  assert.equal(gamePoints(Object.freeze(ledger), start), 270);
  assert.equal(gamePoints([], start), 0);
});

const table = 'product-game-dev';
const args = {
  issuer: 'https://example.test/pool', currentUserId: 'a',
  students: [{ userId: 'a', displayName: 'A' }, { userId: 'b', displayName: 'B' }],
};
test('rank only enrolled game players and retry unprocessed keys', async () => {
  let reads = 0;
  const rows = await gameLeaderboard({ ...args, read: async request => {
    const spec = request[table];
    assert.equal(spec.ConsistentRead, true);
    if (++reads === 1) {
      const [, a, b] = spec.Keys;
      assert.match(a.pk, /^LMS#course-game-pilot#[a-f0-9]{64}$/);
      assert.notEqual(a.pk, b.pk);
      return { Responses: { [table]: [calendar] }, UnprocessedKeys: { [table]: { ...spec, Keys: [b] } } };
    }
    if (reads === 2) {
      assert.equal(spec.Keys.length, 1);
      assert.equal(spec.Keys[0].sk, 'SCORE');
      return { Responses: { [table]: [{ ...spec.Keys[0], total: 100, startDate: calendar.startDate }] } };
    }
    assert.equal(spec.Keys.length, 1);
    assert.equal(spec.Keys[0].sk, 'CURRENT');
    return { Responses: { [table]: [] } };
  } });
  assert.deepEqual(rows.map(r => [r.userId, r.rank, r.totalPoints, r.isCurrentUser]), [['b', 1, 100, false], ['a', 2, 0, true]]);
});
test('missing calendar cannot silently produce fake zero standings', async () => {
  await assert.rejects(gameLeaderboard({ ...args, read: async () => ({ Responses: { [table]: [] } }) }), /calendar/);
});

test('cache shares reads, personalizes each response and expires or refreshes', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: start });
  const cached = require('./gameLeaderboard').standingsCache();
  let calls = 0;
  const load = async () => { calls++; return args.students; };
  const [a, b] = await Promise.all(['a', 'b'].map(id => cached(args.issuer, id, load)));
  assert.equal(calls, 1);
  assert.equal(a[0].isCurrentUser, true);
  assert.equal(b[0].isCurrentUser, false);
  t.mock.timers.tick(30000);
  await cached(args.issuer, 'a', load);
  await cached(args.issuer, 'a', load, true);
  assert.equal(calls, 3);
});

test('outdated scores fall back to ledger under the current calendar', async () => {
  const rows = await gameLeaderboard({ ...args, read: async request => {
    const keys = request[table].Keys;
    const items = keys.map(key => key.sk === 'CALENDAR' ? calendar :
      key.sk === 'SCORE' ? { ...key, total: 50, startDate: '2026-12-01' } :
      { ...key, state: { ledger: [award('m01', '2026-12-21T09:00:00Z')] } });
    return { Responses: { [table]: items } };
  } });
  assert.deepEqual(rows.map(r => r.totalPoints), [100, 100]);
});

test('a migrated roster needs only one batch and no ledgers', async () => {
  let calls = 0;
  const rows = await gameLeaderboard({ ...args, read: async request => {
    calls++;
    const { Keys, ProjectionExpression } = request[table];
    assert.deepEqual(Keys.map(key => key.sk), ['CALENDAR', 'SCORE', 'SCORE']);
    assert.doesNotMatch(ProjectionExpression, /ledger/);
    return { Responses: { [table]: [calendar, ...Keys.slice(1).map((key, index) => ({
      ...key, startDate: calendar.startDate, total: index * 90,
    }))] } };
  } });
  assert.equal(calls, 1);
  assert.deepEqual(rows.map(row => row.totalPoints), [90, 0]);
});

test('failed reads are evicted immediately', async () => {
  const cached = require('./gameLeaderboard').standingsCache();
  await assert.rejects(cached(args.issuer, 'a', async () => { throw Error('Unavailable'); }), /Unavailable/);
  const rows = await cached(args.issuer, 'b', async () => args.students);
  assert.equal(rows[1].isCurrentUser, true);
});
