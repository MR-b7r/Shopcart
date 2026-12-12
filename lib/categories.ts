import {
  BriefcaseBusiness,
  Footprints,
  Glasses,
  Hand,
  Shirt,
  ShoppingBasket,
  Venus,
  type LucideIcon,
} from "lucide-react";

export interface StoreCategory {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
}

export const STORE_CATEGORIES: StoreCategory[] = [
  {
    name: "All Products",
    slug: "all",
    description: "Browse the full catalog",
    icon: ShoppingBasket,
  },
  {
    name: "T-Shirts",
    slug: "t-shirts",
    description: "Everyday essentials & tees",
    icon: Shirt,
  },
  {
    name: "Shoes",
    slug: "shoes",
    description: "Sneakers, runners & boots",
    icon: Footprints,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Audio gear, eyewear & caps",
    icon: Glasses,
  },
  {
    name: "Bags",
    slug: "bags",
    description: "Backpacks, totes & carryalls",
    icon: BriefcaseBusiness,
  },
  {
    name: "Dresses",
    slug: "dresses",
    description: "Effortless everyday silhouettes",
    icon: Venus,
  },
  {
    name: "Jackets",
    slug: "jackets",
    description: "Coats, layers & outerwear",
    icon: Shirt,
  },
  {
    name: "Gloves",
    slug: "gloves",
    description: "Cold-weather & sport grip",
    icon: Hand,
  },
];

export function getCategoryHref(slug: string, currentSearch?: string | null) {
  const params = new URLSearchParams();
  if (slug && slug !== "all") {
    params.set("category", slug);
  }
  if (currentSearch) {
    params.set("search", currentSearch);
  }
  const query = params.toString();
  return query ? `/products?${query}` : "/products";
}
