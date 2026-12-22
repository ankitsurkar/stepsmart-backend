const test = require('node:test');
const assert = require('node:assert/strict');
const { dashboardStandings, createStandingsCache } = require('./gameLeaderboard');

test('a stale snapshot displays before any roster work and refreshes separately', async () => {
  const get = createStandingsCache();
  let builds = 0;
  const saved = { updatedAt: Date.now() - 61000, rows: [{ userId: 'a', gamePoints: 70 }] };
  const ops = {
    preferCached: true,
    read: async () => saved,
    build: async () => { builds++; return [{ userId: 'a', gamePoints: 100 }]; },
    write: async () => {},
  };
  const first = await dashboardStandings('a', ops, get);
  assert.equal(first.refreshNeeded, true);
  assert.equal(first.leaderboard[0].isCurrentUser, true);
  assert.equal(first.leaderboard[0].gamePoints, 70);
  assert.equal(builds, 0);
  const next = await dashboardStandings('a', { ...ops, preferCached: false }, get);
  assert.equal(next.leaderboard[0].gamePoints, 100);
  assert.equal(builds, 1);
});

test('a missing board is read once and a fresh board needs no refresh', async () => {
  let reads = 0, saved;
  const ops = {
    preferCached: true,
    read: async () => { reads++; return saved; },
    build: async () => [{ userId: 'a', gamePoints: 0 }],
    write: async result => { saved = result; },
  };
  const get = createStandingsCache();
  await dashboardStandings('a', ops, get);
  assert.equal(reads, 1);
  const fresh = await dashboardStandings('a', ops, get);
  assert.equal(fresh.refreshNeeded, false);
  assert.equal(fresh.leaderboard[0].isCurrentUser, true);
});

test('cold scores start before profiles finish and tie ranks use resolved names', async () => {
  const { buildColdStandings } = require('./gameLeaderboard');
  let finishProfiles, started = false;
  const result = buildColdStandings({
    issuer: 'test',
    loadIds: async () => new Set(['a', 'b']),
    loadProfiles: () => new Promise(resolve => { finishProfiles = resolve; }),
    nameFor: profile => profile,
    read: async request => {
      started = true;
      const table = 'product-game-dev';
      const [calendar, ...players] = request[table].Keys;
      const startDate = '2026-12-21';
      return { Responses: { [table]: [
        { ...calendar, startDate, timeZone: 'Asia/Kolkata' },
        ...players.map(player => ({ ...player, total: 100, days: { '01': 100 }, startDate })),
      ] } };
    },
  });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(started, true);
  finishProfiles(new Map([['a', 'Zoe'], ['b', 'Amy']]));
  assert.deepEqual((await result).map(row => [row.displayName, row.rank]), [['Amy', 1], ['Zoe', 2]]);
});

test('compact responses omit score history without changing the stored board', async () => {
  const row = { userId: 'a', displayName: 'Amy', rank: 1, gamePoints: 100, isCurrentUser: true };
  const full = { ...row, days: { '01': 100 }, totalPoints: 100, score: 100 };
  const data = await dashboardStandings('a', { compact: true }, async () => [full]);
  assert.deepEqual(data.leaderboard, [row]);
  assert.equal(full.days['01'], 100);
});
