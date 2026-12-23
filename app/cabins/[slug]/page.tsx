import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProperty, properties } from "@/lib/data/properties";
import { propertyPhotos } from "@/lib/data/propertyPhotos";
import { getPropertiesWithReviews } from "@/lib/reviews/liveReviewStats";
import { standardAmenities } from "@/lib/data/standardAmenities";
import { getAmenityTag } from "@/lib/data/amenityTags";
import PropertyGallery from "@/components/PropertyGallery";
import AmenitiesList from "@/components/AmenitiesList";
import BookingPanel from "@/components/BookingPanel";
import StructuredData from "@/components/StructuredData";
import { parseTrip } from "@/lib/stay/trip";
import { propertyJsonLd, breadcrumbJsonLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/config";
import { getRelatedPostsForProperty } from "@/lib/data/blog";
import BlogCard from "@/components/blog/BlogCard";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const property = getProperty(slug);
  if (!property) return {};
  const title = property.seoTitle;
  const description = property.seoDescription;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/cabins/${property.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}/cabins/${property.slug}`,
      images: property.images.slice(0, 1).map((url) => ({ url, width: 1200, height: 800 })),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: property.images.slice(0, 1),
    },
  };
}

function firstValue(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default async function PropertyPage(props: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { slug } = await props.params;
  const searchParams = await props.searchParams;
  const property = (await getPropertiesWithReviews()).find((p) => p.slug === slug);
  if (!property) notFound();

  const allAmenities = [...property.amenities, ...standardAmenities];
  const guests = Number(firstValue(searchParams.guests)) || 2;
  const trip = parseTrip(
    firstValue(searchParams.checkIn),
    firstValue(searchParams.checkOut),
    Math.min(property.maxGuests, Math.max(1, guests))
  );
  const switched = firstValue(searchParams.offer) === "1";
  const relatedPosts = getRelatedPostsForProperty(property.slug);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <StructuredData data={propertyJsonLd(property)} />
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", url: siteConfig.url },
          { name: "Our Cabins", url: `${siteConfig.url}/cabins` },
          { name: property.name, url: `${siteConfig.url}/cabins/${property.slug}` },
        ])}
      />
      <Link href="/cabins" className="text-sm text-ink-soft hover:text-forest">
        ← All cabins
      </Link>

      <div className="mt-4">
        <PropertyGallery photos={propertyPhotos[property.slug]} name={property.name} />
      </div>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_380px]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
            {property.city}, {property.state}
          </p>
          <h1 className="mt-1 font-display text-3xl tracking-tight text-ink md:text-4xl">
            {property.name}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft">
            <span>Max. {property.maxGuests} guests</span>
            <span aria-hidden>·</span>
            <span>{property.bedrooms} bedrooms</span>
            <span aria-hidden>·</span>
            <span>{property.baths} baths</span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1 text-ink">
              <span className="text-gold" aria-hidden>★</span>
              {property.rating.toFixed(2)} avg. ({property.reviewCount} reviews)
            </span>
          </p>

          {property.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {property.tags.map((tag) => {
                const info = getAmenityTag(tag);
                if (!info) return null;
                return (
                  <span
                    key={tag}
                    className="rounded-full bg-cream-dark px-3 py-1 text-xs text-ink"
                  >
                    {info.emoji} {info.label}
                  </span>
                );
              })}
            </div>
          )}

          <div className="mt-8 border-t border-line pt-8">
            <h2 className="font-display text-2xl tracking-tight text-ink">About this cabin</h2>
            <span className="mt-2 block h-[3px] w-10 bg-forest" aria-hidden />
            <p className="mt-4 text-ink">{property.tagline}</p>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft">
              {property.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {property.sections.map((section) => (
              <div key={section.title} className="mt-6">
                <h3 className="font-display text-lg tracking-tight text-ink">{section.title}</h3>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-ink-soft">
                  {section.body.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:grid-cols-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Check-in
              </p>
              <p className="mt-1 text-sm text-ink">{property.checkInTime}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Check-out
              </p>
              <p className="mt-1 text-sm text-ink">{property.checkOutTime}</p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Min. stay
              </p>
              <p className="mt-1 text-sm text-ink">
                {property.minStayNights} night{property.minStayNights === 1 ? "" : "s"}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">
                Pets
              </p>
              <p className="mt-1 text-sm text-ink">
                {property.petsAllowed ? "Welcome" : "Not allowed"}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-8">
            <h2 className="font-display text-2xl tracking-tight text-ink">
              Where you&apos;ll sleep
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.bedroomConfigs.map((b) => (
                <li
                  key={b.label}
                  className="rounded-lg border border-line/60 bg-paper p-4 text-sm"
                >
                  <p className="font-medium text-ink">{b.label}</p>
                  <p className="mt-1 text-ink-soft">{b.beds}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 border-t border-line pt-8">
            <h2 className="font-display text-2xl tracking-tight text-ink">
              What this place offers
            </h2>
            <div className="mt-4">
              <AmenitiesList amenities={allAmenities} />
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-8">
            <h2 className="font-display text-2xl tracking-tight text-ink">
              Where you&apos;ll be
            </h2>
            <div className="mt-4 flex h-56 items-center justify-center rounded-lg border border-line/60 bg-cream-dark text-sm text-ink-soft">
              Map preview - exact address sent after booking
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              This cabin is located in {property.city}, {property.state}. After your booking
              is confirmed, you&apos;ll receive full check-in instructions including the exact
              address, door code, and parking directions.
            </p>
          </div>

          <div className="mt-8 border-t border-line pt-8">
            <h2 className="font-display text-2xl tracking-tight text-ink">
              Cancellation policy
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              {property.cancellationPolicy}
            </p>
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-8 border-t border-line pt-8">
              <h2 className="font-display text-2xl tracking-tight text-ink">
                Plan your trip
              </h2>
              <p className="mt-2 text-sm text-ink-soft">
                A few guides from our blog for the area around {property.name}.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          id="book"
          className="scroll-mt-24 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto"
        >
          <BookingPanel
            key={`${property.id}-${trip?.checkIn}-${trip?.checkOut}-${guests}-${switched}`}
            property={property}
            initialCheckIn={trip?.checkIn}
            initialCheckOut={trip?.checkOut}
            initialGuests={guests}
            switched={switched}
          />
        </div>
      </div>
    </div>
  );
}
