import { invalidateProgress, progressPending, clearStandings, saveStandings, readStandings } from './standingsCache';

afterEach(clearStandings);
test('a checkpoint invalidates cached counts across reload until fresh game progress arrives', () => {
  saveStandings('qa', [], Date.now(), {completedDays: 2});
  invalidateProgress('qa');
  jest.resetModules();
  const cache = require('./standingsCache');
  expect(cache.readStandings('qa')).toBeUndefined();
  expect(cache.progressPending('qa')).toBe(true);
  expect(cache.progressPending('other')).toBe(false);
  cache.saveStandings('qa', [], Date.now(), {completedDays: 3});
  expect(progressPending('qa')).toBe(false);
  expect(readStandings('qa').gameProgress.completedDays).toBe(3);
});
