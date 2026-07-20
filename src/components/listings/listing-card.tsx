import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, BadgeCheck, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Listing } from "@/lib/listings";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const category = CATEGORIES.find((c) => c.slug === listing.category);
  const isJob = listing.category === "job-seekers";

  return (
    <Card className="group overflow-hidden border-border/60 hover:border-primary/30 hover:shadow-md transition-all">
      <div className="relative h-32 w-full overflow-hidden bg-secondary">
        <Image
          src={listing.cover}
          alt={listing.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            <span className="mr-1">{category?.emoji}</span>
            {category?.shortLabel}
          </Badge>
        </div>
        {listing.verified && (
          <div className="absolute top-3 right-3">
            <Badge variant="accent" className="text-[10px]">
              <BadgeCheck className="h-3 w-3" />
              Verified Freak
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-5">
        <div className="flex items-start gap-3">
          <div className="relative h-12 w-12 rounded-full overflow-hidden ring-2 ring-background shadow shrink-0 -mt-9 bg-secondary">
            <Image
              src={listing.avatar}
              alt={listing.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base truncate" title={listing.name}>
              {listing.name}
            </h3>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {listing.title}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {listing.city}
          </div>
          <div className="flex items-center gap-1 font-medium text-foreground">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {listing.rating.toFixed(1)}
            <span className="text-muted-foreground font-normal">
              ({listing.reviewCount})
            </span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {listing.specializations.slice(0, 3).map((s) => (
            <Badge key={s} variant="outline" className="text-[10px] font-normal">
              {s}
            </Badge>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link href={`/directory/${listing.id}`}>View Profile</Link>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 px-2"
            aria-label="Unlock contact"
            disabled
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="sr-only">Locked</span>
          </Button>
        </div>
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Unlock WhatsApp & Phone for{" "}
          <span className={cn("font-semibold text-foreground")}>₹99</span>
        </p>
      </CardContent>
    </Card>
  );
}

export function ListingsGrid({
  listings,
  emptyMessage = "No listings match your filters yet.",
}: {
  listings: Listing[];
  emptyMessage?: string;
}) {
  if (listings.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-secondary/30 py-20 text-center">
        <p className="text-muted-foreground">{emptyMessage}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Try clearing filters or browse all categories.
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}

