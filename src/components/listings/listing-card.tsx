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

  return (
    <Card className="group overflow-hidden hover:border-primary/35 transition-colors">
      <div className="relative h-28 w-full overflow-hidden bg-secondary">
        <Image
          src={listing.cover}
          alt={listing.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
        <div className="absolute top-2.5 left-2.5">
          <Badge variant="secondary" className="bg-card/95 text-foreground">
            {category?.shortLabel}
          </Badge>
        </div>
        {listing.verified && (
          <div className="absolute top-2.5 right-2.5">
            <Badge variant="brass" className="text-[10px] bg-card/95">
              <BadgeCheck className="h-3 w-3" />
              Verified
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="relative h-11 w-11 rounded-md overflow-hidden border border-border shrink-0 -mt-8 bg-secondary shadow-soft">
            <Image
              src={listing.avatar}
              alt={listing.name}
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <h3
              className="font-display font-semibold text-[15px] truncate"
              title={listing.name}
            >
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
            <span className="font-mono text-[11px]">{listing.city}</span>
          </div>
          <div className="flex items-center gap-1 font-medium text-foreground">
            <Star className="h-3 w-3 fill-brass text-brass" />
            <span className="font-mono text-[11px]">
              {listing.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground font-normal font-mono text-[11px]">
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
            <Link href={`/directory/${listing.id}`}>View profile</Link>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-muted-foreground hover:text-foreground px-2"
            aria-label="Unlock contact"
            disabled
          >
            <Lock className="h-3.5 w-3.5" />
            <span className="sr-only">Locked</span>
          </Button>
        </div>
        <p className="mt-2 text-center font-mono text-[10px] text-muted-foreground">
          Unlock WhatsApp ·{" "}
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
      <div className="rounded-lg border border-dashed border-border bg-secondary/40 py-16 text-center">
        <p className="text-muted-foreground">{emptyMessage}</p>
        <p className="text-xs text-muted-foreground mt-1">
          Try clearing filters or browse all categories.
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}
