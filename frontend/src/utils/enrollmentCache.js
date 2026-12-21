// A display hint only. The pilot API still authenticates and checks enrollment
// before returning any student progress or accepting a write.
const key = 'stepsmart.enrollment.v1';
const ttl = 5 * 60 * 1000;
const bySession = new Map();

export function clearEnrollment() {
  bySession.clear();
  try { sessionStorage.removeItem(key); } catch { /* storage disabled */ }
}

export function rememberEnrollment(owner, courses) {
  clearEnrollment();
  if (!owner || !courses.length) return;
  const saved = { owner, at: Date.now(), ids: courses.map(c => c.courseId) };
  bySession.set(owner, { at: saved.at, ids: new Set(saved.ids) });
  try { sessionStorage.setItem(key, JSON.stringify(saved)); } catch { /* memory only */ }
}

export function hasRecentEnrollment(owner, courseId) {
  if (!owner) return false;
  if (!bySession.has(owner)) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key));
      if (saved?.owner !== owner || !Array.isArray(saved.ids)) return false;
      bySession.set(owner, { at: saved.at, ids: new Set(saved.ids) });
    } catch { return false; }
  }
  const entry = bySession.get(owner);
  const age = Date.now() - entry.at;
  return age >= 0 && age < ttl && entry.ids.has(courseId);
}
