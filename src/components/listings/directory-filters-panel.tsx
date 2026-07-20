"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { CITIES, SPECIALIZATIONS } from "@/lib/categories";
import type { DirectoryFilters } from "@/lib/filter-listings";
import { cn } from "@/lib/utils";

interface Props {
  filters: DirectoryFilters;
}

const ALL = "__all__";

export function DirectoryFiltersPanel({ filters }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [openMobile, setOpenMobile] = React.useState(false);

  const currentSpecs =
    filters.category === "all"
      ? Array.from(new Set(Object.values(SPECIALIZATIONS).flat()))
      : SPECIALIZATIONS[filters.category];

  function update(next: Partial<DirectoryFilters>) {
    const usp = new URLSearchParams(params.toString());
    const apply = (key: string, value: string | null) => {
      if (value === null || value === "" || value === ALL) usp.delete(key);
      else usp.set(key, value);
    };
    if ("category" in next) apply("category", next.category === "all" ? null : next.category ?? null);
    if ("city" in next) apply("city", next.city === ALL ? null : next.city ?? null);
    if ("q" in next) apply("q", next.q ?? null);
    if ("verifiedOnly" in next) apply("verified", next.verifiedOnly ? "1" : null);
    if ("minRating" in next) apply("rating", next.minRating && next.minRating > 0 ? String(next.minRating) : null);
    if ("specs" in next) apply("specs", next.specs && next.specs.length > 0 ? next.specs.join(",") : null);

    const qs = usp.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function setCity(c: string) {
    update({ city: c });
  }

  function setRating(r: number) {
    update({ minRating: r });
  }

  function toggleSpec(s: string) {
    const next = filters.specs.includes(s)
      ? filters.specs.filter((x) => x !== s)
      : [...filters.specs, s];
    update({ specs: next });
  }

  function clearAll() {
    router.push(pathname);
  }

  const Panel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between lg:hidden">
        <h3 className="font-semibold">Filters</h3>
        <button
          onClick={() => setOpenMobile(false)}
          className="text-sm text-muted-foreground"
        >
          Close
        </button>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
          <Filter className="h-3.5 w-3.5" />
          City
        </h3>
        <div className="space-y-2 max-h-56 overflow-auto pr-1">
          <button
            onClick={() => setCity(ALL)}
            className={cn(
              "w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors",
              filters.city === ALL
                ? "bg-primary text-primary-foreground"
                : "hover:bg-secondary",
            )}
          >
            All cities
          </button>
          {CITIES.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={cn(
                "w-full text-left text-sm px-3 py-1.5 rounded-md transition-colors",
                filters.city === c
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-secondary",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Rating</h3>
        <div className="space-y-2">
          {[0, 4, 4.5].map((r) => (
            <label
              key={r}
              className="flex items-center gap-2 cursor-pointer"
            >
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === r}
                onChange={() => setRating(r)}
                className="accent-primary"
              />
              <span className="text-sm">
                {r === 0 ? "Any rating" : `${r}+ stars`}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3">Trust</h3>
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox
            checked={filters.verifiedOnly}
            onCheckedChange={(v) => update({ verifiedOnly: Boolean(v) })}
          />
          <Label className="text-sm font-normal">Verified members only</Label>
        </label>
      </div>

      {currentSpecs && (
        <div>
          <h3 className="text-sm font-semibold mb-3">Specialization</h3>
          <div className="space-y-2 max-h-72 overflow-auto pr-1">
            {currentSpecs.map((s) => {
              const checked = filters.specs.includes(s);
              return (
                <label
                  key={s}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <Checkbox
                    checked={checked}
                    onCheckedChange={() => toggleSpec(s)}
                  />
                  <Label className="text-sm font-normal">{s}</Label>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <Button
        variant="outline"
        className="w-full"
        onClick={clearAll}
        size="sm"
      >
        Clear all filters
      </Button>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block">{Panel}</aside>

      <div className="lg:hidden mb-4 flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setOpenMobile(true)}
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {(filters.specs.length > 0 ||
            filters.verifiedOnly ||
            filters.minRating > 0 ||
            filters.city !== ALL) && (
            <span className="ml-1 inline-flex h-4 min-w-4 px-1 items-center justify-center rounded-md bg-primary text-[10px] font-semibold text-primary-foreground">
              {(filters.specs.length > 0 ? 1 : 0) +
                (filters.verifiedOnly ? 1 : 0) +
                (filters.minRating > 0 ? 1 : 0) +
                (filters.city !== ALL ? 1 : 0)}
            </span>
          )}
        </Button>
      </div>

      {openMobile && (
        <div className="fixed inset-0 z-50 bg-background p-6 overflow-auto lg:hidden">
          {Panel}
        </div>
      )}
    </>
  );
}