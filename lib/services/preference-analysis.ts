import {
  calculateRecencyWeight,
  type RecencyWeightConfig,
} from "@/lib/config/preference-analysis";
import { InferredPreferenceProfile } from "../types/inferred-preference";

/** Shape of a single purchased product used for analysis. */
export interface AnalyzedProduct {
  categorySlug: string;
  colors: string[];
  sizes: string[];
}

/** Shape of a single order line item used for analysis. */
export interface AnalyzedOrderItem {
  orderId: string;
  orderCreatedAt: Date;
  quantity: number;
  price: number;
  product: AnalyzedProduct;
}

export interface PreferenceAnalysisConfig extends RecencyWeightConfig {
  /** How many top values to keep for each dimension. */
  topN?: number;
}

/** Pure computation: build an inferred preference profile from order items. */
export const computeInferredPreferenceProfile = (
  items: AnalyzedOrderItem[],
  config: PreferenceAnalysisConfig = {}
): InferredPreferenceProfile => {
  const categoryWeights = new Map<string, number>();
  const colorWeights = new Map<string, number>();
  const sizeWeights = new Map<string, number>();
  const orderTotals = new Map<string, number>();

  items.forEach(item => {
    const quantity = item.quantity ?? 1;
    const unitPrice = item.price ?? 0;

    // Accumulate each order's total amount for spending insights.
    const existingTotal = orderTotals.get(item.orderId) ?? 0;
    orderTotals.set(item.orderId, existingTotal + unitPrice * quantity);

    // Each purchased product contributes its category, colors and sizes.
    // Weight: recencyWeight(order) * quantity, so recent purchases matter more.
    const weight = calculateRecencyWeight(item.orderCreatedAt, config) * quantity;

    if (item.product.categorySlug) {
      categoryWeights.set(
        item.product.categorySlug,
        (categoryWeights.get(item.product.categorySlug) ?? 0) + weight
      );
    }

    (item.product.colors ?? []).forEach(color => {
      if (!color) return;
      colorWeights.set(color, (colorWeights.get(color) ?? 0) + weight);
    });

    (item.product.sizes ?? []).forEach(size => {
      if (!size) return;
      sizeWeights.set(size, (sizeWeights.get(size) ?? 0) + weight);
    });
  });

  const topN = config.topN ?? 5;
  const pickTop = (weightedMap: Map<string, number>): string[] =>
    Array.from(weightedMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, topN)
      .map(([key]) => key);

  const totals = Array.from(orderTotals.values());

  return {
    mostPurchasedCategories: pickTop(categoryWeights),
    mostPurchasedColors: pickTop(colorWeights),
    mostPurchasedSizes: pickTop(sizeWeights),
    minSpending: totals.length ? Math.min(...totals) : null,
    maxSpending: totals.length ? Math.max(...totals) : null,
  };
};
