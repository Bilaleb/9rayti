import { test } from "node:test";
import assert from "node:assert/strict";
import { createRateLimiter, createRecentCache } from "../lib/push-rate-limit";

test("createRateLimiter blocks over the limit and resets after the window", () => {
  const limiter = createRateLimiter({ limit: 2, windowMs: 60_000 });
  const start = 1_000_000;

  assert.deepEqual(limiter.check("ip-1", start), { allowed: true, retryAfterSeconds: 0 });
  assert.deepEqual(limiter.check("ip-1", start + 100), { allowed: true, retryAfterSeconds: 0 });
  const blocked = limiter.check("ip-1", start + 200);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSeconds, 60);
  assert.equal(limiter.check("ip-2", start + 200).allowed, true);

  assert.equal(limiter.check("ip-1", start + 60_000).allowed, true);
});

test("createRateLimiter stays bounded when many keys are used", () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: 60_000, maxKeys: 100 });
  for (let index = 0; index < 500; index += 1) {
    assert.equal(limiter.check(`key-${index}`, 2_000_000 + index).allowed, true);
  }
  assert.equal(limiter.size <= 100, true);
});

test("createRecentCache dedupes repeated keys within the TTL only", () => {
  const cache = createRecentCache({ ttlMs: 60_000 });
  const start = 3_000_000;

  assert.equal(cache.has("endpoint+install", start), false);
  cache.remember("endpoint+install", start);
  assert.equal(cache.has("endpoint+install", start + 1_000), true);
  assert.equal(cache.has("endpoint+other", start + 1_000), false);
  assert.equal(cache.has("endpoint+install", start + 60_000), false);
});
