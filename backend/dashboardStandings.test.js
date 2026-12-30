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

test('gameProgressSummary matches the student’s next unfinished released day', async () => {
  const { gameProgressSummary, GAME_BATCH } = require('./gameLeaderboard');
  const table = 'product-game-dev';
  const cal = { pk: 'BATCH#' + GAME_BATCH, sk: 'CALENDAR', startDate: '2026-12-22', timeZone: 'Asia/Kolkata' };
  const now = new Date('2026-12-24T08:00:00Z'); // Day 3 released (24 Dec IST)
  const run = (state) => gameProgressSummary({
    issuer: 'https://example.test/pool',
    userId: 'u1',
    now,
    read: async req => {
      const playerKey = req[table].Keys.find(k => k.sk === 'CURRENT');
      const items = [cal];
      if (state) items.push({ ...playerKey, state });
      return { Responses: { [table]: items } };
    },
  });

  // New student with no CURRENT row starts at Day 01 (never stuck on loading)
  assert.deepEqual(await run(null), {
    completedDays: 0, currentDay: 1, roomsCompleted: 0, totalRooms: 8, missionProgress: 0, resumeRoom: null, streak: 0, longestStreak: 0, completedDates: [], status: 'start', gamePoints: 0,
  });

  // Student behind on Day 01 stays on Day 01 even when Day 03 is released (2/8 rooms = 25%)
  assert.deepEqual(await run({
    missions: { m01: { opensOn: '2026-12-22', completed: [0, 1], roomCompletedAt: { '1': 'x', '2': 'y' } } },
  }), {
    completedDays: 0, currentDay: 1, roomsCompleted: 2, totalRooms: 8, missionProgress: 25, resumeRoom: 3, streak: 0, longestStreak: 0, completedDates: [], status: 'resume', gamePoints: 0,
  });

  // Student whose opensOn is shifted forward (late starter) still gets their real next day (0/8 rooms = 0%) and IST streak 1
  assert.deepEqual(await run({
    missions: {
      m01: { opensOn: '2026-12-24', completedAt: '2026-12-24T01:00:00Z', completed: [0, 1, 2, 3, 4, 5, 6, 7] },
      m02: { opensOn: '2026-12-25', unlockedAt: '2026-12-24T01:00:00Z', revealedAt: '2026-12-24T02:00:00Z', completed: [] },
    },
    gameScore: { days: { '01': 80 } },
  }), {
    completedDays: 1, currentDay: 2, roomsCompleted: 0, totalRooms: 8, missionProgress: 0, resumeRoom: 1, streak: 1, longestStreak: 1, completedDates: ['2026-12-24'], status: 'resume', gamePoints: 80,
  });

  // Student who finished Days 1-2 with stale m03.unlockedAt starts Day 03 (0/8 rooms = 0%, streak 2 alive on Day 3)
  assert.deepEqual(await run({
    missions: {
      m01: { opensOn: '2026-12-23', completedAt: '2026-12-23T01:00:00Z' },
      m02: { opensOn: '2026-12-24', completedAt: '2026-12-23T19:00:00Z' },
      m03: { opensOn: '2026-12-25', unlockedAt: null, completed: [] },
    },
    gameScore: { days: { '01': 90, '02': 100 } },
  }), {
    completedDays: 2, currentDay: 3, roomsCompleted: 0, totalRooms: 8, missionProgress: 0, resumeRoom: null, streak: 2, longestStreak: 2, completedDates: ['2026-12-23', '2026-12-24'], status: 'start', gamePoints: 190,
  });

  // Student who finished all 3 released days sees Day 03 completed (100%)
  assert.deepEqual(await run({
    missions: {
      m01: { completedAt: '2026-12-22T10:00:00Z' },
      m02: { completedAt: '2026-12-23T10:00:00Z' },
      m03: { completedAt: '2026-12-24T07:00:00Z', completed: [0, 1, 2, 3, 4, 5, 6], roomCompletedAt: { '1': 'a', '2': 'b', '3': 'c', '4': 'd', '5': 'e', '6': 'f', '7': 'g' } },
    },
    gameScore: { days: { '01': 100, '02': 100, '03': 100 } },
  }), {
    completedDays: 3, currentDay: 3, roomsCompleted: 7, totalRooms: 7, missionProgress: 100, resumeRoom: null, streak: 3, longestStreak: 3, completedDates: ['2026-12-22', '2026-12-23', '2026-12-24'], status: 'completed', gamePoints: 300,
  });
});

test('gameProgressSummary computes IST calendar-date streaks across same-day, consecutive, and missed days', async () => {
  const { gameProgressSummary, GAME_BATCH } = require('./gameLeaderboard');
  const table = 'product-game-dev';
  const cal = { pk: 'BATCH#' + GAME_BATCH, sk: 'CALENDAR', startDate: '2026-12-20', timeZone: 'Asia/Kolkata' };
  const runAt = (state, isoNow) => gameProgressSummary({
    issuer: 'https://example.test/pool',
    userId: 'u1',
    now: new Date(isoNow),
    read: async req => {
      const playerKey = req[table].Keys.find(k => k.sk === 'CURRENT');
      const items = [cal];
      if (state) items.push({ ...playerKey, state });
      return { Responses: { [table]: items } };
    },
  });

  // Completing Days 01-04 on the same IST calendar date counts as 1 day
  const sameDayState = {
    missions: {
      m01: { completedAt: '2026-12-26T04:00:00Z' },
      m02: { completedAt: '2026-12-26T05:00:00Z' },
      m03: { completedAt: Date.parse('2026-12-26T06:00:00Z') },
    },
    ledger: [{ missionId: 'm04', at: '2026-12-26T07:00:00Z' }],
    gameScore: { days: { '01': 70, '02': 70, '03': 70, '04': 70 } },
  };
  const sameDay = await runAt(sameDayState, '2026-12-26T08:00:00Z');
  assert.equal(sameDay.streak, 1);
  assert.equal(sameDay.longestStreak, 1);
  assert.deepEqual(sameDay.completedDates, ['2026-12-26']);

  // Completing Day 05 on the next consecutive IST calendar date updates streak to 2
  const nextDayState = {
    ...sameDayState,
    missions: {
      ...sameDayState.missions,
      m05: { completedAt: '2026-12-27T04:00:00Z' },
    },
    gameScore: { days: { ...sameDayState.gameScore.days, '05': 80 } },
  };
  const nextDay = await runAt(nextDayState, '2026-12-27T08:00:00Z');
  assert.equal(nextDay.streak, 2);
  assert.equal(nextDay.longestStreak, 2);
  assert.deepEqual(nextDay.completedDates, ['2026-12-26', '2026-12-27']);

  // Missing 2026-12-28 resets current streak on 2026-12-29 while preserving longestStreak
  const missedDay = await runAt(nextDayState, '2026-12-29T08:00:00Z');
  assert.equal(missedDay.streak, 0);
  assert.equal(missedDay.longestStreak, 2);
});
