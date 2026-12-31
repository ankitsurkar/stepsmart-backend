const IST_TIMEZONE = 'Asia/Kolkata';
const DATE_KEY_RE = /^\d{4}-\d{2}-\d{2}$/;
const WEEKDAY_SHORT_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const WEEKDAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

/**
 * Format a Date into an IST YYYY-MM-DD calendar key.
 */
export function getIstDateKey(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: IST_TIMEZONE,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  } catch {
    return new Date(date.getTime() + 19800000).toISOString().slice(0, 10);
  }
}

/**
 * Shift a YYYY-MM-DD calendar key by deltaDays without local-DST drift.
 */
export function shiftDateKey(dateKey, deltaDays) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const shifted = new Date(Date.UTC(year, month - 1, day + deltaDays));
  return shifted.toISOString().slice(0, 10);
}

/**
 * Compute current and longest consecutive-day streaks in IST from completedDates.
 * Multiple completions on the same calendar date count as a single day.
 */
export function computeGameStreakStats(completedDates = [], referenceDate = new Date()) {
  const todayKey = getIstDateKey(referenceDate);
  const completedSet = new Set(
    (Array.isArray(completedDates) ? completedDates : [])
      .filter((d) => typeof d === 'string' && DATE_KEY_RE.test(d) && d <= todayKey)
  );

  // New Year's Day pauses an existing streak. A real completion still counts.
  const holiday = '2027-01-01';
  const previousPlayDay = key => {
    const previous = shiftDateKey(key, -1);
    return previous === holiday && !completedSet.has(previous)
      ? shiftDateKey(previous, -1)
      : previous;
  };
  const yesterdayKey = previousPlayDay(todayKey);
  const completedToday = completedSet.has(todayKey);

  let currentStreak = 0;
  let cursor = completedToday ? todayKey : (completedSet.has(yesterdayKey) ? yesterdayKey : null);
  while (cursor && completedSet.has(cursor)) {
    currentStreak++;
    cursor = previousPlayDay(cursor);
  }

  const sortedDates = Array.from(completedSet).sort();
  let longestStreak = 0;
  let run = 0;
  let prevDate = null;
  for (const dateKey of sortedDates) {
    if (prevDate && previousPlayDay(dateKey) === prevDate) {
      run++;
    } else {
      run = 1;
    }
    if (run > longestStreak) longestStreak = run;
    prevDate = dateKey;
  }

  return {
    currentStreak,
    longestStreak,
    completedToday,
    protectedToday: todayKey === holiday && currentStreak > 0 && !completedToday,
    todayKey,
    completedDateSet: completedSet,
  };
}

/**
 * Return the current Monday-Sunday week in IST synchronized with completedDates.
 */
export function getCurrentWeekGameDaysIST(completedDates = [], referenceDate = new Date()) {
  const { todayKey, completedDateSet } = computeGameStreakStats(completedDates, referenceDate);
  const [year, month, day] = todayKey.split('-').map(Number);
  const utcToday = new Date(Date.UTC(year, month - 1, day));
  const dayOfWeek = utcToday.getUTCDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const offsetFromMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const mondayKey = shiftDateKey(todayKey, -offsetFromMonday);

  return Array.from({ length: 7 }, (_, idx) => {
    const dateStr = shiftDateKey(mondayKey, idx);
    return {
      label: WEEKDAY_SHORT_LABELS[idx],
      weekday: WEEKDAY_NAMES[idx],
      dateStr,
      isToday: dateStr === todayKey,
      isPast: dateStr < todayKey,
      isFuture: dateStr > todayKey,
      isCompleted: completedDateSet.has(dateStr),
    };
  });
}
