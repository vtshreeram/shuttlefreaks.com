"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES, CITIES } from "@/lib/categories";
import { ALL_FILTER } from "@/lib/filter-listings";

interface Props {
  initialQ: string;
  initialCategory: string;
  initialCity: string;
}

export function DirectorySearchBarServer({
  initialQ,
  initialCategory,
  initialCity,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const currentParams = useSearchParams();

  const [q, setQ] = React.useState(initialQ);
  const [category, setCategory] = React.useState(initialCategory);
  const [city, setCity] = React.useState(initialCity);

  React.useEffect(() => {
    setQ(currentParams.get("q") ?? "");
    setCategory(currentParams.get("category") ?? "__all__");
    setCity(currentParams.get("city") ?? "__all__");
  }, [currentParams]);

  function push(overrides: Record<string, string | null>) {
    const usp = new URLSearchParams(currentParams.toString());
    for (const [k, v] of Object.entries(overrides)) {
      if (!v || v === "__all__") usp.delete(k);
      else usp.set(k, v);
    }
    const qs = usp.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    push({ q: q.trim() || null, category, city });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col sm:flex-row gap-2 rounded-xl border border-white/20 bg-white/10 backdrop-blur p-2 shadow-lg"
    >
      <div className="flex-1 flex items-center gap-2 px-3 rounded-md bg-white/5">
        <Search className="h-4 w-4 text-indigo-100/80" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search hotels, creators, DMCs, jobs…"
          className="flex-1 bg-transparent py-2.5 text-sm text-white outline-none placeholder:text-indigo-200/60"
        />
      </div>
      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger className="sm:w-56 bg-white/10 border-white/20 text-white data-[placeholder]:text-indigo-100">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__all__">All categories</SelectItem>
          {CATEGORIES.map((c) => (
            <SelectItem key={c.slug} value={c.slug}>
              {c.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select value={city} onValueChange={setCity}>
        <SelectTrigger className="sm:w-44 bg-white/10 border-white/20 text-white data-[placeholder]:text-indigo-100">
          <SelectValue placeholder="City" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__all__">All cities</SelectItem>
          {CITIES.map((c) => (
            <SelectItem key={c} value={c}>
              {c}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button type="submit" variant="accent">
        <Search className="h-4 w-4" />
        Search
      </Button>
    </form>
  );
}