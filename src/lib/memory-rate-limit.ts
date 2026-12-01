/**
 * Small in-memory request limiter for public endpoints that send email without
 * going through the database-backed limiter in lib/enquiries/rate-limit.ts.
 *
 * Counters live in this process, so on a host with several instances each one
 * counts on its own. That is enough to stop one client (or a script) from
 * flooding the team inbox and using up the email quota.
 */

interface Counter {
  windowStart: number;
  hits: number;
}

interface Limit {
  requests: number;
  windowSeconds: number;
}

const MAX_TRACKED_KEYS = 10_000;

export function createMemoryRateLimiter(limit: Limit) {
  const counters = new Map<string, Counter>();
  const windowMs = limit.windowSeconds * 1000;

  /** Counts this request. Returns seconds to wait when over the limit, otherwise null. */
  return function check(key: string, now: number = Date.now()): number | null {
    let counter = counters.get(key);
    if (!counter || now - counter.windowStart >= windowMs) {
      if (counters.size >= MAX_TRACKED_KEYS) {
        for (const [k, c] of counters) if (now - c.windowStart >= windowMs) counters.delete(k);
        if (counters.size >= MAX_TRACKED_KEYS) counters.clear();
      }
      counter = { windowStart: now, hits: 0 };
      counters.set(key, counter);
    }
    counter.hits += 1;
    if (counter.hits <= limit.requests) return null;
    return Math.max(1, Math.ceil((counter.windowStart + windowMs - now) / 1000));
  };
}

const perClient = createMemoryRateLimiter({ requests: 5, windowSeconds: 10 * 60 });
// The client address comes from a proxy header and can be forged, so a total
// cap also applies no matter how many addresses the requests claim to be from.
const total = createMemoryRateLimiter({ requests: 60, windowSeconds: 60 * 60 });

/**
 * Limit for public forms that email the team directly. Returns seconds to wait
 * when the caller is over the limit, otherwise null.
 */
export function checkPublicEmailLimit(scope: string, ip: string | null): number | null {
  // Without an address every visitor would share one counter, so only the total cap applies.
  const client = ip ? perClient(`${scope}:${ip}`) : null;
  return client ?? total(scope);
}
