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
    assert.equal(spec.Keys.length, 1);
    return { Responses: { [table]: [{ ...spec.Keys[0], state: { ledger: [award('m01', '2026-12-21T09:00:00Z')] } }] } };
  } });
  assert.deepEqual(rows.map(r => [r.userId, r.rank, r.totalPoints, r.isCurrentUser]), [['b', 1, 100, false], ['a', 2, 0, true]]);
});
test('missing calendar cannot silently produce fake zero standings', async () => {
  await assert.rejects(gameLeaderboard({ ...args, read: async () => ({ Responses: { [table]: [] } }) }), /calendar/);
});
