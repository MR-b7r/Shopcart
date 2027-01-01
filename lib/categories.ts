import {
  SportShoe,
  Jacket,
  Cap,
  Shirt,
  Tags,
  ShoppingBasket,
  Venus,
  type LucideIcon,
} from "lucide-react";

export interface StoreCategory {
  name: string;
  slug: string;
  description: string;
  icon: LucideIcon;
  type: string;
}
export const STORE_CATEGORIES: StoreCategory[] = [
  {
    name: "All Products",
    slug: "all",
    description: "Browse the full catalog",
    icon: ShoppingBasket,
    type: "all",
  },
  {
    name: "Shirts",
    slug: "shirts",
    description: "Everyday casual and formal shirts",
    icon: Shirt,
    type: "tops",
  },
  {
    name: "Pants",
    slug: "pants",
    description: "Jeans, trousers & chinos",
    icon: Tags,
    type: "bottoms",
  },
  {
    name: "Shoes",
    slug: "shoes",
    description: "Sneakers, runners & boots",
    icon: SportShoe,
    type: "shoes",
  },
  {
    name: "Jackets",
    slug: "jackets",
    description: "Coats, layers & outerwear",
    icon: Jacket,
    type: "jackets",
  },
  {
    name: "Dresses",
    slug: "dresses",
    description: "Effortless everyday silhouettes",
    icon: Venus,
    type: "dresses",
  },
  {
    name: "Caps",
    slug: "caps",
    description: "Everyday caps & headwear",
    icon: Cap,
    type: "accessories",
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
