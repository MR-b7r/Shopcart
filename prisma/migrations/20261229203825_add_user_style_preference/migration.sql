-- CreateTable
CREATE TABLE "UserStylePreference" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "preferredCategories" TEXT[],
    "preferredColors" TEXT[],
    "preferredStyles" TEXT[],
    "topSize" TEXT,
    "bottomSize" TEXT,
    "shoeSize" TEXT,
    "minBudget" INTEGER,
    "maxBudget" INTEGER,
    "onboardingCompleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserStylePreference_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "UserStylePreference_userId_key" ON "UserStylePreference"("userId");
