import { fetchDashboardCourses } from './courseAccess';

test('an empty confirmed list remains empty', async () => {
  const get = jest.fn().mockResolvedValue({ data: { courses: [] } });
  await expect(fetchDashboardCourses(get)).resolves.toEqual([]);
  expect(get).toHaveBeenCalledTimes(1);
});

test('a temporary failure retries once and uses the verified courses', async () => {
  const courses = [{ courseId: 'course-game-pilot' }];
  const get = jest.fn().mockRejectedValueOnce({ response: { status: 503 } })
    .mockResolvedValueOnce({ data: { courses } });
  await expect(fetchDashboardCourses(get)).resolves.toEqual(courses);
  expect(get).toHaveBeenCalledTimes(2);
  expect(get).toHaveBeenCalledWith({ timeout: 6000 });
});

test('a malformed response never becomes an enrollment denial', async () => {
  const get = jest.fn().mockResolvedValue({ data: {} });
  await expect(fetchDashboardCourses(get)).rejects.toThrow('Invalid course list');
  expect(get).toHaveBeenCalledTimes(2);
});

test('a forbidden request is not retried', async () => {
  const error = { response: { status: 403 } };
  const get = jest.fn().mockRejectedValue(error);
  await expect(fetchDashboardCourses(get)).rejects.toBe(error);
  expect(get).toHaveBeenCalledTimes(1);
});
