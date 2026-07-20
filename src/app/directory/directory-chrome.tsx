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
      <section className="border-b border-border bg-card">
        <div className="container py-10 sm:py-12">
          <p className="font-mono text-[11px] tracking-wide text-muted-foreground mb-3">
            DIRECTORY · {totalCount}+ MEMBERS
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight max-w-2xl">
            Find verified people in travel & hospitality
          </h1>
          <p className="mt-3 text-muted-foreground max-w-xl">
            Filter by role, city, rating, and specialization. Open any profile
            to unlock WhatsApp, phone, and email after you register.
          </p>
          <div className="mt-6">
            <DirectorySearchBarServer
              initialQ={filters.q}
              initialCategory={
                filters.category === "all" ? "__all__" : filters.category
              }
              initialCity={filters.city === "__all__" ? "__all__" : filters.city}
              tone="light"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background sticky top-14 z-30">
        <div className="container py-2.5">
          <DirectoryCategoryTabsServer active={activeCategory} />
        </div>
      </section>

      <section className="py-8 sm:py-10">
        <div className="container grid lg:grid-cols-[260px_1fr] gap-8">
          <DirectoryFiltersPanel filters={filters} />
          <div>
            <p className="text-sm text-muted-foreground mb-4">
              Showing{" "}
              <span className="font-mono font-semibold text-foreground">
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
