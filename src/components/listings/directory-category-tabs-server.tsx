"use client";

import * as React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { CATEGORIES, type CategorySlug } from "@/lib/categories";
import { cn } from "@/lib/utils";

interface Props {
  active: CategorySlug | "all";
}

export function DirectoryCategoryTabsServer({ active }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const tabs: { slug: CategorySlug | "all"; label: string; emoji: string }[] = [
    { slug: "all", label: "All", emoji: "✨" },
    ...CATEGORIES.map((c) => ({
      slug: c.slug as CategorySlug,
      label: c.shortLabel,
      emoji: c.emoji,
    })),
  ];

  function go(slug: CategorySlug | "all") {
    const usp = new URLSearchParams(params.toString());
    if (slug === "all") usp.delete("category");
    else usp.set("category", slug);
    const qs = usp.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
      {tabs.map((t) => {
        const isActive = active === t.slug;
        return (
          <button
            key={t.slug}
            onClick={() => go(t.slug)}
            className={cn(
              "shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium border transition-all",
              isActive
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
            )}
          >
            <span aria-hidden>{t.emoji}</span>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}