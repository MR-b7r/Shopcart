-- CreateTable
CREATE TABLE "UserInferredPreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "mostPurchasedCategories" TEXT[],
    "mostPurchasedColors" TEXT[],
    "mostPurchasedSizes" TEXT[],
    "minSpending" INTEGER,
    "maxSpending" INTEGER,
    "lastAnalyzedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserInferredPreference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserInferredPreference_userId_key" ON "UserInferredPreference"("userId");
