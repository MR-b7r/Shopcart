"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: Record<string, string>;
  selectedColor: string;
  productName: string;
}

export default function ProductGallery({
  images,
  selectedColor,
  productName,
}: ProductGalleryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const imageArray = Object.entries(images ?? {});
  const urlColor = searchParams.get("color") || selectedColor;
  const [activeColor, setActiveColor] = useState(urlColor);
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    setActiveColor(urlColor);
  }, [urlColor]);

  const currentImageUrl =
    images?.[activeColor] ?? imageArray[0]?.[1] ?? "/headphones-landing.jpg";
  const matchedIndex = imageArray.findIndex(
    ([color, url]) => color === activeColor || url === currentImageUrl,
  );
  const currentIndex = matchedIndex >= 0 ? matchedIndex : 0;

  const updateColor = (color: string) => {
    setActiveColor(color);
    const params = new URLSearchParams(searchParams.toString());
    params.set("color", color);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const goToPrevious = () => {
    if (imageArray.length <= 1) return;
    const newIndex =
      currentIndex === 0 ? imageArray.length - 1 : currentIndex - 1;
    updateColor(imageArray[newIndex][0]);
  };

  const goToNext = () => {
    if (imageArray.length <= 1) return;
    const newIndex =
      currentIndex === imageArray.length - 1 ? 0 : currentIndex + 1;
    updateColor(imageArray[newIndex][0]);
  };

  return (
    <div className="flex w-full flex-col gap-3.5 sm:gap-4">
      {/* Main Gallery */}
      <div className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-border/80 bg-muted/35 sm:aspect-[4/5]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImageUrl}
            initial={{ opacity: 0.4, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative h-full w-full p-4 sm:p-8"
            onHoverStart={() => setIsZoomed(true)}
            onHoverEnd={() => setIsZoomed(false)}
          >
            <Image
              src={currentImageUrl}
              alt={`${productName} in ${activeColor || "default"}`}
              fill
              className={cn(
                "object-contain transition-transform duration-500 ease-out",
                isZoomed ? "scale-105" : "scale-100",
              )}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        {imageArray.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              className="absolute left-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/70 bg-background/85 text-foreground shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:left-4 sm:size-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="absolute right-3 top-1/2 z-10 flex size-9 -translate-y-1/2 items-center justify-center rounded-full border border-border/70 bg-background/85 text-foreground shadow-sm backdrop-blur-md transition-all hover:scale-105 hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-4 sm:size-10"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Image Counter */}
            <div className="pointer-events-none absolute bottom-3.5 left-1/2 -translate-x-1/2 rounded-full border border-border/60 bg-background/85 px-3 py-1 font-mono text-[11px] font-medium text-foreground shadow-xs backdrop-blur-md">
              {currentIndex + 1} / {imageArray.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {imageArray.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {imageArray.map(([color, url]) => {
            const isSelected = color === activeColor || url === currentImageUrl;
            return (
              <motion.button
                key={color}
                type="button"
                onClick={() => updateColor(color)}
                className={cn(
                  "relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border bg-muted/40 p-1.5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-22 sm:w-20",
                  isSelected
                    ? "border-foreground ring-2 ring-foreground/20"
                    : "border-border hover:border-foreground/35",
                )}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                aria-label={`View ${color} image`}
                aria-current={isSelected}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={url}
                    alt={`${productName} in ${color}`}
                    fill
                    className="object-contain"
                    sizes="80px"
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}
