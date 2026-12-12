"use client";

import { ProductType } from "@/lib/types";
import { Check, Minus, Plus, ShoppingBag, Zap } from "lucide-react";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useCartStore from "@/stores/cartStore";
import { toast } from "react-toastify";
import { cn } from "@/lib/utils";

const ProductInteraction = ({
  product,
  selectedSize,
  selectedColor,
}: {
  product: ProductType;
  selectedSize: string;
  selectedColor: string;
}) => {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const { addToCart } = useCartStore();

  const activeSize = searchParams.get("size") || selectedSize;
  const activeColor = searchParams.get("color") || selectedColor;

  const handleTypeChange = (type: "size" | "color", value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(type, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const handleQuantityChange = (type: "increment" | "decrement") => {
    if (type === "increment") {
      setQuantity((prev) => prev + 1);
    } else if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      ...product,
      selectedSize: activeSize,
      selectedColor: activeColor,
      quantity,
    });
    setJustAdded(true);
    toast.success("Product added to cart");
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleBuyNow = () => {
    addToCart({
      ...product,
      selectedSize: activeSize,
      selectedColor: activeColor,
      quantity,
    });
    router.push("/cart");
  };

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-border/80 bg-card p-5 shadow-xs sm:p-6">
      {/* Size */}
      {product.sizes.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-muted-foreground">
              Size
            </span>
            <span className="font-medium uppercase text-foreground">
              {activeSize}
            </span>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Select size"
          >
            {product.sizes.map((size) => {
              const isSelected = activeSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleTypeChange("size", size)}
                  aria-pressed={isSelected}
                  className={cn(
                    "min-w-10 rounded-xl border px-3.5 py-2 text-xs font-semibold uppercase transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-foreground bg-foreground text-background shadow-xs"
                      : "border-border bg-background text-foreground hover:border-foreground/40 hover:bg-muted/60",
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Color */}
      {product.colors.length > 0 && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold uppercase tracking-wider text-muted-foreground">
              Color
            </span>
            <span className="font-medium capitalize text-foreground">
              {activeColor}
            </span>
          </div>
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Select color"
          >
            {product.colors.map((color) => {
              const isSelected = activeColor === color;
              return (
                <button
                  key={color}
                  type="button"
                  onClick={() => handleTypeChange("color", color)}
                  aria-label={`Select color ${color}`}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full border transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "scale-105 border-foreground ring-2 ring-foreground/20"
                      : "border-transparent hover:scale-105",
                  )}
                >
                  <span
                    className="size-6 rounded-full ring-1 ring-inset ring-black/15"
                    style={{ backgroundColor: color }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quantity & Actions */}
      <div className="flex flex-col gap-3 border-t border-border/60 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex h-11 items-center rounded-full border border-border bg-background px-1"
            role="group"
            aria-label="Quantity"
          >
            <button
              type="button"
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
              onClick={() => handleQuantityChange("decrement")}
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-9 text-center font-mono text-sm font-semibold">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => handleQuantityChange("increment")}
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button
            type="button"
            onClick={handleAddToCart}
            size="lg"
            className="h-11 flex-1 rounded-full bg-primary px-6 text-sm font-semibold transition-all hover:bg-primary/90"
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 text-primary" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </>
            )}
          </Button>
        </div>

        <Button
          type="button"
          onClick={handleBuyNow}
          variant="outline"
          size="lg"
          className="h-11 w-full rounded-full text-sm font-semibold"
        >
          <Zap className="h-4 w-4" />
          Buy Now
        </Button>
      </div>
    </div>
  );
};

export default ProductInteraction;
