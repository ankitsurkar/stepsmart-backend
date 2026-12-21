import { rememberEnrollment, hasRecentEnrollment, clearEnrollment } from './enrollmentCache';

test('refresh reuses only this login and course, and expires or clears on denial', () => {
  const clock = jest.spyOn(Date, 'now').mockReturnValue(100);
  try {
    rememberEnrollment('alice/session1', [{ courseId: 'game' }]);
    jest.isolateModules(() => {
      const restored = require('./enrollmentCache').hasRecentEnrollment;
      expect(restored('alice/session1', 'game')).toBe(true);
      expect(restored('alice/session1', 'other')).toBe(false);
      expect(restored('alice/session2', 'game')).toBe(false);
      expect(restored('bob/session1', 'game')).toBe(false);
    });
    clock.mockReturnValue(300100);
    expect(hasRecentEnrollment('alice/session1', 'game')).toBe(false);
    rememberEnrollment('alice/session1', [{ courseId: 'game' }]);
    rememberEnrollment('alice/session1', []);
    expect(hasRecentEnrollment('alice/session1', 'game')).toBe(false);
  } finally {
    clearEnrollment();
    clock.mockRestore();
  }
});
