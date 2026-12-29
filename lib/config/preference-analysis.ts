// Recency weighting strategy for purchase analysis.
// Each order item's weight is: recencyWeight(order) * quantity.
// recencyWeight(order) = 1 / (ageInDays + 1), so more recent orders
// have exponentially higher influence. This is configurable so it can
// be tuned without touching the analysis logic.

export interface RecencyWeightConfig {
  /** Days to use as the zero point for age calculation. */
  now?: Date;
  /** Base weight for an order with age 0 (just created). */
  baseWeight?: number;
  /** Exponential decay factor: weight = baseWeight * exp(-ageInDays / halfLifeDays). */
  halfLifeDays?: number;
}

export const DEFAULT_RECENCY_CONFIG: RecencyWeightConfig = {
  baseWeight: 1,
  halfLifeDays: 30,
};

const getAgeInDays = (createdAt: Date, now: Date): number => {
  const diffMs = now.getTime() - new Date(createdAt).getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
};

export const calculateRecencyWeight = (
  createdAt: Date,
  config: RecencyWeightConfig = DEFAULT_RECENCY_CONFIG
): number => {
  const { now = new Date(), baseWeight = DEFAULT_RECENCY_CONFIG.baseWeight ?? 1, halfLifeDays = DEFAULT_RECENCY_CONFIG.halfLifeDays ?? 30 } = config;
  const ageInDays = getAgeInDays(createdAt, now);
  return baseWeight * Math.exp(-ageInDays / halfLifeDays);
};
