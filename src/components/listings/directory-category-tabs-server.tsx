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

  const tabs: { slug: CategorySlug | "all"; label: string }[] = [
    { slug: "all", label: "All" },
    ...CATEGORIES.map((c) => ({
      slug: c.slug as CategorySlug,
      label: c.shortLabel,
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
    <div className="flex gap-1 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
      {tabs.map((t) => {
        const isActive = active === t.slug;
        return (
          <button
            key={t.slug}
            onClick={() => go(t.slug)}
            className={cn(
              "shrink-0 inline-flex items-center px-3.5 py-1.5 text-sm font-medium border-b-2 transition-colors",
              isActive
                ? "border-primary text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
