import { z } from "zod";
import type { Product } from "@prisma/client";
import type { OpenRouterProvider } from "../providers/openrouter";
import {
  OutfitResponseSchema,
  validateOutfitStructure,
  type OutfitResult,
} from "../schemas/outfit-schema";
import {
  outfitSystemPrompt,
  buildOutfitUserPrompt,
} from "../prompts/outfit-prompt";

export interface RecommendationUserPreferences {
  preferredCategories?: string[];
  preferredColors?: string[];
  preferredStyles?: string[];
  minBudget?: number;
  maxBudget?: number;
}

export interface RecommendationServiceConfig {
  provider: OpenRouterProvider;
  products: Product[];
  userPreferences?: RecommendationUserPreferences;
  /** Maximum retries after the first attempt fails validation/API call. */
  maxRetries?: number;
}

export class RecommendationService {
  private readonly provider: OpenRouterProvider;
  private readonly products: Product[];
  private readonly userPreferences?: RecommendationUserPreferences;
  private readonly maxRetries: number;

  constructor(config: RecommendationServiceConfig) {
    this.provider = config.provider;
    this.products = config.products;
    this.userPreferences = config.userPreferences;
    this.maxRetries = config.maxRetries ?? 1;
  }

  async generateRecommendation(): Promise<OutfitResult> {
    const validIds = new Set(this.products.map((p) => p.id));
    const messages = [
      { role: "system" as const, content: outfitSystemPrompt },
      {
        role: "user" as const,
        content: buildOutfitUserPrompt({
          products: this.products.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.categorySlug,
            colors: p.colors,
            sizes: p.sizes,
            price: p.price,
            images:
              (p.images as Record<string, string> | null) ??
              ({} as Record<string, string>),
          })),
          userPreferences: this.userPreferences,
        }),
      },
    ];

    const jsonSchema = z.toJSONSchema(OutfitResponseSchema) as Record<
      string,
      unknown
    >;

    let lastError: unknown;

    for (let attempt = 0; attempt <= this.maxRetries; attempt++) {
      try {
        const { content } = await this.provider.chat({
          messages,
          responseSchema: jsonSchema,
        });

        const validated = validateRecommendationPayload(
          content,
          validIds
        );

        return validated;
      } catch (error) {
        lastError = error;
        if (attempt === this.maxRetries) break;
      }
    }

    throw new Error(
      `Failed to generate recommendation: ${
        lastError instanceof Error ? lastError.message : String(lastError)
      }`
    );
  }
}

/**
 * Parse and strictly validate an AI response payload against the outfit
 * schema, structural rules, and the available product catalog.
 */
export function validateRecommendationPayload(
  content: string,
  validProductIds: Set<string>
): OutfitResult {
  const parsed = JSON.parse(content);
  const validated = OutfitResponseSchema.parse(parsed);

  if (!validateOutfitStructure(validated)) {
    throw new Error("Invalid outfit structure");
  }

  const seen = new Set<string>();
  for (const item of validated.products) {
    if (!validProductIds.has(item.productId)) {
      throw new Error(`Unknown product ID: ${item.productId}`);
    }
    if (seen.has(item.productId)) {
      throw new Error(`Duplicate product ID: ${item.productId}`);
    }
    seen.add(item.productId);
  }

  return validated;
}
