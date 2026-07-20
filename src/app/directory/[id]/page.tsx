import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  Globe,
  Languages,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Tag,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES } from "@/lib/categories";
import { getListingById, getRelatedListings, LISTINGS } from "@/lib/listings";
import { ListingsGrid } from "@/components/listings/listing-card";
import { UnlockContactCard } from "@/components/listings/unlock-contact-card";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const listing = getListingById(params.id);
  if (!listing) return { title: "Member not found" };
  return {
    title: listing.name,
    description: listing.about,
  };
}

export default function ProfilePage({ params }: { params: { id: string } }) {
  const listing = getListingById(params.id);
  if (!listing) notFound();

  const category = CATEGORIES.find((c) => c.slug === listing.category)!;
  const related = getRelatedListings(params.id, 3);

  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="container py-8 sm:py-12">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="mb-5 text-muted-foreground hover:text-foreground"
          >
            <Link href="/directory">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to directory
            </Link>
          </Button>
          <Card className="overflow-hidden border-border/60">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-lg overflow-hidden border border-border shrink-0 bg-secondary">
                  <Image
                    src={listing.avatar}
                    alt={listing.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <Badge variant="secondary">
                      <span className="mr-1">{category.emoji}</span>
                      {category.label}
                    </Badge>
                    {listing.verified && (
                      <Badge variant="accent">
                        <BadgeCheck className="h-3 w-3" />
                        Verified Freak
                      </Badge>
                    )}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {listing.name}
                  </h1>
                  <p className="mt-1 text-muted-foreground">{listing.title}</p>
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {listing.city}, {listing.region}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <Star className="h-3.5 w-3.5 fill-brass text-brass" />
                      {listing.rating.toFixed(1)}
                      <span className="text-muted-foreground font-normal">
                        ({listing.reviewCount} reviews)
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      Joined{" "}
                      {new Date(listing.joinedAt).toLocaleDateString("en-IN", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Body */}
      <section className="py-10">
        <div className="container grid lg:grid-cols-[1fr_360px] gap-8">
          <div>
            <Tabs defaultValue="overview" className="w-full">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="font-semibold text-lg mb-2 flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-primary" />
                      About
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {listing.about}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-2">
                      <Tag className="h-4 w-4 text-primary" />
                      Specializations
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {listing.specializations.map((s) => (
                        <Badge key={s} variant="outline" className="px-3 py-1">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-5">
                      <Briefcase className="h-4 w-4 text-muted-foreground" />
                      <p className="mt-2 text-xs text-muted-foreground">
                        Experience
                      </p>
                      <p className="font-semibold">{listing.experience}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-5">
                      <Languages className="h-4 w-4 text-muted-foreground" />
                      <p className="mt-2 text-xs text-muted-foreground">
                        Languages
                      </p>
                      <p className="font-semibold">{listing.languages.join(", ")}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-5">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <p className="mt-2 text-xs text-muted-foreground">
                        Coverage
                      </p>
                      <p className="font-semibold">{listing.region}</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="services" className="space-y-4">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="font-semibold text-lg mb-4">
                      What {listing.name.split(" ")[0]} offers
                    </h2>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {listing.services.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-2 text-sm"
                        >
                          <BadgeCheck className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                {listing.priceFrom && (
                  <Card>
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground">
                        Starting from
                      </p>
                      <p className="text-3xl font-bold text-primary mt-1">
                        ₹{listing.priceFrom.toLocaleString("en-IN")}
                        <span className="text-sm font-normal text-muted-foreground ml-2">
                          per night / per booking
                        </span>
                      </p>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="portfolio">
                <Card>
                  <CardContent className="p-6">
                    <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      Gallery
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {listing.gallery.map((img, i) => (
                        <div
                          key={i}
                          className="relative aspect-square rounded-lg overflow-hidden bg-secondary"
                        >
                          <Image
                            src={img}
                            alt={`${listing.name} gallery ${i + 1}`}
                            fill
                            sizes="(min-width: 640px) 33vw, 50vw"
                            className="object-cover hover:scale-105 transition-transform"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <Card>
                  <CardContent className="p-6 space-y-5">
                    {[
                      {
                        name: "Vikram S.",
                        role: "Hotel Owner, Jaipur",
                        body:
                          "Found our front office hire through Shuttlefreaks in under a week. The verification badge made it easy to trust.",
                      },
                      {
                        name: "Tara P.",
                        role: "Travel Influencer",
                        body:
                          "Got three paid collab invites in my first month — the listings are real and the contacts pick up.",
                      },
                      {
                        name: "Kerala DMC Ops",
                        role: "Operations Lead",
                        body:
                          "We onboarded two new fleet operators in Himachal. The directory is now our default sourcing channel.",
                      },
                    ].map((r) => (
                      <div key={r.name} className="border-b last:border-0 border-border pb-5 last:pb-0">
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((i) => (
                              <Star
                                key={i}
                                className="h-3.5 w-3.5 fill-brass text-brass"
                              />
                            ))}
                          </div>
                          <span className="text-sm font-medium">{r.name}</span>
                          <span className="text-xs text-muted-foreground">
                            · {r.role}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {r.body}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <UnlockContactCard
              phone={listing.phone}
              whatsapp={listing.whatsapp}
              email={listing.email}
            />
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-3 text-sm">
                  Quick action chips
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <Button variant="outline" size="sm" disabled className="flex-col h-auto py-2 px-1">
                    <Phone className="h-3.5 w-3.5" />
                    <span className="text-[10px]">Call</span>
                  </Button>
                  <Button variant="outline" size="sm" disabled className="flex-col h-auto py-2 px-1">
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span className="text-[10px]">WhatsApp</span>
                  </Button>
                  <Button variant="outline" size="sm" disabled className="flex-col h-auto py-2 px-1">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="text-[10px]">Email</span>
                  </Button>
                </div>
                <p className="text-[10px] text-muted-foreground mt-3 text-center">
                  Unlock to enable
                </p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-14 border-t border-border bg-secondary/40">
          <div className="container">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-6">
              Similar {category.shortLabel}
            </h2>
            <ListingsGrid listings={related} />
          </div>
        </section>
      )}
    </>
  );
}