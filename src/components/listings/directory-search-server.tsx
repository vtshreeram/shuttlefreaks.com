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
import { cn } from "@/lib/utils";

interface Props {
  initialQ: string;
  initialCategory: string;
  initialCity: string;
  tone?: "light" | "dark";
}

export function DirectorySearchBarServer({
  initialQ,
  initialCategory,
  initialCity,
  tone = "light",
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
    const base = pathname === "/" ? "/directory" : pathname;
    router.push(qs ? `${base}?${qs}` : base);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    push({ q: q.trim() || null, category, city });
  }

  const isDark = tone === "dark";

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "flex flex-col sm:flex-row gap-2 rounded-lg border p-2 shadow-soft",
        isDark
          ? "border-ink-foreground/15 bg-ink-foreground/5"
          : "border-border bg-card",
      )}
    >
      <div
        className={cn(
          "flex-1 flex items-center gap-2 px-3 rounded-md",
          isDark ? "bg-ink-foreground/5" : "bg-secondary/60",
        )}
      >
        <Search
          className={cn(
            "h-4 w-4 shrink-0",
            isDark ? "text-ink-foreground/50" : "text-muted-foreground",
          )}
        />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search hotels, creators, DMCs, jobs…"
          className={cn(
            "flex-1 bg-transparent py-2.5 text-sm outline-none",
            isDark
              ? "text-ink-foreground placeholder:text-ink-foreground/40"
              : "text-foreground placeholder:text-muted-foreground",
          )}
        />
      </div>
      <Select value={category} onValueChange={setCategory}>
        <SelectTrigger
          className={cn(
            "sm:w-52",
            isDark &&
              "bg-ink-foreground/5 border-ink-foreground/15 text-ink-foreground data-[placeholder]:text-ink-foreground/50",
          )}
        >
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
        <SelectTrigger
          className={cn(
            "sm:w-40",
            isDark &&
              "bg-ink-foreground/5 border-ink-foreground/15 text-ink-foreground data-[placeholder]:text-ink-foreground/50",
          )}
        >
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
      <Button type="submit" variant={isDark ? "accent" : "default"}>
        <Search className="h-4 w-4" />
        Search
      </Button>
    </form>
  );
}
