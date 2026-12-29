import { z } from "zod";

const stringArray = z.array(z.string().trim().min(1).max(50)).max(50);
const optionalString = z.string().trim().min(1).max(20).optional();
const optionalInt = z.coerce.number().int().min(0).max(2_147_483_647).optional();
const booleanField = z.boolean();

export const CreateUserPreferenceSchema = z.object({
  preferredCategories: stringArray.default([]),
  preferredColors: stringArray.default([]),
  preferredStyles: stringArray.default([]),
  topSize: optionalString,
  bottomSize: optionalString,
  shoeSize: optionalString,
  minBudget: optionalInt,
  maxBudget: optionalInt,
  onboardingCompleted: booleanField.default(false),
});

export const UpdateUserPreferenceSchema = z.object({
  preferredCategories: stringArray.optional(),
  preferredColors: stringArray.optional(),
  preferredStyles: stringArray.optional(),
  topSize: optionalString,
  bottomSize: optionalString,
  shoeSize: optionalString,
  minBudget: optionalInt,
  maxBudget: optionalInt,
  onboardingCompleted: booleanField.optional(),
});

export type CreateUserPreferenceInput = z.infer<
  typeof CreateUserPreferenceSchema
>;
export type UpdateUserPreferenceInput = z.infer<
  typeof UpdateUserPreferenceSchema
>;
