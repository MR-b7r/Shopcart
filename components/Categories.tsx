"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getCategoryHref, STORE_CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

function CategoriesGrid() {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category") ?? "";
  const currentSearch = searchParams.get("search");

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {STORE_CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isActive =
          selectedCategory === cat.slug ||
          (!selectedCategory && cat.slug === "all");

        return (
          <Link
            key={cat.slug}
            href={getCategoryHref(cat.slug, currentSearch)}
            className={cn(
              "group flex flex-col justify-between gap-4 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-5",
              isActive
                ? "border-neutral-950 bg-neutral-950 text-white shadow-sm"
                : "border-border/80 bg-card text-card-foreground hover:border-foreground/20",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-accent text-accent-foreground group-hover:bg-neutral-950 group-hover:text-primary",
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              <ArrowUpRight
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                {cat.name}
              </h3>
              <p
                className={cn(
                  "mt-0.5 line-clamp-1 text-xs",
                  isActive ? "text-white/75" : "text-muted-foreground",
                )}
              >
                {cat.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

const Categories = () => {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-accent-foreground">
            Collections
          </div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Featured Categories
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Explore curated styles and everyday essentials by department.
          </p>
        </div>

        <Link
          href="/products"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          View all products
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {STORE_CATEGORIES.map((cat) => (
              <div
                key={cat.slug}
                className="h-28 animate-pulse rounded-2xl border border-border bg-muted/40"
              />
            ))}
          </div>
        }
      >
        <CategoriesGrid />
      </Suspense>
    </section>
  );
};

export default Categories;
