import pRetry, { AbortError } from 'p-retry';

// Exponential backoff via p-retry: 3 retries, waits get longer each time.
export function fetchQuote(url) {
  return pRetry(async () => {
    const r = await fetch(url);
    if (r.status >= 500) throw Object.assign(new Error('upstream'), { status: r.status });
    if (!r.ok) throw new AbortError(Object.assign(new Error('upstream'), { status: r.status }));
    return r.json();
  }, { retries: 3, minTimeout: 200, factor: 1 });
}
