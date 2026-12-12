import { PackageSearch } from "lucide-react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { ProductType } from "@/lib/types";
import Filter from "./Filter";
import { getProducts } from "@/lib/actions/product.actions";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const ProductList = async ({
  category,
  sort,
  search,
  params,
}: {
  category: string;
  sort?: string;
  search?: string;
  params: "homepage" | "products";
}) => {
  const isHomepage = params === "homepage";
  const products: ProductType[] = await getProducts({
    category: category || "",
    sort: sort || "newest",
    search: search || "",
    limit: isHomepage ? "8" : "",
  });

  if (products.length === 0) {
    return (
      <div className="flex min-h-60 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
        <span className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <PackageSearch aria-hidden="true" className="size-6" />
        </span>
        <h3 className="text-lg font-semibold">No products found</h3>
        <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
          Check back soon for new drops or explore the full catalog.
        </p>
        <Button asChild variant="outline" size="sm" className="mt-4 rounded-full">
          <Link href="/products">Browse All Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      {params === "products" && (
        <Filter filterType="sort" defaultValue="newest" />
      )}

      <div
        className={cn(
          "grid grid-cols-1 gap-5 sm:grid-cols-2",
          isHomepage
            ? "lg:grid-cols-4 lg:gap-6"
            : "lg:grid-cols-3 lg:gap-7",
        )}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            variant={isHomepage ? "homepage" : "catalog"}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
