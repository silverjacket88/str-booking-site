import Image from "next/image";
import Link from "next/link";
import HeroVideoBackground from "@/components/HeroVideoBackground";
import HeroQA from "@/components/HeroQA";
import SearchWidget from "@/components/SearchWidget";
import MobileBookingCta from "@/components/MobileBookingCta";
import StatsBar from "@/components/StatsBar";
import AmenityChips from "@/components/AmenityChips";
import PropertyCard from "@/components/PropertyCard";
import GuestJourneyCarousel from "@/components/GuestJourneyCarousel";
import ReviewCard from "@/components/ReviewCard";
import SwipeCarousel from "@/components/SwipeCarousel";
import PhotoMarquee from "@/components/PhotoMarquee";
import LocalFunFacts from "@/components/LocalFunFacts";
import WhereWeOperateHeading from "@/components/WhereWeOperateHeading";
import OurCabinsHeading from "@/components/OurCabinsHeading";
import PriceComparisonSection from "@/components/PriceComparisonSection";
import BlogCard from "@/components/blog/BlogCard";
import { market } from "@/lib/data/market";
import { getPropertiesWithReviews } from "@/lib/reviews/liveReviewStats";
import { reviews } from "@/lib/data/reviews";
import { getSortedBlogPosts } from "@/lib/data/blog";
import { siteConfig } from "@/lib/config";

export default async function HomePage() {
  const properties = await getPropertiesWithReviews();
  const avgRating = properties.reduce((sum, p) => sum + p.rating, 0) / properties.length;
  const latestPosts = getSortedBlogPosts().slice(0, 3);
  const [headlineMain, headlineRegion] = siteConfig.seoHeadline.split(" | ");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <HeroVideoBackground />

        <div className="mx-auto max-w-7xl px-6 pb-24 pt-28 md:pb-16 md:pt-36">
          {/* One line with a bar on desktop; two lines, no bar, on phones. */}
          <h1 className="text-[11px] font-semibold uppercase leading-4 tracking-[0.05em] text-cream max-[374px]:text-[10px] max-[374px]:tracking-normal md:text-xs md:tracking-[0.2em]">
            {headlineMain}
            <span className="hidden md:inline"> | </span>
            <br className="md:hidden" />
            {headlineRegion}
          </h1>
          <HeroQA />
          <div className="mx-auto mt-8 hidden max-w-3xl md:block">
            <SearchWidget />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 md:hidden">
          <div className="-mt-10">
            <MobileBookingCta />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-16 pt-10">
          <StatsBar
            stats={[
              { value: properties.length, label: "Handpicked Stays" },
              { value: `${market.name}, ${market.state}`, label: "Prime Smoky Location" },
              { value: avgRating, decimals: 2, label: "Guest Approved" },
            ]}
          />
        </div>
      </section>

      <PriceComparisonSection />

      {/* Amenity chips */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-wider text-forest">
          Your escape, your way
        </p>
        <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-4xl">
          Search by the things you can&apos;t vacation without.
        </h2>
        <div className="mt-8">
          <AmenityChips />
        </div>
      </section>

      {/*
        PARKED SECTION - "The Smoky Mountains are calling" area block.
        Removed 2026-10-02 at the user's request to simplify page flow.
        To restore, say "bring back the area section" (or "restore the parked area section").

      <section className="border-y border-line/60 bg-cream-dark/50 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
          <div>
            <WhereWeOperateHeading />
            <p className="mt-2 max-w-md text-sm text-ink-soft">
              Covers {market.towns.join(", ")}.
            </p>
            <Link
              href="/cabins"
              className="mt-6 inline-block rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-cream shadow-[0_8px_20px_-8px_rgba(63,74,56,0.55)] hover:bg-forest-dark"
            >
              See all {properties.length} cabins →
            </Link>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            <Image
              src={market.heroImage}
              alt={`${market.name}, ${market.state}`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
      */}

      {/* Our cabins */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              Our cabins
            </p>
            <OurCabinsHeading />
          </div>
          <Link
            href="/cabins"
            className="whitespace-nowrap text-sm font-medium text-forest hover:underline"
          >
            View all {properties.length} cabins →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p) => (
            <PropertyCard key={p.id} property={p} />
          ))}
        </div>
      </section>

      {/* Guest journey (merged "why book direct" + "guest journey") */}
      <section className="border-y border-line/60 bg-forest/5 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">
            Alderford Homes direct booking + guest experience
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl tracking-tight text-ink md:text-4xl">
            Home away from home - right here in the Smokies.
          </h2>
          <div className="mt-10">
            <GuestJourneyCarousel />
          </div>
        </div>
      </section>

      {/* Fun facts about the area */}
      <section
        id="fun-facts"
        className="scroll-mt-24 border-y border-line/60 bg-gold/8 py-16"
      >
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">
            While you&apos;re here
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl tracking-tight text-ink md:text-4xl">
            A few fun facts about the Smokies.
          </h2>
          <div className="mt-10">
            <LocalFunFacts />
          </div>
        </div>
      </section>

      {/* From the blog */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-forest">
              From the blog
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-4xl">
              Local guides, written by the team that hosts you.
            </h2>
          </div>
          <Link
            href="/blog"
            className="whitespace-nowrap text-sm font-medium text-forest hover:underline"
          >
            Read the blog →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="border-y border-line/60 bg-cream-dark py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-forest">
                Why guests love us
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-4xl">
                {`${avgRating.toFixed(2)} out of 5. Here's why.`}
              </h2>
            </div>
            <Link
              href="/reviews"
              className="hidden whitespace-nowrap text-sm text-forest hover:text-forest-dark sm:block"
            >
              See all reviews →
            </Link>
          </div>
          <div className="mt-10">
            <SwipeCarousel>
              {reviews
                .filter((r) => r.featured)
                .map((r) => (
                  <ReviewCard key={r.id} review={r} />
                ))}
            </SwipeCarousel>
          </div>
        </div>
      </section>

      {/* Photo marquee */}
      <section className="py-12">
        <PhotoMarquee />
      </section>

      {/* About */}
      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <div className="mx-auto max-w-2xl rounded-lg border border-line bg-paper p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-forest">About us</p>
          <h2 className="mt-2 font-display text-3xl tracking-tight text-ink md:text-4xl">
            {siteConfig.founderStoryTitle}
          </h2>
          <div className="mt-6 space-y-4 text-ink-soft">
            {siteConfig.founderStory.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
