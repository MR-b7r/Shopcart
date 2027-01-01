"use server";

import { db } from "@/app/db";
import { auth } from "@clerk/nextjs/server";
import { parseStringify } from "../utils";
import {
  CreateUserPreferenceSchema,
  UpdateUserPreferenceSchema,
  type CreateUserPreferenceInput,
  type UpdateUserPreferenceInput,
} from "../types/user-preference";

export const createUserPreference = async (
  data: CreateUserPreferenceInput,
) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      throw new Error("Unauthorized: Please sign in to manage preferences");
    }

    const validatedData = CreateUserPreferenceSchema.parse(data);

    // Check if preference already exists
    const existing = await db.userStylePreference.findUnique({
      where: { userId },
    });

    if (existing) {
      throw new Error("User preferences already exist. Use update instead.");
    }

    const preference = await db.userStylePreference.create({
      data: {
        userId,
        preferredCategories: validatedData.preferredCategories,
        preferredColors: validatedData.preferredColors,
        preferredStyles: validatedData.preferredStyles,
        topSize: validatedData.topSize,
        bottomSize: validatedData.bottomSize,
        shoeSize: validatedData.shoeSize,
        minBudget: validatedData.minBudget,
        maxBudget: validatedData.maxBudget,
        onboardingCompleted: validatedData.onboardingCompleted,
      },
    });

    return parseStringify({
      success: true,
      message: "Preferences created successfully",
      preference,
    });
  } catch (error: any) {
    console.error("Error creating user preference:", error.message, error);
    throw error;
  }
};

export const getUserPreference = async () => {
  try {
    const { userId } = await auth();
    if (!userId) {
      throw new Error("Unauthorized: Please sign in to view preferences");
    }

    const preference = await db.userStylePreference.findUnique({
      where: { userId },
    });

    return parseStringify({
      success: true,
      preference,
    });
  } catch (error: any) {
    console.error("Error getting user preference:", error.message, error);
    throw error;
  }
};

export const updateUserPreference = async (
  data: UpdateUserPreferenceInput,
) => {
  try {
    const { userId } = await auth();
    if (!userId) {
      throw new Error("Unauthorized: Please sign in to update preferences");
    }

    const validatedData = UpdateUserPreferenceSchema.parse(data);

    const preference = await db.userStylePreference.upsert({
      where: { userId },
      update: {
        preferredCategories: validatedData.preferredCategories,
        preferredColors: validatedData.preferredColors,
        preferredStyles: validatedData.preferredStyles,
        topSize: validatedData.topSize,
        bottomSize: validatedData.bottomSize,
        shoeSize: validatedData.shoeSize,
        minBudget: validatedData.minBudget,
        maxBudget: validatedData.maxBudget,
        onboardingCompleted: validatedData.onboardingCompleted,
      },
      create: {
        userId,
        preferredCategories: validatedData.preferredCategories ?? [],
        preferredColors: validatedData.preferredColors ?? [],
        preferredStyles: validatedData.preferredStyles ?? [],
        topSize: validatedData.topSize,
        bottomSize: validatedData.bottomSize,
        shoeSize: validatedData.shoeSize,
        minBudget: validatedData.minBudget,
        maxBudget: validatedData.maxBudget,
        onboardingCompleted: validatedData.onboardingCompleted ?? false,
      },
    });

    return parseStringify({
      success: true,
      message: "Preferences updated successfully",
      preference,
    });
  } catch (error: any) {
    console.error("Error updating user preference:", error.message, error);
    throw error;
  }
};
