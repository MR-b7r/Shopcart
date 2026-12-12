"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Input } from "./ui/input";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
  placeholder?: string;
  onSearch?: () => void;
}

const SearchBar = ({
  className,
  placeholder = "Search products, brands, and more...",
  onSearch,
}: SearchBarProps) => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlSearch = searchParams.get("search") ?? "";
  const [searchTerm, setSearchTerm] = useState(urlSearch);

  useEffect(() => {
    setSearchTerm(urlSearch);
  }, [urlSearch]);

  const submitSearch = (value: string) => {
    const trimmed = value.trim();
    const params = new URLSearchParams(searchParams.toString());
    if (trimmed) {
      params.set("search", trimmed);
    } else {
      params.delete("search");
    }
    params.delete("page");
    const query = params.toString();
    router.push(query ? `/products?${query}` : "/products", { scroll: false });
    onSearch?.();
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitSearch(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm("");
    if (urlSearch) {
      submitSearch("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={cn("relative w-full", className)}
    >
      <Input
        type="search"
        placeholder={placeholder}
        aria-label="Search products"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="h-10 rounded-full border-border bg-muted/40 text-sm transition-colors focus-visible:bg-background"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-9 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      <button
        type="submit"
        aria-label="Submit search"
        className="absolute right-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
      >
        <Search className="h-3.5 w-3.5" />
      </button>
    </form>
  );
};

export default SearchBar;
