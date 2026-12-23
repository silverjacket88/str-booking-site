import type { Metadata } from "next";
import Link from "next/link";
import { market } from "@/lib/data/market";
import { getPropertiesWithReviews } from "@/lib/reviews/liveReviewStats";
import { reviews } from "@/lib/data/reviews";
import ReviewCard from "@/components/ReviewCard";

function sumReviews(properties: { reviewCount: number }[]) {
  return properties.reduce((sum, p) => sum + p.reviewCount, 0);
}

export async function generateMetadata(): Promise<Metadata> {
  const properties = await getPropertiesWithReviews();
  const title = `${sumReviews(properties)} Guest Reviews`;
  const description = `${sumReviews(properties)} guest reviews across our ${properties.length} ${market.name} cabins. Read a selection of real reviews from our guests.`;
  return {
    title,
    description,
    alternates: { canonical: "/reviews" },
    openGraph: { title, description, url: "/reviews" },
  };
}

export default async function ReviewsPage() {
  const properties = await getPropertiesWithReviews();

  return (
    <div className="mx-auto max-w-7xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-wider text-forest">
        Why guests love us
      </p>
      <h1 className="mt-2 font-display text-4xl tracking-tight text-ink md:text-5xl">
        {`${sumReviews(properties)} guest reviews across our ${properties.length} cabins.`}
      </h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        Here is a selection of real reviews from our guests, pulled directly from our booking
        system.
      </p>

      {properties.map((property) => {
        const propertyReviews = reviews.filter((r) => r.propertyName === property.name);
        if (propertyReviews.length === 0) return null;
        return (
          <section key={property.id} className="mt-14">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h2 className="font-display text-2xl tracking-tight text-ink">{property.name}</h2>
              <Link
                href={`/cabins/${property.slug}`}
                className="whitespace-nowrap text-sm text-forest hover:text-forest-dark"
              >
                View cabin →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {propertyReviews.map((r) => (
                <ReviewCard key={r.id} review={r} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="mt-16 rounded-lg bg-forest p-8 text-cream">
        <h2 className="font-display text-2xl tracking-tight">Ready to see it for yourself?</h2>
        <p className="mt-2 text-cream/80">
          Browse all {properties.length} cabins and book direct - no platform fees.
        </p>
        <Link
          href="/cabins"
          className="mt-5 inline-block rounded-full bg-cream px-5 py-2.5 text-sm font-medium text-forest-dark hover:bg-cream-dark"
        >
          Browse cabins →
        </Link>
      </div>
    </div>
  );
}
