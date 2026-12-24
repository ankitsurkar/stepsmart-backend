import { fetchAuthSession } from 'aws-amplify/auth';

export const PRODUCT_GAME_API = 'https://hm9hgj1b5b.execute-api.eu-north-1.amazonaws.com/pilot';

// The game waits 30s on its message port. Budget session refresh separately
// so a slow refresh cannot eat into the time available for a save.
export async function sendGameRequest(url, userId, payload, controller) {
  let timer;
  let phase = 'session';
  let timedOut = false;
  try {
    const session = await Promise.race([
      fetchAuthSession(),
      new Promise((_, reject) => {
        timer = setTimeout(() => {
          timedOut = true;
          reject(new Error('Session refresh timed out'));
        }, 10000);
      }),
    ]);
    clearTimeout(timer);
    const token = session.tokens?.idToken;
    if (!token || token.payload.sub !== userId) {
      return { status: 401, result: { code: 'SessionChanged', error: 'Sign in again with the same account.' } };
    }
    if (controller.signal.aborted) throw new DOMException('Request cancelled', 'AbortError');
    phase = 'request';
    timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 15000);
    const response = await fetch(url, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token.toString(), 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: 'error',
    });
    let result;
    try {
      result = await response.json();
    } catch (error) {
      if (response.ok || timedOut) throw error;
    }
    if (!response.ok) {
      return { status: response.status, result: {
        code: result?.code || 'HTTP_' + response.status,
        error: result?.error || result?.message || response.statusText || 'Game request failed',
      } };
    }
    return { status: response.status, result };
  } catch (error) {
    if (timedOut) return { status: 504, result: {
      code: 'TimeoutError', error: phase === 'session' ? 'Session refresh timed out' : 'Game request timed out',
    } };
    // Never forward the auth exception object, tokens or raw HTML responses.
    const code = error?.code || error?.name || 'NetworkError';
    return { status: code === 'NotAuthorizedException' ? 401 : 503, result: {
      code, error: phase === 'session' ? 'Session refresh failed' : error?.message || 'Network request failed',
    } };
  } finally {
    clearTimeout(timer);
  }
}
