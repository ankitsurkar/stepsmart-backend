const test = require('node:test');
const assert = require('node:assert/strict');
const { GAME_BATCH, gamePoints, gameLeaderboard } = require('./gameLeaderboard');

const start = Date.parse('2026-12-21T00:00:00+05:30');
const calendar = { pk: 'BATCH#' + GAME_BATCH, sk: 'CALENDAR', startDate: '2026-12-21', timeZone: 'Asia/Kolkata' };
const award = (missionId, at) => ({ missionId, at, xp: 999 });
for (const [date, expected] of [
  ['21T18:29:59.999Z', 100], ['21T18:30:00Z', 90], ['22T18:30:00Z', 80],
  ['23T18:29:59.999Z', 80], ['23T18:30:00Z', 70], ['24T18:30:00Z', 70],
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
test('enrolled players appear with zero points before anyone plays', async () => {
  const rows = await gameLeaderboard({ ...args, read: async request => ({
    Responses: { [table]: request[table].Keys.some(key => key.sk === 'CALENDAR') ? [calendar] : [] },
  }) });
  assert.deepEqual(rows.map(row => [row.userId, row.gamePoints, row.isCurrentUser]),
    [['a', 0, true], ['b', 0, false]]);
});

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
    if (reads === 3) {
      assert.deepEqual(spec.Keys.map(key => key.sk), ['CURRENT']);
      return { Responses: { [table]: [] } };
    }
    assert.equal(spec.Keys.length, 1);
    return { Responses: { [table]: [{ ...spec.Keys[0], startDate: calendar.startDate, days: { '01': 100 }, total: 100 }] } };
  } });
  assert.deepEqual(rows.map(r => [r.userId, r.rank, r.totalPoints, r.isCurrentUser]), [['b', 1, 100, false], ['a', 2, 0, true]]);
});
test('missing calendar cannot silently produce fake zero standings', async () => {
  await assert.rejects(gameLeaderboard({ ...args, read: async () => ({ Responses: { [table]: [] } }) }), /calendar/);
});

test('read precomputed totals, falling back to completion times after a calendar change', async () => {
  const rows = await gameLeaderboard({ ...args, read: async req => {
    if (req[table].Keys[0].sk === 'CURRENT') {
      return { Responses: { [table]: [{ ...req[table].Keys[0], state: { ledger: [award('m01', '2026-12-20T12:00:00Z')] } }] } };
    }
    const [, a, b] = req[table].Keys;
    return { Responses: { [table]: [calendar,
      { ...a, startDate: calendar.startDate, total: 190, days: { '01': 90, '02': 100 } },
      { ...b, state: { gameScore: { startDate: '2026-12-20', total: 100 },
        ledger: [award('m01', '2026-12-20T12:00:00Z')] } },
    ] } };
  } });
  assert.deepEqual(rows.map(r => r.totalPoints), [190, 0]);
  assert.deepEqual(rows.map(r => r.days), [{ '01': 90, '02': 100 }, {}]);
});

const { createStandingsCache } = require('./gameLeaderboard');
test('40 requests share a rebuild, personalize independently and expire after 30 seconds', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: start });
  let reads = 0, builds = 0, writes = 0, shared;
  const ops = {
    read: async () => { reads++; return shared; },
    build: async () => { builds++; return [{ userId: 'a', isCurrentUser: true }, { userId: 'b' }]; },
    write: async row => { shared = row; writes++; },
  };
  const get = createStandingsCache();
  const results = await Promise.all(Array.from({ length: 40 }, (_, i) => get(i % 2 ? 'a' : 'b', ops)));
  assert.deepEqual([reads, builds, writes], [1, 1, 1]);
  assert.equal(results[0][0].isCurrentUser, false);
  assert.equal(results[1][0].isCurrentUser, true);
  assert.ok(!('isCurrentUser' in shared.rows[0]));
  t.mock.timers.tick(29999);
  await get('a', ops);
  await createStandingsCache()('b', ops);
  assert.deepEqual([reads, builds, writes], [2, 1, 1]);
  t.mock.timers.tick(1);
  await get('a', ops);
  assert.deepEqual([reads, builds, writes], [3, 2, 2]);
});
test('failed leaderboard builds are retryable', async () => {
  const get = createStandingsCache();
  const ops = { read: async () => null, build: async () => { throw Error('incomplete'); }, write: async () => {} };
  await assert.rejects(get('a', ops), /incomplete/);
  assert.deepEqual(await get('a', { ...ops, build: async () => [] }), []);
});

test('one new reward refreshes only its owner and persists the updated matrix', async () => {
  let stored;
  const builds = [];
  const ops = {
    read: async () => stored,
    write: async value => { stored = value; },
    build: async roster => {
      builds.push(roster?.map(row => row.userId));
      return (roster || args.students).map(student => {
        const score = roster ? 100 : student.userId === 'b' ? 90 : 0;
        return { ...student, score, totalPoints: score, gamePoints: score, days: score ? { '01': score } : {} };
      }).sort((a,b) => b.score - a.score).map((row,i) => ({ ...row, rank: i + 1 }));
    },
  };
  const get = createStandingsCache();
  await get('a', ops);
  const initialTime = stored.updatedAt;
  await get('a', { ...ops, force: true });
  const rows = await createStandingsCache()('b', ops);
  assert.deepEqual(builds, [undefined, ['a']]);
  assert.equal(stored.updatedAt, initialTime);
  assert.deepEqual(rows.map(r => [r.userId, r.rank, r.days['01'], r.isCurrentUser]),
    [['a', 1, 100, false], ['b', 2, 90, true]]);
});

test('materialized game board survives cold reads and merges a concurrent revision', async () => {
  const get = createStandingsCache();
  let stored, builds = 0, reads = 0;
  const ops = {
    read: async () => { reads++; return stored; },
    build: async roster => {
      builds++;
      if (roster) {
        assert.deepEqual(roster.map(row => row.userId), ['a']);
        return [{ ...roster[0], score: 100 }];
      }
      return [{ userId: 'b', score: 90, rank: 1 }, { userId: 'a', score: 0, rank: 2 }];
    },
    write: async (next, previous) => {
      if (previous && builds === 2) {
        stored = { ...previous, revision: 'other', rows: [{ ...previous.rows[0], score: 95 }, previous.rows[1]] };
        throw Object.assign(Error(), { name: 'ConditionalCheckFailedException' });
      }
      assert.equal(previous?.revision, stored?.revision);
      stored = next;
    },
  };
  await get(null, { ...ops, rebuild: true });
  const cold = createStandingsCache();
  await cold('a', ops);
  await cold('a', ops);
  assert.deepEqual([reads, builds], [2, 1]);
  const updated = await cold('a', { ...ops, force: true });
  assert.deepEqual(updated.map(r => [r.userId, r.score, r.rank]), [['a', 100, 1], ['b', 95, 2]]);
  assert.ok(stored.rows.every(row => !('isCurrentUser' in row)));
});
test('a migrated roster needs only one batch and no ledgers', async () => {
  let calls = 0;
  const rows = await gameLeaderboard({ ...args, read: async request => {
    calls++;
    const { Keys, ProjectionExpression } = request[table];
    assert.deepEqual(Keys.map(key => key.sk), ['CALENDAR', 'SCORE', 'SCORE']);
    assert.doesNotMatch(ProjectionExpression, /ledger/);
    return { Responses: { [table]: [calendar, ...Keys.slice(1).map((key, index) => ({
      ...key, startDate: calendar.startDate, total: index * 90, days: index ? { "01": 90 } : {},
    }))] } };
  } });
  assert.equal(calls, 1);
  assert.deepEqual(rows.map(row => row.totalPoints), [90, 0]);
});
