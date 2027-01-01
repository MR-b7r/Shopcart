import type { Product } from "@prisma/client";

export interface FallbackOutfitProduct {
  productId: string;
  role: "tshirt" | "shirt" | "pants" | "jeans" | "shoes" | "jacket" | "accessory";
  reason?: string;
}

export interface FallbackOutfit {
  title: string;
  description: string;
  explanation: string;
  products: FallbackOutfitProduct[];
}

/**
 * Deterministic fallback outfit built from backend rules:
 * - exactly one top (t-shirt or shirt category)
 * - exactly one bottom (pants or jeans category)
 * - at least one shoes product
 * - at most one jacket (optional)
 *
 * Color harmony: if possible, choose products sharing a color with
 * the top product; otherwise take the first available in the category.
 * Throws if a required category is missing.
 */
export function buildFallbackOutfit(products: Product[]): FallbackOutfit {
  // Categorize products
  const tops = products.filter((p) => p.categorySlug === "t-shirts" || p.categorySlug === "shirts");
  const bottoms = products.filter((p) => p.categorySlug === "pants" || p.categorySlug === "jeans");
  const shoes = products.filter((p) => p.categorySlug === "shoes");
  const jackets = products.filter((p) => p.categorySlug === "jackets");

  if (tops.length === 0) throw new Error("No top product available for fallback outfit");
  if (bottoms.length === 0) throw new Error("No bottom product available for fallback outfit");
  if (shoes.length === 0) throw new Error("No shoes product available for fallback outfit");

  // Pick top: prefer first with a color
  let top = tops[0];
  // Pick bottom that shares a color with top, if possible
  const topColors = new Set(top.colors);
  let bottom = bottoms.find((b) => b.colors.some((c) => topColors.has(c))) ?? bottoms[0];
  // Pick shoes that shares a color with top, if possible
  let shoe = shoes.find((s) => s.colors.some((c) => topColors.has(c))) ?? shoes[0];

  // Optional jacket: share a color with top if possible
  let jacket: Product | undefined;
  if (jackets.length > 0) {
    jacket = jackets.find((j) => j.colors.some((c) => topColors.has(c)));
  }

  const productsOut: FallbackOutfitProduct[] = [
    { productId: top.id, role: top.categorySlug === "t-shirts" ? "tshirt" : "shirt", reason: "Fallback top" },
    { productId: bottom.id, role: bottom.categorySlug === "pants" ? "pants" : "jeans", reason: "Fallback bottom" },
    { productId: shoe.id, role: "shoes", reason: "Fallback shoes" },
  ];
  if (jacket) {
    productsOut.push({ productId: jacket.id, role: "jacket", reason: "Fallback jacket" });
  }

  return {
    title: "Everyday Safe Outfit",
    description: "A simple, guaranteed-composable outfit built from the available catalog.",
    explanation:
      "This fallback outfit is constructed deterministically from available products. " +
      "Top, bottom, and shoes are selected from their primary categories; where possible " +
      "products share a color with the top piece.",
    products: productsOut,
  };
}
