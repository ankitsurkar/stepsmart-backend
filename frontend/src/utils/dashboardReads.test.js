import { createDashboardReads } from './dashboardReads';

test('coalesces concurrent reads without retaining headers or reusing uncached results', async () => {
  const reads = createDashboardReads();
  const load = jest.fn(async () => ({ data: { weeks: [] }, config: { headers: {} } }));
  const results = await Promise.all(Array.from({ length: 40 }, () => reads.read('weeks', load)));
  expect(load).toHaveBeenCalledTimes(1);
  expect(results[0]).toEqual({ data: { weeks: [] } });
  await reads.read('weeks', load);
  expect(load).toHaveBeenCalledTimes(2);
});

test('isolates accounts, expires cached responses and invalidates on a checkpoint', async () => {
  const clock = jest.spyOn(Date, 'now').mockReturnValue(100);
  try {
    const a = createDashboardReads(), b = createDashboardReads();
    const load = jest.fn(async () => ({ data: { leaderboard: [] } }));
    await a.read('progress', load, 10000);
    await a.read('progress', load, 10000);
    await b.read('progress', load, 10000);
    expect(load).toHaveBeenCalledTimes(2);
    clock.mockReturnValue(10100);
    await a.read('progress', load, 10000);
    a.clear();
    await a.read('progress', load, 10000);
    expect(load).toHaveBeenCalledTimes(4);
  } finally {
    clock.mockRestore();
  }
});

test('a rejected request never poisons the next read', async () => {
  const reads = createDashboardReads();
  const load = jest.fn().mockRejectedValueOnce(Error('offline')).mockResolvedValueOnce({ data: 1 });
  await expect(reads.read('progress', load, 10000)).rejects.toThrow('offline');
  await expect(reads.read('progress', load, 10000)).resolves.toEqual({ data: 1 });
});

test('a stalled read expires and a retry can load fresh content', async () => {
  jest.useFakeTimers();
  try {
    const reads = createDashboardReads();
    const stuck = reads.read('weeks', () => new Promise(() => {}));
    jest.advanceTimersByTime(8000);
    await expect(stuck).rejects.toThrow('timed out');
    await expect(reads.read('weeks', async () => ({ data: 1 }))).resolves.toEqual({ data: 1 });
  } finally {
    jest.useRealTimers();
  }
});

test('one shared retry sequence backs off on transient reads only', async () => {
  const reads = createDashboardReads();
  const random = jest.spyOn(Math, 'random').mockReturnValue(0);
  const timer = jest.spyOn(global, 'setTimeout');
  try {
    const load = jest.fn().mockRejectedValueOnce({ response: { status: 503 } })
      .mockRejectedValueOnce({ response: { status: 429 } }).mockResolvedValue({ data: 3 });
    const first = reads.read('board', load);
    expect(reads.read('board', load)).toBe(first);
    await expect(first).resolves.toEqual({ data: 3 });
    expect(load).toHaveBeenCalledTimes(3);
    expect(timer.mock.calls.map(call => call[1])).toEqual(expect.arrayContaining([200, 400]));
    const denied = jest.fn().mockRejectedValue({ response: { status: 403 } });
    await expect(reads.read('private', denied)).rejects.toBeDefined();
    expect(denied).toHaveBeenCalledTimes(1);
  } finally {
    timer.mockRestore();
    random.mockRestore();
  }
});
