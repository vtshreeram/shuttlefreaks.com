import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-32">
      <div className="container text-center">
        <p className="text-6xl">🛸</p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">
          Profile not found
        </h1>
        <p className="mt-3 text-muted-foreground max-w-md mx-auto">
          The member you&apos;re looking for might have been removed, or the
          link is incorrect.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <Button asChild variant="accent">
            <Link href="/directory">Back to directory</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/">Home</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}