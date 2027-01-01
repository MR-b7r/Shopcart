"use server";

import { db } from "@/app/db";
import { auth } from "@clerk/nextjs/server";
import { OrderStatus } from "@prisma/client";
import { parseStringify } from "../utils";
import { computeInferredPreferenceProfile } from "../services/preference-analysis";

export const recalculateInferredPreference = async () => {
  try {
    const { userId } = await auth();
    if (!userId) {
      throw new Error("Unauthorized: Please sign in to manage preferences");
    }

    const orders = await db.order.findMany({
      where: {
        userId,
        status: OrderStatus.success,
      },
      orderBy: { createdAt: "desc" },
      include: {
        products: {
          include: {
            product: {
              select: {
                id: true,
                categorySlug: true,
                colors: true,
                sizes: true,
              },
            },
          },
        },
      },
    });

    const items = orders.flatMap(order =>
      order.products.map(orderItem => ({
        orderId: order.id,
        orderCreatedAt: order.createdAt,
        quantity: orderItem.quantity,
        price: orderItem.price,
        product: {
          categorySlug: orderItem.product.categorySlug,
          colors: orderItem.product.colors as string[],
          sizes: orderItem.product.sizes as string[],
        },
      }))
    );

    const profile = computeInferredPreferenceProfile(items);

    if (items.length === 0) {
      // No successful orders: return an empty profile without persisting
      // misleading preferences.
      return parseStringify({
        success: true,
        message: "No successful orders found. Empty inferred profile returned.",
        preference: {
          mostPurchasedCategories: [],
          mostPurchasedColors: [],
          mostPurchasedSizes: [],
          minSpending: null,
          maxSpending: null,
        },
      });
    }

    const result = await db.userInferredPreference.upsert({
      where: { userId },
      update: profile,
      create: {
        userId,
        ...profile,
      },
    });

    return parseStringify({
      success: true,
      message: "Inferred preferences recalculated successfully",
      preference: result,
    });
  } catch (error: any) {
    console.error("Error recalculating inferred preference:", error.message, error);
    throw error;
  }
};

export const getInferredPreference = async () => {
  try {
    const { userId } = await auth();
    if (!userId) {
      throw new Error("Unauthorized: Please sign in to view preferences");
    }

    const preference = await db.userInferredPreference.findUnique({
      where: { userId },
    });

    return parseStringify({
      success: true,
      preference,
    });
  } catch (error: any) {
    console.error("Error getting inferred preference:", error.message, error);
    throw error;
  }
};
