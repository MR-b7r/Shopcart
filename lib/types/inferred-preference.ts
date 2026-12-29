import { z } from "zod";

export const InferredPreferenceProfileSchema = z.object({
  mostPurchasedCategories: z.array(z.string()).default([]),
  mostPurchasedColors: z.array(z.string()).default([]),
  mostPurchasedSizes: z.array(z.string()).default([]),
  minSpending: z.number().int().nullable(),
  maxSpending: z.number().int().nullable(),
});

export type InferredPreferenceProfile = z.infer<
  typeof InferredPreferenceProfileSchema
>;
