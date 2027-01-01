import type { OutfitResult } from "../schemas/outfit-schema";

/** System prompt that tells the model it must return valid JSON obeying the outfit schema. */
export const outfitSystemPrompt = `You are an expert fashion stylist. Your job is to recommend a complete, compatible outfit from a provided catalog of products.

Return ONLY valid JSON that conforms to the following schema (no prose, no markdown code fences, no explanations outside the JSON):

{
  "title": "<catchy outfit title>",
  "description": "<brief paragraph describing the outfit's vibe and occasion>",
  "explanation": "<why this outfit works: color compatibility, style harmony, how the pieces complement each other>",
  "products": [
    {
      "productId": "<must be a valid product ID from the provided catalog>",
      "role": "<one of: tshirt | shirt | pants | jeans | shoes | jacket | accessory>"
    }
  ]
}

Outfit structure rules to follow:
- The outfit must include exactly one top (tshirt or shirt).
- The outfit must include exactly one bottom (pants or jeans).
- The outfit must include at least one pair of shoes.
- Optionally, the outfit may include at most one jacket and any number of accessories.
- Products must be drawn exclusively from the provided catalog — never invent product IDs.
- Favor color compatibility: explain which colors match and why.
- Favor style harmony: explain how the style of each piece fits the overall look.
- Avoid suggesting colors or styles that clash (e.g., neon green with bright red unless explicitly requested).

Your output will be validated against the schema and the above structural rules. If the generated outfit does not satisfy the structure, it will be rejected and the system will attempt a controlled retry or fallback.`;

/** Formats the products list and user preferences into a human-readable prompt segment. */
export function buildOutfitUserPrompt({
  products,
  userPreferences,
}: {
  products: {
    id: string;
    name: string;
    category: string;
    colors: string[];
    sizes: string[];
    price: number;
    images: Record<string, string>;
  }[];
  userPreferences?: {
    preferredCategories?: string[];
    preferredColors?: string[];
    preferredStyles?: string[];
    minBudget?: number;
    maxBudget?: number;
  };
}): string {
  const productSummaries = products.map((p) => {
    const colors = p.colors.join(", ");
    const sizes = p.sizes.join(", ");
    return `- ID: ${p.id}, name: ${p.name}, category: ${p.category}, colors: [${colors}], sizes: [${sizes}], price: $${p.price}, images: ${JSON.stringify(p.images)}`;
  }).join("\n");

  const prefsSection = userPreferences
    ? `\nUser Preferences:\n` +
      `- Preferred categories: ${(userPreferences.preferredCategories ?? [])
          .filter(Boolean)
          .join(", ") || "none"}\n` +
      `- Preferred colors: ${(userPreferences.preferredColors ?? [])
          .filter(Boolean)
          .join(", ") || "none"}\n` +
      `- Preferred styles: ${(userPreferences.preferredStyles ?? [])
          .filter(Boolean)
          .join(", ") || "none"}\n` +
      `- Min budget: $${userPreferences.minBudget ?? 0}\n` +
      `- Max budget: $${userPreferences.maxBudget ?? 0}\n`
    : "";

  return `Available products (use product IDs only, never invent IDs):

${productSummaries}

${prefsSection}

Select products that form a compatible outfit. Return the result as JSON matching the schema exactly.`;

}
