"use client";

import { Star } from "lucide-react";
import React from "react";
import { formatPrice } from "@/lib/utils";

interface ProductInfoProps {
  name: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  onReviewClick?: () => void;
}

export default function ProductInfo({
  name,
  description,
  price,
  rating,
  reviewCount,
  onReviewClick,
}: ProductInfoProps) {
  const displayPrice = formatPrice(price);
  const stars = Math.round(rating);

  const handleReviewsJump = () => {
    if (onReviewClick) {
      onReviewClick();
      return;
    }
    const target = document.getElementById("reviews");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* Product Name */}
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
        {name}
      </h1>

      {/* Rating and Reviews */}
      <button
        type="button"
        onClick={handleReviewsJump}
        className="flex w-fit items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs transition-colors hover:border-foreground/25 hover:bg-muted/50 sm:text-sm"
      >
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                i < stars
                  ? "fill-amber-400 text-amber-400"
                  : "fill-muted text-muted-foreground/40"
              }`}
            />
          ))}
        </div>
        <span className="font-semibold text-foreground">{rating.toFixed(1)}</span>
        <span className="text-muted-foreground">
          ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
        </span>
      </button>

      {/* Price */}
      <div className="flex flex-wrap items-baseline gap-2.5 pt-1">
        <span className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {displayPrice}
        </span>
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">
          Taxes included
        </span>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description}
      </p>
    </div>
  );
}
