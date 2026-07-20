import { Badge } from "@/components/ui/badge";
import { ListingsGrid } from "@/components/listings/listing-card";
import { DirectorySearchBarServer } from "@/components/listings/directory-search-server";
import { DirectoryCategoryTabsServer } from "@/components/listings/directory-category-tabs-server";
import { DirectoryFiltersPanel } from "@/components/listings/directory-filters-panel";
import type { Listing } from "@/lib/listings";
import type { DirectoryFilters } from "@/lib/filter-listings";

interface Props {
  totalCount: number;
  resultCount: number;
  results: Listing[];
  filters: DirectoryFilters;
  activeCategory: "all" | import("@/lib/categories").CategorySlug;
}

export function DirectoryChrome({
  totalCount,
  resultCount,
  results,
  filters,
  activeCategory,
}: Props) {
  return (
    <>
      <section className="border-b border-border bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 text-white">
        <div className="container py-12 sm:py-16">
          <Badge variant="accent" className="mb-3">
            Directory
          </Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl">
            {totalCount}+ verified members across India
          </h1>
          <p className="mt-3 text-indigo-100/80 max-w-xl">
            Filter by role, city, rating, and specialization. Click any profile
            to unlock direct WhatsApp, phone, and email.
          </p>
          <div className="mt-7">
            <DirectorySearchBarServer
              initialQ={filters.q}
              initialCategory={
                filters.category === "all" ? "__all__" : filters.category
              }
              initialCity={filters.city === "__all__" ? "__all__" : filters.city}
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background sticky top-16 z-30">
        <div className="container py-3">
          <DirectoryCategoryTabsServer active={activeCategory} />
        </div>
      </section>

      <section className="py-10">
        <div className="container grid lg:grid-cols-[280px_1fr] gap-8">
          <DirectoryFiltersPanel filters={filters} />
          <div>
            <p className="text-sm text-muted-foreground mb-5">
              Showing{" "}
              <span className="font-semibold text-foreground">
                {resultCount}
              </span>{" "}
              {resultCount === 1 ? "result" : "results"}
            </p>
            <ListingsGrid
              listings={results}
              emptyMessage="No members match these filters yet — try clearing some."
            />
          </div>
        </div>
      </section>
    </>
  );
}