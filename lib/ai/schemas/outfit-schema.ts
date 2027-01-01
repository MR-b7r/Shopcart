import { z } from "zod";

export const outfitProductRoleSchema = z.enum([
  "tshirt",
  "shirt",
  "pants",
  "jeans",
  "shoes",
  "jacket",
  "accessory",
]);

export const outfitProductSchema = z.object({
  productId: z.string().min(1),
  role: outfitProductRoleSchema,
});

export const outfitSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  explanation: z.string().min(1),
  products: z.array(outfitProductSchema),
});

export type OutfitProductRole = z.infer<typeof outfitProductRoleSchema>;
export type OutfitProduct = z.infer<typeof outfitProductSchema>;
export type OutfitResult = z.infer<typeof outfitSchema>;

export const OutfitResponseSchema = outfitSchema;

// Additional structural validation rules for a complete outfit:
// - exactly one top (tshirt or shirt)
// - exactly one bottom (pants or jeans)
// - at least one shoes
// - at most one jacket
// - optional accessories (any number)
export const validateOutfitStructure = (data: OutfitResult): boolean => {
  let topCount = 0;
  let bottomCount = 0;
  let shoesCount = 0;
  let jacketCount = 0;

  for (const p of data.products) {
    switch (p.role) {
      case "tshirt":
      case "shirt":
        topCount++;
        break;
      case "pants":
      case "jeans":
        bottomCount++;
        break;
      case "shoes":
        shoesCount++;
        break;
      case "jacket":
        jacketCount++;
        break;
      case "accessory":
        // optional, any count
        break;
    }
  }

  return (
    topCount === 1 &&
    bottomCount === 1 &&
    shoesCount >= 1 &&
    jacketCount <= 1
  );
};
