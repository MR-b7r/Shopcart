/**
 * Simple in-memory per-user rate limiter.
 *
 * Usage:
 *   const limiter = new RateLimiter({ intervalMs: 60_000, maxRequests: 1 });
 *   if (!limiter.tryTake(userId)) {
 *     // rate limited
 *   }
 *
 * The limiter stores request timestamps per user and evicts entries
 * older than the sliding window interval. It is intentionally minimal
 * and does not persist across restarts - suitable for a portfolio
 * project without dedicated rate-limit infrastructure.
 */
export interface RateLimiterConfig {
  intervalMs: number;
  maxRequests: number;
}

export class RateLimiter {
  private readonly timestamps = new Map<string, number[]>();
  private readonly config: RateLimiterConfig;

  constructor(config: RateLimiterConfig) {
    this.config = config;
  }

  tryTake(userId: string): boolean {
    const now = Date.now();
    const windowStart = now - this.config.intervalMs;

    const userTimestamps = this.timestamps.get(userId) || [];
    const validTimestamps = userTimestamps.filter((ts) => ts > windowStart);

    if (validTimestamps.length >= this.config.maxRequests) {
      return false;
    }

    validTimestamps.push(now);
    this.timestamps.set(userId, validTimestamps);
    return true;
  }

  timeUntilNext(userId: string): number {
    const userTimestamps = this.timestamps.get(userId) || [];
    if (userTimestamps.length === 0) return 0;
    const sorted = userTimestamps.sort((a, b) => a - b);
    const oldest = sorted[0];
    const nextAvailable = oldest + this.config.intervalMs;
    return Math.max(0, nextAvailable - Date.now());
  }
}

export const outfitRecommendationLimiter = new RateLimiter({
  intervalMs: 60_000,
  maxRequests: 1,
});
