"use client";

import useCartStore from "@/stores/cartStore";
import { ProductType } from "@/lib/types";
import { Check, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-toastify";
import { Button } from "./ui/button";
import { cn, formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: ProductType;
  variant?: "homepage" | "catalog";
}

const ProductCard = ({ product, variant = "catalog" }: ProductCardProps) => {
  const { addToCart } = useCartStore();
  const sizes = product.sizes ?? [];
  const colors = product.colors ?? [];
  const images = (product.images as Record<string, string>) ?? {};

  const [selectedSize, setSelectedSize] = useState(sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(colors[0] ?? "");
  const [justAdded, setJustAdded] = useState(false);

  const activeImage =
    images[selectedColor] ||
    Object.values(images)[0] ||
    "/headphones-landing.jpg";

  const isHomepage = variant === "homepage";

  const handleAddToCart = () => {
    addToCart({
      ...product,
      quantity: 1,
      selectedSize,
      selectedColor,
    });
    setJustAdded(true);
    toast.success("Product added to cart!");
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card transition-all duration-300 ease-out",
        isHomepage
          ? "hover:-translate-y-1 hover:border-foreground/15 hover:shadow-xl hover:shadow-black/5"
          : "shadow-xs hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-lg",
      )}
    >
      <Link
        href={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden bg-muted/60"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src={activeImage}
            alt={product.name}
            fill
            sizes={
              isHomepage
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        {/* Color swatches + size count meta */}
        {(colors.length > 0 || (isHomepage && sizes.length > 0)) && (
          <div className="flex items-center justify-between gap-2">
            {colors.length > 0 ? (
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Available colors"
              >
                {colors.map((color) => {
                  const isActive = selectedColor === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color}`}
                      aria-pressed={isActive}
                      className={cn(
                        "flex size-5 items-center justify-center rounded-full border transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isActive
                          ? "scale-110 border-foreground"
                          : "border-transparent hover:scale-105",
                      )}
                    >
                      <span
                        className="size-3.5 rounded-full ring-1 ring-inset ring-black/15"
                        style={{ backgroundColor: color }}
                      />
                    </button>
                  );
                })}
              </div>
            ) : (
              <span />
            )}

            {isHomepage && sizes.length > 0 && (
              <span className="text-[11px] font-medium text-muted-foreground">
                {sizes.length} {sizes.length === 1 ? "size" : "sizes"}
              </span>
            )}
          </div>
        )}

        <div className="space-y-1">
          <Link href={`/products/${product.id}`} className="block">
            <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-card-foreground transition-colors group-hover:text-foreground">
              {product.name}
            </h3>
          </Link>
          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {product.shortDescription}
          </p>
        </div>

        {/* Full size selector pills for catalog view */}
        {!isHomepage && sizes.length > 0 && (
          <div className="space-y-1.5 pt-1">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Size
            </span>
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Available sizes"
            >
              {sizes.map((size) => {
                const isActive = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={isActive}
                    className={cn(
                      "rounded-md border px-2.5 py-1 text-[11px] font-medium uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground hover:border-foreground/40 hover:bg-muted",
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/60 pt-3">
          <p className="font-mono text-base font-bold tracking-tight text-foreground">
            {formatPrice(product.price)}
          </p>

          <Button
            type="button"
            onClick={handleAddToCart}
            size="sm"
            className={cn(
              "rounded-full text-xs font-semibold transition-all duration-200",
              isHomepage ? "h-8 px-3.5" : "px-4",
            )}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-primary" />
                Added
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                {isHomepage ? "Add" : "Add to Cart"}
              </>
            )}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
