// Axios transport timeouts start after the async session interceptor.
// Bound the entire read so a stalled session cannot hold the dashboard open.
export function withReadDeadline(read, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Dashboard request timed out')), ms);
  });
  return Promise.race([read, timeout]).finally(() => clearTimeout(timer));
}

// Only idempotent reads opt in. Each retry waits twice as long with jitter.
export async function retryRead(load, signal) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await load();
    } catch (error) {
      const status = error.response?.status;
      const transient = [408, 429, 500, 502, 503, 504].includes(status) ||
        ['ERR_NETWORK', 'ECONNABORTED', 'ETIMEDOUT'].includes(error.code);
      if (!transient || attempt >= 2 || signal.aborted) throw error;
      const delay = 200 * 2 ** attempt * (1 + Math.random());
      await new Promise(resolve => setTimeout(resolve, delay));
      if (signal.aborted) throw error;
    }
  }
}
