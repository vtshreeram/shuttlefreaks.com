import type { Metadata } from "next";
import { LISTINGS } from "@/lib/listings";
import {
  parseFilters,
  filterListings,
  ALL_FILTER,
  type CategoryFilter,
} from "@/lib/filter-listings";
import { CATEGORIES } from "@/lib/categories";
import { DirectoryChrome } from "./directory-chrome";

export const metadata: Metadata = {
  title: "Directory",
  description:
    "Browse verified hotels, content creators, DMCs, and hospitality professionals across India.",
};

interface PageProps {
  searchParams: Record<string, string | string[] | undefined>;
}

export default function DirectoryPage({ searchParams }: PageProps) {
  const filters = parseFilters(searchParams);
  const results = filterListings(filters);

  const activeCategory: CategoryFilter = filters.category;

  return (
    <DirectoryChrome
      totalCount={LISTINGS.length}
      resultCount={results.length}
      results={results}
      filters={filters}
      activeCategory={activeCategory}
    />
  );
}