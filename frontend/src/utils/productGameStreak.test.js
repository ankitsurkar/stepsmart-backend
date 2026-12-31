import {
  computeGameStreakStats,
  getCurrentWeekGameDaysIST,
  getIstDateKey,
} from './productGameStreak';

describe('productGameStreak', () => {
  const istNoonDec25 = new Date('2026-12-25T06:30:00Z'); // 12:00 PM IST on Fri Dec 25, 2026

  test('returns zero streaks when no game days are completed', () => {
    const stats = computeGameStreakStats([], istNoonDec25);
    expect(stats.currentStreak).toBe(0);
    expect(stats.longestStreak).toBe(0);
    expect(stats.completedToday).toBe(false);
    expect(stats.todayKey).toBe('2026-12-25');
  });

  test('deduplicates multiple completions on the same calendar date', () => {
    const stats = computeGameStreakStats(
      ['2026-12-24', '2026-12-25', '2026-12-25', '2026-12-24'],
      istNoonDec25,
    );
    expect(stats.currentStreak).toBe(2);
    expect(stats.longestStreak).toBe(2);
    expect(stats.completedToday).toBe(true);
  });

  test('keeps current streak active if yesterday was completed and today is pending', () => {
    const stats = computeGameStreakStats(
      ['2026-12-22', '2026-12-23', '2026-12-24'],
      istNoonDec25,
    );
    expect(stats.currentStreak).toBe(3);
    expect(stats.longestStreak).toBe(3);
    expect(stats.completedToday).toBe(false);
  });

  test('resets current streak after a missed day while preserving longest streak', () => {
    const stats = computeGameStreakStats(
      ['2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-23'],
      istNoonDec25,
    );
    expect(stats.currentStreak).toBe(0);
    expect(stats.longestStreak).toBe(4);
  });

  test('uses IST timezone boundary rather than UTC date', () => {
    // 2026-12-25T20:00:00Z is 2026-12-26 01:30 AM IST
    const istEarlyDec26 = new Date('2026-12-25T20:00:00Z');
    expect(getIstDateKey(istEarlyDec26)).toBe('2026-12-26');
    const stats = computeGameStreakStats(['2026-12-25', '2026-12-26'], istEarlyDec26);
    expect(stats.currentStreak).toBe(2);
    expect(stats.completedToday).toBe(true);
  });

  test('builds Monday-Sunday week in IST synchronized with completedDates', () => {
    const week = getCurrentWeekGameDaysIST(['2026-12-21', '2026-12-23', '2026-12-25'], istNoonDec25);
    expect(week).toHaveLength(7);
    expect(week.map((d) => d.dateStr)).toEqual([
      '2026-12-21',
      '2026-12-22',
      '2026-12-23',
      '2026-12-24',
      '2026-12-25',
      '2026-12-26',
      '2026-12-27',
    ]);
    expect(week.map((d) => d.label)).toEqual(['M', 'T', 'W', 'T', 'F', 'S', 'S']);
    expect(week.map((d) => d.isCompleted)).toEqual([true, false, true, false, true, false, false]);
    expect(week[4].isToday).toBe(true);
    expect(week[5].isFuture).toBe(true);
  });
});

test('New Year protects a streak without inventing a completion', () => {
  const dates = ['2026-12-30', '2026-12-31'];
  const on = (day, extra = []) => computeGameStreakStats([...dates, ...extra], new Date(day + 'T12:00:00+05:30'));
  expect(on('2027-01-01')).toMatchObject({ protectedToday: true, completedToday: false, currentStreak: 2 });
  expect(on('2027-01-02').currentStreak).toBe(2);
  expect(on('2027-01-03').currentStreak).toBe(0);
  expect(on('2027-01-02', ['2027-01-02'])).toMatchObject({ currentStreak: 3, longestStreak: 3 });
  expect(on('2027-01-02', ['2027-01-01', '2027-01-02']).currentStreak).toBe(4);
});

test('Only a live streak needing the break is shown as protected', () => {
  const check = dates => computeGameStreakStats(dates, new Date('2026-12-31T18:30:00Z'));
  expect(check([]).protectedToday).toBe(false);
  expect(check(['2026-12-29', '2026-12-30'])).toMatchObject({ currentStreak: 0, protectedToday: false });
  expect(check(['2026-12-31']).protectedToday).toBe(true);
  expect(check(['2027-01-01'])).toMatchObject({ completedToday: true, protectedToday: false });
});
