import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/app/db";
import { outfitRecommendationLimiter } from "@/lib/ai/rate-limit";
import { RecommendationService } from "@/lib/ai/services/recommendation-service";
import { OpenRouterProvider } from "@/lib/ai/providers/openrouter";
import { buildFallbackOutfit } from "@/lib/ai/services/fallback-outfit";
import type { Product } from "@prisma/client";

interface OutfitRecommendationResponse {
  title: string;
  description: string;
  explanation: string;
  products: {
    productId: string;
    role: string;
    name: string;
    price: number;
    images: Record<string, string>;
    reason?: string;
  }[];
}

export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized: Please sign in" },
        { status: 401 },
      );
    }

    // Rate limit: 1 request per user per 60 seconds for outfit recommendations
    if (!outfitRecommendationLimiter.tryTake(userId)) {
      return NextResponse.json(
        {
          message:
            "Too many requests. Please wait a minute before requesting another outfit.",
        },
        { status: 429 },
      );
    }

    // Fetch all products (full Product records)
    const products = await db.product.findMany();
    // Fetch explicit user preferences (UserStylePreference)
    const userPreference = await db.userStylePreference?.findUnique({
      where: { userId },
    });

    // Fetch inferred preferences (UserInferredPreference) - fallback if no explicit
    const inferredPreference = await db.userInferredPreference?.findUnique({
      where: { userId },
    });

    // Build user preferences for the AI prompt, explicit takes priority
    const userPreferences = userPreference
      ? {
          preferredCategories: userPreference.preferredCategories ?? [],
          preferredColors: userPreference.preferredColors ?? [],
          preferredStyles: userPreference.preferredStyles ?? [],
          minBudget: userPreference.minBudget ?? undefined,
          maxBudget: userPreference.maxBudget ?? undefined,
        }
      : inferredPreference
        ? {
            preferredCategories:
              inferredPreference.mostPurchasedCategories ?? [],
            preferredColors: inferredPreference.mostPurchasedColors ?? [],
            preferredStyles: [], // styles are not inferred
            minBudget: inferredPreference.minSpending ?? undefined,
            maxBudget: inferredPreference.maxSpending ?? undefined,
          }
        : undefined;

    // Create OpenRouter provider from env
    const apiKey = process.env.OPENROUTER_API_KEY;
    const model = process.env.OPENROUTER_MODEL;
    if (!apiKey || !model) {
      return NextResponse.json(
        { message: "AI provider is not configured" },
        { status: 500 },
      );
    }

    // Create provider instance
    const provider = new OpenRouterProvider({
      apiKey,
      model,
    });

    // Create recommendation service (pass full Product records)
    const recommendationService = new RecommendationService({
      provider,
      products,
      userPreferences,
    });

    let outfit: {
      title: string;
      description: string;
      explanation: string;
      products: { productId: string; role: string; reason?: string }[];
    };

    try {
      outfit = await recommendationService.generateRecommendation();
    } catch (error) {
      // Fallback: deterministic safe outfit
      try {
        outfit = buildFallbackOutfit(products);
      } catch (fallbackError: any) {
        return NextResponse.json(
          { message: "Failed to generate outfit recommendation" },
          { status: 500 },
        );
      }
    }

    // Fetch final product details by returned IDs (server-side, ensures
    // only verified DB products are returned - never AI-generated details).
    const productIds = outfit.products.map((p) => p.productId);
    const finalProducts = await db.product.findMany({
      where: { id: { in: productIds } },
    });
    const productMap = new Map(finalProducts.map((p) => [p.id, p]));

    const responseProducts = outfit.products.map((p) => {
      const product = productMap.get(p.productId);
      if (!product) {
        throw new Error(`Product not found: ${p.productId}`);
      }
      return {
        productId: p.productId,
        role: p.role,
        name: product.name,
        price: product.price,
        images: product.images as Record<string, string>,
        reason: p.reason,
      };
    });

    const response: OutfitRecommendationResponse = {
      title: outfit.title,
      description: outfit.description,
      explanation: outfit.explanation,
      products: responseProducts,
    };
    console.log("Outfit recommendation response:", response);
    return NextResponse.json(response, { status: 200 });
  } catch (error: any) {
    console.error("Outfit recommendation error:", error);
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
