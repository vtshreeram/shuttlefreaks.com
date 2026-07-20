import { LISTINGS, type Listing } from "./listings";
import { CATEGORIES, type CategorySlug } from "./categories";

export const ALL_FILTER = "__all__";

export type CategoryFilter = CategorySlug | "all";

export interface DirectoryFilters {
  category: CategoryFilter;
  city: string;
  q: string;
  verifiedOnly: boolean;
  minRating: number;
  specs: string[];
}

export const EMPTY_FILTERS: DirectoryFilters = {
  category: "all",
  city: ALL_FILTER,
  q: "",
  verifiedOnly: false,
  minRating: 0,
  specs: [],
};

const VALID_CATEGORIES = new Set<CategorySlug>(
  CATEGORIES.map((c) => c.slug),
);

function clamp(n: number, min: number, max: number) {
  if (Number.isNaN(n)) return min;
  return Math.min(Math.max(n, min), max);
}

export function parseFilters(
  params: Record<string, string | string[] | undefined>,
): DirectoryFilters {
  const get = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };

  const rawCategory = get("category");
  const category: CategoryFilter =
    rawCategory && VALID_CATEGORIES.has(rawCategory as CategorySlug)
      ? (rawCategory as CategorySlug)
      : "all";

  const city = get("city")?.trim() || ALL_FILTER;

  const q = (get("q") ?? "").trim().slice(0, 80);

  const verifiedOnly = get("verified") === "1";

  const minRating = clamp(Number(get("rating") ?? 0), 0, 5);

  const rawSpecs = get("specs");
  const specs = (rawSpecs ? rawSpecs.split(",") : [])
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 10);

  return { category, city, q, verifiedOnly, minRating, specs };
}

export function filterListings(filters: DirectoryFilters): Listing[] {
  const { category, city, q, verifiedOnly, minRating, specs } = filters;
  const needle = q.toLowerCase();

  return LISTINGS.filter((l) => {
    if (category !== "all" && l.category !== category) return false;
    if (city !== ALL_FILTER && l.city !== city) return false;
    if (verifiedOnly && !l.verified) return false;
    if (minRating > 0 && l.rating < minRating) return false;
    if (needle) {
      const haystack = [
        l.name,
        l.title,
        l.city,
        l.region,
        ...l.specializations,
        ...l.services,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    if (specs.length > 0) {
      const hasAny = l.specializations.some((s) => specs.includes(s));
      if (!hasAny) return false;
    }
    return true;
  });
}

export function buildQueryString(
  filters: Partial<DirectoryFilters>,
  base?: Record<string, string | null | undefined>,
): string {
  const usp = new URLSearchParams();
  for (const [k, v] of Object.entries(base ?? {})) {
    if (v) usp.set(k, v);
  }
  if (filters.category && filters.category !== "all")
    usp.set("category", filters.category);
  if (filters.city && filters.city !== ALL_FILTER)
    usp.set("city", filters.city);
  if (filters.q?.trim()) usp.set("q", filters.q.trim());
  if (filters.verifiedOnly) usp.set("verified", "1");
  if (filters.minRating && filters.minRating > 0)
    usp.set("rating", String(filters.minRating));
  if (filters.specs && filters.specs.length > 0)
    usp.set("specs", filters.specs.join(","));
  const qs = usp.toString();
  return qs ? `?${qs}` : "";
}