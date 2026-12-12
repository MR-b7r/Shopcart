"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Home,
  Menu,
  Package,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import SearchBar from "./SearchBar";
import ShoppingCartIcon from "./ShoppingCartIcon ";
import ProfileButton from "./ProfileButton ";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { getCategoryHref, STORE_CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const navLinkClass = (active: boolean) =>
    cn(
      "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
      active
        ? "bg-muted text-foreground"
        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
    );

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:h-20 sm:px-6">
        {/* Left: Mobile drawer + Brand + Desktop links */}
        <div className="flex items-center gap-2 sm:gap-3 lg:gap-8">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-full md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent
              side="left"
              className="flex w-[88vw] max-w-sm flex-col gap-0 p-0"
            >
              <SheetHeader className="border-b border-border px-5 py-4 text-left">
                <SheetTitle className="flex items-center gap-1.5 text-lg font-bold tracking-tight">
                  <span>SHOP</span>
                  <span className="rounded-md bg-primary px-1.5 py-0.5 text-xs font-extrabold text-primary-foreground">
                    CART
                  </span>
                </SheetTitle>
                <SheetDescription className="text-xs">
                  Browse categories, search gear, or track your orders.
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
                <Suspense fallback={null}>
                  <SearchBar
                    placeholder="Search products..."
                    onSearch={() => setMobileMenuOpen(false)}
                  />
                </Suspense>

                <div className="space-y-1.5">
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Navigation
                  </p>
                  <nav
                    aria-label="Mobile navigation"
                    className="flex flex-col gap-1"
                  >
                    <SheetClose asChild>
                      <Link
                        href="/"
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                          pathname === "/"
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                        )}
                      >
                        <Home className="h-4 w-4" />
                        Home
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/products"
                        className={cn(
                          "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                          pathname === "/products"
                            ? "bg-muted text-foreground"
                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                        )}
                      >
                        <ShoppingBag className="h-4 w-4" />
                        Shop All Products
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link
                        href="/products?sort=newest"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
                      >
                        <Sparkles className="h-4 w-4" />
                        New Arrivals
                      </Link>
                    </SheetClose>
                    <SignedIn>
                      <SheetClose asChild>
                        <Link
                          href="/orders"
                          className={cn(
                            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                            pathname.startsWith("/orders")
                              ? "bg-muted text-foreground"
                              : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                          )}
                        >
                          <Package className="h-4 w-4" />
                          My Orders
                        </Link>
                      </SheetClose>
                    </SignedIn>
                  </nav>
                </div>

                <div className="space-y-2">
                  <p className="px-2 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                    Categories
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {STORE_CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <SheetClose key={cat.slug} asChild>
                          <Link
                            href={getCategoryHref(cat.slug)}
                            className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-card px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-foreground/20 hover:bg-muted/50"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-accent-foreground" />
                            <span className="truncate">{cat.name}</span>
                          </Link>
                        </SheetClose>
                      );
                    })}
                  </div>
                </div>
              </div>

              <SignedOut>
                <SheetFooter className="border-t border-border p-4">
                  <SignInButton mode="modal">
                    <Button className="w-full rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                      Sign in to your account
                    </Button>
                  </SignInButton>
                </SheetFooter>
              </SignedOut>
            </SheetContent>
          </Sheet>

          <Link
            href="/"
            className="inline-flex items-center gap-1 text-base font-bold tracking-tight sm:text-lg"
          >
            <span>Shop</span>
            <span className="rounded-md bg-primary px-1.5 py-0.5 text-xs font-extrabold text-primary-foreground sm:text-sm">
              CART
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            <Link
              href="/products"
              className={navLinkClass(pathname === "/products")}
            >
              Shop
            </Link>
            <Link href="/products?sort=newest" className={navLinkClass(false)}>
              New Arrivals
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Categories
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-72 p-2">
                <DropdownMenuLabel className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Browse by Category
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="grid grid-cols-1 gap-0.5">
                  {STORE_CATEGORIES.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <DropdownMenuItem key={cat.slug} asChild>
                        <Link
                          href={getCategoryHref(cat.slug)}
                          className="flex cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2"
                        >
                          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium leading-none">
                              {cat.name}
                            </p>
                            <p className="mt-1 truncate text-xs text-muted-foreground">
                              {cat.description}
                            </p>
                          </div>
                        </Link>
                      </DropdownMenuItem>
                    );
                  })}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            <SignedIn>
              <Link
                href="/orders"
                className={navLinkClass(pathname.startsWith("/orders"))}
              >
                Orders
              </Link>
            </SignedIn>
          </nav>
        </div>

        {/* Center/Right: Desktop Search */}
        <div className="hidden flex-1 justify-end lg:flex">
          <Suspense
            fallback={
              <div className="h-10 w-full max-w-sm rounded-full bg-muted/50" />
            }
          >
            <SearchBar className="max-w-sm xl:max-w-md" />
          </Suspense>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileSearchOpen((prev) => !prev)}
            className="rounded-full lg:hidden"
            aria-label={mobileSearchOpen ? "Close search" : "Open search"}
            aria-expanded={mobileSearchOpen}
          >
            {mobileSearchOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </Button>

          <div className="flex min-h-9 min-w-9 items-center justify-center">
            <ShoppingCartIcon />
          </div>

          <SignedOut>
            <SignInButton mode="modal">
              <Button
                size="sm"
                className="h-9 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground hover:bg-primary/90 sm:text-sm"
              >
                Sign in
              </Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <ProfileButton />
          </SignedIn>
        </div>
      </div>

      {/* Expandable Search Bar for Mobile & Tablet (< lg) */}
      {mobileSearchOpen && (
        <div className="border-t border-border/70 bg-background px-4 py-3 lg:hidden">
          <div className="mx-auto max-w-7xl">
            <Suspense fallback={null}>
              <SearchBar
                placeholder="Search products, brands, and more..."
                onSearch={() => setMobileSearchOpen(false)}
              />
            </Suspense>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
