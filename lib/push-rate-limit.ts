/** In-memory rate limit and dedupe helpers for the reminder subscribe route. */

export type RateLimitDecision = {
  allowed: boolean;
  retryAfterSeconds: number;
};

export function createRateLimiter(options: {
  limit: number;
  windowMs: number;
  maxKeys?: number;
}) {
  const limit = Math.max(1, Math.floor(options.limit));
  const windowMs = Math.max(1000, Math.floor(options.windowMs));
  const maxKeys = Math.max(100, Math.floor(options.maxKeys ?? 5000));
  const hits = new Map<string, { count: number; resetAt: number }>();

  function pruneExpired(now: number) {
    for (const [key, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(key);
    }
  }

  function makeRoom(now: number) {
    if (hits.size < maxKeys) return;
    pruneExpired(now);
    while (hits.size >= maxKeys) {
      const oldest = hits.keys().next().value;
      if (oldest === undefined) break;
      hits.delete(oldest);
    }
  }

  return {
    check(key: string, now: number = Date.now()): RateLimitDecision {
      const entry = hits.get(key);
      if (!entry || entry.resetAt <= now) {
        if (entry) hits.delete(key);
        else makeRoom(now);
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return { allowed: true, retryAfterSeconds: 0 };
      }
      if (entry.count >= limit) {
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
        };
      }
      entry.count += 1;
      return { allowed: true, retryAfterSeconds: 0 };
    },
    reset() {
      hits.clear();
    },
    get size() {
      return hits.size;
    },
  };
}

/** Short-lived cache that drops repeated identical requests before storage. */
export function createRecentCache(options: { ttlMs: number; maxKeys?: number }) {
  const ttlMs = Math.max(1000, Math.floor(options.ttlMs));
  const maxKeys = Math.max(100, Math.floor(options.maxKeys ?? 5000));
  const seen = new Map<string, number>();

  function prune(now: number) {
    for (const [key, expiresAt] of seen) {
      if (expiresAt <= now) seen.delete(key);
    }
  }

  return {
    has(key: string, now: number = Date.now()): boolean {
      const expiresAt = seen.get(key);
      if (expiresAt === undefined) return false;
      if (expiresAt <= now) {
        seen.delete(key);
        return false;
      }
      return true;
    },
    remember(key: string, now: number = Date.now()): void {
      if (!seen.has(key) && seen.size >= maxKeys) {
        prune(now);
        while (seen.size >= maxKeys) {
          const oldest = seen.keys().next().value;
          if (oldest === undefined) break;
          seen.delete(oldest);
        }
      }
      // Delete before set so the key counts as the newest entry.
      seen.delete(key);
      seen.set(key, now + ttlMs);
    },
    reset() {
      seen.clear();
    },
  };
}
