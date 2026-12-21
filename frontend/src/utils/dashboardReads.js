import { retryRead, withReadDeadline } from './readDeadline';

// One instance per signed-in dashboard. Never cache authorization, tokens,
// game state or mutations. Keep only the response body, not Axios headers.
export function createDashboardReads() {
  const entries = new Map();
  return {
    read(key, load, ttl = 0, retry = true) {
      const previous = entries.get(key);
      if (previous && (previous.pending || previous.until > Date.now())) {
        entries.delete(key);
        entries.set(key, previous);
        return previous.promise;
      }
      const entry = { pending: true, controller: new AbortController() };
      const forget = () => {
        if (entries.get(key) === entry) entries.delete(key);
      };
      entry.promise = withReadDeadline(Promise.resolve().then(() => retry ? retryRead(load, entry.controller.signal) : load()), 8000).then(({ data }) => {
        entry.pending = false;
        entry.until = Date.now() + ttl;
        if (!ttl) forget();
        // Keep the pilot's bounded course cache without evicting in-flight work.
        if (key.startsWith('weeks:')) {
          const cached = [...entries].filter(([k, value]) => k.startsWith('weeks:') && !value.pending);
          if (cached.length > 5) entries.delete(cached[0][0]);
        }
        return { data };
      }).catch(error => {
        entry.controller.abort();
        forget();
        throw error;
      });
      entries.set(key, entry);
      return entry.promise;
    },
    clear() {
      for (const entry of entries.values()) entry.controller.abort();
      entries.clear();
    },
  };
}
